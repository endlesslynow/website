# Handoff

## 2026-12-20 LSAT page replaced with Noor's lessons

- The old dated LSAT study plan is gone. `lsat/plan.js` was deleted.
- `lsat/lessons.js` is new. It holds the 14 Khan Academy LSAT Unit 1 lesson sheets from the Google Drive folder "Noor LSAT Study", English half only, plus each video link.
- `lsat/index.html`, `lsat/app.js` and `lsat/style.css` were rewritten for the new page. Each lesson has a video button, a done box saved in the browser, and the notes.
- The converter script that reads the Word sheets is not kept in the site. Rerunning it means downloading the Drive folder again with rclone.
- Checked: all 14 lessons came through, no Arabic left in the notes, and a screenshot in headless Edge showed lesson 1 rendering correctly.
- Not seen yet: the page on a phone, and on the live site after upload.
- Nothing was uploaded. The files are ready for upload with GitHub Desktop.

## 2026-12-20 later: old plan back, stretched to 1 April, with study sheets and quizzes

- The user asked for the old 50-day plan back, reaching April, with the study sheets and a quiz after each. The section above is replaced by this.
- `lsat/plan.js` is the old plan again, copied from the last saved version. Dates now run 21 December 2026 to Thursday 1 April 2027, alternating four-day and three-day study weeks. Day contents are unchanged. Group headings say "Part" instead of "Week". The guide text has the new dates and a line about study sheets.
- Each of the 14 video lessons now has a "Study sheet and quiz" block, 15 minutes, right after its Khan Academy videos. The 15 minutes come out of that day's retry block. Day 11 has two sheets, so its retry block lost 30 minutes. Day 18's retry block is now only 10 minutes.
- `lsat/lessons.js` holds the English sheets (list renamed to studySheets). The chatbot-sounding openers in lessons 1 to 4 were cut. Two sheets had older Khan addresses for the same videos, which were changed to match the plan.
- `lsat/quizzes.js` is new: 5 multiple-choice questions per sheet, written only from that sheet. The quiz opens in the page's pop-up, marks answers, explains each, saves the score, and ticks the quiz box.
- `lsat/app.js`, `index.html` and `style.css` are the old versions plus the sheet, quiz and April changes. Saved ticks from the old plan still work.
- Checked in headless Edge: all 51 days load, all 14 study sheet blocks appear, and a quiz answered correctly and incorrectly shows the right colours and explanations.
- Not seen yet: the study sheet pop-up, the final quiz score line, the page on a phone, and anything on the live site.

## 2026-12-20 later still: plan starts with Identify the conclusion, quizzes are LSAT-style

- The old Days 1 and 2 (baseline test with the Khan "About" page, and getting-started articles) are deleted. Day 1 is now "Finding conclusions" on Monday 21 December. 48 study days plus the final check on Thursday 1 April. Weeks alternate 3 and 4 study days.
- Text that depended on the baseline test or on day numbers was fixed in `lsat/plan.js`: Day 3 now takes the April 2022 passages fresh, "Repeat" labels on April 2022 questions are gone, day references shifted down by two, guide and final check rewritten, Khan article count recounted (52 articles, about 53,300 words).
- `lsat/app.js` has OFFSET = 2 so saved ticks and the special day rules still line up with the old day numbers.
- `lsat/quizzes.js` is rewritten: 4 LSAT-style questions per study sheet, each with an original short argument, practising that video's skill. Study sheet block is now 20 minutes; the extra 5 come from that day's practice block.
- The user chose to keep the LSAT test booklet PDFs for the daily practice and full tests. Real LSAT questions can't be copied onto the site.
- Checked in headless Edge: 49 days load, 14 study sheet blocks, Day 1 and 1 April dates right, a quiz with two-speaker passages shows and marks answers.
- Not seen yet: the page on a phone, the study sheet pop-up, the live site. Nothing uploaded.

## 2026-12-20 last: each day is notes and test, everything else is optional

- Each day now shows "Notes and test" first (buttons "Read the notes" and "Take the test"), then one section called "Optional links" with every other link: Khan articles and videos, LSAT booklet questions, casebook. Time blocks, minutes and the break reminder are no longer shown. The unused time-block code was removed from `lsat/app.js`.
- Pop-up titles say "Notes N" and "Test N". The Resources list has a "Notes" section.
- `lsat/plan.js` guide: removed the four paragraphs about minutes and time blocks, removed "Three hours available per day", rewrote the opening to explain notes, test and optional links.
- Only 13 of the 48 study days have notes (Day 9 has two). The other 35 days now show only optional links. The user has not yet said whether those days should stay.
- Checked in headless Edge: 14 notes-and-test sections, 48 optional-links sections, Day 1 and Day 2 look right.
- Later: "Optional links" is now a closed section that opens when tapped. The day's instructions are inside it. Checked closed and open in headless Edge.

## 2026-12-21 LSAT quiz review and official PDF downloads

- Audited `lsat/quizzes.js` (56 original short argument questions across 14 quizzes) against `lsat/lessons.js` and `lsat/plan.js`. Found sound answer keys, but a strong longest answer tell (38 of 56, 68%), a caution word tell (29% right vs 7% wrong), 4 choices instead of 5, and no notes or quizzes yet for Weaken, Helpful to know, Explain, Resolve a conflict, Worked examples, or Reading Comprehension.
- Downloaded the 5 free official LSAC disclosure booklet PDFs linked in `lsat/plan.js` into `C:\Users\Zachar\Downloads`:
  - `April-2022-LSAT-Disclosure-Booklet.pdf` (519,457 bytes)
  - `January-2023-LSAT-Disclosure-Booklet.pdf` (440,421 bytes)
  - `Disclosure-2024.pdf` (481,802 bytes)
  - `Disclosure-2025.pdf` (564,926 bytes, from `Disclosure%202025_accessible.pdf`)
  - `Disclosure-2026.pdf` (669,840 bytes, from `Disclosure%202026_accessible.pdf`)
- All 5 verified with valid `%PDF-` headers. Did not modify any site code (`lsat/quizzes.js`, `lsat/plan.js`, `lsat/style.css`) and did not copy copyrighted LSAC text onto the site.
- Later on 2026-12-21:
  - Rewrote `lsat/quizzes.js` with 70 **original** 5 choice (A to E) LSAT style Logical Reasoning questions (5 per study sheet across all 14 sheets). Zero LSAC PDF or third party text was copied.
  - Verified with Node audit script: 14 quizzes x 5 questions = 70 total, 5 choices each, strictly longest answer down from 68% to 16% (chance is 20%), average choice words 14.2 right vs 13.4 wrong, answer positions evenly spread (`14, 11, 16, 13, 16`), zero hyphens or dashes in quiz prose, zero draft notes.
  - Updated `lsat/style.css` for phone readability: 17px passages/questions/notes, open line height (1.7 to 1.72), subtle letter and word spacing, circular A to E choice badges via CSS counter, 48px minimum tap targets, full screen dialog layout at <=600px with `overflow: hidden` to avoid double scrollbars, and `overflow-wrap: break-word` with `min-width: 0`.
  - Visually verified `lsat/index.html#quiz-1` inside a true 390px x 844px iframe in headless Edge: clean wrapping, readable spacing, close button visible, badges aligned. Added `overflow: hidden` after noticing a second scrollbar on the dialog wrapper; not checked again on a real phone or uploaded yet.

## 2026-12-22 LSAT schedule rebuilt around the Khan Academy videos

- The user wants every lesson day to look exactly like Day 1: Read the notes, Take Practice Test, Real Quiz, then "Optional links" closed at the bottom with the videos inside. Monday (Day 1) is the model and must not change.
- `lsat/plan.js` has the same 48 dates plus 1 April. 35 are lesson days (18 argument lessons in Khan Academy order, then 17 reading passage lessons that group short videos). 13 are practice days: two practice LSATs on 3 February and 17 March, their reviews, timed sections, two essays and final review. All 121 Khan links are still there, once each.
- The 14 finished lessons are now Days 1 to 14. The 21 lessons from Day 15 (18 January) on are not written. The user said to make only the schedule for now, so those days show the same three buttons in grey with "Not written yet". Adding an entry to `lessons.js`, `quizzes.js` and `real-quizzes.js` with the day's video address turns them into normal buttons.
- `lsat/app.js`: each row's fifth value is now "lesson" or "practice". Practice days show their tasks openly. Saved ticks carry over through `oldPlaces` in `plan.js`. `lsat/style.css` has the grey style.
- The user does not mind that Real Quiz questions also appear in the two practice LSATs. Do not raise it again or swap them. The guide line about keeping those tests unseen was removed.
- The question list by skill lost its day column, because the numbers were already wrong.
- Full text of all 37 videos that still need notes is on puzzicle.org, checked to the end of each video. It leaves out anything only drawn on screen.
- Checked on a copy in headless Edge: all 49 days, the layout, and two old ticks carrying over. Not seen yet: a phone, and the live site. Nothing uploaded.

## 2026-12-22 later: quiz layout

- In the Practice Tests and Real Quizzes, the question is now on the left under a large "Question 1 of 7" heading and the answers are on the right. The explanation appears under the answers. Narrow screens stack the question above the answers. Changed `buildQuiz` in `lsat/app.js` and the end of `lsat/style.css`.
- All 46 Real Quiz answers were compared with the official LSAC keys in the PDFs and match. The AI-written explanations were not checked.
- Checked on a copy in headless Edge at computer, small window and phone widths. Not seen on a real phone or the live site. Nothing uploaded.
- Then the user asked for a whole question to fit on one screen without smaller text. On screens 760px and wider, quizzes now fill the window, spacing is tighter, each question gets its own screen, and the explanation sits under the question on the left. Text sizes did not change. All 116 questions were measured on a copy: every one fits at 1198x646 (about the user's window), before and after answering. In a smaller window a few long ones still scroll (3 at 1198x620, 15 at 1000x646).
- The user studies with someone on a video call, so on wide windows the quiz now leaves a 360px strip on the right free for the call and chat (`--call` in `lsat/style.css`). The strip shrinks in windows narrower than about 1510px.
- Quiz answers are now plain text that can be highlighted, with A to E buttons in a row underneath. After choosing, the right answer gets a green background and a wrong pick gets a red one, on both the text and the letter. Changed `buildQuiz` in `lsat/app.js` and the choice styles in `lsat/style.css`. On a copy, all 116 questions marked the correct answer and fit on one screen at 1536 wide. At 1198x646 three long ones run over by up to 13 pixels.
- The user is color blind, so the right answer now also gets a drawn happy face and a wrong pick a drawn sad face. The same face starts the explanation. They are drawings made by `face()` in `lsat/app.js`, not emojis.
