const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Manual loading of .env file
const envPath = path.resolve(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const supabaseUrl = env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const geminiKey = env.EXPO_PUBLIC_GEMINI_API_KEY;

async function test() {
  console.log("--- Verbindungstest startet ---");

  // 1. Supabase Test
  console.log("\n1. Teste Supabase Verbindung...");
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data, error } = await supabase.from('invoices').select('*').limit(1);
  
  if (error) {
    console.error("❌ Supabase Fehler:", error.message);
  } else {
    console.log("✅ Supabase Verbindung erfolgreich!");
  }

  // 2. Gemini Test via Fetch (Standard v1)
  console.log("\n2. Teste Gemini API Verbindung (v1 via Fetch)...");
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Say OK" }] }]
      })
    });
    
    const json = await response.json();
    if (json.candidates && json.candidates[0].content.parts[0].text) {
      console.log("🤖 Gemini sagt:", json.candidates[0].content.parts[0].text.trim());
      console.log("✅ Gemini API Verbindung erfolgreich!");
    } else {
      console.error("❌ Gemini API Fehler:", JSON.stringify(json));
    }
  } catch (error) {
    console.error("❌ Gemini Fehler:", error.message);
  }

  console.log("\n--- Test beendet ---");
}

test();
