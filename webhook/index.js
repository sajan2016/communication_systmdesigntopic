const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post("/webhook", (req, res) => {
  const event = req.body;

  if (!event || event.object !== "event" || typeof event.type !== "string") {
    return res.status(400).json({
      received: false,
      error: "Expected a Stripe-style event with a type.",
    });
  }

  console.log(`Webhook received: ${event.type} (${event.id || "no event ID"})`);

  if (event.type === "payment_intent.succeeded") {
    console.log("Payment successful");
  } else if (event.type === "payment_intent.payment_failed") {
    console.log("Payment failed");
  }

  if (req.get("X-Demo-Fail") === "true") {
    return res.status(500).json({
      received: false,
      error: "Simulated webhook handler failure.",
    });
  }

  return res.status(200).json({
    received: true,
    eventId: event.id,
  });
});

app.listen(3000, () => {
  console.log("Webhook server running at http://localhost:3000");
});