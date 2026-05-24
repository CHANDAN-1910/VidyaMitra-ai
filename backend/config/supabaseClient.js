// ======================================================
// SUPABASE CLIENT CONFIGURATION
// FILE: backend/config/supabaseClient.js
// ======================================================

const {
  createClient
} = require("@supabase/supabase-js");

// ======================================================
// LOAD ENV VARIABLES
// ======================================================

const supabaseUrl =
  process.env.SUPABASE_URL;

// IMPORTANT:
// ONLY USE SERVICE ROLE KEY
// IN BACKEND SERVER
const supabaseServiceRoleKey =
  process.env
    .SUPABASE_SERVICE_ROLE_KEY;

// ======================================================
// VALIDATE ENV VARIABLES
// ======================================================

if (
  !supabaseUrl ||
  !supabaseServiceRoleKey
) {

  console.error(
    "❌ Missing Supabase environment variables"
  );

  throw new Error(
    "SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing in .env"
  );

}

// ======================================================
// CREATE SUPABASE CLIENT
// ======================================================

const supabase =
  createClient(

    supabaseUrl,

    supabaseServiceRoleKey,

    {

      auth: {

        autoRefreshToken: false,

        persistSession: false

      }

    }

  );

// ======================================================
// CONNECTION TEST
// ======================================================

console.log(
  "🟢 Supabase client initialized successfully"
);

// ======================================================
// EXPORT CLIENT
// ======================================================

module.exports = supabase;