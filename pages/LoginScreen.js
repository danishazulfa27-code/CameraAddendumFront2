import React, { useState, useContext } from "react";
import { View, TextInput, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const BASE_URL = "http://10.1.11.55:8081/api/user";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    console.log("--- Mencoba Login ---");
    console.log("NIM:", nim);
    console.log("Password:", password);

    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { nim, password },
        {
          headers: {
            authcode: "astratech@123",
          },
        }
      );

      console.log("Respon Server:", res.data);

      if (res.data.code === 200 && res.data.data) {
        console.log("Login Berhasil! Data user disimpan.");
        login(res.data.data);
      } else {
        console.log("Login Gagal:", res.data.message);
        Alert.alert("Login Gagal", res.data.message || "Username/Password salah");
      }
    } catch (err) {
      console.error("Error Detail:", err);
      
      if (err.response) {
        console.log("Error Response Data:", err.response.data);
        console.log("Error Status:", err.response.status);
      } else if (err.request) {
        console.log("Tidak ada respon dari server. Cek IP & Backend!");
      }

      Alert.alert("Error", "Tidak bisa konek ke server. Cek console log!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Presensi App</Text>
      
      <View style={styles.card}>
        <TextInput
          placeholder="Masukkan NIM"
          value={nim}
          onChangeText={setNim}
          style={styles.input}
        />
        <TextInput
          placeholder="Masukkan Password"
          value={password}
          secureTextEntry
          onChangeText={setPassword}
          style={styles.input}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f9", 
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc", 
  },
  input: {
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#0056b3", 
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});