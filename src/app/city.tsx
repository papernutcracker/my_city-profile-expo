import { Link } from "expo-router";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { places } from "@/data/places";

export default function CityPage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={places}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>МОЄ МІСТО</Text>
              <Text style={styles.title}>Вінниця</Text>
            </View>

            <View style={styles.introCard}>
              <Image
                resizeMode="cover"
                style={styles.image}
                source={require("@/assets/images/vinnytsia.jpg")}
              />
              <View style={styles.description}>
                <Text style={styles.lead}>
                  Вінниця — сучасне місто в центральній частині України,
                  розташоване на березі Південного Бугу.
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Визначні місця</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Link
            href={{ pathname: "/place/[id]", params: { id: item.id } }}
            asChild
          >
            <Pressable
              style={({ pressed }) => [
                styles.placeCard,
                pressed && styles.placeCardPressed,
              ]}
            >
              <Image
                source={item.image}
                resizeMode="cover"
                style={styles.placeImage}
              />
              <View style={styles.placeText}>
                <Text style={styles.placeName}>{item.name}</Text>
                <Text style={styles.placeDescription}>{item.description}</Text>
              </View>
              <Text style={styles.placeArrow}>›</Text>
            </Pressable>
          </Link>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#edf3f8",
  },
  container: {
    padding: 20,
    paddingTop: 36,
    paddingBottom: 40,
  },
  hero: {
    marginBottom: 18,
  },
  eyebrow: {
    color: "#b8892b",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 4,
  },
  title: {
    fontSize: 42,
    lineHeight: 48,
    color: "#163b63",
    fontWeight: "800",
  },
  introCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    overflow: "hidden",
    shadowColor: "#1b3654",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 250,
  },
  description: {
    padding: 20,
  },
  lead: {
    fontSize: 17,
    lineHeight: 27,
    color: "#26394d",
  },
  sectionTitle: {
    color: "#163b63",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 24,
    marginBottom: 12,
  },
  placeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#1b3654",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  placeCardPressed: {
    opacity: 0.75,
  },
  placeImage: {
    width: 68,
    height: 68,
    borderRadius: 12,
    marginRight: 12,
  },
  placeText: {
    flex: 1,
  },
  placeName: {
    color: "#163b63",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 5,
  },
  placeDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: "#40566b",
  },
  placeArrow: {
    color: "#b8892b",
    fontSize: 30,
    marginLeft: 8,
  },
});
