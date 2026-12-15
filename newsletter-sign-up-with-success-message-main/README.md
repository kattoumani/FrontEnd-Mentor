# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

**Scope:** I only built the **desktop** layout. I chose to spend my time on the JavaScript logic rather than on responsive design, so the mobile and tablet versions are not implemented.

### Screenshot

![Desktop screenshot of the sign-up form](./screenshot.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom `@font-face` (self-hosted Roboto)
- Flexbox
- Vanilla JavaScript (no framework, no build step)

### What I learned

- **Listening to `submit` rather than `click`.** `submit` fires for both the button click and the Enter key, so it describes the intent ("send the form") and not the gesture. `event.preventDefault()` stops the page from reloading.
- **Turning off native validation with `novalidate`.** Otherwise the browser shows its own bubbles and blocks the `submit` event before my code runs.
- **Constraint Validation API.** `validity` belongs to the `<input>` element, not to its value. An `<input type="email">` without `required` considers an empty value valid, so emptiness has to be checked separately.
- **Toggling state with the `hidden` attribute and `classList`.** The two cards (form and success) are siblings, and the script switches between them. Since `display: flex` on a card overrides the browser's default `[hidden]` style, a `[hidden] { display: none !important; }` rule is needed.
- **CSS specificity.** `.input-error` alone loses against `input[type="email"]`, so the error style uses `input[type="email"].input-error`.
- **`@font-face`** needs one block per font file, each with its own `font-weight`.

```js
function isValidEmail(email) {
    return (email.value.trim() !== "") && (email.validity.valid);
}
```

### Continued development

- Responsive layout (mobile and tablet).
- Accessibility of the error state: `aria-invalid` and `aria-describedby` should be set by the script only while the field is in error.
- Stricter email validation with a regular expression. The browser currently accepts addresses such as `name@domain` without a top-level domain.

### Useful resources

- [MDN - Constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation) - explains `validity` and why `novalidate` matters.
- [MDN - `Element.classList`](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList) - adding and removing the error class.
- [regex101](https://regex101.com/) - to test regular expressions step by step.

### AI Collaboration

I used Claude Code as a code reviewer and mentor, not to write the solution.

- **How:** it reviewed my HTML before I started the CSS, compared screenshots of my page with the designs, and gave hints when I was stuck (for example the `src` instead of `href` on my stylesheet link, or a `validity` check that always returned false).
- **What worked well:** being asked to explain my approach before coding, and debugging with DevTools and `console.log`.
- **What I did myself:** all the HTML, CSS and JavaScript.

## Author

- Website - Kassim Attoumani
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
