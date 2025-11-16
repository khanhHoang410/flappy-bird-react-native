import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ScoreText = ({ value }) => {
  return (
    <View style={styles.container}>
      {/* 4 lớp bóng đen tạo outline */}
      <Text style={[styles.score, styles.outline, { left: -3, top: -3 }]}>{value}</Text>
      <Text style={[styles.score, styles.outline, { left: 3, top: -3 }]}>{value}</Text>
      <Text style={[styles.score, styles.outline, { left: -3, top: 3 }]}>{value}</Text>
      <Text style={[styles.score, styles.outline, { left: 3, top: 3 }]}>{value}</Text>

      {/* lớp chữ chính */}
      <Text style={styles.score}>{value}</Text>
    </View>
  );
};

export default ScoreText;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 50,
    left: "50%",
    transform: [{ translateX: -20 }],
    zIndex: 999,      // THÊM DÒNG NÀY

  },
  score: {
    position: "absolute",
    fontSize: 50,
    fontWeight: "bold",
    color: "white",
    zIndex: 999,      // THÊM DÒNG NÀY

  },
  outline: {
    color: "black",
    zIndex: 999,      // THÊM DÒNG NÀY

  },
});
