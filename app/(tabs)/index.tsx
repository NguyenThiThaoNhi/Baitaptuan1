import { Ionicons } from "@expo/vector-icons"; // thư viện icon
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Thanh header */}
      <View style={styles.header}>
        {/* Nút quay lại */}
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>

        {/* Icon chỉnh sửa */}
        <TouchableOpacity>
          <Ionicons name="create-outline" size={28} color="black" />
        </TouchableOpacity>
      </View>

      {/* Thông tin cá nhân */}
      <View style={styles.card}>
        <Image
          source={require("../../assets/images/avatar.png")} // ảnh trong thư mục assets
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Thị Thảo Nhi</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50, // đẩy xuống dưới status bar
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  card: {
    alignItems: "center",
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#f9f9f9",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
    marginHorizontal: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
