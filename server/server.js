require('dotenv').config();
const chatbotRoutes = require("./routes/chatbot");
const express = require('express');
const cors = require("cors");
const app = express();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const adminAuth = require('./middleware/authMiddleware');
const path = require('path');
const userAuthRoutes = require('./routes/userAuth');
const adminAuthRoutes = require('./routes/adminAuth');
const categoryRoutes = require('./routes/categories');
const subpageRoutes = require('./routes/subpages');
const featuredSolutionsRoutes = require('./routes/featuredSolutions');
const clientsRoutes = require('./routes/clients');
const uploadRoute = require('./routes/upload');
const blogRoutes = require("./routes/blogs");
const JoinTalent = require("./routes/JoinTalent");
const teamUpRoutes = require("./routes/teamUpRoutes");
const contactRoutes = require("./routes/contact");
const userRoutes = require('./routes/userRoutes');
const subscriptionRoutes = require('./routes/subscriptions');
const cookieParser = require('cookie-parser');

const PORT = process.env.PORT || 5000;

console.log('[Server DEBUG] === Server starting ===');
console.log('[Server DEBUG] Port:', PORT);
console.log('[Server DEBUG] Environment:', process.env.NODE_ENV || 'development');

// 'https://innovative-staffing.vercel.app',
// 'https://innovativn:estaffing-v7jj.vercel.app'

// configure CORS for development and production
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

console.log('[Server DEBUG] Allowed CORS origins:', allowedOrigins);

app.use(cors({
  origin: function (origin, callback) {
    console.log('[Server DEBUG] CORS check - Incoming origin:', origin);
    // allow requests with no origin (mobile apps, curl requests)
    if (!origin) {
      console.log('[Server DEBUG] CORS: No origin provided, allowing request');
      return callback(null, true);
    }
    if (allowedOrigins.includes(origin)) {
      console.log('[Server DEBUG] CORS: Origin allowed');
      return callback(null, true);
    }
    console.error('[Server DEBUG] CORS: Origin rejected');
    callback(new Error('Origin not allowed by CORS'));
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());

app.set("trust proxy", 1);

// Body parser with size limits to prevent large payload attacks
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

connectDB();

// Public routes.
app.use('/api/auth', userAuthRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/subpages', subpageRoutes);
app.use('/api/featuredSolutions', featuredSolutionsRoutes);
app.use('/api/clients', clientsRoutes);
app.use("/api/blogs", blogRoutes);
// Admin login route - public, no token required
app.use('/api/admin', adminAuthRoutes);
app.use('/api/users', userRoutes);

app.use('/uploads', express.static(path.join(__dirname, '/uploads')));
app.use('/api/upload', uploadRoute);
app.use("/api/JoinTalent", JoinTalent);
app.use("/api/teamup", teamUpRoutes);
app.use("/api/contact", contactRoutes);
app.use('/api/subscriptions', subscriptionRoutes);


app.listen(PORT, () => {
  console.log(`[Server DEBUG] === Server running on port ${PORT} ===`);
  console.log('[Server DEBUG] Chatbot route registered at: POST /api/chatbot');
  console.log('[Server DEBUG] Ready to accept requests from frontend on port 5173');
});