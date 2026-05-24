const supabase =
  require("../config/supabaseClient");

// 🧠 AI USAGE LOGGER (SUPABASE)
async function logAIUsage({
  userId,
  feature,
  tokens,
  cost
}) {

  const { data, error } =
    await supabase
      .from("ai_usage")
      .insert([
        {
          user_id: userId,
          feature: feature,
          tokens: tokens,
          cost: cost
        }
      ]);

  if (error) {
    console.log(
      "AI Usage Log Error:",
      error.message
    );
    return false;
  }

  return true;
}

module.exports = logAIUsage;