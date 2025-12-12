import express from "express";
import cors from "cors";
import topUpTokens from "./topUpTokens.js";
import verifyPayment from "./verifyPayment.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.post("/api/topUpTokens", topUpTokens);
app.post("/api/verifyPayment", verifyPayment);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
