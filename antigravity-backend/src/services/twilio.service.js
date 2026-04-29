const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

exports.sendEmergencySMS = async (to, message) => {
  try {
    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });
    return response;
  } catch (error) {
    console.error('Twilio SMS Error:', error);
    throw error;
  }
};

exports.makeEmergencyCall = async (to, twiml) => {
  try {
    const response = await client.calls.create({
      twiml: twiml,
      to: to,
      from: process.env.TWILIO_PHONE_NUMBER
    });
    return response;
  } catch (error) {
    console.error('Twilio Call Error:', error);
    throw error;
  }
};
