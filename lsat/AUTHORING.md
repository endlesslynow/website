# Writing LSAT lessons and quizzes

## What every new lesson includes

1. **Watch the video lesson** using the exact URL in [plan.js](plan.js). The schedule matches the sheet to the video by URL.
2. **Read the notes** in [lessons.js](lessons.js), including a worked example with a solution the student can reveal.
3. **Take Practice Test** with five original questions in [quizzes.js](quizzes.js).
4. **Real Quiz** with matching official questions in [real-quizzes.js](real-quizzes.js).

Append the next consecutive sheet number and use it in all three data files. Keep existing numbers stable because saved scores and completion marks depend on them. Use [Practice Test 1](index.html#quiz-1) and [Real Quiz 1](index.html#real-1) as examples.

Use [Sheet 1, Identify the conclusion](index.html#sheet-1), as the model for new lessons. Its source is entry 1 in [lessons.js](lessons.js). Compare the exercise with the [Khan Academy transcript on Puzzicle](https://puzzicle.org/test-prep/lsat-prep/v/logical-reasoning-video-identify-the-conclusion-lesson), especially 0:53 through 5:34. The student gets to predict the conclusion, choose an answer and then see exactly how D changes what is sufficient into what is necessary. Aim for that level of detail on every tempting wrong answer.

## Before writing

1. Match the lesson to its URL in plan.js. Check the title, duration and example against the video or full transcript. A topic guide alone cannot tell you what the instructor demonstrated.
2. Read through the end. Record the timestamps for the task, method, example, every answer choice, useful analogies, shortcuts, warnings and closing advice. Check the video for diagrams or markings the transcript leaves unclear. Flag anything you could not verify.
3. Solve the example independently. Identify the exact step that makes the correct choice work and the first place each alternative fails. Recheck any mismatch with the instructor.

## Write the sheet

Keep the existing numbered sections, with short explanations of what each idea means, why it matters and how to use it. Finish with a Simple Explanation that a beginner could follow. Let the lesson determine the amount of detail. Seven headings alone tell you little about coverage.

Give enough of the passage, question and five choices in your own words for someone to solve the problem without opening the video. Preserve who said what, the direction of each relationship, time limits, quantities, certainty and any EXCEPT wording. Keep the video’s choice order in the notes. Place the solution inside a details element with a clear summary. Explain the prediction, the correct answer and each rejected choice. Show how to apply the method to a wrong answer as well as a right one.

Keep examples that teach a distinct step. For instance, [Sheet 12](index.html#sheet-12) compares what happens when you negate C and D. If the instructor draws a diagram, describe each link in words. Label extra practice separately. Credit the source, link to the transcript, include useful timestamps and retain the applicable license and adaptation notice.

## Step 3. Write and check the practice test

Create five original questions in [quizzes.js](quizzes.js) under the sheet number. Each array contains the passage, question, explanation, correct answer and four distractors in that order. The page changes the displayed position of the correct answer. Refer to choices by meaning in the explanation.

Use new settings and vary the reasoning. Make the strongest distractor close enough to teach a specific distinction. Read each question without the key, then try to defend every alternative. Rewrite it if two answers work or the intended answer needs an unstated fact. Check every explanation against the final choices.

- For must-be-true questions, try to make the answer false while keeping every premise true.
- For disputes, find evidence that the speakers take opposing positions on the same claim.
- For matching questions, map both arguments or rules. For EXCEPT, verify all four matches.
- For necessary assumptions, negate the answer and check whether the reasoning survives. For sufficient assumptions, add it and try to construct a counterexample.
- For strengthen and weaken questions, check that the new evidence is consistent with the passage and changes support for the exact conclusion.

## Step 4. Build the Real Quiz

Search the LSAC disclosure PDFs in Downloads, including the April 2022 and January 2023 booklets and Disclosure-2024.pdf through Disclosure-2026.pdf. Read the exam date inside the booklet. Disclosure-2026.pdf contains the September 2025 exam.

Read the passage and question together. Select questions that test the exact skill taught in the lesson. For example, asking what role a conclusion plays is different from asking which claim is the conclusion. Use as many directly relevant questions as you can verify. Check for duplicates by exam, section and question number.

Store each question in this order in the array for the sheet number.

```js
[examDate, logicalReasoningSection, pdfPage, questionNumber, passage, prompt, choices, correctIndex, explanation]
```

Count Logical Reasoning sections from 1 in booklet order. Use the PDF viewer's page number starting at 1. Preserve the wording and A–E order. Compare extracted text with the original page for missing lines, misplaced speaker names, headers and broken words. Match the exam form, section column and question row in the official answer key. Convert A–E to 0–4 and confirm that the stored index selects the keyed choice.

Write an original explanation of the decisive reasoning and why the closest alternative fails. Keep the material on the private site. If no verified question fits, report the gap and leave the lesson marked incomplete. Avoid publishing a broken quiz link or filling the Real Quiz with invented questions.

## Check the finished page

Compare the finished sheet with the timestamp list. Read it once without the video. Check the title and video link against plan.js. Preserve UTF-8.

Use a fresh browser profile to protect personal progress. Open the lesson from the schedule and check all four steps. Reveal the worked solution, follow **Take Practice Test**, then use the results link to open **Real Quiz**. Also check the direct links from the notes and schedule.

Try right and wrong answers on both quizzes. Verify the highlighted answer, explanation, locked choices, score denominator and return link. Finish the quizzes with different scores, reload and confirm both scores and checkboxes persist independently. Retake one and verify the other stays unchanged.
