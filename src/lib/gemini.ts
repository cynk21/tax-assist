import { GoogleGenerativeAI } from "@google/generative-ai";
import * as FileSystem from 'expo-file-system';
import { Invoice } from "../types";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function processReceipt(imageUri: string): Promise<Partial<Invoice>> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const base64Image = await FileSystem.readAsStringAsync(imageUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const prompt = `Analysiere diesen Beleg. Extrahiere: Händler, Datum (YYYY-MM-DD), Bruttobetrag, Steuersatz. 
    Ordne den Beleg einem Konto im SKR 03 zu (z.B. 4900 für Sonstige betriebliche Aufwendungen). 
    Antworte ausschließlich in folgendem validen JSON-Format:
    {
      "vendor_name": "Name des Händlers",
      "date": "YYYY-MM-DD",
      "total_amount": 0.00,
      "tax_rate": 19,
      "currency": "EUR",
      "skr_account": "4900"
    }`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const responseText = result.response.text();
    const cleanJson = responseText.replace(/```json|```/g, "").trim();
    
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Gemini OCR error:", error);
    throw new Error("Fehler bei der Beleganalyse. Bitte prüfen Sie das Bild.");
  }
}
