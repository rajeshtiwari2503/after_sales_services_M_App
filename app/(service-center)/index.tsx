import { View } from "react-native";
import { Button, Card } from "@/components";

export default function ServiceCenterDashboardScreen() {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Button title="View Tickets" onPress={() => {}} />
      </Card>
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16 },
  card: { marginBottom: 12 },
} as const;
