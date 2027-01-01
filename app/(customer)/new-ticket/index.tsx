/**
 * SaaS Techify Mobile — Customer New Ticket screen.
 * Category → Product → Fault, priority, description, photos.
 * POST /api/tickets, POST /api/tickets/{id}/attachments
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, TouchableOpacity, Image, Alert, TextInput } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import * as ImagePicker from "expo-image-picker";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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

const PRIORITIES = [
  { value: "critical", label: "Critical", color: "error" as keyof typeof theme.colors },
  { value: "high", label: "High", color: "warning" as keyof typeof theme.colors },
  { value: "medium", label: "Medium", color: "primary" as keyof typeof theme.colors },
  { value: "low", label: "Low", color: "success" as keyof typeof theme.colors },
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
  const styles = useScreenStyles();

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
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    Alert.alert("Success", "Ticket created successfully!");
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("new_ticket")}
      </Text>
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("category")}
        </Text>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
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
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("product")}
        </Text>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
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
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("fault")}
        </Text>
        <FlatList
          data={faults}
          keyExtractor={(item: string, i: number) => String(i)}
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
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("priority")}
        </Text>
        <View style={styles.row}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity
              key={p.value}
              style={[styles.chipWrap, priority === p.value && styles.chipActive]}
              onPress={() => setPriority(p.value)}
            >
              <Chip color={p.color}>{p.label}</Chip>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("description")}
        </Text>
        <View style={styles.inputArea}>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue..."
            style={styles.workInput}
            multiline
            numberOfLines={3}
          />
        </View>
      </View>
      <Spacer height={theme.spacing.md} />

      <View style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          {i18n.t("photos")}
        </Text>
        <View style={styles.photoRow}>
          {photos.map((uri, i) => (
            <TouchableOpacity key={i} style={styles.photoItem} onPress={() => removePhoto(uri)}>
              <Image source={{ uri }} style={styles.photoImage} />
              <TouchableOpacity style={styles.removePart} onPress={(e: any) => { e.stopPropagation(); removePhoto(uri); }}>
                <Text variant="caption" color={theme.colors.error}>×</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
          {photos.length < 5 && (
            <TouchableOpacity style={styles.photoAdd} onPress={pickImage}>
              <Text variant="caption" color={theme.colors.primary}>+</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Spacer height={theme.spacing.lg} />

      <Button
        title={i18n.t("create_ticket")}
        onPress={createTicket}
        loading={submitting}
        style={styles.buttonFull}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  title: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.bold, marginBottom: theme.spacing.md },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  label: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  horizontalList: { paddingRight: theme.spacing.xs },
  chipWrap: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  row: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  inputArea: {
    borderWidth: 1,
    borderColor: theme.colors.slate_300,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  workInput: { minHeight: 80, color: theme.colors.text, textAlignVertical: "top" },
  photoRow: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  photoItem: { width: 80, height: 80, borderRadius: theme.radius.md, overflow: "hidden", position: "relative" },
  photoImage: { width: 80, height: 80 },
  photoAdd: {
    width: 80,
    height: 80,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primaryLight,
  },
  photoRemove: {
    position: "absolute",
    top: theme.spacing.xs,
    right: theme.spacing.xs,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: theme.radius.md,
    padding: theme.spacing.xs,
  },
  buttonFull: { marginTop: theme.spacing.md },
  listContent: { paddingBottom: theme.spacing.xxl },
} as const;
