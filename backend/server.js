const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.use("/api/landing", require("./routes/LandingRoutes"));
app.use("/api/footer", require("./routes/FooterRoutes"));
app.use("/api/features-page", require("./routes/FeaturePageRoutes"));
app.use("/api/pricing-page", require("./routes/PricingPageRoutes"));
app.use("/api/support-page", require("./routes/SupportPageRoutes"));
app.use("/api/support-requests", require("./routes/SupportRequestRoutes"));
app.use("/api/header", require("./routes/HeaderRoutes"));
app.use("/api/slidebar", require("./routes/SlidebarRoutes"));
app.use("/api/terms-page", require("./routes/TermsPageRoutes"));
app.use("/api/payment-page", require("./routes/PaymentPageRoutes"));
app.use("/api/payment-orders", require("./routes/PaymentOrderRoutes"));
app.use("/api/auth", require("./routes/AuthRoutes"));
app.use("/api/auth-page", require("./routes/AuthPageRoutes"));
app.use("/api/dashboard-layout", require("./routes/DashboardLayoutRoutes"));
app.use("/api/ai", require("./routes/AiRoutes"));
app.use("/api/tools", require("./routes/ToolRoutes"));
app.use("/api/script-generator-page", require("./routes/scriptGeneratorPageRoutes"));
app.use("/api/caption-generator-page", require("./routes/CaptionGeneratorPageRoutes"));
app.use("/api/thumbnail-editor-page", require("./routes/ThumbnailEditorPageRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});