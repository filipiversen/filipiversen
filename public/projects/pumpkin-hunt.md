<!-- Generated from public portfolio content. -->

# Pumpkin Hunt

By Filip Iversen

[Canonical page](https://www.filipiversen.com/projects/pumpkin-hunt)

A QR scavenger hunt where every pumpkin found is a 3D character to keep.

Work period: 2026 · Product Design · Engineering · client project

Last reviewed: 2026-12-02

**Focus:** Turning each QR find into a collectible 3D pumpkin, and redemption into one scan at the counter.

**My contribution:** I designed and built it end to end: the player app, the ten 3D pumpkins and the soft-body engine behind them, staff redemption, and the campaign admin.

**What shipped:** A QR scavenger hunt that runs in the browser: a phone-first React app with ten collectible 3D pumpkins drawn with WebGPU, single-use shop offers, one-scan staff redemption, and campaign admin.

**Evidence:** The demo runs the production player app against a simulated hunt with sample shops and a sample phone number. The video is rendered from the same app, and the portraits from its 3D models. Participation and redemption figures are not published.

A shopping venue wanted a fall scavenger hunt. QR codes would be hidden around
the venue. Visitors would scan them with their own phones, with no app to
install and no account to create, and anyone who found enough of them would
get offers from the shops and an entry in a prize drawing.

I designed and built it over three weeks in the fall of 2026: the page players
use, the screen shop staff redeem on, and the admin where the hunt is set up
and its codes are printed. The player app is React and TypeScript, and the
pumpkins run on a small soft-body engine drawn with WebGPU. The campaign,
checkpoints, wording, rules, and colors are all data, so the same code can run
another hunt.

The part I cared most about is what happens after a scan. Each code opens a
different pumpkin: a soft 3D character with a name and a personality, and it
stays in your collection once you've found it.

## Try it

Screenshots wouldn't show much of this, so here is the player app itself. The
left phone belongs to someone on the hunt. The right one sits on a shop
counter. Find three pumpkins, open one of the offers, and scan it at the
counter. The line above the phones says what to do next.

[Open the interactive Pumpkin Hunt demo in the case study](https://www.filipiversen.com/projects/pumpkin-hunt)

_The production player app in two frames, running against a simulated hunt in your browser. The shops, phone number, and codes are samples, the camera is simulated, and nothing you enter leaves the page. The demo unlocks the offers after three finds, with the fair-play rules turned off._

## A pumpkin worth keeping

The first version recorded a find by filling in a tile in a grid. It did the
job, but a find gave nothing back, and I wanted people to have a reason to go
looking for the next code.

So each code became a character. There are ten of them, the Patch Pals. Each
has a name, a short story, and a few stats: how squishy it is, what it weighs,
and what it's like.

![Ten 3D pumpkin characters in a grid, each with its number, name, personality, and one-line story: Pip, easygoing. Clementine, sunny. Munchkin, mischievous. Marigold, hopeless romantic. Sir Gourdington, distinguished. Mister Whiskers, old-fashioned. Knuckles, grumpy and secretly sweet. Bluebell, shy. Boo, sleepy. Midnight, mysterious.](https://www.filipiversen.com/work/pumpkin-hunt/patch-pals-3200.webp)

_The ten Patch Pals, from Pip to Midnight. These are the portraits the app shows in the collection, each rendered from that pumpkin's 3D model._

A personality had to show before anyone read a word. Sir Gourdington is a pear
gourd with a monocle and a waxed mustache. Knuckles is lumpy and scowling.
Bluebell is small, round, and blushing. Midnight is tall and black, with eyes
that glow. They feel different in the hand too: Munchkin is the softest of the
ten, and Knuckles the firmest.

A new find arrives wrapped. Tap it and the pumpkin drops in. The collection
sits below it. Pumpkins you haven't found stay as question-mark silhouettes,
so the grid never gives one away.

[Watch the video](https://www.filipiversen.com/work/pumpkin-hunt/tablet.mp4)

[English descriptions](https://www.filipiversen.com/work/pumpkin-hunt/tablet.vtt)

[Watch a pumpkin being played with and the next one scanned](https://www.filipiversen.com/work/pumpkin-hunt/tablet.mp4).

_The player app at tablet size: playing with Pip, scanning the next code, and opening Sir Gourdington. Rendered from the production app with a simulated camera. 16 seconds, no audio._

_Read what happens_


A cursor lifts Pip, an orange pumpkin, by the stem, swings it from side to side, sets it down, and tosses it into the air. At 6 seconds it presses Scan another and the camera finds the next QR code. At 8 seconds a wrapped pumpkin appears under the words “You found a pumpkin!” At 10 seconds it is opened and Sir Gourdington, a green and yellow pear gourd with a monocle, drops in with confetti. The collection now shows 2 of 3 found. The cursor lifts him by the neck and swings him before leaving.

You can squeeze a pal, stretch it, lift it by the stem, and toss it around. A
few controls sit under it. Photo saves a square picture of that moment through
the phone's share sheet. Slow mo slows the physics down. On a phone, Shake
rolls the pal toward whichever side you tilt the device.

## The tech behind it

Nothing is installed, so all of this runs in the phone's browser.

The player app is React and TypeScript, built with Vite and styled with
Tailwind on top of Radix primitives. It loads in pieces. The camera scanner,
the staff screens, the reward pass, and the 3D engine each arrive only when
they are needed. A player's path through the hunt is about 118 kB gzipped, and
a pumpkin's page adds about 26 kB, fetched while the find is being recorded.

Scanning happens in the page too. The camera feed is decoded in JavaScript with
ZXing, so a player can go from one pumpkin straight to the next without leaving
the app. Every code is also a plain link, so the phone's own camera works for
the first scan.

The pumpkins run on an engine written for this project: about 1,600 lines of
plain JavaScript, with no 3D or physics library underneath.

Each pumpkin is a soft body. Its skin is attached to a coarse lattice of
tetrahedra, and the solver treats each one as a stable Neo-Hookean solid, a
model that keeps volume nearly constant. Press a pumpkin down on one side and
it bulges on the other. The physics runs at a fixed 240 steps a second,
whatever the screen's frame rate, and a pal's firmness is a single number in
that model. The stem is kept nearly rigid, which is what makes lifting a
pumpkin by it work. A finger or cursor acts as a damped spring, so a grab pulls
on the pumpkin without snapping it into place.

Drawing is WebGPU, with shaders written in WGSL. The faces are not textures.
Eyes, mouths, mustaches, and the monocle are drawn in the shader as
mathematical shapes on the pumpkin's undeformed surface, so a face stretches
with the skin and stays sharp at any size. It also makes a face easy to
animate. The pals blink, and their eyes follow the cursor. Bluebell, the shy
one, looks away instead, and Boo, the sleepy one, opens its eyes when lifted.
The shadow underneath comes from a top-down height map of the body, so it
follows every squish.

Everything about a pal is data: the shape of its body and stem, its skin and
face, and how firm it is. All ten come from one recipe with different numbers.
I designed them in a single-file playground first, then moved the same engine
into the app.

Phones run a lighter preset, with fewer physics steps, a coarser lattice, a
lighter mesh, and fewer pixels. A pumpkin that has sat still for a moment goes
to sleep and stops simulating until it is touched. Not every browser has
WebGPU. Where it's missing, the pal appears as its portrait and squishes when
tapped.

Behind the app is a small REST API that records finds, issues the offer codes,
and redeems them. The hunt's rules are enforced there, not in the page.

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
hunt marks its pages as uncacheable, and I tested that with a page cache in
front of it: two players on the same URL each see only their own progress.

One bug only appeared once the app was split into chunks. A version query on
the entry script gave it a different URL from the one its lazy chunks
imported, so browsers ran the app twice and recorded two scans. Content-hashed
file names fixed it.

Brand color is a campaign setting, so contrast can't be checked once and
forgotten. The default orange is 4.4:1 against white text, just under the
4.5:1 minimum. Buttons use the brand color nudged only as far as it takes to
pass.

The checks run in CI: unit tests for the hunt's rules, Playwright end-to-end
tests in WebKit and Chromium with iPhone 13 and Pixel 5 profiles, and a budget
of 120 kB gzipped for the player's path. One end-to-end test decodes a printed QR
code back to its link. A security review added more: every write refuses
cross-site requests, failed PINs are capped per address and across the site,
and the daily reward cap is enforced under a lock.

I built it with AI coding agents, working from a written build spec.
The README lists each place the result departs from that spec, and why.

I don't have participation or redemption numbers to publish. What I can show
is the app itself, which is why it's on this page.
