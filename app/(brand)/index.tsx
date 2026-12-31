import { View } from "react-native";
import { Button, Card, Spacer } from "@/components";

export default function BrandDashboardScreen() {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Button title="Tickets" onPress={() => {}} />
        <Spacer height={12} />
        <Button title="Service Centers" variant="outline" onPress={() => {}} />
      </Card>
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16 },
  card: { marginBottom: 12 },
} as const;
