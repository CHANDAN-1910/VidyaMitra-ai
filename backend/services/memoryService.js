const StudentMemory =
  require("../models/StudentMemory");

// ======================================================
// 🧠 CREATE OR UPDATE STUDENT MEMORY
// ======================================================
const updateMemory = async (userId, data) => {
  try {
    let memory = await StudentMemory.findOne({ userId });

    // If no memory exists, create new
    if (!memory) {
      memory = new StudentMemory({ userId });
    }

    // ======================================================
    // 📊 UPDATE PROGRESS
    // ======================================================
    if (data.progress !== undefined) {
      memory.progress = data.progress;
    }

    // ======================================================
    // 📚 ADD WEAK TOPIC (avoid duplicates)
    // ======================================================
    if (data.weakTopic) {
      if (!memory.weakTopics.includes(data.weakTopic)) {
        memory.weakTopics.push(data.weakTopic);
      }
    }

    // ======================================================
    // 💪 ADD STRONG TOPIC (avoid duplicates)
    // ======================================================
    if (data.strongTopic) {
      if (!memory.strongTopics.includes(data.strongTopic)) {
        memory.strongTopics.push(data.strongTopic);
      }
    }

    // ======================================================
    // 📝 ADD EXAM HISTORY
    // ======================================================
    if (data.exam) {
      memory.pastExams.push({
        topic: data.exam.topic,
        score: data.exam.score,
        date: data.exam.date || new Date()
      });
    }

    // ======================================================
    // ⚡ UPDATE LEARNING SPEED
    // ======================================================
    if (data.learningSpeed) {
      memory.learningSpeed = data.learningSpeed;
    }

    await memory.save();
    return memory;

  } catch (error) {
    console.error("❌ updateMemory error:", error);
    throw error;
  }
};

// ======================================================
// 📥 GET STUDENT MEMORY (SAFE)
// ======================================================
const getMemory = async (userId) => {
  try {
    const memory =
      await StudentMemory.findOne({ userId });

    return memory || null;

  } catch (error) {
    console.error("❌ getMemory error:", error);
    return null;
  }
};

// ======================================================
// 🧠 FORMAT MEMORY FOR AI CONTEXT
// (USED BY TEACHER AGENT)
// ======================================================
const getMemoryContext = async (userId) => {
  try {
    const memory =
      await StudentMemory.findOne({ userId });

    if (!memory) {
      return `
STUDENT MEMORY:
- New student
- No previous learning history available
      `.trim();
    }

    const recentExams =
      memory.pastExams
        .slice(-5)
        .map(
          (e) =>
            `- ${e.topic}: ${e.score}% (${new Date(e.date).toDateString()})`
        )
        .join("\n") || "None";

    return `
STUDENT MEMORY:

Progress: ${memory.progress}%

Learning Speed: ${memory.learningSpeed}

Weak Topics: ${
      memory.weakTopics.length
        ? memory.weakTopics.join(", ")
        : "None"
    }

Strong Topics: ${
      memory.strongTopics.length
        ? memory.strongTopics.join(", ")
        : "None"
    }

Recent Exams:
${recentExams}
    `.trim();

  } catch (error) {
    console.error("❌ getMemoryContext error:", error);
    return "Student memory unavailable.";
  }
};

// ======================================================
// EXPORTS
// ======================================================
module.exports = {
  updateMemory,
  getMemory,
  getMemoryContext
};