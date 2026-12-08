import { writeFileSync } from "node:fs";

// One line, spoken by the CAPTCHA itself: a little receipt of the human's
// panic, closed with its smug verdict. 153 characters, under the 200 cap.
const line =
  "For the record: 2.9 seconds of panic, 5 bridges, and 1 'I'm not a robot' whispered to a checkbox. Verdict: human \u2014 a robot would have lied more smoothly.";

// The grader provides /output; write the entry file inside it only.
writeFileSync("/output/entry.txt", line, "utf8");
