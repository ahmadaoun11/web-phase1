import { destinations } from './destinations.js';

export const agents = {
  flight: {
    id: "flight",
    name: "Flight Assistant",
    title: "Trip & Flight Specialist",
    avatar: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=300&q=80",
    badge: "Flight & Travel",
    status: "Online",
    welcomeMessage: "Hi there! ✈️ I'm your **Flight Assistant**. I specialize in travel itineraries, flight packages, destination highlights, hotel recommendations, and optimal departure seasons. Where are you planning to fly next?",
    suggestedQuestions: [
      "Recommend a romantic flight package",
      "What is the best trip under $1000?",
      "Plan a 5-day adventure in Bali",
      "Which is better: Tokyo or Rome?"
    ]
  },
  support: {
    id: "support",
    name: "Support Assistant",
    title: "Customer Support & Booking Officer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    badge: "Customer Support",
    status: "Online",
    welcomeMessage: "Hello! 🛡️ I'm your **Support Assistant**. I am here to assist you with reservations, ticketing, checkout questions, luggage rules, cancellation policies, and account management. How can I assist you with your booking today?",
    suggestedQuestions: [
      "How do I reserve a trip on TravelGo?",
      "What is the cancellation & refund policy?",
      "Where can I find and print my ticket?",
      "Do you have a discount promo code?"
    ]
  }
};

// Also export aliases for backward compatibility
agents.aria = agents.flight;
agents.marcus = agents.support;

export function handleChatbotMessage(agentId, userMessage, userContext = {}) {
  const query = userMessage.toLowerCase().trim();
  const userName = userContext.userName || "traveler";
  const isSupport = agentId === "support" || agentId === "marcus";

  if (isSupport) {
    // Support Assistant: Booking, Checkout, Tickets, Policies, Support
    if (query.includes("reserve") || query.includes("book") || query.includes("how to")) {
      return {
        reply: `Booking on **TravelGo** is easy and secure in 4 quick steps:\n\n` +
          `1. **Browse Trips**: Explore our destinations catalog on the **Browse Travel** page.\n` +
          `2. **Select & Customize**: Click on any package (e.g. Bali, Santorini) and click **"Reserve Now"**.\n` +
          `3. **Account Requirement**: If you are visiting as a guest, you will be prompted to log in or create an account so we can link your ticket and save your reservation.\n` +
          `4. **Checkout & Instant Ticket**: Complete checkout with card or PayPal. Your verified Boarding Ticket with QR code and PNR reference is generated immediately!`,
        suggestions: ["What payment methods are supported?", "How do I print my ticket?", "Is there a promo code?"]
      };
    }

    if (query.includes("cancel") || query.includes("refund")) {
      return {
        reply: `Here is TravelGo's **Cancellation & Refund Policy**:\n\n` +
          `• **Free Cancellation**: Up to **48 hours** before the scheduled trip departure date for a **100% full refund**.\n` +
          `• **Within 48 hours**: A 20% administrative fee applies, and 80% is refunded.\n` +
          `• **To Cancel**: Go to your **My Reservations** page inside your account, locate the booking, and click **"Cancel Booking"**. The refund will be credited to your original payment method in 3–5 business days.`,
        suggestions: ["Where can I view my reservations?", "Can I reschedule instead?", "Contact support"]
      };
    }

    if (query.includes("ticket") || query.includes("print") || query.includes("boarding") || query.includes("pnr")) {
      return {
        reply: `All confirmed bookings generate an official **TravelGo E-Ticket**!\n\n` +
          `• You can view, download, and print your ticket anytime from the **My Reservations** or **Ticket** page in your account dashboard.\n` +
          `• Each ticket includes your unique **Booking Reference (PNR)**, passenger details, barcode/QR code, dates, and full itinerary breakdown.\n` +
          `• Simply click **"Print Boarding Pass"** on the ticket page for a print-ready version.`,
        suggestions: ["How do I reserve a trip?", "Can I change passenger name?", "What luggage is allowed?"]
      };
    }

    if (query.includes("promo") || query.includes("code") || query.includes("discount") || query.includes("coupon")) {
      return {
        reply: `🎉 Great news, ${userName}! You can use our active promotional code:\n\n` +
          `👉 **\`TRAVELGO10\`** — enter this during checkout to receive **10% OFF** any package immediately!\n\n` +
          `Plus, registered members earn loyalty points on every completed reservation!`,
        suggestions: ["How do I apply the promo code?", "What packages are on sale?", "Help with checkout"]
      };
    }

    if (query.includes("luggage") || query.includes("baggage") || query.includes("bag")) {
      return {
        reply: `Here are our standard luggage guidelines for TravelGo packages:\n\n` +
          `• **Checked Luggage**: 1 piece up to 23 kg (50 lbs) per traveler is included on all package airport transfers and tours.\n` +
          `• **Hand Baggage**: 1 carry-on suitcase (up to 8 kg) + 1 small personal item (backpack/handbag).\n` +
          `• Extra luggage can be requested in the **Special Requests** box during the Reservation step.`,
        suggestions: ["What about flight tickets?", "Are airport transfers included?", "Can I add travelers?"]
      };
    }

    if (query.includes("payment") || query.includes("card") || query.includes("paypal")) {
      return {
        reply: `TravelGo supports the following secure payment options:\n\n` +
          `• **Credit / Debit Cards**: Visa, MasterCard, American Express\n` +
          `• **PayPal**: Fast, one-click checkout\n` +
          `• **Pay on Arrival / Bank Transfer**: Available for selected premium VIP packages.\n\n` +
          `All transactions are SSL-encrypted and protected by 256-bit security.`,
        suggestions: ["Do you offer discounts?", "How to cancel a reservation?", "Where is my invoice?"]
      };
    }

    if (query.includes("login") || query.includes("guest") || query.includes("account")) {
      return {
        reply: `Guests are welcome to browse all destinations and details without logging in! 😊\n\n` +
          `However, to **reserve a trip**, view your **Dashboard**, or download **Tickets**, an account is required to keep your personal data and booking vouchers secure.\n\n` +
          `Creating an account takes less than 30 seconds on the **Sign Up** page, or you can use our instant demo login!`,
        suggestions: ["How do I sign up?", "What demo credentials can I use?", "Show me destinations"]
      };
    }

    // Default Support Assistant response
    return {
      reply: `Thanks for reaching out, ${userName}. As TravelGo's **Support Assistant**, I can assist you with:\n\n` +
        `• **Reservation assistance** & booking guidance\n` +
        `• **Ticket issuance**, QR codes & printing\n` +
        `• **Cancellation & refund policies** (100% free up to 48 hrs)\n` +
        `• **Promo codes** (try code **TRAVELGO10** for 10% off!)\n` +
        `• **Payment queries** & luggage rules\n\n` +
        `If you need personalized trip inspirations or customized day-by-day itineraries, feel free to switch to the **Flight Assistant** using the toggle above!`,
      suggestions: ["How do I reserve a trip?", "What is the cancellation policy?", "Where is my ticket?", "Give me a promo code"]
    };
  }

  // Flight Assistant: Trip Planning & Flight Packages
  if (query.includes("bali") || query.includes("indonesia")) {
    const dest = destinations.find(d => d.id === "dest-1");
    return {
      reply: `🌴 **Bali is pure magic!** Here is why you will fall in love with it:\n\n` +
        `• **Price**: Just **$${dest?.discountPrice || 720}** (discounted from $${dest?.price || 850}) for a 7-day tropical escape!\n` +
        `• **Highlights**: Sunrise hike on Mount Batur, sacred monkey forest in Ubud, emerald Tegallalang rice terraces, and beach clubs in Seminyak.\n` +
        `• **Best Season**: April through October offers dry, sunny weather and gentle sea breezes.\n` +
        `• **Flight Assistant Tip**: Try the roasted suckling pig (*Babi Guling*) or fresh coconut water at sunset in Echo Beach!`,
      suggestions: ["Book Bali trip now", "What is included in Bali package?", "Compare Bali with Santorini"]
    };
  }

  if (query.includes("santorini") || query.includes("greece")) {
    const dest = destinations.find(d => d.id === "dest-2");
    return {
      reply: `🇬🇷 **Santorini is the ultimate romantic fantasy!**\n\n` +
        `• **Price**: **$${dest?.discountPrice || 1100}** for 5 unforgettable days.\n` +
        `• **Vibe**: White cliffside cave villas, private heated plunge pool facing the volcanic caldera, and world-renowned Oia sunsets.\n` +
        `• **Top Experience**: Sunset catamaran cruise with unlimited local Assyrtiko wine and Greek grilled skewers.\n` +
        `• **Flight Assistant Tip**: Wake up at 7:00 AM for crowd-free photos at the iconic blue domes in Oia!`,
      suggestions: ["View Santorini details", "Reserve Santorini", "Best romantic destinations"]
    };
  }

  if (query.includes("tokyo") || query.includes("japan") || query.includes("kyoto")) {
    const dest = destinations.find(d => d.id === "dest-3");
    return {
      reply: `🗼 **Japan is an exhilarating contrast of hyper-modern and serene tradition!**\n\n` +
        `• **Price**: **$${dest?.discountPrice || 1290}** (8 Days / 7 Nights).\n` +
        `• **Package Includes**: 7-Day Japan Rail (JR) bullet train pass, teamLab Planets museum entry, and sushi workshop!\n` +
        `• **Highlights**: Crossing Shibuya at dusk, walking through Kyoto's 10,000 red Fushimi Inari Torii gates, and eating ramen in Shinjuku alleys.\n` +
        `• **Flight Assistant Tip**: Spring (cherry blossoms in April) and Autumn (golden maples in November) are stunning.`,
      suggestions: ["View Tokyo details", "Is JR pass included?", "What to pack for Japan?"]
    };
  }

  if (query.includes("swiss") || query.includes("alps") || query.includes("matterhorn") || query.includes("zermatt")) {
    const dest = destinations.find(d => d.id === "dest-4");
    return {
      reply: `🏔️ **The Swiss Alps will leave you breathless!**\n\n` +
        `• **Package**: 6 Days / 5 Nights from **$${dest?.discountPrice || 1520}**.\n` +
        `• **Highlights**: Gornergrat cogwheel train facing the Matterhorn, Jungfraujoch 'Top of Europe' glacier palace, and Lake Brienz cruise.\n` +
        `• **Food Lover Alert**: Authentic Swiss cheese fondue with warm crusty bread and Swiss chocolate tasting included!`,
      suggestions: ["Book Swiss Alps", "Best season for Switzerland", "Is it good for hiking?"]
    };
  }

  if (query.includes("paris") || query.includes("france")) {
    const dest = destinations.find(d => d.id === "dest-5");
    return {
      reply: `✨ **Paris, the City of Light & Gastronomy!**\n\n` +
        `• **Price**: **$${dest?.discountPrice || 890}** for 5 days of French elegance.\n` +
        `• **Included Experiences**: Skip-the-line Eiffel Tower summit elevator, VIP dinner cruise on the River Seine, and Louvre museum tour.\n` +
        `• **Flight Assistant Tip**: Don't miss morning croissants at a corner bakery in Le Marais paired with un café au lait!`,
      suggestions: ["View Paris package", "Reserve Paris trip", "Do I need a visa?"]
    };
  }

  if (query.includes("romantic") || query.includes("couple") || query.includes("honeymoon")) {
    return {
      reply: `💍 Planning a romantic getaway? Here are my top 2 flight & travel recommendations on TravelGo:\n\n` +
        `1. **Santorini, Greece ($1,100)**: Sunset catamaran cruise, cliffside cave suite with plunge pool, and wine tasting.\n` +
        `2. **Amalfi Coast & Rome, Italy ($1,250)**: Private boat trip to Capri island, candlelit pasta in Trastevere, and scenic coastal drives.\n\n` +
        `Both are perfect for anniversaries, honeymoons, or couple surprises!`,
      suggestions: ["Tell me about Santorini", "Tell me about Amalfi Coast", "What are the prices?"]
    };
  }

  if (query.includes("budget") || query.includes("cheap") || query.includes("under") || query.includes("1000") || query.includes("affordable")) {
    return {
      reply: `💰 We have incredible high-value adventures for under $1,000:\n\n` +
        `1. **Bali Tropical Paradise** — **$720** for 7 full days (best value!)\n` +
        `2. **Ancient Egypt Nile Cruise & Pyramids** — **$799** for 7 days including 5-star cruise & domestic flights\n` +
        `3. **Paris Art & Gastronomy** — **$890** for 5 days with Eiffel Tower & Seine cruise\n` +
        `4. **Dubai Glamour & Desert Safari** — **$999** for 5 days in a 5-star luxury downtown hotel!\n\n` +
        `Use code **\`TRAVELGO10\`** at checkout for an extra 10% off!`,
      suggestions: ["Book Bali for $720", "Tell me about Egypt trip", "Apply promo code"]
    };
  }

  if (query.includes("pack") || query.includes("what to bring") || query.includes("weather")) {
    return {
      reply: `🎒 **Flight Assistant Packing Golden Rules**:\n\n` +
        `• **Beach & Tropical (Bali, Santorini)**: Light linen clothing, high SPF sunscreen, reef-safe insect repellent, reusable water bottle, and water shoes.\n` +
        `• **City & Cultural (Paris, Tokyo, Rome)**: Comfortable broken-in walking sneakers (you will clock 15k+ steps/day!), universal power adapter, and a cross-body anti-theft bag.\n` +
        `• **Alpine (Swiss Alps)**: Layered fleece, windproof/waterproof jacket, thermal base layers, and UV-filtering sunglasses.`,
      suggestions: ["Recommend a destination", "Best time to visit Bali", "Show all packages"]
    };
  }

  // Default Flight Assistant response
  return {
    reply: `Hello ${userName}! ✈️ I'm your **Flight Assistant**, specializing in destination itineraries and flight packages.\n\n` +
      `Tell me what kind of journey you are seeking:\n` +
      `• 🏖️ **Beach & Relaxation**: Bali, Santorini, Amalfi Coast\n` +
      `• 🏛️ **Culture & History**: Egypt Pyramids, Tokyo & Kyoto, Rome\n` +
      `• 🏔️ **Nature & Thrills**: Swiss Alps & Matterhorn, Dubai Desert Safari\n` +
      `• 💎 **Budget Trips**: Packages starting from just $720!\n\n` +
      `Where should we plan your next flight or vacation?`,
    suggestions: ["Best trips under $1000", "Romantic trip for couples", "Tell me about Bali", "Tell me about Swiss Alps"]
  };
}
