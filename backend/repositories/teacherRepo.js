const supabase =
  require("../db/supabaseClient");

const createTeacher = async (data) => {

  const { data: result, error } =
    await supabase
      .from("teachers")
      .insert([data])
      .select();

  if (error) throw error;

  return result;

};

module.exports = {
  createTeacher
};