const supabase =
  require("../config/supabaseClient");

/**
 * =====================================
 * INSERT DATA (GENERIC)
 * =====================================
 */
const insertData = async (
  table,
  payload
) => {

  const { data, error } =
    await supabase
      .from(table)
      .insert([payload])
      .select();

  if (error) {
    console.log(
      "❌ DB Insert Error:",
      error.message
    );
    return null;
  }

  return data;

};

/**
 * =====================================
 * GET ALL DATA
 * =====================================
 */
const getData = async (table) => {

  const { data, error } =
    await supabase
      .from(table)
      .select("*");

  if (error) {
    console.log(
      "❌ DB Fetch Error:",
      error.message
    );
    return null;
  }

  return data;

};

/**
 * =====================================
 * UPDATE DATA (BY MATCH CONDITION)
 * =====================================
 */
const updateData = async (
  table,
  match,
  payload
) => {

  const { data, error } =
    await supabase
      .from(table)
      .update(payload)
      .match(match)
      .select();

  if (error) {
    console.log(
      "❌ DB Update Error:",
      error.message
    );
    return null;
  }

  return data;

};

/**
 * =====================================
 * DELETE DATA (BY MATCH CONDITION)
 * =====================================
 */
const deleteData = async (
  table,
  match
) => {

  const { data, error } =
    await supabase
      .from(table)
      .delete()
      .match(match)
      .select();

  if (error) {
    console.log(
      "❌ DB Delete Error:",
      error.message
    );
    return null;
  }

  return data;

};

/**
 * =====================================
 * EXPORT ALL METHODS
 * =====================================
 */
module.exports = {
  insertData,
  getData,
  updateData,
  deleteData
};