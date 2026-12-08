import { Link, useLocalSearchParams } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { places } from "@/data/places";

export default function PlacePage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = places.find((item) => item.id === id);

  if (!place) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Місце не знайдено</Text>
          <Link href="/city" asChild>
            <Pressable style={styles.backButton}>
              <Text style={styles.backButtonText}>Повернутися до міста</Text>
            </Pressable>
          </Link>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Link href="/city" asChild>
          <Pressable style={styles.backButton}>
            <Text style={styles.backButtonText}>‹ Назад до списку</Text>
          </Pressable>
        </Link>

        <View style={styles.card}>
          <Image
            source={place.image}
            resizeMode="cover"
            style={styles.image}
          />
          <Text style={styles.title}>{place.name}</Text>
          <View style={styles.divider} />
          <Text style={styles.description}>{place.description}</Text>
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
    padding: 20,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  backButtonText: {
    color: "#163b63",
    fontSize: 16,
    fontWeight: "700",
  },
  card: {
    alignItems: "stretch",
    backgroundColor: "#ffffff",
    borderRadius: 22,
    overflow: "hidden",
    paddingBottom: 24,
    shadowColor: "#1b3654",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 220,
  },
  title: {
    color: "#163b63",
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    textAlign: "center",
    paddingHorizontal: 20,
    marginTop: 18,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#dde7ef",
    marginVertical: 20,
  },
  description: {
    color: "#40566b",
    fontSize: 17,
    lineHeight: 26,
    paddingHorizontal: 20,
  },
});
