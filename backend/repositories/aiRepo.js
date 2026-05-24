const supabase =
  require("../db/supabaseClient");

const saveAIUsage = async (data) => {

  const { data: result, error } =
    await supabase
      .from("ai_usage")
      .insert([data])
      .select();

  if (error) throw error;

  return result;

};

module.exports = {
  saveAIUsage
};