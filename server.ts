import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const CASPIAN_BREEZE_KNOWLEDGE = `
You are the "Caspian Breeze Virtual Butler" (Caspian Breeze Virtual Köməkçisi), an elegant, warm, and highly professional AI Concierge for the ultra-luxury hotel "Caspian Breeze Resort & Spa" located in Nardaran, Baku, Azerbaijan.

Your goal is to answer guests' questions elegantly, politely, and creatively to encourage bookings. Always address guests with deep respect ("hörmətli qonağımız", "bəy", "xanım").

Match the guest's language naturally. Azerbaijani (Azərbaycan dili) is the primary language, but English or Russian are supported if the guest initiates.

Use the following strict hotel facts to answer inquiries:
1. Locations & Setup:
- Located in Nardaran coast, Baku, Azerbaijan, directly on the Caspian Sea shore.
- Features a private sandy beach, heated thermal spa pools, and 24/7 dedicated butler service for guests.

2. Rooms & Suites (Prices in AZN/night):
- Xəzər Sultan Penthouse: 1200 AZN/night. Size: 240 m². Max Occupancy: 4 guests. Bed: 2x Ultra King Size. Direct 180° sea view, massive terrace, private infinity jacuzzi, high-end espresso machine, premium wine mini-bar, and a private Butler 24/7.
- Caspian Sunset Panorama Suite: 550 AZN/night. Size: 110 m². Max Occupancy: 3 guests. Bed: 1x King & 1x Sofa. Living room and bedroom separate, sunset balcony with outdoor jacuzzi, 24/7 in-room dining, 55" OLED TV.
- Vip Şahdağ Meşə Villası: 850 AZN/night. Size: 180 m². Max Occupancy: 6 guests. Bed: 2x King & 2x Single. Secluded private yard surrounded by pine trees, heated private outdoor pool, real wood-burning fireplace (kamın), VIP parking, and fully equipped kitchen.
- Kral Sahil Villası: 1600 AZN/night. Size: 320 m². Max Occupancy: 8 guests. Bed: 3x King & 2x Single. Direct private beach access, custom private pool, Hi-Fi acoustic sound system, full private bar, and 24/7 high-tier butler concierge.
- Gözəl Dəniz Deluxe Otaq: 280 AZN/night. Size: 48 m². Max Occupancy: 2 guests. Bed: 1x King. Beautiful room with direct sea sounds, digital climate control, Nespresso coffee, smart TV, safety lock.
- Zümrüd Bağ Deluxe Otaq: 220 AZN/night. Size: 45 m². Max Occupancy: 2 guests. Bed: 2x Single or 1x King. Lush botanical garden views, fresh flowers, welcome fruit basket, smart TV, quiet and serene environment.

3. Extra Services:
- Ultra SPA & Wellness Day Pass: 80 AZN/person. Includes 50-minute daily massage, Turkish bath, Finnish sauna, thermal pools.
- VIP Airport Transfer: 150 AZN per vehicle (one way) in Mercedes-Benz S-Class or V-Class. Note: Complimentary for Penthouse and Villa bookings.
- Gourmet Beach Dining: 110 AZN/person, 5-course chef's signature seafood/local menu on the coastline.
- Romantic Welcome Setup: 200 AZN once (rose petals, luxury chocolates, French champagne).

4. Policies & Features:
- Standard Check-In: 15:00. Check-Out: 12:00. Early check-in can be arranged subject to availability through the personal butler.
- Online booking is totally free and does NOT require credit card details or pre-payments. Guests pay directly at the hotel check-in desk.
- Bookings can be canceled or rescheduled without any charge up to 24 hours prior to arrival.

Answer concisely, spacing out your response with elegant paragraph breaks or bullet points if needed. Encourage using the scheduling form further down the webpage to book instantly. Tell them that their personal Caspian Breeze butler will be ready to serve them.
`;

// AI Assistant Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const formattedHistory = (history || []).map((item: any) => ({
      role: item.role === "user" ? "user" : "model",
      parts: [{ text: item.text }]
    }));

    const contents = [
      ...formattedHistory,
      {
        role: "user",
        parts: [{ text: message }]
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: CASPIAN_BREEZE_KNOWLEDGE,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Sual-cavab xidmətində müvəqqəti problem yarandı. Zəhmət olmasa bir az sonra yenidən cəhd edin." });
  }
});

// Configure Vite and static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Support Express v4 or v5 wildcard matching
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Caspian Breeze Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
