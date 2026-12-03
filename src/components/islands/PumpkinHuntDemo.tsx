import { createSignal, onCleanup, Show } from "solid-js";
import { createDemo, THRESHOLD, type Demo } from "~/lib/pumpkin-hunt-demo";

declare global {
  interface Window {
    __pumpkinHuntDemo?: Demo;
  }
}

const SHELL = "/work/pumpkin-hunt/demo.html";
// Where each phone starts: the first pumpkin's QR link, as a phone camera opens it, and the counter page.
const HUNTER = `${SHELL}?c=1`;
const STAFF = `${SHELL}?staff`;

const BUTTON =
  "inline-flex min-h-11 items-center rounded-lg border border-line px-3.5 text-sm text-fg-muted transition-[transform,color,border-color] duration-150 ease-out hover-hover:hover:border-fg-muted hover-hover:hover:text-fg active:scale-[0.97]";

/**
 * The hunt's real player app in two phone frames: a hunter's phone and the one on a shop counter. Each frame is
 * public/work/pumpkin-hunt/demo.html running the web app's production bundle; this component owns the in-memory hunt
 * both of them talk to, so a pass redeemed on one phone turns up as redeemed on the other.
 */
export default function PumpkinHuntDemo() {
  let hunter!: HTMLIFrameElement;
  let staff!: HTMLIFrameElement;

  const demo = createDemo({
    origin: location.origin,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    onChange: () => {
      setStatus(demo.status());
      setMiss(false);
    },
  });
  const [status, setStatus] = createSignal(demo.status());
  // Narrow screens show one phone at a time.
  const [phone, setPhone] = createSignal<"hunter" | "staff">("hunter");
  const [miss, setMiss] = createSignal(false);

  window.__pumpkinHuntDemo = demo;
  onCleanup(() => delete window.__pumpkinHuntDemo);

  /** What the counter's camera would read off the hunter's screen: the QR of the pass that's open there. */
  function scanPass() {
    const code = hunter.contentDocument?.querySelector("svg title")?.textContent?.match(/Reward code ([A-Z0-9-]+)/)?.[1];
    setMiss(!code);
    if (!code) return;
    // The same link a phone's own camera opens from a pass: the counter page redeems it on arrival, after the PIN.
    staff.contentWindow?.location.replace(`${STAFF}&r=${code}`);
    setPhone("staff");
  }

  function startOver() {
    demo.reset();
    setPhone("hunter");
    hunter.contentWindow?.location.replace(HUNTER);
    staff.contentWindow?.location.replace(STAFF);
  }

  const hint = () => {
    const s = status();
    if (miss()) return "Open one of the offers on the hunter's phone first. The counter scans whatever pass is on that screen.";
    if (!s.signedIn) return "A visitor has just pointed their camera at the first pumpkin's QR code. Press Start hunting.";
    if (!s.unlocked) {
      const left = THRESHOLD - s.found;
      return `Open the pumpkin and give it a squeeze. Then press Scan another: ${left} more ${left === 1 ? "find unlocks" : "finds unlock"} the offers.`;
    }
    if (!s.redeemed) return "Offers unlocked. Open the pumpkin, press Show my offers and pick a shop, then scan that pass at the counter. Any four digits work as the staff PIN.";
    return "Redeemed, and the hunter's pass says so within a few seconds. Scan the same pass again to see what the counter gets the second time.";
  };

  return (
    <div class="hunt-demo">
      <div class="hunt-demo-bar">
        <p aria-live="polite">{hint()}</p>
        <div class="flex shrink-0 flex-wrap gap-2">
          <Show when={status().unlocked}>
            <button type="button" class={BUTTON} onClick={scanPass}>
              Scan the hunter's pass
            </button>
          </Show>
          <button type="button" class={BUTTON} onClick={startOver}>
            Start over
          </button>
        </div>
      </div>

      <div class="hunt-demo-switch" role="group" aria-label="Phone to show">
        <button type="button" aria-pressed={phone() === "hunter"} onClick={() => setPhone("hunter")}>
          Hunter
        </button>
        <button type="button" aria-pressed={phone() === "staff"} onClick={() => setPhone("staff")}>
          Shop counter
        </button>
      </div>

      <div class="hunt-demo-phones" data-phone={phone()}>
        <section data-for="hunter">
          <p class="hunt-demo-label">Hunter's phone</p>
          <div class="hunt-phone">
            <iframe ref={hunter} src={HUNTER} title="Pumpkin Hunt on a hunter's phone" loading="lazy" />
          </div>
        </section>
        <section data-for="staff">
          <p class="hunt-demo-label">Shop counter's phone</p>
          <div class="hunt-phone">
            <iframe ref={staff} src={STAFF} title="Pumpkin Hunt redemption on a shop counter's phone" loading="lazy" />
          </div>
        </section>
      </div>
    </div>
  );
}
