import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { generateExam } from "../services/api";

export default function ExamScreen() {

  const [exam, setExam] =
    useState(null);

  const createExam = async () => {

    const res =
      await generateExam({
        className: "class6",
        subject: "maths",
        topic: "Whole Numbers"
      });

    setExam(res.data.exam);

  };

  return (
    <View>

      <Text>🧠 AI Exam</Text>

      <Button
        title="Generate Exam"
        onPress={createExam}
      />

      {exam && (
        <Text>
          {JSON.stringify(exam)}
        </Text>
      )}

    </View>
  );
}