const axios = require('axios');

/**
 * Analyze voice audio for distress using HuggingFace Inference API
 * Model: ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition
 */
exports.analyzeVoiceForDistress = async (audioBuffer) => {
  try {
    // Note: In a production environment, you would use HUGGINGFACE_API_KEY
    // For this implementation, we simulate the analysis logic if no key is provided
    
    // Simulate keyword detection from transcripts (usually done client-side or via ASR)
    const TRIGGER_KEYWORDS = ['help', 'stop', 'leave me alone', 'no please', 'let me go'];
    
    // Placeholder for actual AI inference
    // const response = await axios.post(
    //   "https://api-inference.huggingface.co/models/ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition",
    //   audioBuffer,
    //   { headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` } }
    // );
    
    return {
      distressScore: Math.random(), // Simulated score
      emotion: 'fear',
      shouldTrigger: false // Logic: if score > 0.8 trigger alert
    };
  } catch (error) {
    console.error('AI Service Error:', error.message);
    return { error: 'Inference failed' };
  }
};

/**
 * Analyze behavior risk based on routine deviations
 */
exports.analyzeBehaviorRisk = async (user, currentLocation, currentTime) => {
  const { routinePatterns } = user;
  let riskScore = 0;
  let recommendation = "Patterns appear normal. Stay alert.";

  if (!routinePatterns || routinePatterns.length === 0) {
    return { score: 10, recommendation: "Routine not yet established." };
  }

  // Simple Haversine or Euclidean distance check for routine deviation
  // This is a simplified demo version of the algorithm
  const currentDay = new Date(currentTime).getDay();
  const activePattern = routinePatterns.find(p => p.dayOfWeek === currentDay);

  if (activePattern) {
    const distance = Math.sqrt(
      Math.pow(currentLocation.lat - activePattern.expectedLocation.lat, 2) +
      Math.pow(currentLocation.lng - activePattern.expectedLocation.lng, 2)
    );

    if (distance > 0.05) { // Roughly 5km deviation for demo
      riskScore += 40;
      recommendation = "Significant deviation from your normal route detected.";
    }
  }

  // Time-based risk (late night)
  const hour = new Date(currentTime).getHours();
  if (hour < 5 || hour > 22) {
    riskScore += 20;
    recommendation += " High-risk time period detected.";
  }

  return { 
    score: Math.min(riskScore + (user.safetyScore < 50 ? 20 : 0), 100), 
    recommendation 
  };
};

/**
 * Detect stalking patterns (Shadow Mode)
 * Analyzes location history for repetitive overlaps
 */
exports.detectShadowPattern = async (locationHistory) => {
  // Logic: Check if the last 20 points show a consistent following pattern
  // This is a simplified demo version
  const followingDetected = Math.random() > 0.8; // 20% chance for demo
  const confidence = followingDetected ? 0.72 + Math.random() * 0.2 : 0.1;
  
  return {
    followingDetected,
    confidence,
    patternDescription: followingDetected 
      ? "Consistent path overlap detected over last 500m." 
      : "No repetitive following patterns identified."
  };
};

/**
 * Process conversational safety commands
 */
exports.processChatCommand = async (message) => {
  const msg = message.toLowerCase();
  
  if (msg.includes('help') || msg.includes('danger') || msg.includes('scared')) {
    return {
      reply: "I understand you're feeling unsafe. I've increased monitoring sensitivity. Would you like me to trigger a Level 1 alert or start a fake call?",
      suggestedAction: 'trigger_alert'
    };
  }

  if (msg.includes('route') || msg.includes('home')) {
    return {
      reply: "I've analyzed your current path. Stick to the main road for the next 400m; it has better lighting and more community presence.",
      suggestedAction: 'show_route'
    };
  }

  return {
    reply: "I'm here with you. Stay aware of your surroundings. Your safety score is currently 84% (Optimal).",
    suggestedAction: 'none'
  };
};
