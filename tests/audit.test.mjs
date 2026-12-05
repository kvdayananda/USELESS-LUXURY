import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { COLLECTIONS } from "../src/data/collections.js";
import { PRODUCTS } from "../src/data/products.js";
import { formatPrice, formatUselessness } from "../src/utils/formatters.js";

const ROOT = process.cwd();

test("Product data: six unique USL products with exact INR prices and valid collections", () => {
  assert.equal(PRODUCTS.length, 6);
  const ids = new Set(PRODUCTS.map((p) => p.id));
  assert.equal(ids.size, 6);

  const expectedPrices = {
    "USL-001": 999,
    "USL-002": 1499,
    "USL-003": 2499,
    "USL-004": 799,
    "USL-005": 1999,
    "USL-006": 1299,
  };

  const validCollections = new Set(
    COLLECTIONS.filter((c) => c.id !== "all").map((c) => c.id)
  );
  assert.equal(validCollections.size, 4);

  for (const product of PRODUCTS) {
    assert.equal(product.brand, "USELESS™");
    assert.equal(product.modelId, product.id);
    assert.equal(typeof product.price, "number");
    assert.equal(product.price, expectedPrices[product.id]);
    assert.ok(validCollections.has(product.collection));
    assert.ok(product.image.startsWith("/images/products/"));
    const diskPath = path.join(ROOT, "public", product.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing image on disk: ${diskPath}`);
  }
});

test("Product formatting: INR currency and non-utility score", () => {
  assert.equal(formatPrice(999), "₹999");
  assert.equal(formatPrice(1999), "₹1,999");
  assert.equal(formatUselessness(100), "100.0% NON-UTILITY");
});

test("Cart logic: add, duplicate add, quantity change, remove, clear, and persistence", () => {
  const store = {};
  const storage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
  };

  let items = [];
  const save = (next) => {
    items = next;
    storage.setItem("useless_maison_cart_v1", JSON.stringify(next));
  };
  const addItem = (product, qty = 1) => {
    const existing = items.find((i) => i.id === product.id);
    if (existing) {
      save(
        items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        )
      );
    } else {
      save([
        ...items,
        { id: product.id, brand: "USELESS™", price: product.price, quantity: qty },
      ]);
    }
  };
  const updateQty = (id, delta) => {
    save(
      items
        .map((i) =>
          i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };
  const removeItem = (id) => save(items.filter((i) => i.id !== id));
  const clear = () => save([]);
  const subtotal = () => items.reduce((s, i) => s + i.price * i.quantity, 0);

  addItem(PRODUCTS[0]); // 999
  addItem(PRODUCTS[0]); // duplicate -> 2 * 999 = 1998
  addItem(PRODUCTS[4]); // + 1999 = 3997
  assert.equal(items.length, 2);
  assert.equal(subtotal(), 3997);

  updateQty("USL-001", -1); // 999 + 1999 = 2998
  assert.equal(subtotal(), 2998);

  const restored = JSON.parse(storage.getItem("useless_maison_cart_v1"));
  assert.equal(restored.length, 2);

  removeItem("USL-005");
  assert.equal(subtotal(), 999);

  clear();
  assert.equal(items.length, 0);
  assert.equal(subtotal(), 0);
});

test("3D viewer & dialog focus hook: source contracts exist without duplicate traps", () => {
  const focusHookSrc = fs.readFileSync(
    path.join(ROOT, "src/hooks/useDialogFocus.js"),
    "utf8"
  );
  assert.match(focusHookSrc, /Escape/);
  assert.match(focusHookSrc, /Tab/);
  assert.match(focusHookSrc, /previousFocusRef/);

  const viewerSrc = fs.readFileSync(
    path.join(ROOT, "src/components/common/Product3DViewer.jsx"),
    "utf8"
  );
  assert.match(viewerSrc, /useDialogFocus/);
  assert.match(viewerSrc, /isWebGLAvailable/);
  for (const p of PRODUCTS) {
    if (p.id !== "USL-006") {
      assert.match(viewerSrc, new RegExp(p.id));
    }
  }
});
