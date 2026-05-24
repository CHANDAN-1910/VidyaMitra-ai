const supabase =
  require(
    "../config/supabaseClient"
  );

// CREATE METRICS
exports.createMetrics =
  async (data) => {

    return await supabase

      .from("startup_metrics")

      .insert([data])

      .select();

};

// GET METRICS
exports.getMetrics =
  async () => {

    return await supabase

      .from("startup_metrics")

      .select("*")

      .order(
        "created_at",
        { ascending: false }
      );

};

// ADD REVENUE
exports.addRevenue =
  async (data) => {

    return await supabase

      .from("revenue_tracking")

      .insert([data])

      .select();

};

// GET REVENUE
exports.getRevenue =
  async () => {

    return await supabase

      .from("revenue_tracking")

      .select("*");

};

// CREATE INVESTOR UPDATE
exports.createUpdate =
  async (data) => {

    return await supabase

      .from("investor_updates")

      .insert([data])

      .select();

};

// GET INVESTOR UPDATES
exports.getUpdates =
  async () => {

    return await supabase

      .from("investor_updates")

      .select("*");

};