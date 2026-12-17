# Container image for hosting KRILLION (fan-made) on a Bun host such as Render.
# Serves the game files, the multiplayer WebSocket lobby (/ws) and the AI answer check (/api/grade).
FROM oven/bun:1-slim

WORKDIR /app
COPY . .
ENV HOST=0.0.0.0
ENV NODE_ENV=production

CMD ["bun", "_server.js"]
