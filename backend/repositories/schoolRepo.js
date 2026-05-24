const supabase =
  require("../db/supabaseClient");

const createSchool = async (data) => {

  const { data: result, error } =
    await supabase
      .from("schools")
      .insert([data])
      .select();

  if (error) throw error;

  return result;

};

module.exports = {
  createSchool
};