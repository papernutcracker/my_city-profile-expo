import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const technologies = [
  { id: "1", name: "JavaScript" },
  { id: "2", name: "TypeScript" },
  { id: "3", name: "TSX" },
  { id: "4", name: "React Native" },
];

export default function AboutPage() {
  const [isLiked, setIsLiked] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.decorativeOrbOne} />
        <View style={styles.decorativeOrbTwo} />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.profileCard}>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>
                Відкрита до навчання та проєктів
              </Text>
            </View>

            <View style={styles.profileHeader}>
              <View style={styles.avatarRing}>
                <Image
                  style={styles.avatar}
                  resizeMode="cover"
                  source={require("@/assets/images/diana-profile.jpg")}
                />
              </View>

              <View style={styles.profileText}>
                <Text style={styles.title}>Діана Присяжнюк</Text>
                <Text style={styles.subtitle}>
                  Frontend розробниця-початківець
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.about}>
              <Text style={styles.sectionLabel}>ПРО МЕНЕ</Text>
              <Text style={styles.description}>
                Створюю сучасні та зручні інтерфейси. Вивчаю JavaScript,
                TypeScript і React Native, перетворюючи ідеї на практичні
                цифрові рішення.
              </Text>
            </View>

            <View style={styles.tagsSection}>
              <Text style={styles.sectionLabel}>МОЇ ТЕХНОЛОГІЇ</Text>
              <View style={styles.tags}>
                {technologies.map((technology, index) => (
                  <View
                    key={technology.id}
                    style={[
                      styles.tag,
                      index % 2 === 0 ? styles.tagPrimary : styles.tagAccent,
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        index % 2 === 0
                          ? styles.tagTextPrimary
                          : styles.tagTextAccent,
                      ]}
                    >
                      {technology.name}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.buttons}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIsLiked((current) => !current)}
                style={({ pressed }) => [
                  styles.actionButton,
                  styles.likeButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Text style={styles.actionButtonText}>
                  {isLiked ? "♥ Вподобано" : "♡ Вподобати"}
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  Alert.alert(
                    "Зв’язатися з Діаною",
                    "Напишіть: papernutcracker@gmail.com",
                  )
                }
                style={({ pressed }) => [
                  styles.actionButton,
                  styles.contactButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Text style={styles.actionButtonText}>Зв’язатися зі мною</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setShowGreeting((current) => !current)}
                style={({ pressed }) => [
                  styles.actionButton,
                  styles.greetingButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Text style={styles.greetingButtonText}>
                  {showGreeting ? "Сховати привітання" : "Показати привітання"}
                </Text>
              </Pressable>
              {showGreeting && (
                <View style={styles.greetingBox}>
                  <Text style={styles.greeting}>
                  Привіт! Дякую за відвідування мого профілю.
                  </Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f1efff",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7f6ff",
  },
  decorativeOrbOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#ddd6fe",
    top: -95,
    right: -75,
  },
  decorativeOrbTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#fde2f2",
    bottom: -80,
    left: -65,
  },
  scrollView: {
    width: "100%",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  profileCard: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 420,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#ebe8f8",
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: "#4c4191",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#f4f1ff",
    borderRadius: 20,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#34c759",
    marginRight: 7,
  },
  statusText: {
    color: "#716b92",
    fontSize: 12,
    fontWeight: "600",
  },
  profileHeader: {
    width: "100%",
    alignItems: "center",
  },
  avatarRing: {
    width: 104,
    height: 104,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#ede9fe",
    borderRadius: 52,
    borderWidth: 6,
    marginBottom: 14,
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    overflow: "hidden",
    backgroundColor: "#7667ed",
  },
  profileText: {
    alignItems: "center",
  },
  title: {
    color: "#25223a",
    fontSize: 27,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#7b75a1",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#efedf7",
    marginVertical: 20,
  },
  about: {
    width: "100%",
    backgroundColor: "#faf9ff",
    borderColor: "#eeebfa",
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
  },
  sectionLabel: {
    alignSelf: "flex-start",
    color: "#9a94b7",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  description: {
    width: "100%",
    color: "#514d68",
    fontSize: 14,
    lineHeight: 21,
  },
  tagsSection: {
    width: "100%",
    marginBottom: 18,
  },
  tags: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  tagPrimary: {
    backgroundColor: "#eeeafd",
  },
  tagAccent: {
    backgroundColor: "#fdeaf4",
  },
  tagText: {
    fontSize: 13,
    fontWeight: "600",
  },
  tagTextPrimary: {
    color: "#6553b8",
  },
  tagTextAccent: {
    color: "#b64d82",
  },
  buttons: {
    width: "100%",
    gap: 12,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  likeButton: {
    backgroundColor: "#563769",
    shadowColor: "#76548b",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  contactButton: {
    backgroundColor: "#7667ed",
    shadowColor: "#7667ed",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 5,
  },
  greetingButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#dcd7fa",
  },
  actionButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  greetingButtonText: {
    color: "#6553b8",
    fontSize: 16,
    fontWeight: "700",
  },
  pressedButton: {
    opacity: 0.75,
  },
  greetingBox: {
    alignItems: "center",
    backgroundColor: "#f4f1ff",
    borderColor: "#ddd7fb",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  greeting: {
    width: "100%",
    color: "#6553b8",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 21,
  },
});
