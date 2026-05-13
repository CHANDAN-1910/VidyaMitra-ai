const stripe = require("../services/stripeService");

// =========================
// CREATE CHECKOUT SESSION
// =========================
exports.createCheckout = async (req, res) => {

  try {

    // =========================
    // SAFETY CHECK (IMPORTANT)
    // =========================
    if (!process.env.CLIENT_URL) {
      return res.status(500).json({
        success: false,
        message: "CLIENT_URL not defined in .env"
      });
    }

    if (!stripe) {
      return res.status(500).json({
        success: false,
        message: "Stripe not initialized"
      });
    }

    // =========================
    // CREATE STRIPE SESSION
    // =========================
    const session = await stripe.checkout.sessions.create({

      payment_method_types: ["card"],

      mode: "subscription",

      line_items: [
        {
          price_data: {
            currency: "inr",

            product_data: {
              name: "VidyaMitra AI Premium"
            },

            unit_amount: 19900 // ₹199
          },
          quantity: 1
        }
      ],

      success_url: `${process.env.CLIENT_URL}/success`,

      cancel_url: `${process.env.CLIENT_URL}/cancel`
    });

    // =========================
    // SUCCESS RESPONSE (NO console.log)
    // =========================
    return res.status(200).json({
      success: true,
      url: session.url
    });

  } catch (error) {

    // =========================
    // ERROR HANDLING (PRODUCTION SAFE)
    // =========================

    return res.status(500).json({
      success: false,
      message: "Payment failed",

      // DO NOT expose full error in production
      error: process.env.NODE_ENV === "development"
        ? error.message
        : "Internal Server Error"
    });
  }
};