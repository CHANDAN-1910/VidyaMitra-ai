const {
  createClient
} = require("@supabase/supabase-js");

// ======================
// ENV VARIABLES
// ======================

const supabaseUrl =
  process.env.SUPABASE_URL;

const supabaseKey =
  process.env.SUPABASE_KEY;

// ======================
// VALIDATION
// ======================

if (!supabaseUrl || !supabaseKey) {

  throw new Error(
    "Supabase environment variables are missing"
  );

}

// ======================
// CREATE CLIENT
// ======================

const supabase =
  createClient(
    supabaseUrl,
    supabaseKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  );

// ======================
// EXPORT
// ======================

module.exports = supabase;