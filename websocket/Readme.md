# WebSocket Chat Demo

This demo uses Socket.IO to send chat messages to every browser connected to the
server. Each connection is assigned a user name, and messages are visually
distinguished by sender.

## Run the demo

1. From the project root, install the dependencies if needed:

   ```sh
   npm install
   ```

2. Start the WebSocket server:

   ```sh
   npm run websocket
   ```

   The server listens on `http://localhost:5000`.

3. Open `http://localhost:5000` in a browser. Open the same address in a second
   tab or another browser window to simulate another user.

4. Send a message from either window. It appears in both:
   - Your own messages are aligned right and labeled **You**.
   - Messages from the other connection are aligned left and labeled with that
     connection's assigned name, such as **User 2**.

Each newly connected browser receives the next available user number. The
number is assigned per connection, so refreshing a page creates a new
connection and may assign a new name.

To stop the server, press `Ctrl+C` in the terminal running it.