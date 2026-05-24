const supabase =
  require(
    "../config/supabaseClient"
  );

// CREATE STATE
exports.createState =
  async (data) => {

    return await supabase

      .from("states")

      .insert([data])

      .select();

};

// GET STATES
exports.getStates =
  async () => {

    return await supabase

      .from("states")

      .select("*");

};

// CREATE SUBJECT
exports.createSubject =
  async (data) => {

    return await supabase

      .from("subjects")

      .insert([data])

      .select();

};

// CREATE CHAPTER
exports.createChapter =
  async (data) => {

    return await supabase

      .from("chapters")

      .insert([data])

      .select();

};