import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  RefreshControl,
  Animated,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

/* ===================== WEATHER MAP ===================== */
const weatherMap = {
  0: { label: "Cerah", emoji: "☀️" },
  1: { label: "Sebagian Cerah", emoji: "🌤️" },
  2: { label: "Berawan", emoji: "⛅" },
  3: { label: "Mendung", emoji: "☁️" },
  45: { label: "Berkabut", emoji: "🌫️" },
  61: { label: "Hujan Ringan", emoji: "🌦️" },
  63: { label: "Hujan", emoji: "🌧️" },
  65: { label: "Hujan Lebat", emoji: "⛈️" },
  71: { label: "Salju", emoji: "❄️" },
  95: { label: "Badai Petir", emoji: "🌩️" },
};

export default function App() {
  const [searchInput, setSearchInput] = useState("");
  const [weather, setWeather] = useState(null);

  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [multiCity, setMultiCity] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const [lastCity, setLastCity] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;

  /* ===================== STORAGE ===================== */
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const h = await AsyncStorage.getItem("history");
    const f = await AsyncStorage.getItem("favorites");

    if (h) setHistory(JSON.parse(h));
    if (f) setFavorites(JSON.parse(f));
  };

  const saveHistory = async (data) => {
    setHistory(data);
    await AsyncStorage.setItem("history", JSON.stringify(data));
  };

  const saveFavorites = async (data) => {
    setFavorites(data);
    await AsyncStorage.setItem("favorites", JSON.stringify(data));
  };

  /* ===================== DEBOUNCE ===================== */
  useEffect(() => {
    if (!searchInput.trim()) return;

    const t = setTimeout(() => {
      searchWeather(searchInput);
    }, 500);

    return () => clearTimeout(t);
  }, [searchInput]);

  /* ===================== SEARCH WEATHER ===================== */
  const searchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");

      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      );
      const geoData = await geo.json();

      if (!geoData.results) {
        setError("Kota tidak ditemukan");
        setLoading(false);
        return;
      }

      const loc = geoData.results[0];

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code,windspeed_10m,winddirection_10m,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      const data = await res.json();

      const result = {
        city: loc.name,
        country: loc.country,
        current: data.current,
        daily: data.daily,
      };

      setWeather(result);
      setLastCity(cityName);

      const updated = [cityName, ...history.filter((h) => h !== cityName)].slice(0, 5);
      saveHistory(updated);

      setMultiCity(updated.slice(0, 3).map((c) => ({ id: c, city: c })));

      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } catch (e) {
      setError("Gagal mengambil data cuaca");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== REFRESH FIX TOTAL ===================== */
  const refreshWeather = async () => {
    const cityToRefresh = weather?.city || lastCity;
    if (!cityToRefresh) return;

    console.log("Refresh ditekan");

    setRefreshing(true);
    setLoading(true);

    // 🔥 PAKSA UI HILANG BIAR KELIHATAN REFRESH
    setWeather(null);
    setError("");

    try {
      await new Promise((r) => setTimeout(r, 400));
      await searchWeather(cityToRefresh);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  /* ===================== FAVORITE ===================== */
  const addFavorite = () => {
    if (!weather) return;
    if (!favorites.includes(weather.city)) {
      saveFavorites([...favorites, weather.city]);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refreshWeather} />
      }
    >
      <View style={styles.card}>
        <Text style={styles.title}>🌦 Weather Finder</Text>

        <TextInput
          placeholder="Masukkan kota..."
          value={searchInput}
          onChangeText={setSearchInput}
          style={styles.input}
        />

        {loading && <ActivityIndicator size="large" color="#1976D2" />}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {!loading && !weather && !error && (
          <Text style={styles.empty}>Cari kota untuk melihat cuaca</Text>
        )}

        {weather && !loading && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.city}>
              📍 {weather.city}, {weather.country}
            </Text>

            <Text style={styles.temp}>
              🌡 {weather.current.temperature_2m}°C
            </Text>

            <Text style={styles.info}>
              {weatherMap[weather.current.weather_code]?.emoji}{" "}
              {weatherMap[weather.current.weather_code]?.label}
            </Text>

            <Text style={styles.info}>
              {weather.current.is_day ? "☀️ Siang" : "🌙 Malam"}
            </Text>

            <Text style={styles.info}>
              💨 {weather.current.windspeed_10m} km/h
            </Text>

            <Text style={styles.info}>
              🔺 {weather.daily.temperature_2m_max[0]}°C
            </Text>

            <Text style={styles.info}>
              🔻 {weather.daily.temperature_2m_min[0]}°C
            </Text>

            <TouchableOpacity
              style={styles.refreshBtn}
              onPress={refreshWeather}
              disabled={refreshing}
            >
              <Text style={styles.btnText}>
                {refreshing ? "🔄 Memuat..." : "🔄 Refresh"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.favBtn} onPress={addFavorite}>
              <Text style={styles.btnText}>⭐ Favorit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.refreshBtn, { backgroundColor: "#1976D2" }]}
              onPress={() => searchWeather(weather.city)}
            >
              <Text style={styles.btnText}>🔁 Cari Ulang</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

      {/* FAVORITES */}
      {favorites.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Favorit</Text>
          {favorites.map((f, i) => (
            <TouchableOpacity
              key={i}
              style={styles.item}
              onPress={() => setSearchInput(f)}
            >
              <Text>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* MULTI CITY */}
      {multiCity.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌍 Multi Kota</Text>
          <FlatList
            data={multiCity}
            scrollEnabled={false}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text>{item.city}</Text>
              </View>
            )}
          />
        </View>
      )}
    </ScrollView>
  );
}

/* ===================== STYLE ===================== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EAF2FF", padding: 15 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 20,
    marginTop: 40,
    elevation: 5,
  },

  title: { fontSize: 24, fontWeight: "bold", textAlign: "center" },

  input: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
  },

  city: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  temp: { fontSize: 40, fontWeight: "bold" },
  info: { fontSize: 16, marginTop: 5 },

  refreshBtn: {
    backgroundColor: "#43A047",
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
  },

  favBtn: {
    backgroundColor: "#F9A825",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  btnText: { color: "#fff", fontWeight: "bold" },

  section: {
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.4)",
    padding: 12,
    borderRadius: 15,
  },

  sectionTitle: { fontWeight: "bold", marginBottom: 10 },

  item: {
    backgroundColor: "#fff",
    padding: 10,
    marginTop: 8,
    borderRadius: 10,
  },

  error: { color: "red", marginTop: 10 },
  empty: { textAlign: "center", marginTop: 15 },
});