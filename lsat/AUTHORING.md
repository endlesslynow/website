# Writing LSAT lessons and quizzes

Use [Sheet 1, Identify the conclusion](index.html#sheet-1), as the model for new lessons. Its source is entry 1 in [lessons.js](lessons.js). Compare the exercise with the [Khan Academy transcript on Puzzicle](https://puzzicle.org/test-prep/lsat-prep/v/logical-reasoning-video-identify-the-conclusion-lesson), especially 0:53 through 5:34. The student gets to predict the conclusion, choose an answer and then see exactly how D changes what is sufficient into what is necessary. Aim for that level of detail on every tempting wrong answer.

## Before writing

1. Match the lesson to its URL in plan.js. Check the title, duration and example against the video or full transcript. A topic guide alone cannot tell you what the instructor demonstrated.
2. Read through the end. Record the timestamps for the task, method, example, every answer choice, useful analogies, shortcuts, warnings and closing advice. Check the video for diagrams or markings the transcript leaves unclear. Flag anything you could not verify.
3. Solve the example independently. Identify the exact step that makes the correct choice work and the first place each alternative fails. Recheck any mismatch with the instructor.

## Write the sheet

Keep the existing numbered sections, with short explanations of what each idea means, why it matters and how to use it. Finish with a Simple Explanation that a beginner could follow. Let the lesson determine the amount of detail. Seven headings alone tell you little about coverage.

Give enough of the passage, question and five choices in your own words for someone to solve the problem without opening the video. Preserve who said what, the direction of each relationship, time limits, quantities, certainty and any EXCEPT wording. Keep the video’s choice order in the notes. Place the solution inside a details element with a clear summary. Explain the prediction, the correct answer and each rejected choice. Show how to apply the method to a wrong answer as well as a right one.

Keep examples that teach a distinct step. For instance, [Sheet 12](index.html#sheet-12) compares what happens when you negate C and D. If the instructor draws a diagram, describe each link in words. Label extra practice separately. Credit the source, link to the transcript, include useful timestamps and retain the applicable license and adaptation notice.

## Write and check the quiz

Create five original questions in [quizzes.js](quizzes.js) under the sheet number. Each array contains the passage, question, explanation, correct answer and four distractors in that order. The page changes the displayed position of the correct answer. Refer to choices by meaning in the explanation.

Use new settings and vary the reasoning. Make the strongest distractor close enough to teach a specific distinction. Read each question without the key, then try to defend every alternative. Rewrite it if two answers work or the intended answer needs an unstated fact. Check every explanation against the final choices.

- For must-be-true questions, try to make the answer false while keeping every premise true.
- For disputes, find evidence that the speakers take opposing positions on the same claim.
- For matching questions, map both arguments or rules. For EXCEPT, verify all four matches.
- For necessary assumptions, negate the answer and check whether the reasoning survives. For sufficient assumptions, add it and try to construct a counterexample.
- For strengthen and weaken questions, check that the new evidence is consistent with the passage and changes support for the exact conclusion.

## Check the finished page

Compare the finished sheet with the timestamp list. Read it once without the video. Check the lesson number, title and video link against plan.js and use the same number in both data files. Preserve UTF-8. Open the sheet from the schedule, reveal the solution, follow the test link and check all five questions. Test both correct and wrong responses, feedback, final score and the return link in a fresh browser profile so personal progress stays untouched.
