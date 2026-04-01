import AsyncStorage from "@react-native-async-storage/async-storage";
import { registerRootComponent } from "expo";
import Constants from "expo-constants";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const getExpoHost = () => {
  const candidates = [
    Constants.expoConfig?.hostUri,
    Constants.manifest2?.extra?.expoGo?.debuggerHost,
    Constants.manifest?.debuggerHost
  ];

  const hostValue = candidates.find(Boolean) ?? "";
  const host = hostValue.split(":")[0];
  return host || "localhost";
};

const getApiBaseUrl = (port) => {
  const host = getExpoHost();
  return `http://${host}:${port}`;
};

const API_BASE_URL = getApiBaseUrl(4108);

function MainApp() {
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/seats`)
      .then((response) => response.json())
      .then((data) => setSeats(data))
      .catch(() => setSeats([]));
  }, []);

  const toggleSeat = (seat) => {
    if (seat.status === "booked") {
      return;
    }
    setSelectedSeats((currentSeats) =>
      currentSeats.includes(seat.label)
        ? currentSeats.filter((item) => item !== seat.label)
        : [...currentSeats, seat.label]
    );
  };

  const confirmSelection = async () => {
    await AsyncStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
    Alert.alert("Saved", "Seat selection stored in AsyncStorage");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Seat Selection</Text>
        <FlatList
          data={seats}
          numColumns={4}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => {
            const isBooked = item.status === "booked";
            const isSelected = selectedSeats.includes(item.label);
            return (
              <Pressable
                style={[styles.seat, isBooked && styles.bookedSeat, isSelected && styles.selectedSeat]}
                onPress={() => toggleSeat(item)}
              >
                <Text style={styles.seatText}>{item.label}</Text>
              </Pressable>
            );
          }}
        />
        <View style={styles.footer}>
          <Text style={styles.selectionText}>Selected: {selectedSeats.join(", ") || "None"}</Text>
          <Pressable style={styles.button} onPress={confirmSelection}>
            <Text style={styles.buttonText}>Confirm Selection</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  title: { fontSize: 28, fontWeight: "700", color: "#0f172a", padding: 20 },
  grid: { paddingHorizontal: 14, paddingBottom: 14 },
  seat: { flex: 1, minHeight: 64, margin: 6, borderRadius: 12, backgroundColor: "#cbd5e1", alignItems: "center", justifyContent: "center" },
  bookedSeat: { backgroundColor: "#f87171" },
  selectedSeat: { backgroundColor: "#22c55e" },
  seatText: { fontWeight: "700", color: "#0f172a" },
  footer: { paddingHorizontal: 20, paddingBottom: 24 },
  selectionText: { marginBottom: 12, color: "#334155" },
  button: { backgroundColor: "#0f172a", borderRadius: 14, padding: 16, alignItems: "center" },
  buttonText: { color: "#ffffff", fontWeight: "700" }
});

registerRootComponent(MainApp);

export default MainApp;
