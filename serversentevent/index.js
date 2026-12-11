const express = require("express");
const { join } = require("node:path");
const app = express();

app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

app.get("/sse", (req, res) => {
  // Required headers for SSE
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Send initial event
  res.write(
    `data: ${JSON.stringify({
      type: "system",
      title: "Live feed connected",
      detail: "Listening for new activity",
    })}\n\n`,
  );

  const feedEvents = [
    {
      type: "order",
      title: "New order #10482",
      detail: "Ava M. placed a $148.00 order",
    },
    {
      type: "payment",
      title: "Payment received",
      detail: "$148.00 confirmed for order #10482",
    },
    {
      type: "signup",
      title: "New customer",
      detail: "Noah K. created an account",
    },
    {
      type: "shipment",
      title: "Shipment dispatched",
      detail: "Order #10479 is on the way",
    },
    {
      type: "review",
      title: "5-star review",
      detail: "Mia R. reviewed Wireless Headphones",
    },
  ];

  let eventIndex = 0;

  // Send realistic feed activity every 5 seconds
  const intervalId = setInterval(() => {
    const event = feedEvents[eventIndex % feedEvents.length];
    eventIndex += 1;

    res.write(
      `data: ${JSON.stringify({
        ...event,
        timestamp: new Date().toISOString(),
      })}\n\n`,
    );
  }, 5000);

  // Handle client disconnect
  req.on("close", () => {
    console.log("Client disconnected");
    clearInterval(intervalId);
    res.end();
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});