import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { destinations, categories } from './data/destinations.js';
import { agents, handleChatbotMessage } from './data/chatbotKnowledge.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '../client/dist');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database initialized with default user and bookings
let users = [
  {
    id: 'usr-1',
    name: 'Alex Morgan',
    email: 'demo@travelgo.com',
    password: 'password123',
    phone: '+1 (555) 382-9912',
    nationality: 'American',
    passportNumber: 'US-88492015',
    bio: 'Passionate globe-trotter exploring new cultures, nature trails, and vibrant cities.',
    loyaltyPoints: 480,
    emergencyContact: '+1 (555) 714-8839',
    preferences: {
      seat: 'Window',
      meal: 'Standard / Vegetarian',
      currency: 'USD'
    },
    createdAt: '2026-11-01T10:00:00Z'
  }
];

let reservations = [
  {
    id: 'res-101',
    ticketNumber: 'TG-78429',
    pnr: 'TG-BALI-88',
    userId: 'usr-1',
    travelerName: 'Alex Morgan',
    travelerEmail: 'demo@travelgo.com',
    travelerPhone: '+1 (555) 382-9912',
    destinationId: 'dest-1',
    destinationTitle: 'Tropical Paradise in Bali',
    destinationCity: 'Ubud & Seminyak, Indonesia',
    destinationImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    category: 'Beach',
    travelDate: '2026-12-15',
    returnDate: '2026-12-22',
    travelersCount: 2,
    cabinClass: 'Premium Comfort',
    roomTier: 'Deluxe Pool Villa',
    addons: ['VIP Airport Pickup', 'Comprehensive Travel Insurance'],
    basePrice: 720,
    discountAmount: 0,
    taxAmount: 100,
    totalAmount: 1540,
    paymentMethod: 'Credit Card (Visa •••• 4242)',
    paymentStatus: 'Paid',
    status: 'Confirmed',
    specialRequests: 'Quiet room on upper floor, early check-in if possible',
    createdAt: '2026-11-10T14:30:00Z'
  }
];

// Helper to authenticate user by token or email header
function getCurrentUser(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    // In our lightweight implementation, token is either user ID or user email
    return users.find(u => u.id === token || u.email.toLowerCase() === token.toLowerCase());
  }
  const userEmail = req.headers['x-user-email'];
  if (userEmail) {
    return users.find(u => u.email.toLowerCase() === userEmail.toLowerCase());
  }
  return null;
}

// ==========================================
// 1. DESTINATIONS & CATEGORIES (PUBLIC)
// ==========================================

// Get all destinations with search & filters
app.get('/api/destinations', (req, res) => {
  const { category, search, minPrice, maxPrice, sort } = req.query;
  let results = [...destinations];

  if (category && category !== 'all') {
    results = results.filter(d => d.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.overview.toLowerCase().includes(q)
    );
  }

  if (minPrice) {
    results = results.filter(d => d.discountPrice >= Number(minPrice));
  }
  if (maxPrice) {
    results = results.filter(d => d.discountPrice <= Number(maxPrice));
  }

  if (sort === 'price-low') {
    results.sort((a, b) => a.discountPrice - b.discountPrice);
  } else if (sort === 'price-high') {
    results.sort((a, b) => b.discountPrice - a.discountPrice);
  } else if (sort === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  }

  res.json({
    success: true,
    count: results.length,
    destinations: results
  });
});

// Get single destination
app.get('/api/destinations/:id', (req, res) => {
  const destination = destinations.find(d => d.id === req.params.id);
  if (!destination) {
    return res.status(404).json({ success: false, message: 'Destination not found' });
  }
  res.json({ success: true, destination });
});

// Get categories
app.get('/api/categories', (req, res) => {
  res.json({ success: true, categories });
});

// ==========================================
// 2. AUTHENTICATION & PROFILE
// ==========================================

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' });
  }

  const normalizedEmail = email.toLowerCase();
  const user = users.find(u => 
    u.email.toLowerCase() === normalizedEmail ||
    (normalizedEmail === 'ahmad@travelgo.com' && u.id === 'usr-1')
  );
  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  // Return user info and lightweight token (id)
  const { password: _, ...userSafe } = user;
  res.json({
    success: true,
    message: 'Login successful',
    token: user.id,
    user: userSafe
  });
});

// Signup
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
  }

  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: 'Email address is already registered' });
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    name,
    email,
    password,
    phone: phone || '',
    nationality: 'Traveler',
    passportNumber: '',
    bio: 'Ready to discover the world with TravelGo.',
    loyaltyPoints: 100, // Welcome bonus points!
    emergencyContact: '',
    preferences: {
      seat: 'Window',
      meal: 'Standard',
      currency: 'USD'
    },
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  const { password: _, ...userSafe } = newUser;

  res.status(201).json({
    success: true,
    message: 'Account created successfully! Welcome to TravelGo.',
    token: newUser.id,
    user: userSafe
  });
});

// Get current user profile
app.get('/api/auth/me', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Please login.' });
  }
  const { password: _, ...userSafe } = user;
  res.json({ success: true, user: userSafe });
});

// Update profile
app.put('/api/auth/profile', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { name, phone, nationality, passportNumber, bio, emergencyContact, preferences } = req.body;
  if (name) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (nationality !== undefined) user.nationality = nationality;
  if (passportNumber !== undefined) user.passportNumber = passportNumber;
  if (bio !== undefined) user.bio = bio;
  if (emergencyContact !== undefined) user.emergencyContact = emergencyContact;
  if (preferences) user.preferences = { ...user.preferences, ...preferences };

  const { password: _, ...userSafe } = user;
  res.json({ success: true, message: 'Profile updated successfully', user: userSafe });
});

// Change password
app.put('/api/auth/password', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { currentPassword, newPassword } = req.body;
  if (user.password !== currentPassword) {
    return res.status(400).json({ success: false, message: 'Current password does not match' });
  }
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
  }

  user.password = newPassword;
  res.json({ success: true, message: 'Password changed successfully' });
});

// ==========================================
// 3. RESERVATIONS & TICKETS (PROTECTED)
// ==========================================

// Get user reservations
app.get('/api/reservations', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Login required to view reservations' });
  }

  const userReservations = reservations
    .filter(r => r.userId === user.id || r.travelerEmail.toLowerCase() === user.email.toLowerCase())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({ success: true, reservations: userReservations });
});

// Get single reservation / ticket details
app.get('/api/reservations/:id', (req, res) => {
  const reservation = reservations.find(r => r.id === req.params.id || r.ticketNumber === req.params.id);
  if (!reservation) {
    return res.status(404).json({ success: false, message: 'Reservation or ticket not found' });
  }
  res.json({ success: true, reservation });
});

// Create new reservation (Checkout completion)
app.post('/api/reservations', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Guest accounts cannot finalize reservations. Please log in or sign up first.'
    });
  }

  const {
    destinationId,
    travelDate,
    returnDate,
    travelersCount = 1,
    travelerName,
    travelerEmail,
    travelerPhone,
    cabinClass = 'Standard Comfort',
    roomTier = 'Standard Luxury Suite',
    addons = [],
    promoCode,
    paymentMethod = 'Credit Card',
    specialRequests = ''
  } = req.body;

  const destination = destinations.find(d => d.id === destinationId);
  if (!destination) {
    return res.status(400).json({ success: false, message: 'Selected destination does not exist' });
  }

  // Calculate pricing
  const baseRate = destination.discountPrice || destination.price;
  const travelers = Number(travelersCount) || 1;
  let subtotal = baseRate * travelers;

  // Addons total
  let addonsFee = 0;
  if (addons.includes('VIP Airport Pickup')) addonsFee += 50;
  if (addons.includes('Comprehensive Travel Insurance')) addonsFee += 60 * travelers;
  if (addons.includes('Guided Heritage Tour')) addonsFee += 80 * travelers;

  let discount = 0;
  if (promoCode && promoCode.toUpperCase() === 'TRAVELGO10') {
    discount = Math.round(subtotal * 0.1);
  }

  const taxes = Math.round((subtotal + addonsFee) * 0.08);
  const total = subtotal + addonsFee + taxes - discount;

  // Generate unique Ticket Number and PNR
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const ticketNumber = `TG-${randomNum}`;
  const pnr = `PNR-${destination.city.substring(0, 3).toUpperCase()}${randomNum.toString().slice(-3)}`;

  const newReservation = {
    id: `res-${Date.now()}`,
    ticketNumber,
    pnr,
    userId: user.id,
    travelerName: travelerName || user.name,
    travelerEmail: travelerEmail || user.email,
    travelerPhone: travelerPhone || user.phone,
    destinationId: destination.id,
    destinationTitle: destination.title,
    destinationCity: `${destination.city}, ${destination.country}`,
    destinationImage: destination.image,
    category: destination.category,
    travelDate: travelDate || new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    returnDate: returnDate || new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0],
    travelersCount: travelers,
    cabinClass,
    roomTier,
    addons,
    basePrice: baseRate,
    discountAmount: discount,
    taxAmount: taxes,
    totalAmount: total,
    paymentMethod,
    paymentStatus: 'Paid',
    status: 'Confirmed',
    specialRequests,
    createdAt: new Date().toISOString()
  };

  reservations.unshift(newReservation);

  // Award loyalty points to user
  user.loyaltyPoints = (user.loyaltyPoints || 0) + Math.round(total / 10);

  res.status(201).json({
    success: true,
    message: 'Reservation confirmed! Your official TravelGo ticket has been issued.',
    reservation: newReservation
  });
});

// Cancel a reservation
app.put('/api/reservations/:id/cancel', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const reservation = reservations.find(r => r.id === req.params.id);
  if (!reservation) {
    return res.status(404).json({ success: false, message: 'Reservation not found' });
  }

  if (reservation.userId !== user.id && reservation.travelerEmail.toLowerCase() !== user.email.toLowerCase()) {
    return res.status(403).json({ success: false, message: 'You do not have permission to cancel this booking' });
  }

  reservation.status = 'Cancelled';
  reservation.paymentStatus = 'Refunded';

  res.json({
    success: true,
    message: 'Reservation cancelled successfully. A full refund has been initiated to your original payment method.',
    reservation
  });
});

// ==========================================
// 4. CHATBOT ASSISTANT (2 AGENTS)
// ==========================================

// Get info about the 2 agents
app.get('/api/chat/agents', (req, res) => {
  res.json({
    success: true,
    agents: [agents.aria, agents.marcus]
  });
});

// Send message to either concierge specialist (Aria or Marcus) - Requires account login
app.post('/api/chat', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Please log in to your account to use the TravelGo concierge.' });
  }

  const { agentId = 'aria', message } = req.body;
  if (!message || !message.trim()) {
    return res.status(400).json({ success: false, message: 'Message cannot be empty' });
  }

  const userContext = {
    userName: user.name,
    userEmail: user.email,
    isLoggedIn: true
  };

  const response = handleChatbotMessage(agentId, message, userContext);
  const activeAgent = agents[agentId] || agents.aria;

  res.json({
    success: true,
    agent: activeAgent,
    reply: response.reply,
    suggestions: response.suggestions,
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// 5. DASHBOARD STATS
// ==========================================
app.get('/api/stats', (req, res) => {
  const user = getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const userRes = reservations.filter(r => r.userId === user.id || r.travelerEmail.toLowerCase() === user.email.toLowerCase());
  const activeBookings = userRes.filter(r => r.status === 'Confirmed').length;
  const totalSpent = userRes.filter(r => r.status === 'Confirmed').reduce((sum, r) => sum + r.totalAmount, 0);

  res.json({
    success: true,
    stats: {
      totalBookings: userRes.length,
      activeBookings,
      totalSpent,
      loyaltyPoints: user.loyaltyPoints || 480
    }
  });
});

// Serve frontend build static files & SPA client routing fallback
app.use(express.static(clientDistPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ TravelGo Backend Server running on http://localhost:${PORT}`);
});
