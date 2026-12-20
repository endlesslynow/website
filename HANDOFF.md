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
