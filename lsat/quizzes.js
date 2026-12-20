// One quiz per study sheet. Each question: [question, explanation, correct answer, wrong answers...].
// The page mixes the order of the answers, so the correct one is not always first.
const quizzes = {
1: [
 ["What is the main conclusion of an argument?", "The sheet defines the main conclusion as the statement that other statements support, which does not itself support anything else.", "The statement the others support, which supports nothing else", "Any statement that supports another statement", "The sentence with the hardest words", "The first sentence of the passage"],
 ["Which word usually signals evidence?", "Words like for, because and since show support for another statement. Therefore and thus usually signal a conclusion.", "Because", "Therefore", "Thus", "It is a given that"],
 ["What does \"It is a given that...\" usually tell you?", "It marks background, something the author is not trying to prove.", "Background the author isn't trying to prove", "The main conclusion", "Evidence for the conclusion"],
 ["When should you decide which sentence is the conclusion?", "Make your own prediction first, then look for the answer choice that matches it. This keeps tricky choices from misleading you.", "Before you look at the answer choices", "After reading all the answer choices", "Only when there is a signal word"],
 ["A choice repeats the passage's words but changes \"must\" into \"will enable\". What is wrong with it?", "\"Must\" shows something is necessary and \"will enable\" shows it is enough. Same words, different logical relationship.", "It changes the logical relationship", "Nothing, because the words match", "It is too short to be a conclusion"]
],
2: [
 ["What does an entailment question ask?", "It asks what must also be true if everything in the passage is true.", "Which statement must be true if the passage is true", "Which statement is most strongly supported", "Which statement weakens the argument"],
 ["A choice could be true, but it could also be false. Is it the answer?", "For entailment, could be true is not good enough. The answer has to be provable from the passage.", "No, it has to be true", "Yes, if it sounds reasonable", "Yes, if it uses words from the passage"],
 ["Which wording is easiest to prove?", "\"At least some\" means one or more, which is a small claim. \"Most\", \"on average\" and \"solely\" need much more proof.", "At least some", "Most", "Solely", "On average"],
 ["Should you judge whether the facts in the passage are believable?", "No. Accept every statement as true and focus on how the statements relate.", "No, accept every statement as true", "Yes, reject anything unrealistic", "Only if you know the topic well"],
 ["In the lipid example, why is choice E correct?", "Type A volunteers who shifted to type B now carry a higher risk, so risk rose for at least some volunteers.", "Type A volunteers who became type B prove risk rose for at least some", "Most volunteers ended up with lower risk", "Lower cholesterol was solely responsible for the change"]
],
3: [
 ["How is a strongly supported question different from an entailment question?", "A strongly supported answer only needs good support from the passage. An entailment answer must follow absolutely.", "The answer needs support, not proof", "The answer must be proven absolutely", "You may use outside knowledge"],
 ["Why is it usually not practical to predict the answer here?", "A passage can support so many possible claims that a specific prediction rarely helps. Check each choice instead.", "The passage can support too many possible claims", "The answer is always the longest choice", "The passage is never true"],
 ["A choice sounds sensible, but you need an extra assumption to justify it. What do you do?", "Support beats common sense. If the passage doesn't give you the information, cross the choice out.", "Eliminate it", "Pick it, since it's sensible", "Keep it if it uses the passage's words"],
 ["In the Beethoven example, why is choice D wrong?", "In the passage it was the hearing loss that was gradual. D moves \"gradually\" onto the music.", "It moves \"gradual\" from the hearing loss onto the music", "It talks about Beethoven's quality as a person", "It says composing was harder"],
 ["Which claim is safer and easier to support?", "Cautious wording like \"probably\" and \"different\" is much safer than a definite claim about better or worse.", "His later music would probably have been different", "His later music would have been of poorer quality", "Composing his later works was harder"]
],
4: [
 ["What is the correct answer in a disputes question?", "It is a claim one speaker would accept and the other would reject.", "A claim one speaker accepts and the other rejects", "A claim both speakers agree on", "A claim only one speaker talks about"],
 ["When you ask a speaker about a choice, what are the three possible answers?", "Each speaker can say yes, no, or \"I have never addressed this\".", "Yes, no, or never addressed it", "True, false, or maybe", "Strong, weak, or neutral"],
 ["The first speaker has no opinion on a choice. What next?", "Eliminate the choice right away. A disagreement needs an opinion from both speakers.", "Eliminate it without checking the second speaker", "Check the second speaker carefully", "Pick it if the second speaker has an opinion"],
 ["Using plus, minus and question mark notes, which pattern marks the answer?", "A plus for one speaker and a minus for the other shows a real disagreement.", "A plus for one speaker, a minus for the other", "A plus for both speakers", "A question mark for one speaker"],
 ["Someone says \"I love apples.\" Can you infer they think apples are the best fruit?", "No. Liking something is different from calling it the best, just as Huang calls root causes preferable, not the best way.", "No", "Yes", "Only if no other fruit is mentioned"]
],
5: [
 ["What does a technique question ask?", "It asks how the argument proceeds, meaning what the arguer actually does.", "How the argument proceeds", "What the main conclusion is", "Which statement is the weakest"],
 ["In the example, which phrase introduces the support?", "\"After all\" marks where the reason for the conclusion starts.", "After all", "Therefore", "For example"],
 ["What method does the arguer use in the example?", "The arguer compares harmful financial withdrawals with a theater stampede after a shout of fire.", "An analogy that compares two situations", "Experimental results", "An explanation of observed facts"],
 ["Why is choice E wrong?", "E describes applying a general claim to a particular case, but the passage discusses general principles. One part fails, so the whole choice fails.", "One required part of its description doesn't match", "It uses an unfamiliar term", "It is too long"],
 ["How can formal wording in a choice mislead you?", "Formal wording can distract you from checking what the argument actually does.", "It distracts you from checking what actually happens", "It always signals the right answer", "It means the choice is about the topic"]
],
6: [
 ["What does a role question ask?", "It asks what job a statement does within the argument, not what it is about.", "What a statement does in the argument", "What a statement means", "Whether a statement is true"],
 ["What does the pencil comparison show?", "A pencil can write, hold papers down or decorate hair. A statement can likewise do different jobs.", "The same thing can do different jobs", "Every statement has one meaning", "Conclusions always come last"],
 ["What should you do first in a role question?", "Find and mark the statement the question names, so you can keep track of it.", "Find and mark the statement named in the question", "Read all the answer choices", "Look for the word therefore"],
 ["What is a limited concession?", "It accepts part of an opponent's position while challenging the broader position.", "Accepting part of an opponent's view while challenging the rest", "Agreeing with the whole opposing argument", "Giving up the main conclusion"],
 ["In the school reform example, what role does \"the school system needs reform\" play?", "Both sides agree on it. The candidate concedes it, then challenges how much blame schools deserve. That makes E correct.", "A point both sides agree on, which the candidate concedes", "The main conclusion", "Evidence that schools get too much blame"]
],
7: [
 ["What is a principle?", "A principle is a broad rule that can govern many different situations.", "A general rule that can fit many situations", "A fact about one specific situation", "The main conclusion of the passage"],
 ["One part of a principle doesn't fit the passage. What do you do?", "Every part of the chosen principle must agree with the passage, so reject it.", "Reject it", "Keep it if most parts fit", "Keep it if it shares the topic"],
 ["What does the politician value enough to give up cheaper, better fruit?", "Preserving a distinctive way of life, a social concern, takes priority over the economic benefits.", "Preserving a distinctive way of life", "Making imported fruit popular", "More profitable use of farmland"],
 ["Why is choice B wrong?", "One trade-off doesn't show that producers' interests must always come first. B is too strong.", "It turns one decision into an \"always\" rule", "It is about consumers", "It agrees with the politician too closely"],
 ["What does the \"better late than never\" story about Anna show?", "Anna's late apology is one instance of a broad rule that fits many situations.", "One story can be an instance of a broad rule", "Apologies should always be made early", "Principles only fit one situation"]
],
8: [
 ["Two arguments share a topic. Does that make them parallel?", "No. The kind of conclusion and the kind of support must match, not the topic.", "No, the reasoning has to match", "Yes, the topic is what matters", "Only if they use the same words"],
 ["Which pattern describes the sugar argument?", "It rejects the claim that x cannot cause z, because x can cause y and y can lead to z.", "Rejects a denial that x can cause z, since x can cause y and y can lead to z", "Confirms that x is the main cause of z", "Shows that x and z have no connection"],
 ["What is the fastest way to eliminate choices?", "Check the conclusion first and drop a choice as soon as its conclusion differs.", "Check each conclusion first", "Read every choice in full twice", "Look for the same topic"],
 ["Why does choice D match?", "D rejects the claim that inferior oil can't cause poor mileage, through valve deterioration, the same middle link as y.", "It links inferior oil to poor mileage through valve damage", "It confirms a claim instead of rejecting it", "It links teachers and students"],
 ["A choice puts its conclusion first, but the original puts it last. Is it ruled out?", "No. Sentence order is about writing style. Match the roles and relationships instead.", "No, order doesn't matter if the reasoning matches", "Yes, the order must be the same", "Yes, conclusions must come last"]
],
9: [
 ["In an EXCEPT question, which choice is the right answer?", "The right answer is the one that does not illustrate the principle. The four matches are wrong answers.", "The one that does not match the principle", "The one that matches best", "The one with the longest story"],
 ["What do the stories of Alexandra and David show?", "Different people and settings can illustrate the same rule, here affection growing with separation.", "Different stories can show the same principle", "Every story needs its own principle", "Principles only apply to friends"],
 ["What principle do the sleep-deprived drivers illustrate?", "A physical condition prevents good judgment, including judging the impairment itself.", "A physical condition stops a person judging well", "Tired people should never drive", "People always know when they are impaired"],
 ["Why is B the exception?", "The students judge poorly because they dislike arithmetic, not because of a physical condition.", "The poor judgment comes from dislike, not a physical condition", "It is about students", "Nobody in it makes a judgment"],
 ["Choice A says drinking affects judgment about being too drunk to drive. What do you do with it?", "A matches the principle, and in an EXCEPT question a match is ruled out.", "Eliminate it because it matches", "Choose it because it matches", "Skip it because it's about driving"]
],
10: [
 ["What does a flaw question ask you to find?", "It asks why the reasoning is open to criticism, so look for the defect in this argument.", "A defect in this argument's reasoning", "The strongest piece of evidence", "A fact the passage leaves out by accident"],
 ["Where does the conclusion stop in the union example?", "\"Thus\" begins the conclusion, and it stops before \"since\", which introduces the claim that a majority disapproves.", "Just before the word since", "At the end of the passage", "At the word thus"],
 ["What do we know about students who don't know about the union attempt?", "Nothing. They might approve if they learned about it, so their view is unknown.", "Their view is unknown", "They oppose the union", "They support the union"],
 ["What is the flaw?", "The argument treats people who don't know about the attempt as people who oppose it. That confuses no approval with active disapproval.", "It treats lack of approval as active disapproval", "It relies on a long-standing practice", "It ignores other reasons to unionize"],
 ["Why is choice A wrong?", "The argument appeals to no long-standing practice, so A describes a different problem.", "The argument never appeals to a long-standing practice", "A is too vague", "A says the same thing as E"]
],
11: [
 ["What must the right answer match in a matching-flaws question?", "Several choices can be flawed. The right one makes the same kind of mistake.", "The same kind of reasoning mistake", "Any reasoning mistake", "The same topic"],
 ["What gap is in the critic's argument about novels?", "The critic only discusses psychological, action and romance novels. Other kinds of novels might succeed.", "The listed kinds may not cover all novels", "The critic never gives any examples", "The critic praises all novels"],
 ["How strong is the critic's conclusion?", "It says novels cannot contribute, a claim of impossibility, not just failure so far.", "It says success is impossible", "It says success is unlikely", "It says success happened in the past"],
 ["Why does choice A match?", "A rules out all economic improvement because particular methods weren't used, overlooking other ways, just as the critic overlooks other novels.", "It rules out all success because some ways failed", "It is also about books", "It predicts what will probably happen"],
 ["Why doesn't choice C match?", "C says writers are likely to be forgotten, a probable future. The critic claims current impossibility.", "Its conclusion is only probable, not impossible", "It is about writers", "It has no conclusion"]
],
12: [
 ["What is a necessary assumption?", "An unstated claim the argument depends on. It must hold for the argument to work.", "An unstated claim the argument depends on", "Any claim about the same topic", "A claim that proves the conclusion completely"],
 ["What new idea appears in the economist's conclusion but not in the evidence?", "Lowering income taxes is central to the conclusion but absent from the evidence.", "Lowering income taxes", "High prices", "Economic weakness"],
 ["What missing link does the argument need?", "It assumes a tax cut would make consumers less reluctant to spend. Choice D says this.", "A tax cut would make people more willing to spend", "More spending lowers prices", "Wages will fall if taxes stay high"],
 ["How does the negation test work?", "Take the claim away. If the argument falls apart, the claim was necessary.", "Remove the claim and see if the argument falls apart", "Make the claim stronger and see if it still fits", "Check if the claim uses words from the passage"],
 ["Why is choice E wrong?", "E is about government spending, which the economist never uses in the argument.", "The argument doesn't use government spending", "E reverses cause and effect", "E is too weak"]
],
13: [
 ["What does a sufficient assumption do?", "Added to the evidence, it makes the conclusion follow logically. A merely needed claim might not guarantee it.", "It makes the conclusion follow when added", "It is something the argument merely needs", "It weakens the argument"],
 ["What is Morris's main conclusion?", "Computers will have little impact on education. His point about memorization drills is a concession.", "Computers will have little impact on education", "Computers are useful for memorization", "Human teachers are indispensable"],
 ["What rule connects Morris's evidence to his conclusion?", "Anything that can't help with higher intellectual functions can't have a substantial impact on education.", "Whatever can't help higher thinking can't greatly affect education", "Memorization is needed for higher thinking", "Students know computers before school"],
 ["\"Being at the beach requires sunscreen.\" Which means the same thing?", "Reversing and negating the rule gives an equivalent: no sunscreen rules out being at the beach.", "If you have no sunscreen, you aren't at the beach", "If you have sunscreen, you're at the beach", "If you're not at the beach, you have no sunscreen"],
 ["Why are choices A, B and C wrong?", "They focus on the memorization side remark and never connect higher functions to educational impact.", "They focus on memorization, a side remark", "They are about computers", "They make the conclusion follow too strongly"]
],
14: [
 ["How do you test a choice in a strengthen question?", "Assume the choice is true and check whether it helps, hurts or leaves the reasoning unchanged.", "Assume it's true and see if it helps the argument", "Check whether it's realistic", "Look for the same words as the conclusion"],
 ["What gap is in the exercise study argument?", "Exercise and lower death rates occur together, but the conclusion claims exercise causes longer life.", "It moves from things happening together to one causing the other", "The people were different ages", "The study was too small to count"],
 ["Why does choice A weaken the argument?", "If non-exercisers ate less healthy diets, diet could explain the different death rates.", "Diet could explain the difference instead", "It proves exercise works", "It is about time, not health"],
 ["Why does choice D strengthen the argument?", "If researchers decided at random who exercised, prior health is less likely to explain the result.", "Random assignment means prior health didn't decide who exercised", "It shows exercisers care about their health", "It proves no other explanation exists"],
 ["Must a strengthener rule out every other explanation?", "No. It only needs to make the conclusion better supported, for example by answering one possible weakener.", "No, it only needs to add support", "Yes, it must prove the conclusion", "Yes, or it weakens the argument"]
]
};
