const supabase =
  require("../db/supabaseClient");

const createUser = async (data) => {

  const { data: result, error } =
    await supabase
      .from("users")
      .insert([data])
      .select();

  if (error) throw error;

  return result;

};

const getUser = async (email) => {

  const { data, error } =
    await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

  if (error) throw error;

  return data;

};

module.exports = {
  createUser,
  getUser
};