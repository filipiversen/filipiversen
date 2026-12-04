<!-- Generated from public portfolio content. -->

# Keep the First Record in View

By Filip Iversen

[Canonical page](https://www.filipiversen.com/writing/keep-the-first-record-in-view)

Pinnable table previews for comparing records without losing your place, with a live example of the interaction.

Published: 2026-12-04

I designed pinnable table previews for an insurance operations platform. You
can keep one record open, move it aside, and inspect another without leaving
the table. Try the working example below.

## Try it yourself

Click or tap **Needs review** to pin a card. Drag its heading to move it aside,
then open **Completed** to compare the two imports.

Live demo · click, pin, and drag


[Open full size ↗](https://www.filipiversen.com/demos/pinned-previews/index.html)

[Try pinning and comparing table previews](https://www.filipiversen.com/demos/pinned-previews/index.html)

_Try Imports, Quotes, API keys, and Experiments. All records are fictional, so you can explore freely. Switching examples clears the pins._

You can use the keyboard too. Tab to a preview trigger and press F2 to pin it.
The card's move handle receives focus. Arrow keys move it, Shift makes the
steps larger, and Escape dismisses it. Close all clears the comparison.

## Watch the interaction

December's import needs review. November's is complete. In a conventional
hover card, moving to November makes December disappear. Here you can pin
December, pull it aside, and keep both sets of numbers in view.

[Watch the video](https://www.filipiversen.com/work/pinned-previews/pin-and-compare-8.13s.mp4)

[Watch the comparison](https://www.filipiversen.com/work/pinned-previews/pin-and-compare-8.13s.mp4).

_Pin December's preview, move it aside, and keep November open beside it. Both cards retain their file names. 8.13 seconds, no audio; fictional records._

_Read what happens_


The pointer opens the Needs review preview for December's import and pins it. It drags the card to the left, then opens and pins November's Completed preview beside it. December shows 42 submitted, 3 needing review, and 2 ignored; November shows 38 submitted, 0 needing review, and 1 ignored. Both file names stay visible above the numbers. The sequence returns to the table's initial state.

[View the side-by-side comparison as a still image](https://www.filipiversen.com/work/pinned-previews/pin-and-compare-8.13s-poster.png).

The same import has more than one story to tell. Its file name opens a history
of what happened; its status opens a breakdown of the processing results.

[Watch the video](https://www.filipiversen.com/work/pinned-previews/timeline-and-breakdown-6.02s.mp4)

[Watch the timeline and breakdown](https://www.filipiversen.com/work/pinned-previews/timeline-and-breakdown-6.02s.mp4).

_The file name opens a history; the status opens processing counts. Two questions about the same import, with a layout for each. 6.02 seconds, no audio; fictional records._

_Read what happens_


The pointer moves over December enrollment.csv. Its history preview lists File received at 9:20 AM, Processing started at 9:21 AM, and Processing completed at 9:43 AM. Moving to Needs review replaces the timeline with a breakdown: 42 submitted, 3 needing review, and 2 ignored. The file name identifies the import in both previews. The pointer moves away and the preview closes.

[View the import timeline as a still image](https://www.filipiversen.com/work/pinned-previews/timeline-and-breakdown-6.02s-poster.png).

## A quiet invitation to look closer

A dense table already asks a lot of the reader. I kept the preview trigger
small: a status mark and a single dotted underline on the label. On hover,
the underline becomes solid and a softly rounded background appears.

The status text and icon shape carry meaning alongside color. You can read
“Needs review” directly, and the mark helps distinguish it from a completed
record before you open anything.

Every preview has a title and a record identifier from the first hover.
Pinning changes how long the card stays open and adds controls; it keeps the
same information. That continuity matters when several cards are open and
their original rows are no longer close by.

## Make persistence a choice

Some details only need a glance. Others are worth keeping while you check a
second record. Click, F2, and tap are direct ways to pin a preview.

There is also a dwell option. After the preview opens, holding the pointer
still for 1.5 seconds pins it. A slim progress line shows that wait. Making
the timer visible gives the reader a cue that the preview is about to stay.

The move handle appears when the heading is hovered or focused with the
keyboard. Moving a card creates room for another; selecting a card brings it
to the front. Each card can be closed individually, and Close all removes the
whole set when the comparison is finished.

Pinned cards take up space. Letting people place them keeps that tradeoff
under their control, especially when the useful comparison is between two
small parts of a much larger table.

## Choose the body for the question

I used the same preview interaction for several kinds of content. The title,
record identifier, and pin controls stay consistent. The body changes with
what someone needs to understand.

A compact explanation works for one fact. A timeline shows what happened and
when. A breakdown shows how a total is distributed.

In Imports, the file name opens a history: file received, processing started,
processing completed. The status beside it opens a breakdown of submitted
rows, rows needing review, and ignored rows. The Remaining cell separates
the pending records into A, C, and D types. Those are different questions
about the same import, so each has its own entry point.

Quotes use a timeline for the path from creation to submission to a bound
policy. API keys use it for creation, last use, and revocation. An active
key's future expiration stays in a separate note, where it can't be mistaken
for something that has already happened.

Experiments use a breakdown for control assignments, treatment assignments,
and treatment share. In the Checkout example, that means 245 control,
255 treatment, and a 51% treatment share. The arrangement makes those values
easy to compare with another experiment in a second pin.

The states inside these layouts matter too. An unconfirmed milestone is
hollow. A muted zero is a known count; a dash means the value is unavailable.
Longer related-record lists in the product scroll inside the card so the
heading and pin controls remain visible.

## The component and the sample

The reusable part owns previewing, pinning, placement, movement, and dismissal.
Each product screen supplies the record identity and the content. A new use
can share the interaction while choosing a compact explanation, a timeline,
or a breakdown for its body.

This demo extracts those components into a small, self-contained example.
All the rows are invented, and it makes no requests to the product. The
sample puts import history on the file name and groups the remaining records
in one cell. In the product, history belongs to the optional File state
column, and A, C, and D have individual cells.

The broader [Insurance Policy Platform case study](https://www.filipiversen.com/projects/insurance-policy-platform)
shows the public quote flow and the admin screens around this work.
