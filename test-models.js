const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const envPath = path.resolve(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const geminiKey = env.EXPO_PUBLIC_GEMINI_API_KEY;

async function listModels() {
  console.log("Listing available models...");
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${geminiKey}`);
    const json = await response.json();
    if (json.models) {
      json.models.forEach(m => console.log(`- ${m.name}`));
    } else {
      console.error("Could not list models:", JSON.stringify(json));
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

listModels();
