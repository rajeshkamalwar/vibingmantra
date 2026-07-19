import assert from "node:assert/strict";
import test from "node:test";
import { mergeCatalogProducts, validateOrderInput } from "../src/lib/commerce.ts";

test("mergeCatalogProducts applies backend price and stock by product id", () => {
  const catalog = [{ id: "candle", price: 799, stock: undefined }];
  const merged = mergeCatalogProducts(catalog, [{ id: "candle", price: 749, stock: 3 }]);

  assert.equal(merged[0].price, 749);
  assert.equal(merged[0].stock, 3);
  assert.equal(catalog[0].price, 799);
});

test("validateOrderInput rejects empty carts and invalid contact data", () => {
  assert.throws(
    () => validateOrderInput({ email: "bad", phone: "", postalCode: "1", items: [] }),
    /valid email/,
  );
});
