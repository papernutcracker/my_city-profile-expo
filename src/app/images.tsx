import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ImagesPage() {
  return (
    <SafeAreaView style={{ flex: 1}}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Мої Картинки</Text>
        <View style={styles.images}>
          <Image resizeMode="cover" style={styles.image} source={require("@/assets/images/icon.png")} />
          <Image resizeMode="cover" style={styles.image} source={{ uri: "https://mamp.one/wp-content/uploads/2024/09/image-resources2.jpg" }} />
          <Image resizeMode="cover" style={styles.image} source={{ uri: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=240&q=80" }} />
        <Image resizeMode="cover" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdHVvt5Y8f5Ll0g_3UiFcQfvw2Ulaf2nSpyEMJuz2G5w&s=10" }} />
        <Image resizeMode="cover" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvy4x6vFkTiVC7T4eusm86bdf7dx1TFeOnrjRJtgN61w&s=10" }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    color: "blue"
  },
  images: {
    padding: 8,
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap"
  },

  image: {
    backgroundColor: "red",
    width: 120,
    height: 80,
  }
})