const supabase =
  require(
    "../config/supabaseClient"
  );

// CREATE COUNTRY
exports.createCountry =
  async (data) => {

    return await supabase

      .from("countries")

      .insert([data])

      .select();

};

// GET COUNTRIES
exports.getCountries =
  async () => {

    return await supabase

      .from("countries")

      .select("*");

};

// CREATE CURRICULUM
exports.createCurriculum =
  async (data) => {

    return await supabase

      .from("curriculums")

      .insert([data])

      .select();

};

// GET CURRICULUMS
exports.getCurriculums =
  async () => {

    return await supabase

      .from("curriculums")

      .select("*");

};

// ADD SUBSCRIPTION
exports.addSubscription =
  async (data) => {

    return await supabase

      .from("global_subscriptions")

      .insert([data])

      .select();

};

// GET ANALYTICS
exports.getAnalytics =
  async () => {

    return await supabase

      .from("global_analytics")

      .select("*");

};