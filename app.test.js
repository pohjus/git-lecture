const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { app } = require("./app");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => {
  server.close();
});

test("GET /api/customers returns all customers", async () => {
  const response = await fetch(`${baseUrl}/api/customers`);

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(await response.json(), [
    { id: 1, name: "Jack" },
    { id: 2, name: "Tina" },
  ]);
});
