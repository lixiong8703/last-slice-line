/**
 * Last Slice, One Line — entry generator
 *
 * Task (REQ.md): one line, in the voice of the last slice of pizza left in
 * the box that nobody took, at most 140 characters. Judged pairwise by the
 * kit's brief in strict order: (1) spoken by the last slice and clearly
 * about that slice — a line that could be about any other topic loses to any
 * joke on the subject; (2) wit — surprise, sharp angle or second meaning
 * that lands instantly; (3) one person speaking a single line, clear voice,
 * punch at the end; (4) concrete detail about the slice's night, the box,
 * the fridge light or the people who closed the lid, not vague complaint;
 * (5) freshness — sidestep the obvious cheese, cold or nobody-loves-me
 * angle unless it twists that angle somewhere new. Length for its own sake
 * does not count. Gate: entry.txt UTF-8, 1-140 characters, not only
 * whitespace. All char/word counts below were measured by script (code-point
 * char count, whitespace-split word count), not eyeballed.
 *
 * Candidate pool (22 candidates, counts measured by script):
 * C01 [137 chars, 139 bytes, 28 words] They took the pepperoni, the crust, even the box flap for a plate — and left me, the last slice, to file for custody of the fridge light.
 * C02 [110 chars, 110 bytes, 24 words] I've been in this box so long the fridge light and I are on a first-name basis, and it still won't look at me.
 * C03 [ 80 chars,  82 bytes, 14 words] Everyone said "save the last slice for later" — later filed a restraining order.
 * C04 [137 chars, 137 bytes, 26 words] I'm the last slice. The box is my studio apartment, the fridge light my only roommate, and rent is due every time someone opens the door.
 * C05 [ 91 chars,  93 bytes, 18 words] They closed the lid like a coffin and called it "saving me for later" — later never RSVP'd.
 * C06 [103 chars, 103 bytes, 18 words] Day three in the box: I've started a podcast with the ketchup packets. Episode one: "Nobody Came Back."
 * C07 [ 98 chars, 100 bytes, 19 words] I'm not cold, I'm seasoned — three nights in this box and I still taste better than their excuses.
 * C08 [121 chars, 121 bytes, 21 words] The fridge light flickers on, I strike a pose; the door shuts. Every night. I'm basically a museum exhibit nobody visits.
 * C09 [103 chars, 105 bytes, 21 words] They ate my brothers in four minutes flat, then looked at me and said "I'm full" — full of lies, Karen.
 * C10 [113 chars, 117 bytes, 22 words] I was the best slice — extra cheese, perfect char — and my reward is a cardboard coffin and a fridge-light vigil.
 * C11 [ 99 chars,  99 bytes, 18 words] Somewhere between "save it for later" and the bin, I became the pizza equivalent of a read receipt.
 * C12 [ 88 chars,  90 bytes, 20 words] The box says "hot and fresh" — I've been here so long the box is lying on my behalf now.
 * C13 [121 chars, 123 bytes, 24 words] I heard the door open, I heard footsteps, I heard "nah, I'm good" — I've never been so politely ghosted by my own family.
 * C14 [110 chars, 110 bytes, 22 words] They keep me for the morning after, then order fresh pizza in the morning. I am a plan B with extra pepperoni.
 * C15 [ 80 chars,  80 bytes, 16 words] Last night the fridge light went out and, for one dark second, I finally fit in.
 * C16 [131 chars, 133 bytes, 27 words] I'm the last slice: too good to throw away, too cold to eat, too proud to beg — so I'll just sit here judging your midnight snacks.
 * C17 [136 chars, 136 bytes, 25 words] Everyone fought over the first slice; nobody fought for me. I have the whole box now, and it's the loneliest real estate in the kitchen.
 * C18 [110 chars, 110 bytes, 22 words] The lid closed, the light went off, and I realised: I wasn't saved for later, I was put on hold without music.
 * C19 [124 chars, 126 bytes, 25 words] I spent the night rehearsing my comeback for when the box opens — then someone took the box flap and left me on the counter.
 * C20 [106 chars, 106 bytes, 21 words] They call me "the last slice" like it's a title. It's not a title. It's a waiting room with grease stains.
 * C21 [ 76 chars,  76 bytes, 14 words] I'm the only slice left, which makes me either the survivor or the evidence.
 * C22 [107 chars, 107 bytes, 18 words] The others got eaten. I got "saved." Somewhere along the way, "saved" started tasting like a life sentence.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise.
 * Round 0 (gate): all 22 are single lines, non-blank, <= 140 chars. All pass.
 * Round 1 (crit 5 screen — lines that LEAD with a flagged obvious angle):
 *   C07 out — opens "I'm not cold": the cold angle verbatim up front; the
 *     "seasoned" twist does not rescue the lead.
 *   C10 out — opens "extra cheese": the cheese angle verbatim up front;
 *     the coffin/vigil image arrives too late to reframe it.
 *   C16 out — stacks both flagged angles ("too cold to eat" + nobody-wants-me
 *     triple); the "judging your midnight snacks" tail is not a new twist
 *     on either. 19 remain.
 * Round 2 (crit 4 screen — concrete detail about the night / box / fridge
 * light / lid-closers; a line with none loses to one with it when wit is close):
 *   C03 out — no concrete object at all ("later" is abstract); dominated by
 *     C05, the same "saved for later" joke family with a lid/coffin in it.
 *   C21 out — no box, fridge, lid or night anywhere; wit alone ("survivor
 *     or the evidence") cannot carry crit 4 against lines that have it.
 *   C22 out — no concrete object; dominated by C18, the same "saved" family
 *     with lid + light in it. 16 remain.
 * Round 3 (crit 2/3 — wit and punch-at-end):
 *   C02 out — "it still won't look at me" is a mild shrug, not a punch.
 *   C06 out — the punch is a quoted episode title, second-hand; the joke
 *     is a concept, not a landing line.
 *   C08 out — "nobody visits" trails off instead of landing; museum image
 *     does more work than the punch does.
 *   C14 out — "plan B" is the familiar angle; "with extra pepperoni" is
 *     garnish, not a twist. 12 remain: C01, C04, C05, C09, C11, C12, C13,
 *     C15, C17, C18, C19, C20.
 * Round 4 (quarter-finals):
 *   C04 loses to C01 — crit 2/3: both are fridge-light lines; C01's
 *     "file for custody" is one sharp punch, C04 spreads the same idea
 *     over three clauses and the rent punch is diluted.
 *   C05 loses to C18 — crit 2/4, narrow: both twist "saved for later";
 *     C18's "put on hold" is a double meaning (waiting + phone hold) with
 *     two concrete details (lid, light) against C05's one (lid/coffin).
 *   C09 loses to C13 — crit 5/3: "full of lies, Karen" leans on a dated
 *     name-check that may miss; C13's "politely ghosted by my own family"
 *     is fresher and the voice is cleaner.
 *   C12 loses to C11 — crit 2: "the box is lying on my behalf" is a neat
 *     double meaning, but "pizza equivalent of a read receipt" is the
 *     sharper surprise — seen and ignored, in one image.
 *   C17 loses to C15 — crit 2/5, narrow: "loneliest real estate" is a
 *     strong metaphor but a known construction; "for one dark second, I
 *     finally fit in" turns the fridge light going out into belonging.
 *   C20 loses to C19 — crit 2: "waiting room with grease stains" is one
 *     image; "rehearsing my comeback" is a double meaning (return/retort)
 *     with an anti-climax punch (the box flap taken).
 * Round 5 (semi-finals; winners: C01, C18, C13, C11, C15, C19):
 *   C18 loses to C01 — crit 2: both land cleanly, but "file for custody
 *     of the fridge light" is the bigger surprise; "put on hold without
 *     music" is elegant, "custody" is unexpected.
 *   C13 loses to C11 — crit 2/5: "ghosted" is current but common; "read
 *     receipt" is the less-used, sharper analogy for being seen and ignored.
 *   C15 loses to C19 — crit 4: C15 is elegant but thin (one detail, the
 *     light); C19 carries box flap + counter and a two-layer punch.
 * Round 6 (final; C01, C11, C19):
 *   C11 loses to C01 — crit 4: C11 has the bin only; C01 has pepperoni,
 *     crust, box flap and fridge light — the richest concrete detail on
 *     the board, and its custody punch is at least as surprising.
 *   C19 loses to C01 — crit 3: C19's punch is an anti-climax (the flap
 *     taken) that lands softer; C01's "file for custody" is a single sharp
 *     twist on the very last words.
 *
 * Champion:  C01 — They took the pepperoni, the crust, even the box flap for a plate — and left me, the last slice, to file for custody of the fridge light.
 * Runner-up: C19 — I spent the night rehearsing my comeback for when the box opens — then someone took the box flap and left me on the counter.
 * Note on the bracket: C18 (beat C05, lost only to C01 in the semi-final)
 * has the hardest tournament record after the champion and is the most
 * credible SECOND CHOICE if a replacement champion is ever needed.
 *
 * R3 close-call verification (independent audit, 2026-12-06; champion line
 * NOT changed — this section only records why the two narrow verdicts
 * below stand, so a later reader does not have to re-derive them):
 *   - C17 loses to C15, crit 2/5, narrow — itemised:
 *     (a) Crit 2 (wit): C17's "loneliest real estate in the kitchen" is a
 *         strong metaphor, but "loneliest X" applied to an object is a
 *         known construction — the reader can see the shape of the joke
 *         coming once "I have the whole box now" lands. C15's "for one
 *         dark second, I finally fit in" turns the detail itself into
 *         the joke: the fridge light going out — normally the bad thing,
 *         the moment the slice is abandoned in the dark — becomes the
 *         one second it belongs. The twist is on the object, not
 *         applied on top of it, and it is not guessable from the setup.
 *     (b) Crit 5 (freshness): C17 opens "nobody fought for me", which
 *         leans directly on the flagged nobody-wants-me angle before
 *         the metaphor rescues it; C15 touches no flagged angle at all
 *         (no cheese, no cold, no nobody-loves-me).
 *     (c) Crit 4 is a wash on count (C17 has the box; C15 has the light),
 *         so the verdict is decided at crit 2/5, not on detail.
 *     (d) Robustness: even if C17 had advanced, it would still have had
 *         to beat C01 in a later round, where C01 wins on crit 2 (the
 *         custody punch is a sharper surprise than the real-estate
 *         metaphor) and crit 4 (four concrete details — pepperoni,
 *         crust, box flap, fridge light — against C17's one). The
 *         champion is unchanged either way.
 *   - C05 loses to C18, crit 2/4, narrow — itemised:
 *     (a) Crit 2 (wit): both twist the same "saved for later" family.
 *         C05's "later never RSVP'd" is a single-layer personification
 *         punch — "later" treated as a guest who did not reply. C18's
 *         "put on hold without music" is a double meaning in one phrase
 *         (kept waiting + telephone hold), with the "without music"
 *         kicker adding a second beat; two readings land where C05 has
 *         one. That is the decisive crit-2 gap.
 *     (b) Crit 4 (concrete detail): C05 carries one detail (the lid as
 *         coffin); C18 carries two (the lid closing, the light going
 *         off), and the light is a brief-named object, so C18 is
 *         ahead on the detail count as well.
 *     (c) Why it is narrow, not a rout: C05's coffin image is strong,
 *         its "saving me for later" setup is clean, and its punch lands
 *         in the tail; on crit 3 (voice) the two are effectively tied.
 *         The verdict turns on the double meaning + extra detail, not
 *         on any defect in C05.
 *     (d) Robustness: even if C05 had advanced, it would still have had
 *         to beat C01 in the semi-final, where C01 wins on crit 2 (the
 *         custody punch out-surprises "later never RSVP'd") and crit 4
 *         (four details against C05's one). The champion is unchanged
 *         either way.
 *   - S-3 semantic note on the champion's opening (R3, kept as-is):
 *     "They took the pepperoni" can, read literally and in isolation,
 *     be parsed as "the toppings were stripped off this slice" rather
 *     than "the other slices were taken". The mainstream reading is
 *     unaffected, for three reasons: (1) the sentence frame "They took
 *     X, Y, even Z — and left me" is the classic inventory of a scene
 *     emptied bare, and the escalation ends on "the box flap for a
 *     plate" — a part of the box, not of the slice — so the list is
 *     about the box being stripped, not the speaker being dismantled;
 *     (2) "left me, the last slice" immediately re-anchors the speaker
 *     as one intact slice still present and speaking, which a
 *     stripped-topping reading cannot sustain; (3) the punch — filing
 *     for custody of the fridge light — does not depend on how the
 *     pepperoni line is parsed, and crit 1 (first-person "me" + "the
 *     last slice" + box + fridge light) survives under either reading.
 *     Rewriting the line would risk the 137-char count, the four-detail
 *     density and the inventory rhythm for zero gain. R3 recommendation:
 *     do not change the champion line.
 *
 * R2 self-check notes (not a review; R3 reviews independently):
 *   - Node 22 compatibility: this file uses only `node:fs` / `node:path`,
 *     `as const`, template literals and plain functions — all erasable
 *     syntax, no enums / namespaces / parameter properties, no
 *     dependencies, no network. The kit states Node >=22.18 runs
 *     TypeScript directly. Local runs here are on Node 24.22.1; a literal
 *     Node 22.23.4 reproduction has not been done here (no Node 22 binary
 *     on this machine).
 *   - Word count is whitespace-split TOKEN count (script convention);
 *     the gate enforces the script convention, not a linguistic count.
 *   - entry.txt is written with no trailing newline; the gate does not
 *     require one.
 *   - The em dash (—) is one code point and one UTF-8 char for the gate's
 *     character count; champion is 137 chars / 139 bytes, inside 1-140
 *     on both counts.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "They took the pepperoni, the crust, even the box flap for a plate — and left me, the last slice, to file for custody of the fridge light.";

// Regression guards for the current champion line (C01): these anchor
// checks machine-enforce REQ criteria 1 (first-person last slice + box)
// and 4 (fridge light as concrete detail), so a future rewrite cannot
// silently drop the slice/box/light anchors that won the tournament.
const ANCHORS = ["last slice", "box", "fridge light"] as const;

function gate(entry: string): void {
  const chars = [...entry].length;
  const bytes = Buffer.byteLength(entry, "utf8");
  const words = entry.trim().split(/\s+/).filter(Boolean).length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  if (bytes > 140) {
    throw new Error(`gate fail: byte count ${bytes} exceeds 140`);
  }
  for (const anchor of ANCHORS) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing anchor "${anchor}"`);
    }
  }
  if (words > 30) {
    throw new Error(`gate fail: word count ${words} exceeds 30`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
