const supabase =
  require("../db/supabaseClient");

// CREATE EXAM
const createExam = async (data) => {

  const { data: result, error } =
    await supabase
      .from("exams")
      .insert([data])
      .select();

  if (error) throw error;

  return result;

};

// GET EXAMS
const getExams = async () => {

  const { data, error } =
    await supabase
      .from("exams")
      .select("*");

  if (error) throw error;

  return data;

};

module.exports = {
  createExam,
  getExams
};