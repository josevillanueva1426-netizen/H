// Game servers shown in the in-game terminal (the SERVER button cycles through them).
// Room codes only work within one server, so friends must pick the same one.
//
// To add a server: deploy server.js on a Node host (Render, Fly.io, Railway...), then replace
// one of the REPLACE-ME addresses below with its address, using wss:// and no trailing slash,
// for example 'wss://monkeys-us-east.onrender.com'.
// Slots that still say REPLACE-ME are hidden, so they never show up as dead servers.
// url '' means "the server that delivered this page" (only works if that host runs server.js).
const ALL_SERVERS = [
  { name: 'Main',     url: '' },
  { name: 'US East',  url: 'wss://REPLACE-ME-us-east' },
  { name: 'US West',  url: 'wss://REPLACE-ME-us-west' },
  { name: 'Europe',   url: 'wss://REPLACE-ME-europe' },
  { name: 'Asia',     url: 'wss://REPLACE-ME-asia' },
];
export const SERVERS = ALL_SERVERS.filter((s) => !s.url.includes('REPLACE-ME'));
