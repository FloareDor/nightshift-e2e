import { describe, expect, it } from "vitest";
import { cart, discount, findCoupon, subtotal } from "../lib/pricing";

describe("coupons", () => {
  it("applies SAVE10 percent coupon at checkout", () => {
    const items = cart({ mug: 2, hoodie: 1 });
    const sub = subtotal(items);
    const coupon = findCoupon("SAVE10");
    expect(coupon).toBeDefined();
    const off = discount(sub, coupon);
    expect(off).toBeCloseTo(9);
  });
});
