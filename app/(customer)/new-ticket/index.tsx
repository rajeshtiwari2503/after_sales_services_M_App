/**
 * SaaS Techify Mobile — Customer New Ticket screen.
 * Category → Product → Fault, priority, description, photos.
 * POST /api/tickets, POST /api/tickets/{id}/attachments
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, TouchableOpacity, Image, Alert, TextInput } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import * as ImagePicker from "expo-image-picker";
import i18n from "@/i18n";

interface Category {
  id: string;
  name: string;
  faults: string[];
}
interface Product {
  id: string;
  name: string;
  modelNumber: string;
}

type ColorKey = keyof typeof import("@/theme").theme.colors;

const PRIORITIES = [
  { value: "critical", label: "Critical", color: "error" as ColorKey },
  { value: "high", label: "High", color: "warning" as ColorKey },
  { value: "medium", label: "Medium", color: "primary" as ColorKey },
  { value: "low", label: "Low", color: "success" as ColorKey },
];

export default function NewTicketScreen() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedFault, setSelectedFault] = useState<string | null>(null);
  const [priority, setPriority] = useState("medium");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const faults = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)?.faults ?? []
    : [];

  useEffect(() => {
    setTimeout(() => {
      setCategories([
        { id: "c1", name: "Home Appliances", faults: ["Not cooling", "Water leaking", "Won't start", "Strange noise"] },
        { id: "c2", name: "Electronics", faults: ["No power", "Screen cracked", "Overheating", "Won't connect"] },
      ]);
      setProducts([
        { id: "p1", name: "Refrigerator 250L", modelNumber: "RF-250" },
        { id: "p2", name: "Split AC 1.5T", modelNumber: "AC-150" },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      selectionLimit: 5 - photos.length,
      quality: 0.7,
    });
    if (!result.canceled && result.assets) {
      const compressed = result.assets.map((a) => a.uri);
      setPhotos([...photos, ...compressed]);
    }
  };

  const removePhoto = (uri: string) => setPhotos(photos.filter((p) => p !== uri));

  const createTicket = async () => {
    if (!selectedCategory || !selectedProduct || !selectedFault || !description.trim()) {
      Alert.alert("Validation", "Please fill all fields including category, product, fault, and description.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    Alert.alert("Success", "Ticket created successfully!");
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("new_ticket")}
      </Text>
      <Spacer height={16} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("category")}
        </Text>
        <FlatList
          data={categories}
          keyExtractor={(item: Category) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: { item: Category }) => (
            <TouchableOpacity
              style={[styles.chipWrap, selectedCategory === item.id && styles.chipActive]}
              onPress={() => { setSelectedCategory(item.id); setSelectedProduct(null); setSelectedFault(null); }}
            >
              <Text variant="body" color={selectedCategory === item.id ? "inverse" : "text"}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.horizontalList}
        />
      </View>
      <Spacer height={12} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("product")}
        </Text>
        <FlatList
          data={products}
          keyExtractor={(item: Product) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: { item: Product }) => (
            <TouchableOpacity
              style={[styles.chipWrap, selectedProduct === item.id && styles.chipActive]}
              onPress={() => setSelectedProduct(item.id)}
            >
              <Text variant="body" color={selectedProduct === item.id ? "inverse" : "text"}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.horizontalList}
        />
      </View>
      <Spacer height={12} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("fault")}
        </Text>
        <FlatList<string>
          data={faults}
          keyExtractor={(_item: string, i: number) => String(i)}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: { item: string }) => (
            <TouchableOpacity
              style={[styles.chipWrap, selectedFault === item && styles.chipActive]}
              onPress={() => setSelectedFault(item)}
            >
              <Text variant="body" color={selectedFault === item ? "inverse" : "text"}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.horizontalList}
        />
      </View>
      <Spacer height={12} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("priority")}
        </Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity
              key={p.value}
              style={[styles.priorityChip, priority === p.value && styles.priorityChipActive]}
              onPress={() => setPriority(p.value)}
            >
              <Chip color={p.color}>{p.label}</Chip>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <Spacer height={12} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("description")}
        </Text>
        <View style={styles.inputArea}>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue..."
            style={styles.descriptionInput}
            multiline
            numberOfLines={4}
          />
        </View>
      </View>
      <Spacer height={12} />

      <View style={styles.card}>
        <Text variant="label" color="textSecondary" style={styles.label}>
          {i18n.t("photos")}
        </Text>
        <View style={styles.photoRow}>
          {photos.map((uri, i) => (
            <TouchableOpacity key={i} style={styles.photoItem} onPress={() => removePhoto(uri)}>
              <Image source={{ uri }} style={styles.photoImage} />
              <TouchableOpacity style={styles.photoRemove} onPress={(e: any) => { e.stopPropagation(); removePhoto(uri); }}>
                <Text variant="caption" color="inverse" style={{ fontWeight: "bold" }}>×</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
          {photos.length < 5 && (
            <TouchableOpacity style={styles.photoAdd} onPress={pickImage}>
              <Text variant="caption" color="primary">+</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Spacer height={20} />

      <Button
        title={i18n.t("create_ticket")}
        onPress={createTicket}
        loading={submitting}
        style={styles.createButton}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  label: { fontSize: 14, fontWeight: "600", color: "#64748B", marginBottom: 8 },
  horizontalList: { paddingRight: 8 },
  chipWrap: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginRight: 8,
    backgroundColor: "#FFFFFF",
  },
  chipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  priorityRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  priorityChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  priorityChipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  inputArea: { borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 10, padding: 12 },
  descriptionInput: { minHeight: 100, color: "#0F172A", textAlignVertical: "top" },
  photoRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  photoItem: { width: 80, height: 80, borderRadius: 10, overflow: "hidden", position: "relative" },
  photoImage: { width: 80, height: 80 },
  photoRemove: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 12,
    padding: 4,
  },
  photoAdd: {
    width: 80,
    height: 80,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#4F46E5",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E0E7FF",
  },
  createButton: { marginTop: 8 },
} as const;
