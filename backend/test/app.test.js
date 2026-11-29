// Uses Node's built-in test runner (node:test), so no extra packages are needed.
// Run with: npm test   (inside the backend folder)
// MongoDB is NOT needed: we test the Express app without connecting to the database.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

let server;
let baseUrl;

before(async () => {
  // Port 0 = let the OS pick any free port, so the test never clashes with a running app
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test("GET / returns the API status message", async () => {
  const res = await fetch(`${baseUrl}/`);

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { message: "ResQPlate API is running" });
});

test("unknown route returns 404", async () => {
  const res = await fetch(`${baseUrl}/this-route-does-not-exist`);

  assert.equal(res.status, 404);
});
