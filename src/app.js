const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const app = express();

app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
  "https://xavi-boost-frontend.vercel.app",
  "http://localhost:5173", // optional for local dev
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.set("trust proxy", 1);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new MongoStore.MongoStore({
      mongoUrl: process.env.MONGO_URI,
      ttl: 24 * 60 * 60, // Session expires after 1 day
    }),
    cookie: {
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    },
  }),
);

app.get("/", (req, res) => {
  console.log(`${process.env.BACKEND_URL}/api/auth/google/callback`);
  res.send("Backend running 🚀");
});

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const adminRoutes = require("./routes/admin");
app.use("/api/admin", adminRoutes);

const sellerRoutes = require("./routes/seller");
app.use("/api/seller", sellerRoutes);

const purchaserRoutes = require("./routes/purchaser");
app.use("/api/purchaser", purchaserRoutes);

module.exports = app;
