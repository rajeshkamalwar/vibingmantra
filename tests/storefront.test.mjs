import assert from "node:assert/strict";
import test from "node:test";
import {
  buildMailto,
  buildOrderRequest,
  matchesProductSearch,
  parseStoredCart,
  parseStoredWishlist,
  readStorage,
  writeStorage,
  toggleWishlist
} from "../src/lib/storefront.ts";

const product = {
  id: "candle-1",
  slug: "candle-1",
  name: "Moon Candle",
  category: "Candles",
  price: 799,
  rating: 4.9,
  intention: ["Calm"],
  description: "A calming sandalwood candle.",
  images: ["/candle.jpg"],
  includes: [],
  howToUse: []
};

test("parseStoredCart recovers from invalid or malformed browser data", () => {
  assert.deepEqual(parseStoredCart("not-json"), []);
  assert.deepEqual(parseStoredCart('{"quantity":1}'), []);
  assert.deepEqual(parseStoredCart('[{"product":{"id":"bad"},"quantity":0}]'), []);
  assert.deepEqual(parseStoredCart(JSON.stringify([{ product, quantity: 2 }])), [
    { product, quantity: 2 }
  ]);
});

test("parseStoredWishlist keeps only unique string product ids", () => {
  assert.deepEqual(parseStoredWishlist('["a","a",2,"b"]'), ["a", "b"]);
  assert.deepEqual(parseStoredWishlist("broken"), []);
});

test("toggleWishlist adds and removes a product id", () => {
  assert.deepEqual(toggleWishlist(["a"], "b"), ["a", "b"]);
  assert.deepEqual(toggleWishlist(["a", "b"], "a"), ["b"]);
});

test("storage helpers recover when browser storage is unavailable", () => {
  const blockedStorage = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); }
  };
  assert.equal(readStorage(blockedStorage, "cart"), null);
  assert.equal(writeStorage(blockedStorage, "cart", "[]"), false);
});

test("matchesProductSearch searches product text without case sensitivity", () => {
  assert.equal(matchesProductSearch(product, "SANDALWOOD"), true);
  assert.equal(matchesProductSearch(product, "bath"), false);
  assert.equal(matchesProductSearch(product, "  "), true);
});

test("mailto helpers encode user text and never claim an order was placed", () => {
  const mailto = buildMailto("care@example.com", "Hello & welcome", "Line one\nLine two");
  assert.equal(
    mailto,
    "mailto:care@example.com?subject=Hello%20%26%20welcome&body=Line%20one%0ALine%20two"
  );

  const request = buildOrderRequest([{ product, quantity: 2 }], 1598, "Happy birthday", true);
  assert.match(request, /Order request/);
  assert.match(request, /Moon Candle x 2/);
  assert.match(request, /Total shown on website: INR 1598/);
  assert.doesNotMatch(request, /order placed/i);
});
