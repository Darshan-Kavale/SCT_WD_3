# QuizVerse – The Ultimate Quiz Challenge

SkillCraft Technology Web Development Internship – Task 03. A fully client-side quiz game built with HTML5, CSS3 and vanilla JavaScript (no frameworks, no backend).

## Run in VS Code
1. Open the `SCT_WD_3` folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.
3. Or simply double-click `index.html` to open it in any modern browser.

## Features
- Welcome screen: category (6), difficulty (Easy/Medium/Hard), 5/10/15 questions, sound toggle, how-to-play, best score.
- Three question types: single choice, multiple select (all-or-nothing scoring), fill in the blank (case-insensitive, trimmed).
- Shuffled questions and options every game; options are remapped so answers stay correct.
- Per-question countdown (30/25/20 s) based on timestamps, pausing when you navigate away and stopping on every screen change.
- Time-out auto-submits the current selection or marks the question unanswered.
- Previous/Next navigation with saved answers, Submit Answer with instant feedback, correct answer and explanation.
- Submitted questions are locked, so points can never be counted twice (score is calculated from final statuses).
- End Quiz, Restart and Home all ask for confirmation.
- Results: message, animated score ring, performance level, score, correct/incorrect/unanswered, accuracy, time taken, full answer review.
- Sound effects generated with the Web Audio API (no audio files), toggle on home and quiz screens.
- Best score saved in localStorage.
- Keyboard: 1–4 / A–D select, Enter submits or continues, ← → navigate.
- Responsive from phones to desktops, visible focus states, reduced-motion support.

## Adding questions
Add rows to `BANK` in `script.js`:
`[category, difficulty, type, question, options, answer, explanation]`.
If a category/difficulty has fewer questions than requested, the quiz tops up from the same category, then from others.

## Manual testing checklist
- [ ] Single choice: only one option stays highlighted.
- [ ] Multi-select: correct set scores; missing or extra option scores 0.
- [ ] Fill-in: `  TOKYO ` is accepted; empty submit shows a warning.
- [ ] Previous/Next keep selections; submitted questions stay locked.
- [ ] Timer resets per question, pauses when leaving, turns red under 5 s.
- [ ] Letting time run out marks the question unanswered (or submits the selection).
- [ ] Submitting twice or pressing Enter repeatedly never adds extra points.
- [ ] Results counts add up to the total; percentage and accuracy are correct.
- [ ] Review lists your answer, correct answer and explanation for every question.
- [ ] Sound toggle mutes effects; preference persists.
- [ ] Best score appears on the home screen after a reload.
- [ ] Restart, Play Again and Back to Home work without refreshing; timer stops on results/home.
- [ ] No horizontal scrolling at 360 px width; buttons are easy to tap.
