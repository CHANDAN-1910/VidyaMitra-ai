import React from "react";
import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }) {

  return (
    <View>

      <Text>📚 VidyaMitra AI</Text>

      <Button
        title="📖 Syllabus"
        onPress={() => navigation.navigate("Syllabus")}
      />

      <Button
        title="🧠 Exam"
        onPress={() => navigation.navigate("Exam")}
      />

      <Button
        title="📦 Offline Mode"
        onPress={() => navigation.navigate("Offline")}
      />

    </View>
  );
}