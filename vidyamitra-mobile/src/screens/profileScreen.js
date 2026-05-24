import React from "react";

import {
  View,
  Text,
  Button
} from "react-native";

import { removeToken }
from "../utils/storage";

export default function ProfileScreen() {

  const logout = async () => {

    await removeToken();

    console.log("Logged out");

  };

  return (

    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}
    >

      <Text>
        Profile Screen
      </Text>

      <Button
        title="Logout"
        onPress={logout}
      />

    </View>

  );
}