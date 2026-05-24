const supabase =
  require(
    "../config/supabaseClient"
  );

// CREATE ORGANIZATION
exports.createOrganization =
  async (data) => {

    return await supabase

      .from("organizations")

      .insert([data])

      .select();

};

// GET ORGANIZATIONS
exports.getOrganizations =
  async () => {

    return await supabase

      .from("organizations")

      .select("*");

};

// ADD TEACHER
exports.addTeacher =
  async (data) => {

    return await supabase

      .from(
        "organization_teachers"
      )

      .insert([data])

      .select();

};

// ADD STUDENT
exports.addStudent =
  async (data) => {

    return await supabase

      .from(
        "organization_students"
      )

      .insert([data])

      .select();

};

// ADD SUBSCRIPTION
exports.addSubscription =
  async (data) => {

    return await supabase

      .from(
        "enterprise_subscriptions"
      )

      .insert([data])

      .select();

};

// GET SUBSCRIPTIONS
exports.getSubscriptions =
  async () => {

    return await supabase

      .from(
        "enterprise_subscriptions"
      )

      .select("*");

};