# Short Polling Demo

A small Express app that stores one shared message in memory. The dashboard
polls the server for the latest message every three seconds.

## Requirements

- Node.js and npm

## Start the project

From the project root (the directory containing `package.json`), install the
dependencies and start the short-polling server:

```bash
npm install
npm run shortpoll
```

The server listens on port `3000`. Stop it with `Ctrl+C`.

## Demo in the browser

1. Open [http://localhost:3000](http://localhost:3000) to view the dashboard.
2. Open [http://localhost:3000/publish](http://localhost:3000/publish) in another
   tab.
3. Enter a message and select **Publish message**.
4. Return to the dashboard. It will show the updated message on its next poll
   (within about three seconds).

The publisher page is also available at
[http://localhost:3000/publishmessage](http://localhost:3000/publishmessage).

## API

### `POST /update`

Updates the shared message. Send a non-empty `message` string as JSON:

```bash
curl -X POST http://localhost:3000/update \
  -H 'Content-Type: application/json' \
  -d '{"message":"Hello from the API"}'
```

The response contains the updated message:

```json
{"message":"Hello from the API"}
```

### `GET /getdata`

Returns the current shared message:

```bash
curl http://localhost:3000/getdata
```

The dashboard uses this endpoint for short polling.

## Data lifetime

The message is stored in memory. It starts as `Initial data` and resets to that
value whenever the server restarts.