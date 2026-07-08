# @ai-native-solutions/fallcarrier-api

HTTP wrapper (Express) around [`fallcarrier-sdk`](https://github.com/sjgant80-hub/fallcarrier-sdk). Speak mesh over REST.

MIT.

## Run

```bash
npm install
npm start
# fallcarrier-api · listening on :4319 · did did:fc:...
```

### Docker

```bash
docker compose up -d
```

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Liveness + carrier DID. |
| GET | `/identity` | Carrier DID. |
| GET | `/status` | WebRTC / LoRa / relay health. |
| GET | `/peers` | Every reachable peer. |
| GET | `/route/:to` | Trace a route. |
| POST | `/send` | `{ to, payload }` — send a message. |
| POST | `/broadcast` | `{ payload }` — fan-out to all peers. |
| GET | `/relays` | Configured relays. |
| POST | `/relays` | `{ url }` — add relay. |
| DELETE | `/relays` | `{ url }` — remove relay. |
| GET | `/log` | Recent send log. |
| POST | `/flush` | Retry queued messages. |

## Curl

```bash
curl http://localhost:4319/health
curl http://localhost:4319/status
curl -X POST http://localhost:4319/send \
  -H 'content-type: application/json' \
  -d '{"to":"did:fc:atrium9k","payload":"hello mesh"}'
curl -X POST http://localhost:4319/relays \
  -H 'content-type: application/json' \
  -d '{"url":"wss://relay.example.org"}'
curl http://localhost:4319/route/did:fc:atrium9k
```

## Companions

- **fallcarrier-sdk** — the underlying JS library
- **fallcarrier-mcp** — stdio MCP server

## License

MIT · AI-Native Solutions
