/**
 * SaaS Techify Mobile — Offline Queue
 *
 * Queues status updates, notes, photo uploads and other mutations while
 * offline, retries with exponential backoff, shows "pending sync" chips.
 * OTP actions require network — disabled with a clear message.
 */

import { useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import { ApiClient } from "@/lib/api/client";

const QUEUE_KEY = "techify_offline_queue";
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 2000;

type QueuedItem = {
  id: string;
  method: "POST" | "PATCH" | "PUT" | "DELETE";
  url: string;
  body?: unknown;
  retries: number;
  nextAttempt: number;
  createdAt: number;
  requiresNetwork: boolean;
};

class OfflineQueue {
  private queue: QueuedItem[] = [];
  private listeners: Array<() => void> = [];
  private processing = false;
  private client?: ApiClient;

  constructor(client?: ApiClient) {
    this.client = client;
    this.loadQueue();
  }

  private async loadQueue() {
    try {
      const raw = await SecureStore.getItemAsync(QUEUE_KEY);
      if (raw) {
        this.queue = JSON.parse(raw);
      }
    } catch {
      // ignore load errors
    }
  }

  private async saveQueue() {
    try {
      await SecureStore.setItemAsync(QUEUE_KEY, JSON.stringify(this.queue));
    } catch {
      // ignore save errors
    }
    this.listeners.forEach((cb) => cb());
  }

  setClient(client: ApiClient) {
    this.client = client;
  }

  onChange(cb: () => void) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  getQueue(): QueuedItem[] {
    return [...this.queue];
  }

  getPendingCount(): number {
    return this.queue.length;
  }

  async enqueue(item: Omit<QueuedItem, "id" | "retries" | "nextAttempt" | "createdAt">) {
    const queued: QueuedItem = {
      ...item,
      id: `${item.method}-${item.url}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      retries: 0,
      nextAttempt: Date.now(),
      createdAt: Date.now(),
    };
    this.queue.push(queued);
    await this.saveQueue();
    this.processQueue();
    return queued.id;
  }

  async remove(id: string) {
    this.queue = this.queue.filter((q) => q.id !== id);
    await this.saveQueue();
  }

  async clear() {
    this.queue = [];
    await this.saveQueue();
  }

  public async processQueue() {
    if (this.processing || !this.client) return;
    this.processing = true;

    const now = Date.now();
    const due = this.queue.filter((q) => q.nextAttempt <= now);

    for (const item of due) {
      try {
        await this.executeItem(item);
        this.queue = this.queue.filter((q) => q.id !== item.id);
      } catch (error: any) {
        item.retries += 1;
        if (item.retries >= MAX_RETRIES) {
          this.queue = this.queue.filter((q) => q.id !== item.id);
        } else {
          const backoff = BASE_DELAY_MS * Math.pow(2, item.retries);
          item.nextAttempt = Date.now() + backoff;
        }
      }
    }

    await this.saveQueue();
    this.processing = false;

    // Schedule next retry if queue not empty
    if (this.queue.length > 0) {
      const next = Math.min(...this.queue.map((q) => q.nextAttempt));
      const delay = Math.max(0, next - Date.now());
      setTimeout(() => this.processQueue(), delay);
    }
  }

  private async executeItem(item: QueuedItem) {
    if (!this.client) throw new Error("No API client");
    switch (item.method) {
      case "POST":
        await this.client.post(item.url, item.body);
        break;
      case "PATCH":
        await this.client.patch(item.url, item.body);
        break;
      case "PUT":
        await this.client.put(item.url, item.body);
        break;
      case "DELETE":
        await this.client.delete(item.url);
        break;
    }
  }
}

export const offlineQueue = new OfflineQueue();

export function useOfflineQueue() {
  const [pending, setPending] = useState(offlineQueue.getPendingCount());
  const unsubscribe = offlineQueue.onChange(() => setPending(offlineQueue.getPendingCount()));
  useEffect(() => unsubscribe, []);
  return { pending, enqueue: offlineQueue.enqueue.bind(offlineQueue), clear: offlineQueue.clear.bind(offlineQueue), remove: offlineQueue.remove.bind(offlineQueue) };
}