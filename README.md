# 📅 Age Calculator App

A clean and interactive age calculator that allows users to input their birth date and get their exact age in years, months, and days with real-time validation and animated output.

This project is a solution to the [Frontend Mentor Age Calculator App challenge](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q).

---

## 🚀 Live Demo

- 🔗 Live Site: [Age calculator](https://bahaamedhat1.github.io/Age-Calculater-Frontend-mentor-solution/)

---

## 📸 Preview

![Preview](./assets/images/preview.png)

---

## 🎯 Features

- Calculate exact age (years / months / days)
- Fully validated date input
  - Empty fields handling
  - Month range (1–12)
  - Day validation based on month
  - Future date prevention
- Real-time error messages
- Smooth UI updates
- Animated number output
- Responsive design for all devices

---

## 🛠️ Built With

- HTML5 (semantic structure)
- CSS3 (Flexbox + responsive layout)
- Vanilla JavaScript (ES Modules)
- Date validation logic (custom implementation)
- CDN integration for utility library

---

## 📚 What I Learned

- How to validate real-world date inputs correctly
- Handling edge cases like month length differences
- Using `Date` object properly for calculations
- Working with ES Modules in browser
- Using CDN imports with `type="module"`
- Building reusable UI validation functions
- Creating smooth number animations with JS

---

## ⚙️ Key Implementation

### Date Calculation

```js
import { intervalToDuration } from "https://cdn.jsdelivr.net/npm/date-fns@3.6.0/+esm";

const result = intervalToDuration({
  start: new Date(year, month, day),
  end: new Date(),
});
```

## 🎯 The Challenge

Users should be able to:

- View an age in years, months, and days after submitting a valid date through the form
- Receive validation errors if:
  - Any field is empty when submitted
  - Day is not valid for the selected month
  - Month is not between 1–12
  - Year is in the future or outside allowed range
  - The entered date is not a real calendar date (e.g. 31/04/1991)
- View a responsive layout across different screen sizes
- See hover and focus states for all interactive elements
- See the age values animate smoothly after submission

---

## 👨‍💻 Author

- GitHub: [BahaaMedhat1](https://github.com/BahaaMedhat1)
- Frontend Mentor: [BahaaMedhat1](https://www.frontendmentor.io/profile/BahaaMedhat1)
- Linkedin: [Bahaa Wanas](https://www.linkedin.com/in/bahaa-wanas-9797b923a/)
