import React from "react";
import { View, Text, Button } from "react-native";
import { saveData, getData } from "../storage/localStorage";

export default function OfflineScreen() {

  const saveOffline = async () => {

    await saveData("chapters", [
      { title: "Whole Numbers" }
    ]);

  };

  const loadOffline = async () => {

    const data =
      await getData("chapters");

    console.log(data);

  };

  return (
    <View>

      <Text>📦 Offline Mode</Text>

      <Button
        title="Save Offline"
        onPress={saveOffline}
      />

      <Button
        title="Load Offline"
        onPress={loadOffline}
      />

    </View>
  );
}