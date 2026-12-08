import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>МОБІЛЬНИЙ ПРОЄКТ</Text>
          <Text style={styles.title}>Ласкаво просимо</Text>
          <Text style={styles.subtitle}>
            Дізнайтеся більше про моє місто та мене.
          </Text>
        </View>

        <View style={styles.navigation}>
          <Link href="/city" asChild>
            <Pressable style={styles.card}>
              <Text style={styles.icon}>🏙️</Text>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Моє місто</Text>
                <Text style={styles.cardDescription}>
                  Визначні місця Вінниці
                </Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </Link>

          <Link href="/about" asChild>
            <Pressable style={styles.card}>
              <Text style={styles.icon}>👋</Text>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>Про мене</Text>
                <Text style={styles.cardDescription}>
                  Інтереси, хобі та навички
                </Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </Link>

          <Link href="/images" asChild>
            <Pressable style={styles.secondaryCard}>
              <Text style={styles.secondaryText}>Мої картинки</Text>
              <Text style={styles.secondaryArrow}>›</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#edf3f8",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 36,
  },
  hero: {
    marginBottom: 28,
  },
  eyebrow: {
    color: "#b8892b",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 6,
  },
  title: {
    color: "#163b63",
    fontSize: 42,
    lineHeight: 48,
    fontWeight: "800",
  },
  subtitle: {
    color: "#40566b",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
  },
  navigation: {
    gap: 14,
  },
  card: {
    minHeight: 92,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#1b3654",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  icon: {
    width: 52,
    fontSize: 28,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    color: "#163b63",
    fontSize: 20,
    fontWeight: "800",
  },
  cardDescription: {
    color: "#40566b",
    fontSize: 14,
    marginTop: 4,
  },
  arrow: {
    color: "#b8892b",
    fontSize: 34,
  },
  secondaryCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d4e0e9",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  secondaryText: {
    color: "#163b63",
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryArrow: {
    color: "#b8892b",
    fontSize: 24,
  },
});