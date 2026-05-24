import AsyncStorage from "@react-native-async-storage/async-storage";

// SAVE DATA
export const saveData = async (key, value) => {
  await AsyncStorage.setItem(
    key,
    JSON.stringify(value)
  );
};

// GET DATA
export const getData = async (key) => {
  const data =
    await AsyncStorage.getItem(key);

  return data ? JSON.parse(data) : null;
};