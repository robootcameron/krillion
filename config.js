/* KRILLION (fan-made) · hosting settings
 *
 * This file points the static game at the hosted multiplayer + AI backend.
 * The backend is the Freebuff Sites Worker (sites/worker.js) with D1 storage.
 * It serves the game itself at https://krillion-ht8amj.freebuff.site, and the
 * GitHub Pages copy uses it for lobbies (/api/mp) and AI checks (/api/grade).
 *
 * Leave empty only when playing from the local Bun server (krillion/_server.js).
 * No trailing slash.
 */
window.KRILLION_BACKEND = 'https://krillion-ht8amj.freebuff.site';
