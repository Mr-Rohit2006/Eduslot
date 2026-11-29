
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");

require("dotenv").config();

const User = require("./models/User");
const University = require("./models/University");

const app = express();

// ─── CORS Configuration ─────────────────────────────────

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://eduslot-eosin.vercel.app",
    /\.vercel\.app$/
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());

// ─── Seed Default Data ──────────────────────────────────

const seedInitialData = async () => {
  try {
    let defaultUniv = await University.findOne({
      code: "STANFORD"
    });

    if (!defaultUniv) {
      defaultUniv = await University.create({
        name: "Stanford Academic University",
        code: "STANFORD",
        location: "Palo Alto, CA",
        departments: [
          "Computer Science",
          "Electrical Engineering",
          "Business Administration",
          "Mechanical Engineering"
        ]
      });

      console.log("Seed: Created default Stanford University");
    }

    // ─── Create Super Admin ─────────────────

    const adminExists = await User.findOne({
      email: "admin@eduslot.com"
    });

    if (!adminExists) {
      const hashedAdminPassword = await bcrypt.hash(
        "admin123",
        10
      );

      await User.create({
        name: "System Administrator",
        email: "admin@eduslot.com",
        password: hashedAdminPassword,
        role: "admin",
        universityId: defaultUniv._id,
        department: "Administration"
      });

      console.log("Seed: Created Super Admin");
    }

    // ─── Create University Head ─────────────

    const headExists = await User.findOne({
      email: "head@stanford.edu"
    });

    if (!headExists) {
      const hashedHeadPassword = await bcrypt.hash(
        "head123",
        10
      );

      const univHead = await User.create({
        name: "Dr. Robert Vance (Univ Administrator)",
        email: "head@stanford.edu",
        password: hashedHeadPassword,
        role: "university_head",
        universityId: defaultUniv._id,
        department: "Administration"
      });

      defaultUniv.adminHeadId = univHead._id;
      await defaultUniv.save();

      console.log("Seed: Created University Administrator");
    }

    // ─── Create Teacher ─────────────────────

    const teacherExists = await User.findOne({
      email: "teacher@stanford.edu"
    });

    if (!teacherExists) {
      const hashedTeacherPassword = await bcrypt.hash(
        "teacher123",
        10
      );

      await User.create({
        name: "Prof. Alan Turing",
        email: "teacher@stanford.edu",
        password: hashedTeacherPassword,
        role: "teacher",
        universityId: defaultUniv._id,
        department: "Computer Science",
        employeeId: "EMP-1001",
        designation: "Associate Professor"
      });

      console.log("Seed: Created Teacher");
    }

  } catch (err) {
    console.error("Seeding error:", err.message);
  }
};


// ─── MongoDB Connection ─────────────────────────────────

const MONGODB_URI = process.env.MONGODB_URI ||
  "mongodb://127.0.0.1:27017/eduslot";

let connectionPromise = null;

const connectDB = async () => {

  // Already connected
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // Prevent multiple simultaneous connections
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    }).then(async () => {

      console.log("MongoDB Connected Successfully");

      await seedInitialData();

    }).catch(error => {

      connectionPromise = null;

      console.error(
        "MongoDB connection failed:",
        error.message
      );

      throw error;
    });
  }

  await connectionPromise;
};

// Reset cached promise if connection is lost
mongoose.connection.on("disconnected", () => {
  connectionPromise = null;
  console.log("MongoDB Disconnected");
});


// ─── Server Health Check API ────────────────────────────

app.get("/api/health", async (req, res) => {
  try {

    await connectDB();

    const dbStatus = mongoose.connection.readyState;

    res.status(dbStatus === 1 ? 200 : 503).json({
      success: dbStatus === 1,
      server: "Running",
      database: dbStatus === 1
        ? "Connected"
        : "Disconnected",
      readyState: dbStatus
    });

  } catch (error) {

    res.status(503).json({
      success: false,
      server: "Running",
      database: "Disconnected",
      message: "Database connection failed"
    });

  }
});


// ─── Database Connection Middleware ─────────────────────

app.use(async (req, res, next) => {
  try {

    await connectDB();

    next();

  } catch (error) {

    console.error(
      "MongoDB connection failed:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Database connection error"
    });

  }
});


// ─── Test Database Query API ────────────────────────────

app.get("/api/test-db", async (req, res) => {
  try {

    const universities = await University.find()
      .select("name code location")
      .limit(5);

    res.status(200).json({
      success: true,
      message: "Database data fetched successfully",
      count: universities.length,
      data: universities
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


// ─── Existing API Routes ───────────────────────────────

app.use("/api/auth", require("./routes/auth"));

app.use("/api/university", require("./routes/university"));

app.use("/api/teachers", require("./routes/teacherManagement"));

app.use("/api/students", require("./routes/studentManagement"));

app.use("/api/classes", require("./routes/classRoutes"));

app.use("/api/seat", require("./routes/seat"));


// ─── Default Route ──────────────────────────────────────

app.get("/", (req, res) => {
  res.send("EduSlot Smart Class API Running ✅");
});


// ─── Start Server ───────────────────────────────────────

if (require.main === module) {

  const PORT = process.env.PORT || 5000;

  const startServer = async () => {
    try {

      console.log("Starting MongoDB connection...");

      await connectDB();

      app.listen(PORT, () => {
        console.log(
          `Server running on port ${PORT}`
        );
      });

    } catch (error) {

      console.error(
        "Startup failed:",
        error.message
      );

      process.exit(1);
    }
  };

  startServer();
}


// ─── Export for Vercel Serverless ───────────────────────

module.exports = app;
