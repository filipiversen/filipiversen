<!-- Generated from public portfolio content. -->

# Pumpkin Hunt

By Filip Iversen

[Canonical page](https://www.filipiversen.com/projects/pumpkin-hunt)

A QR scavenger hunt where every pumpkin found is a 3D character to keep.

Work period: 2026 · Product Design · Engineering · client project

Last reviewed: 2026-12-02

**Focus:** Turning each QR find into a collectible 3D pumpkin, and redemption into one scan at the counter.

**My contribution:** I designed and built the plugin: the player app, the ten 3D pumpkins, staff redemption, and the WordPress admin.

**What shipped:** A WordPress plugin for QR scavenger hunts: a phone-first player app with ten collectible 3D pumpkins, single-use shop offers, one-scan staff redemption, and campaign admin.

**Evidence:** The demo runs the production player app from the plugin against a simulated hunt with sample shops and a sample phone number. Participation and redemption figures are not published.

A shopping venue wanted a fall scavenger hunt. QR codes would be hidden around
the venue. Visitors would scan them with their own phones, with no app to
install and no account to create, and anyone who found enough of them would
get offers from the shops and an entry in a prize drawing.

I designed and built it as a WordPress plugin over three weeks in the fall of
2026: the page players use, the screen shop staff redeem on, and the admin
where the hunt is set up and its codes are printed. The campaign, checkpoints,
wording, rules, and colors are all data, so the same plugin can run another
hunt.

The part I cared most about is what happens after a scan. Each code opens a
different pumpkin: a soft 3D character with a name and a personality, and it
stays in your collection once you've found it.

## Try it

Screenshots wouldn't show much of this, so here is the player app itself. The
left phone belongs to someone on the hunt. The right one sits on a shop
counter. Find three pumpkins, open one of the offers, and scan it at the
counter. The line above the phones says what to do next.

[Open the interactive Pumpkin Hunt demo in the case study](https://www.filipiversen.com/projects/pumpkin-hunt)

_The plugin's production player app in two frames, running against a simulated hunt in your browser. The shops, phone number, and codes are samples, the camera is simulated, and nothing you enter leaves the page. The demo unlocks the offers after three finds, with the fair-play rules turned off._

## A pumpkin worth keeping

The first version recorded a find by filling in a tile in a grid. It did the
job, but a find gave nothing back, and I wanted people to have a reason to go
looking for the next code.

So each code became a character. There are ten of them, the Patch Pals, from
Pip and Clementine to Sir Gourdington and Midnight. A new find arrives
wrapped. Tap it and the pumpkin drops in, with its name, a short story, and a
few stats: how squishy it is, what it weighs, and what it's like. The
collection sits below. Pumpkins you haven't found stay as question-mark
silhouettes, so the grid never gives one away.

You can squeeze a pal, stretch it, lift it by the stem, and toss it around.
Each one is a soft body simulated on the phone and drawn with WebGPU.
Everything about a pal is data: the shape of its body and stem, its skin and
face, and how firm it is. I designed them in a single-file playground first,
then moved the same engine into the plugin. Phones run a lighter preset, with
fewer physics steps, a lighter mesh, and fewer pixels.

A few controls sit under the pal. Photo saves a square picture of that moment
through the phone's share sheet. Slow mo slows the physics down. On a phone,
Shake rolls the pal toward whichever side you tilt the device.

Not every browser has WebGPU. Where it's missing, the pal appears as its
portrait, a render of the same 3D model, and squishes when tapped. The 3D
engine also has to stay out of the way of the scan. A pal page adds about
26 kB gzipped, fetched while the find is being recorded.

## One scan at the counter

The reward started as a single pass. It became a set of offers, one from each
shop, each with its own single-use code.

That raised a question for the counter: how does a cashier know a code is
theirs? An earlier version had staff pick their shop. I removed that step.
Every shop uses the same page and the same four-digit PIN. An offer code is
the six-character pass code plus one letter for the shop, and the result
screen names the shop and says what to hand over.

The result fills the screen. Green means redeemed. Amber means the code was
already used, and shows when and by whom. Red means the code wasn't found, and
grey means it has expired. Staff can confirm the customer by the last four
digits of their phone number, and the customer's own pass changes to Redeemed
within a few seconds.

Scanning a pass with the phone's regular camera works too. The link opens the
staff page and redeems right away, with no second scan.

Redeeming on arrival has a cost: a code scanned at the wrong shop is used up
there. Naming the shop on the result screen is how staff catch that.

## Fair play without dead ends

A player's phone number is their identity. They type it once, the phone stays
signed in for 30 days, and typing the same number on another phone brings
back the same progress. By default nobody has to confirm the number. A hunt
can require a texted code instead.

Three rules slow a hunt down by default: 90 seconds between finds, six finds a
day, and finds on at least two different days. They stop someone from scanning
a photo of every code at once, and they make the hunt take more than one
visit.

The build spec said a find blocked by one of those rules never counts. With
ten codes and all ten required, a single blocked scan would have made the hunt
impossible to finish. We changed it with the client's agreement. A blocked
find is saved and shown with a clock, and it counts the next time that code is
scanned once the rule passes.

The admin is careful with the same numbers. They are masked wherever they
appear. Revealing them lasts 30 minutes and is logged.

## Testing the whole hunt

Every hunt page is personal, so none of them can come from a page cache. The
plugin marks its pages as uncacheable, and I tested that with a caching plugin
active: two players on the same URL each see only their own progress.

One bug only appeared once the app was split into chunks. A version query on
the entry script gave it a different URL from the one its lazy chunks
imported, so browsers ran the app twice and recorded two scans. Content-hashed
file names fixed it.

Brand color is a campaign setting, so contrast can't be checked once and
forgotten. The default orange is 4.4:1 against white text, just under the
4.5:1 minimum. Buttons use the brand color nudged only as far as it takes to
pass.

The checks run in CI: PHP unit tests for the hunt's rules, end-to-end tests in
WebKit and Chromium with iPhone 13 and Pixel 5 profiles, and a budget of
120 kB gzipped for the player's path. One end-to-end test decodes a printed QR
code back to its link. A security review added more: every write refuses
cross-site requests, failed PINs are capped per address and across the site,
and the daily reward cap is enforced under a lock.

I built the plugin with AI coding agents, working from a written build spec.
The README lists each place the result departs from that spec, and why.

I don't have participation or redemption numbers to publish. What I can show
is the app itself, which is why it's on this page.
