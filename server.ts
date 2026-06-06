import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database to support continuous real-time synchronization across views
let database = {
  appointments: [
    {
      id: "apt-001",
      barberId: "b1",
      barberName: "Marcus Vance",
      barberAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      customerId: "u1",
      customerName: "Alex Mercer",
      customerEmail: "alex@mercer.com",
      customerPhone: "+1 (555) 349-2311",
      date: "2026-06-15",
      time: "11:00",
      services: [
        {
          id: "s1",
          name: "The Royal Haircut",
          duration: 45,
          price: 45,
          category: "haircut",
          description: "Precision cut suited to your face shape, including premium shampoo, head massage, razor neck line-up, and styled finish."
        }
      ],
      totalAmount: 45,
      paymentMethod: "stripe",
      paymentStatus: "paid",
      status: "upcoming",
      pointsEarned: 45,
      createdAt: "2026-06-05T14:30:00Z"
    },
    {
      id: "apt-002",
      barberId: "b2",
      barberName: "Karim Al-Sayed",
      barberAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
      customerId: "u2",
      customerName: "Sarah Jenkins",
      customerEmail: "sarah@jenkins.com",
      customerPhone: "+1 (555) 722-1090",
      date: "2026-06-18",
      time: "14:30",
      services: [
        {
          id: "s5",
          name: "The Sovereign Combo",
          duration: 75,
          price: 70,
          category: "combo",
          description: "Our premier experience: The Royal Haircut paired with the Beard Sculpt & Razor Detailing, complete with facial hydration sheet mask."
        }
      ],
      totalAmount: 70,
      paymentMethod: "cash",
      paymentStatus: "pending",
      status: "upcoming",
      pointsEarned: 70,
      createdAt: "2026-06-05T09:15:00Z"
    }
  ],
  barbers: [
    { id: "b1", name: "Marcus Vance", isVerified: true },
    { id: "b2", name: "Karim Al-Sayed", isVerified: true },
    { id: "b3", name: "Elena Rostova", isVerified: true },
    { id: "b4", name: "Julian Sterling", isVerified: false }
  ],
  chatMessages: [
    {
      id: "msg-1",
      senderId: "b1",
      senderName: "Marcus Vance",
      receiverId: "u1",
      text: "Greetings Alex! I'm looking forward to your booking on the 15th. Do you have a specific style in mind or are we tailoring something classical?",
      timestamp: "2026-06-05T15:00:00Z",
      isRead: true
    }
  ],
  promos: [
    { code: "ROYAL20", discountPercent: 20, description: "20% off any Royal Haircut session." },
    { code: "GOLDEN10", discountPercent: 10, description: "10% off combo packages." }
  ]
};

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    }
  }
  return aiClient;
}

// REST Sync Endpoints
app.get("/api/bookings", (req, res) => {
  res.json(database.appointments);
});

app.post("/api/bookings", (req, res) => {
  const { barberId, barberName, barberAvatar, customerId, customerName, customerEmail, customerPhone, date, time, services, totalAmount, paymentMethod, paymentStatus, promoCodeUsed, discountPercent } = req.body;
  
  if (!barberId || !customerId || !date || !time || !services || services.length === 0) {
    return res.status(400).json({ error: "Missing required booking details" });
  }

  const discountVal = discountPercent ? (totalAmount * (discountPercent / 100)) : 0;
  const finalAmount = totalAmount - discountVal;

  const newApt = {
    id: `apt-${Date.now().toString().slice(-6)}`,
    barberId,
    barberName,
    barberAvatar,
    customerId,
    customerName,
    customerEmail,
    customerPhone,
    date,
    time,
    services,
    totalAmount: finalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === 'stripe' ? 'paid' : 'pending',
    status: 'upcoming' as const,
    pointsEarned: Math.round(finalAmount),
    promoCodeUsed,
    discountApplied: discountVal,
    createdAt: new Date().toISOString()
  };

  database.appointments.unshift(newApt);
  res.status(201).json(newApt);
});

app.patch("/api/bookings/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'upcoming' | 'completed' | 'cancelled'
  
  const booking = database.appointments.find(a => a.id === id);
  if (!booking) {
    return res.status(404).json({ error: "Booking not found" });
  }

  booking.status = status;
  if (status === 'completed' && booking.paymentMethod === 'cash') {
    booking.paymentStatus = 'paid';
  }
  res.json(booking);
});

// Barbers status management
app.get("/api/barbers", (req, res) => {
  res.json(database.barbers);
});

app.patch("/api/barbers/:id/verify", (req, res) => {
  const { id } = req.params;
  const { isVerified } = req.body;
  
  const barber = database.barbers.find(b => b.id === id);
  if (!barber) {
    return res.status(404).json({ error: "Barber not found" });
  }
  barber.isVerified = isVerified;
  res.json(barber);
});

// Chat support endpoints
app.get("/api/chat/:userId", (req, res) => {
  const { userId } = req.params;
  const userMessages = database.chatMessages.filter(
    m => m.senderId === userId || m.receiverId === userId
  );
  res.json(userMessages);
});

app.post("/api/chat", async (req, res) => {
  const { senderId, senderName, receiverId, receiverName, text } = req.body;
  
  if (!senderId || !receiverId || !text) {
    return res.status(400).json({ error: "Invalid message layout" });
  }

  const userMsg = {
    id: `msg-${Date.now()}`,
    senderId,
    senderName,
    receiverId,
    text,
    timestamp: new Date().toISOString(),
    isRead: false
  };

  database.chatMessages.push(userMsg);

  // If customer is messaging a barber, let's trigger an AI professional reply!
  // This executes a full-fidelity interactive chat assistant.
  setTimeout(async () => {
    try {
      const client = getGeminiClient();
      let replyText = "";

      if (client) {
        const prompt = `
          You are ${receiverName}, a master premium luxury barber.
          A customer named ${senderName} says to you: "${text}".
          
          Respond briefly, elegantly, and professionally in character as a high-end luxury barber (1-3 sentences maximum).
          Greet them warmly. You can offer advice on styling, confirm you'd love to work on their hair, or invite them to lock in an appointment on BarberBook.
          Remain extremely polished and helpful. Do not mention that you are a model or an AI assistant.
        `;

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
        });

        replyText = response.text || `Hello ${senderName}! Thank you for your inquiry. I am checking my schedule now and would be absolutely honored to groom your hair. Let's arrange a luxury consultation.`;
      } else {
        // Fallback intelligent responder based on query keywords
        const cleanMsg = text.toLowerCase();
        if (cleanMsg.includes('price') || cleanMsg.includes('cost')) {
          replyText = `Hello ${senderName}! All my standard offerings, combos, and treatment prices are detailed explicitly on my profile page. Standard styling sessions start from $20.`;
        } else if (cleanMsg.includes('time') || cleanMsg.includes('schedule') || cleanMsg.includes('avail')) {
          replyText = `Greetings ${senderName}! My booking slots are updated in real-time. Please visit my profile on the 'Find a Barber' page to select a time that fits your day perfectly.`;
        } else if (cleanMsg.includes('fade') || cleanMsg.includes('style') || cleanMsg.includes('cut')) {
          replyText = `Mastering transitions, fades, and tailormade contours is my absolute passion. I would love to shape something clean for you. Take a look at the AI haircut scanner for recommendations!`;
        } else {
          replyText = `Thank you for reaching out, ${senderName}! I'm always dedicated to providing an absolute masterclass in men's grooming. I'd be honored to look after your hair. Feel free to browse my open slots and secure a reservation!`;
        }
      }

      database.chatMessages.push({
        id: `msg-${Date.now() + 1}`,
        senderId: receiverId,
        senderName: receiverName,
        receiverId: senderId,
        text: replyText,
        timestamp: new Date().toISOString(),
        isRead: false
      });
    } catch (e) {
      console.error("AI automated chat response failed:", e);
    }
  }, 1200);

  res.status(201).json(userMsg);
});

// AI Haircut recommendation engine
app.post("/api/ai/recommend", async (req, res) => {
  const { gender, faceShape, hairTexture, vibe } = req.body;

  if (!gender || !faceShape || !hairTexture || !vibe) {
    return res.status(400).json({ error: "Missing physical profiling parameters for haircut assessment." });
  }

  try {
    const client = getGeminiClient();

    if (client) {
      const prompt = `
        You are a high-end luxury barber consultant, custom hair analyst, and artistic director.
        Analyze the following customer characteristics:
        - Target Focus: ${gender}
        - Face Shape: ${faceShape} (e.g., Oval, Round, Square, Diamond, Oblong)
        - Hair Texture: ${hairTexture} (e.g., Straight, Wavy, Curly, Coily)
        - Lifestyle Vibe / Style Goal: ${vibe} (e.g., Corporate/Professional, Rugged/Outdoorsy, High-fashion/Artistic, Low-maintenance)

        Deliver a luxurious, tailored premium haircut recommendation in JSON format. The JSON must strictly contain these exact keys:
        - "hairstyleName": The premium name of the haircut (uniquely stylish).
        - "description": A luxurious, descriptive pitch explaining why this is perfect for their face shape and hair texture (2-3 sentences).
        - "barberDirections": Technical instructions they can read as specific directions to their barber (e.g., blend gradients, specific guard heights, texturizing details).
        - "stylingProducts": An array of premium recommended styling products.
        - "careInterval": Suggested cutting interval (e.g., "Every 2-3 weeks").
        - "suitabilityIndex": Percentage score indicating fit (e.g., "98% Match").

        Ensure you return ONLY valid JSON. Avoid markdown blocks or wrapping quotes around the JSON unless inside standard code brackets.
      `;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "";
      const parsedRecommendation = JSON.parse(responseText.trim());
      return res.json(parsedRecommendation);
    }
  } catch (error) {
    console.error("Gemini AI consulting failure, descending to local analytical engine:", error);
  }

  // Purely structured elegant luxury fallback analytical engine
  const responseData = generateLocalHaircutRecommendation(gender, faceShape, hairTexture, vibe);
  res.json(responseData);
});

// Smart Local haircut analytics solver for fallback and offline stability
function generateLocalHaircutRecommendation(gender: string, faceShape: string, hairTexture: string, vibe: string) {
  let hairstyleName = "Sovereign Executive Side-Part";
  let description = `Crafted specifically to offset a ${faceShape} facial outline. Leaving subtle length on top and dropping into a crisp taper allows your natural ${hairTexture} hair texture to exhibit flowing structural volume that asserts absolute prestige.`;
  let barberDirections = "Request a classic low-taper fade starting at an open #1 guard. Leave 3.5 inches on top, styled back-and-to-the-side. Perform point-cutting on the crown for texturizing, detailing a straight razor-etched side-part parting.";
  let stylingProducts = ["Premium Sandalwood Pomade", "Sea Salt Texture Mist"];
  let careInterval = "Every 3-4 weeks";
  let suitabilityIndex = "96% Fit Score";

  if (vibe.toLowerCase().includes('fashion') || vibe.toLowerCase().includes('artistic')) {
    hairstyleName = "Textured Avant-Garde Crop Fade";
    description = `An exceptionally bold structure designed for active ${faceShape} lines. Utilizing a skin-high drop fade and horizontal heavy fringe texture highlights ${hairTexture} locks with dramatic modern framing.`;
    barberDirections = "High-drop skin fade detailing a blunt horizontal crop fringe. Textured point-cut layers on the top to create active volume; back-fade texturized to standard crown taper.";
    stylingProducts = ["Matte Gritty Clay", "Volumizing Hair Powder"];
    careInterval = "Every 2 weeks to preserve shape";
    suitabilityIndex = "98% Fit Score";
  } else if (vibe.toLowerCase().includes('rugged') || vibe.toLowerCase().includes('outdoors')) {
    hairstyleName = "Sartorial Rugged Haircut & Beard Duo";
    description = `A rugged yet exceptionally well-proportioned cut that coordinates with ${faceShape} geometry. Allowing ${hairTexture} textures to retain their natural density balances beautifully with a sculpted, sharp-lined beard transition.`;
    barberDirections = "Medium-fade with seamless clipper-to-scissor blending on side contours. Scissor-cut top leaving 2 inches of natural textured flow. Precise beard sculpt tapering smoothly into the sideburns.";
    stylingProducts = ["Cedarwood Conditioning Beard Oil", "Lightweight Styling Paste"];
    careInterval = "Every 3 weeks";
    suitabilityIndex = "94% Fit Score";
  } else if (vibe.toLowerCase().includes('low-maintenance') || faceShape.toLowerCase().includes('round')) {
    hairstyleName = "Urban Buzz Cut & Sculpted Line-up";
    description = `An elegant, high-impact low-maintenance style that slims down a ${faceShape} profile. The razor sharp edge-up contrast is phenomenal on your ${hairTexture} hair flow.`;
    barberDirections = "Buzz cut with a #3 guard on top, transitioning into a seamless mid-skin fade on the sides. Precision hairline razor line-up and neat eyebrow cleanup.";
    stylingProducts = ["Nourishing Jojoba scalp lotion", "Premium shine pomade"];
    careInterval = "Every 2 weeks";
    suitabilityIndex = "95% Match";
  }

  return {
    hairstyleName,
    description,
    barberDirections,
    stylingProducts,
    careInterval,
    suitabilityIndex
  };
}

// Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BarberBook Server running at http://localhost:${PORT}`);
  });
}

startServer();
