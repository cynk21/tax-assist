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

const supabaseUrl = env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const geminiKey = env.EXPO_PUBLIC_GEMINI_API_KEY;

async function test() {
  console.log("--- Verbindungstest (Modell: 2.5-flash) ---");

  // Supabase
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { error } = await supabase.from('invoices').select('*').limit(1);
  console.log(error ? `❌ Supabase: ${error.message}` : "✅ Supabase: OK");

  // Gemini 2.5 Flash
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${geminiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Say OK" }] }] })
    });
    const json = await response.json();
    if (json.candidates) {
      console.log(`✅ Gemini 2.5 Flash: OK (${json.candidates[0].content.parts[0].text.trim()})`);
    } else {
      console.log("❌ Gemini 2.5 Flash Fehler:", JSON.stringify(json));
    }
  } catch (e) {
    console.log("❌ Gemini Fehler:", e.message);
  }
}

test();
