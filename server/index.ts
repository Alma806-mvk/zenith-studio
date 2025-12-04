import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleGenerateWorkflow, handleCheckUsage } from "./routes/workflows";
import {
  handleCreateCheckoutSession,
  handleGetSubscription,
  handleCancelSubscription,
  handleUpdateSubscription,
  handleStripeWebhook
} from "./routes/payments";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());

  // Stripe webhook needs raw body
  app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Workflow API routes
  app.post("/api/workflows/generate", handleGenerateWorkflow);
  app.get("/api/workflows/usage", handleCheckUsage);

  // Payment API routes
  app.post("/api/payments/create-checkout-session", handleCreateCheckoutSession);
  app.get("/api/payments/subscription", handleGetSubscription);
  app.post("/api/payments/cancel-subscription", handleCancelSubscription);
  app.post("/api/payments/update-subscription", handleUpdateSubscription);
  app.post("/api/payments/webhook", handleStripeWebhook);

  return app;
}
