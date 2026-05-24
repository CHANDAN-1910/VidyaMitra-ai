import AsyncStorage
from "@react-native-async-storage/async-storage";

// SAVE TOKEN
export const saveToken =
  async (token) => {

    try {

      await AsyncStorage.setItem(
        "token",
        token
      );

    } catch (error) {

      console.log(
        "Error saving token",
        error
      );

    }

};

// GET TOKEN
export const getToken =
  async () => {

    try {

      return await AsyncStorage.getItem(
        "token"
      );

    } catch (error) {

      console.log(
        "Error getting token",
        error
      );

    }

};

// REMOVE TOKEN
export const removeToken =
  async () => {

    try {

      await AsyncStorage.removeItem(
        "token"
      );

    } catch (error) {

      console.log(
        "Error removing token",
        error
      );

    }

};