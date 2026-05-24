const twilio = require("twilio");

// Initialize Twilio Client
const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

/**
 * 📱 Send WhatsApp message via Twilio
 * @param {string} to - Phone number with country code (e.g. +919876543210)
 * @param {string} message - Message to send
 */
const sendWhatsApp = async (to, message) => {

  try {

    // Basic validation
    if (!to || !message) {
      throw new Error("Phone number and message are required");
    }

    // Send WhatsApp message
    const response = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER, 
      to: `whatsapp:${to}`,
      body: message
    });

    console.log("✅ WhatsApp message sent successfully");
    console.log("Message SID:", response.sid);

    return {
      success: true,
      sid: response.sid
    };

  } catch (error) {

    console.error("❌ WhatsApp Error:", error.message);

    return {
      success: false,
      error: error.message
    };

  }
};

module.exports = sendWhatsApp;