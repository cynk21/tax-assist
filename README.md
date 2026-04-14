# TaxAssist AI 📑🚀

**TaxAssist AI** is a smart mobile application designed for German freelancers and small business owners to automate the tedious process of invoice management and preliminary accounting.

Using **Gemini 2.5 Flash**, the app automatically extracts data from physical receipts and classifies them into the **SKR 03** (Standardkontenrahmen) accounting system, ready for DATEV export.

---

## ✨ Key Features

- **📸 Smart Capture:** Take a photo or pick a receipt from your gallery.
- **🧠 AI-Powered OCR:** Automatically extracts Vendor, Date, Total Amount, and Tax Rate.
- **🏷️ Auto-Classification:** Intelligent mapping of receipts to SKR 03 accounts (e.g., 4900 for Miscellaneous, 1200 for Bank).
- **✅ Verification Flow:** Review and edit AI-extracted data before saving.
- **📊 Dashboard:** Monthly overview of all captured invoices.
- **📂 DATEV Export:** Generate a "Buchungsstapel" CSV compatible with professional accounting software.
- **☁️ Cloud Sync:** Powered by Supabase for secure data and image storage.

---

## 🛠️ Tech Stack

- **Framework:** [Expo](https://expo.dev/) (React Native)
- **Language:** TypeScript
- **AI Engine:** [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/)
- **Backend:** [Supabase](https://supabase.com/) (Database & Storage)
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)

---

## 🚀 Getting Started

### Prerequisites

- Node.js & npm
- Expo Go app on your smartphone
- A [Supabase](https://supabase.com/) project
- A [Google AI Studio](https://aistudio.google.com/) API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/tax-assist.git
   cd tax-assist
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_key
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
   ```

4. **Start the app:**
   ```bash
   npx expo start
   ```

---

## 📂 Project Structure

- `src/app/`: Expo Router screens (Dashboard, Capture, Verify).
- `src/lib/`: Core logic for Gemini AI, Supabase, and DATEV generation.
- `src/components/`: Reusable UI components.
- `supabase/migrations/`: Database schema definitions.

---

## 📜 License

This project is licensed under the MIT License.

---

*Developed with ❤️ to make German accounting less painful.*
