import express from "express";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage } from "@langchain/core/messages";
import { addLog, getLogs } from "./logger.js";
import dotenv from "dotenv";

dotenv.config({ path: "../.env" });
const router = express.Router();

// Initialize the Mistral AI model
const mistralApiKey = process.env.MISTRAL_API_KEY;
const model = new ChatMistralAI({ temperature: 0.9, apiKey: mistralApiKey });

/**
 * Direct chat endpoint - uses a fixed message
 * GET /direct-chat
 */
router.get("/direct-chat", async (req, res) => {
  try {
    addLog("Direct chat request received", "info");
    const response = await model.invoke([new HumanMessage("Explain LangChain in one sentence.")]);
    addLog("Direct chat response generated successfully", "success");
    res.json({ response: response.content });
  } catch (err) {
    addLog(`Error in direct chat: ${err.message}`, "error");
    res.status(500).json({ error: err.message });
  }
});

/**
 * Chat endpoint - accepts user message as query parameter
 * GET /chat?message=user_message
 */
router.get("/chat", async (req, res) => {
  try {
    const userMessage = req.query.message || "Explain LangChain in one sentence.";
    addLog(`Chat request received: "${userMessage}"`, "info");
    const response = await model.invoke([new HumanMessage(userMessage)]);
    addLog("Chat response generated successfully", "success");
    res.json({ response: response.content });
  } catch (err) {
    addLog(`Error in chat: ${err.message}`, "error");
    res.status(500).json({ error: err.message });
  }
});

/**
 * Logs endpoint - returns all stored logs
 * GET /logs
 */
router.get("/logs", (req, res) => {
  try {
    const logs = getLogs();
    res.json({ logs });
  } catch (err) {
    addLog(`Error retrieving logs: ${err.message}`, "error");
    res.status(500).json({ error: err.message });
  }
});

/**
 * Health check endpoint
 * GET /health
 */
router.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

export default router;
