import assert from "node:assert/strict";
import test from "node:test";
import { createDemo, THRESHOLD } from "../src/lib/pumpkin-hunt-demo.ts";

// One hunt, start to finish: the contract the player bundle relies on.
test("a hunter unlocks the offers and each one redeems once", () => {
  const demo = createDemo({ origin: "https://example.test", random: () => 0 });
  const post = (path, body = {}) => demo.request("POST", path, body).json.data;

  assert.equal(demo.request("POST", "scan", { slug: "1" }).status, 401, "no finds before signing in");
  post("session/start", { phone: "(314) 555-0142" });

  let scan = post("scan", { slug: String(demo.next()) });
  assert.deepEqual([scan.is_new, scan.found_count, scan.threshold_hit], [true, 1, false]);
  assert.equal(post("scan", { slug: String(scan.checkpoint_id) }).is_new, false, "a pumpkin counts once");
  for (let i = 1; i < THRESHOLD; i++) scan = post("scan", { slug: String(demo.next()) });
  assert.deepEqual([scan.found_count, scan.threshold_hit, scan.reward_code], [THRESHOLD, true, "AAAAAA"]);

  const me = demo.request("GET", "me").json.data;
  assert.equal(me.identity, "***-***-0142");
  const [first, second] = me.reward.offers;
  assert.deepEqual([first.code, second.code], ["AAAAAAA", "AAAAAAB"]);

  assert.equal(demo.request("POST", "staff/redeem", { code: first.code }).status, 403, "no redeeming before the PIN");
  post("staff/pin", { pin: "1234" });
  assert.equal(post("staff/redeem", { code: "AAAAAA" }).state, "not_found", "the bare pass code redeems nothing");
  const redeemed = post("staff/redeem", { code: "aaa-aaa-a" });
  assert.deepEqual([redeemed.state, redeemed.code, redeemed.offer.name, redeemed.masked_phone], ["redeemed_now", "AAA-AAA-A", "Suds & Co.", "***-***-0142"]);
  assert.equal(post("staff/redeem", { code: first.code }).state, "already_redeemed");
  assert.equal(post("staff/redeem", { code: second.code }).state, "redeemed_now", "the other shops' offers still work");
  assert.deepEqual(demo.status(), { signedIn: true, found: THRESHOLD, unlocked: true, redeemed: 2, staff: true });

  // Signing out and back in with the same number brings the progress back.
  post("session/end");
  assert.equal(demo.boot("?c=1").me, undefined);
  post("session/start", { phone: "3145550142" });
  assert.equal(demo.boot("").me.found_count, THRESHOLD);
  assert.equal(demo.boot("?staff&r=aaa-aaa-b").code, "AAA-AAA-B");
});
