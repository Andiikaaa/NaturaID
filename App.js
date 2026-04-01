import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Search, Heart, MapPin, Star } from "lucide-react-native";

/* ================= DATA ================= */
const wisata = [
  {
    id: 1,
    nama: "Raja Ampat",
    lokasi: "Papua",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkFzHNWWHxZwgTgvwMJdsVqYEku9MddApXjQ&s",
  },
  {
    id: 2,
    nama: "Gunung Bromo",
    lokasi: "Jawa Timur",
    gambar: "https://infobanknews.com/wp-content/uploads/2025/03/A80E9052-E8FE-4B93-A050-D5F8FB191617.jpeg",
  },
  {
    id: 3,
    nama: "Danau Toba",
    lokasi: "Sumatera Utara",
    gambar: "https://regalsprings.co.id/wp-content/uploads/2023/05/Danau-Toba.png",
  },
  {
    id: 4,
    nama: "Labuan Bajo",
    lokasi: "NTT",
    gambar: "https://travelgo.id/wp-content/uploads/2025/08/liburan-murah-labuan-bajo.jpg",
  },
  {
    id: 5,
    nama: "Pantai Kuta",
    lokasi: "Bali",
    gambar: "https://destinasindo.com/wp-content/uploads/2025/10/kuta-beach-POI.jpg",
  },
  {
    id: 6,
    nama: "Kawah Ijen",
    lokasi: "Banyuwangi",
    gambar: "https://cdn-jpr.jawapos.com/images/31/2025/10/23/blue-fire-3038805206.jpg",
  },
];

/* ================= CARD ================= */
function WisataCard({ item }) {

  const handleClick = () => {
    console.log("Dipilih:", item.nama);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleClick}>
      <Image source={{ uri: item.gambar }} style={styles.image} />
      <View style={styles.overlay} />

      <TouchableOpacity style={styles.favorite}>
        <Heart size={16} color="white" />
      </TouchableOpacity>

      <View style={styles.rating}>
        <Star size={12} color="#FFD700" />
        <Text style={styles.ratingText}>4.8</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{item.nama}</Text>
        <View style={styles.locationRow}>
          <MapPin size={14} color="white" />
          <Text style={styles.location}>{item.lokasi}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* ================= APP ================= */
function MainApp() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HERO */}
        <ImageBackground
          source={{ uri: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" }}
          style={[styles.hero, { paddingTop: insets.top }]}
        >
          <View style={styles.overlayHero}>
            <Text style={styles.heroTitle}>🌿 NaturaID</Text>
            <Text style={styles.heroSubtitle}>Explore Indonesian Nature</Text>
          </View>
        </ImageBackground>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Search size={18} color="#999" />
          <Text style={styles.searchText}>Cari destinasi...</Text>
        </View>

        {/* CATEGORY */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {["Gunung", "Pantai", "Danau", "Hutan", "Air Terjun"].map((cat, i) => (
            <View key={i} style={styles.category}>
              <Text>{cat}</Text>
            </View>
          ))}
        </ScrollView>

        {/* POPULER */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Populer</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {wisata.map((item) => (
              <View key={item.id} style={{ width: 180 }}>
                <WisataCard item={item} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* TRENDING */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📈 Trending</Text>
          {wisata.slice(0, 3).map((item) => (
            <WisataCard key={item.id} item={item} />
          ))}
        </View>

        {/* DISKON BANNER (UPGRADE) */}
        <TouchableOpacity style={styles.discountBanner}>
          <View>
            <Text style={styles.discountTitle}>🎉 Promo Spesial!</Text>
            <Text style={styles.discountText}>
              Diskon tiket wisata hingga 30%
            </Text>
            <Text style={styles.discountBtn}>Lihat Sekarang →</Text>
          </View>
        </TouchableOpacity>

        {/* REKOMENDASI */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌿 Rekomendasi</Text>
          {wisata.map((item) => (
            <WisataCard key={item.id} item={item} />
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

/* ================= WRAPPER ================= */
export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAFAFA" },

  hero: {
    height: Platform.OS === "ios" ? 320 : 300,
    justifyContent: "flex-end",
  },

  overlayHero: {
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 20,
    paddingBottom: 45,
  },

  heroTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  heroSubtitle: {
    color: "white",
    marginTop: 6,
  },

  searchBox: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: -25,
    borderRadius: 20,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    elevation: 10,
  },

  searchText: {
    marginLeft: 10,
    color: "#999",
  },

  category: {
    backgroundColor: "#E8F5E9",
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 20,
    marginTop: 15,
    borderRadius: 25,
  },

  section: {
    marginTop: 25,
  },

  sectionTitle: {
    marginHorizontal: 20,
    marginBottom: 12,
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#000",
  },

  image: {
    height: 200,
    width: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  content: {
    position: "absolute",
    bottom: 15,
    left: 15,
  },

  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  location: {
    color: "#eee",
    marginLeft: 5,
    fontSize: 12,
  },

  favorite: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 20,
  },

  rating: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  ratingText: {
    color: "white",
    marginLeft: 4,
    fontSize: 12,
  },

  /* DISCOUNT */
  discountBanner: {
    margin: 20,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#1B5E20",
  },

  discountTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  discountText: {
    color: "white",
    marginTop: 5,
  },

  discountBtn: {
    color: "#A5D6A7",
    marginTop: 10,
    fontWeight: "bold",
  },
});