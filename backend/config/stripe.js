const Stripe = require("stripe");

let stripe = null;

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn("⚠️ Stripe disabled: missing STRIPE_SECRET_KEY");
} else {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-06-20",
  });
}

module.exports = stripe;