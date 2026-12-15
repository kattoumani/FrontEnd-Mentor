# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Assistant behavior

`AGENTS.md` is the source of truth for how to help on this challenge: guide with hints and explanations, and let the user write the code (no copy-paste solutions).

@AGENTS.md

## Running the project

Static HTML/CSS/vanilla JS: no package manager, build step, linter or tests. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Verification is manual, against the JPGs in `design/`.

## Architecture

A Frontend Mentor challenge (newsletter sign-up with success message) built as a single page: `index.html`, `style.css`, `index.js`.

The page has two states living in the same document, the sign-up form (`.main`) and the success message (`.thanks-subscribing`). JavaScript switches between them: a valid submit shows the success message containing the submitted email, and "Dismiss message" returns to the form.

## Requirements

- Validation errors for an empty field and for a badly formatted email.
- Success message displays the email the user entered.
- Hover and focus states on all interactive elements.
- Responsive from 320px up; designs are drawn at 375px and 1440px. `assets/images/` has separate mobile, tablet and desktop illustrations.

Colors and typography (Roboto 400/700, local files in `assets/fonts/`) are defined in `style-guide.md`.
