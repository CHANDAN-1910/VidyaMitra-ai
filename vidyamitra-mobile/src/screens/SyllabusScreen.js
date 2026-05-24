import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { getChapters } from "../services/api";

export default function SyllabusScreen() {

  const [chapters, setChapters] =
    useState([]);

  useEffect(() => {

    getChapters("class6", "maths")
      .then(res => {
        setChapters(res.data.data);
      });

  }, []);

  return (
    <View>

      <Text>📘 AP Syllabus</Text>

      {chapters.map((c, i) => (
        <View key={i}>
          <Text>{c.title}</Text>
        </View>
      ))}

    </View>
  );
}