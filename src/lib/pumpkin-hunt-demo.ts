// The hunt's server, in memory: enough of the web app's fch/v1 API for its real player bundle to run in the case
// study. Both phones (iframes on /work/pumpkin-hunt/demo.html) talk to the one instance their page owns.

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // the web app's: no 0/O or 1/I lookalikes
/** The hunt this is modelled on needed 5 of 10; three gets a visitor to the finish sooner. */
export const THRESHOLD = 3;
// Checkpoint n is pal n. Found in this order, the first three look nothing alike: Pip, Sir Gourdington, Midnight.
const ORDER = [1, 5, 10, 8, 4, 7, 2, 3, 6, 9];
const DAY = 86_400_000;

// Sample shops. The offers mirror the kind the hunt had; none of them is redeemable anywhere.
const OFFERS = [
  { key: "suds-co", name: "Suds & Co.", offer: "15% off your purchase", logo: "" },
  { key: "corner-cup-coffee", name: "Corner Cup Coffee", offer: "$1 off any handcrafted drink", logo: "" },
  { key: "bowl-berry", name: "Bowl & Berry", offer: "$2 off any bowl", logo: "" },
  { key: "casa-nacho", name: "Casa Nacho", offer: "Free chips and queso with any entrée", logo: "" },
];

const RULES =
  "<p><strong>Sample rules for this demo.</strong></p><h2>How to play</h2><ol><li>Find the pumpkins hidden around the shops.</li><li>Scan each pumpkin's QR code with your phone camera.</li><li>Enter your mobile number once. Your finds are saved to it.</li><li>Find enough of them to unlock offers from the shops and an entry into the prize drawing.</li></ol><h2>Fair play</h2><ul><li>Each pumpkin counts once per person.</li><li>Each shop's offer works once.</li></ul>";

type Player = {
  /** Masked, as the app shows it. */
  identity: string;
  scans: Map<number, string>;
  reward?: { code: string; earned_at: string };
  /** Offer key to when it was redeemed. */
  used: Map<string, string>;
};

type Options = { origin: string; tz?: string; now?: () => Date; random?: () => number; onChange?: () => void };

const formatCode = (code: string) => (code.match(/.{1,3}/g) ?? []).join("-");

export function createDemo({ origin, tz = "UTC", now = () => new Date(), random = Math.random, onChange = () => {} }: Options) {
  const players = new Map<string, Player>();
  let current: Player | undefined;
  let staff = false;

  const iso = (offset = 0) => new Date(now().getTime() + offset).toISOString();
  // What a pass's QR encodes. On the hunt that was the site's /hunt/r/{code}; here a phone that scans it lands on the case study.
  const passUrl = (code: string) => `${origin}/projects/pumpkin-hunt#/hunt/r/${code}`;

  const campaign = {
    id: 1,
    slug: "pumpkin-hunt",
    name: "Pumpkin Hunt",
    status: "live",
    verify_mode: "trust",
    threshold: THRESHOLD,
    starts_at: iso(-7 * DAY),
    ends_at: iso(23 * DAY),
    config: {
      copy: {
        pitch: `Find ${THRESHOLD} pumpkins hidden around the shops. Scan each one.`,
        reward_title: "You did it!",
        reward_body: "You unlocked offers from the shops. Show them at the counter to claim yours.",
        shop_name: "",
        shop_hours: "",
        prize_line: "You're entered to win a $50 fall basket. One winner will be drawn.",
        rules_url: "/hunt/rules",
        noun: "pumpkin",
        noun_plural: "pumpkins",
        reward_noun: "offers",
      },
      theme: { icon: "pumpkin", heading_font: "Fraunces", body_font: "Inter" },
      // The hunt spaced finds 90 seconds apart, capped them per day and needed two visits. Nobody waits in a demo.
      rules: { min_gap_seconds: 0, daily_cap: 0, min_distinct_days: 0, max_redemptions_per_day: 0 },
      consent: {
        version: "demo",
        required_text: "I agree to the official rules.",
        marketing_text: "Text me events and offers. Msg & data rates may apply. Reply STOP to opt out.",
      },
      features: { signup: "phone_first", reward_email: false, confetti: true },
    },
    offers: OFFERS,
    checkpoints: ORDER.map((_, i) => ({ id: i + 1, label: `Pumpkin ${i + 1}`, sort_order: i + 1, active: true })),
  };

  function me(p: Player) {
    const scans = [...p.scans].map(([checkpoint_id, scanned_at]) => ({ checkpoint_id, counted: true, reason: null, scanned_at }));
    const code = p.reward?.code;
    return {
      participant_id: 1,
      verified: false,
      found: scans.map((s) => s.checkpoint_id),
      found_count: scans.length,
      threshold: THRESHOLD,
      scans,
      identity: p.identity,
      reward: code && {
        code,
        earned_at: p.reward!.earned_at,
        redeemed_at: null,
        expires_at: campaign.ends_at,
        expired: false,
        cap_reached: false,
        url: passUrl(code),
        // Each shop's own single-use code: the pass code plus a letter for the shop.
        offers: OFFERS.map((o, i) => ({ key: o.key, code: code + ALPHABET[i], url: passUrl(code + ALPHABET[i]), redeemed_at: p.used.get(o.key) ?? null })),
      },
    };
  }

  function route(method: string, path: string, body: Record<string, unknown>) {
    const ok = (data: unknown) => ({ status: 200, json: { ok: true, data } });
    const fail = (status: number, code: string, message: string) => ({ status, json: { ok: false, error: { code, message } } });

    switch (`${method} ${path}`) {
      case "GET campaign":
        return ok(campaign);
      case "GET me":
        return current ? ok(me(current)) : fail(401, "unauthenticated", "Please sign in again.");
      case "POST session/start": {
        // The same number or email brings back the same player and progress, as on the hunt.
        const email = String(body.email ?? "").trim().toLowerCase();
        const phone = String(body.phone ?? "").replace(/\D/g, "");
        const key = email || phone;
        if (!key) return fail(422, "invalid_phone", "Enter your 10-digit mobile number.");
        const identity = email ? `${email[0]}***@${email.split("@")[1] ?? ""}` : `***-***-${phone.slice(-4)}`;
        current = players.get(key) ?? { identity, scans: new Map(), used: new Map() };
        players.set(key, current);
        return ok({ participant_id: 1, verified: false });
      }
      case "POST session/end":
        current = undefined;
        return ok({ ended: true });
      case "POST scan": {
        if (!current) return fail(401, "unauthenticated", "Please sign in again.");
        const id = Number(body.slug);
        if (!campaign.checkpoints.some((cp) => cp.id === id)) return fail(404, "checkpoint_unknown", "We don't know that code.");
        const is_new = !current.scans.has(id);
        if (is_new) current.scans.set(id, iso());
        const threshold_hit = is_new && current.scans.size === THRESHOLD;
        if (threshold_hit) {
          current.reward = { code: Array.from({ length: 6 }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]).join(""), earned_at: iso() };
        }
        return ok({
          checkpoint_id: id,
          is_new,
          upgraded: false,
          counted: true,
          found_count: current.scans.size,
          threshold: THRESHOLD,
          threshold_hit,
          reward_code: threshold_hit ? current.reward!.code : undefined,
        });
      }
      case "POST staff/pin":
        // The hunt had one shared PIN for every counter; here any four digits open it.
        if (!/^\d{4}$/.test(String(body.pin))) return fail(403, "forbidden", "That PIN isn't right.");
        staff = true;
        return ok({ label: "Staff PIN" });
      case "POST staff/redeem": {
        if (!staff) return fail(403, "forbidden", "Staff sign-in required.");
        const code = String(body.code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        const owner = [...players.values()].find((p) => p.reward?.code === code.slice(0, 6));
        // With shop offers on, the bare six-character pass code redeems nothing: the seventh letter says whose offer it is.
        const offer = code.length === 7 ? OFFERS[ALPHABET.indexOf(code[6])] : undefined;
        if (!owner || !offer) return ok({ state: "not_found" });
        const who = {
          code: formatCode(code),
          offer: { name: offer.name, offer: offer.offer },
          [owner.identity.includes("@") ? "masked_email" : "masked_phone"]: owner.identity,
        };
        const redeemed_at = owner.used.get(offer.key);
        if (redeemed_at) return ok({ state: "already_redeemed", redeemed_at, redeemed_by_label: "Staff PIN", ...who });
        owner.used.set(offer.key, iso());
        return ok({ state: "redeemed_now", redeemed_at: iso(), ...who });
      }
      default:
        return fail(404, "not_found", "No such route.");
    }
  }

  return {
    /** window.FCH for a phone, from its page's query: `?c=3` is checkpoint 3's QR link, `?staff` the counter page, `&r=CODE` a pass scanned on the way in. */
    boot(search: string) {
      const q = new URLSearchParams(search);
      const base = {
        restUrl: `${origin}/work/pumpkin-hunt/api/`,
        nonce: "demo",
        huntUrl: `${origin}/work/pumpkin-hunt/demo.html`,
        homeUrl: `${origin}/`,
        siteName: campaign.name,
        tz,
        state: "live",
        preview: false,
        embedded: false,
        campaign,
      };
      if (q.has("staff")) {
        const code = (q.get("r") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        return {
          ...base,
          route: "staff",
          staff: { authed: staff, label: staff ? "Staff PIN" : "", pinEnabled: true, loginUrl: "?staff" },
          code: code ? formatCode(code) : null,
        };
      }
      const player = { ...base, me: current && me(current), rulesHtml: RULES };
      const id = Number(q.get("c"));
      return id ? { ...player, route: "checkpoint", slug: String(id), checkpointId: id } : { ...player, route: "landing" };
    },
    request(method: string, path: string, body: Record<string, unknown> = {}) {
      const result = route(method, path, body);
      onChange();
      return result;
    },
    /** The checkpoint the next scan finds: the first one this hunter hasn't, else the first of all. */
    next: () => ORDER.find((id) => !current?.scans.has(id)) ?? ORDER[0],
    status: () => ({
      signedIn: Boolean(current),
      found: current?.scans.size ?? 0,
      unlocked: Boolean(current?.reward),
      redeemed: current?.used.size ?? 0,
      staff,
    }),
    reset() {
      players.clear();
      current = undefined;
      staff = false;
      onChange();
    },
  };
}

export type Demo = ReturnType<typeof createDemo>;
