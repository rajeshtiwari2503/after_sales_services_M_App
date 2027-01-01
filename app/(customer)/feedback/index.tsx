/**
 * SaaS Techify Mobile — Customer Feedback screen.
 * POST /api/feedback
 */

import { useState } from "react";
import { View, Alert, TextInput, TouchableOpacity } from "react-native";
import { Button, Text, Spacer, Card, Input } from "@/components";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import i18n from "@/i18n";

const schema = z.object({
  ticketId: z.string().min(1, "Ticket ID required"),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function FeedbackScreen() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const ticketId = watch("ticketId", "");
  const comment = watch("comment", "");

  const onSubmit = async (_data: FormData) => {
    setLoading(true);
    // Mock: POST /api/feedback
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
    Alert.alert("Success", "Feedback submitted!");
  };

  if (submitted) {
    return (
      <View style={styles.container}>
        <Text variant="heading" color="success" style={styles.title}>
          Thank You!
        </Text>
        <Spacer height={16} />
        <Text variant="body" color="textSecondary" style={styles.textCenter}>
          Your feedback has been submitted.
        </Text>
        <Spacer height={24} />
        <Button title="Back" onPress={() => setSubmitted(false)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("feedback")}
      </Text>
      <Spacer height={16} />

      <Card style={styles.card}>
        <Text variant="body" color="textSecondary" style={styles.label}>
          Ticket ID
        </Text>
        <Input
          value={ticketId}
          onChangeText={((register("ticketId").onChange as unknown) as (text: string) => void)}
          error={errors.ticketId?.message}
          placeholder="Enter ticket ID"
          accessibilityLabel="Ticket ID"
        />
        <Spacer height={16} />
        <Text variant="body" color="textSecondary" style={styles.label}>
          {i18n.t("rating")}
        </Text>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((r) => (
            <TouchableOpacityRating
              key={r}
              selected={rating === r}
              onPress={() => setRating(r)}
            />
          ))}
        </View>
        <Spacer height={16} />
        <Text variant="body" color="textSecondary" style={styles.label}>
          Comment
        </Text>
        <TextInput
          value={comment}
          onChangeText={((register("comment").onChange as unknown) as (text: string) => void)}
          placeholder="Share your experience"
          style={styles.commentInput}
          accessibilityLabel="Comment"
        />
        <Spacer height={16} />
        <Button title={i18n.t("submit")} onPress={handleSubmit(onSubmit)} loading={loading} />
      </Card>
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  ratingRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  textCenter: { textAlign: "center" },
  commentInput: { minHeight: 80, color: "#0F172A", textAlignVertical: "top" },
  star: { paddingHorizontal: 8, paddingVertical: 4 },
  starSelected: { color: "#F59E0B" },
  starText: { fontSize: 24 },
} as const;

type TouchableOpacityRatingProps = { selected: boolean; onPress: () => void };
function TouchableOpacityRating({ selected, onPress }: TouchableOpacityRatingProps) {
  return (
    <TouchableOpacity
      style={[styles.star, selected && styles.starSelected]}
      onPress={onPress}
    >
      <Text variant="body" color={(selected ? "#F59E0B" : "#E2E8F0") as any} style={styles.starText}>
        ★
      </Text>
    </TouchableOpacity>
  );
}
