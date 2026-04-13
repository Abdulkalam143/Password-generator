# 🔐 PassForge — Password Generator

> **Day 11 of #100DaysOfCode** — A cryptographically secure password generator built with pure HTML, CSS, and Vanilla JavaScript. Zero frameworks. Zero dependencies.

![PassForge Preview](https://img.shields.io/badge/Day-11%20%2F%20100-00ffcc?style=for-the-badge&labelColor=0d1117)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🚀 Live Demo

🌐 **[View Live →](https://abdulkalam143.github.io/PassForge)**

---

## 📸 Features

| Feature | Description |
|---|---|
| 🔐 Secure Generation | Uses `crypto.getRandomValues()` — cryptographically secure, not `Math.random()` |
| 📏 Length Slider | Adjust password length from 4 to 20 characters with live preview |
| ✅ Character Options | Toggle Uppercase, Lowercase, Numbers, and Symbols |
| 💪 Strength Indicator | Real-time Weak / Fair / Strong / Max rating |
| 📋 Copy to Clipboard | One-click copy with animated success feedback |
| ⌨️ Keyboard Shortcut | Press `Enter` anywhere to generate a new password |
| 📱 Fully Responsive | Works seamlessly on mobile, tablet, and desktop |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup with ARIA attributes
- **CSS3** — Custom properties, Grid, Flexbox, animations, dark cyberpunk theme
- **Vanilla JavaScript** — No frameworks, no libraries, pure DOM manipulation

---

## 🐛 Problems I Faced & How I Fixed Them

### Problem 1 — DOM returned `null` on page load
All `getElementById()` calls were at the top of `script.js`, outside any event listener. The browser hadn't finished parsing the HTML yet, so every reference returned `null` silently.

**Fix:** Wrapped all DOM queries inside `DOMContentLoaded` — guaranteed to run only after the full HTML is parsed.

```js
// ❌ Wrong — runs before DOM is ready
const btn = document.getElementById('generateBtn'); // null!

// ✅ Correct — runs after DOM is fully loaded
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('generateBtn'); // works!
});
```

---

### Problem 2 — Slider moved but length didn't update
The `input` event listener was bound to a `null` element (same root cause as above), so it was silently doing nothing. The slider rendered fine visually but had zero effect.

**Fix:** Moving all DOM refs inside `DOMContentLoaded` resolved this automatically.

---

### Problem 3 — `Math.random()` is not secure for passwords
The first version used `Math.random()` to pick characters. That's fine for games — not for security-sensitive output like passwords.

**Fix:** Switched to `crypto.getRandomValues()` with rejection sampling to eliminate modulo bias.

```js
function secureRandom(max) {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / max) * max;
  let result;
  do {
    crypto.getRandomValues(array);
    result = array[0];
  } while (result >= limit);
  return result % max;
}
```

---

### Problem 4 — First character always from the same set
Without shuffling, the password always started with an uppercase letter (the first guaranteed character from the selected sets).

**Fix:** Added a Fisher-Yates shuffle after building the character array.

```js
// Fisher-Yates shuffle
for (let i = password.length - 1; i > 0; i--) {
  const j = secureRandom(i + 1);
  [password[i], password[j]] = [password[j], password[i]];
}
```

---

## 📁 Project Structure

```
PassForge/
├── index.html       # Semantic HTML structure with SVG icons
├── style.css        # Dark cyberpunk theme, animations, responsive layout
├── script.js        # Password logic, strength analysis, clipboard API
└── README.md        # You are here
```

---

## ⚙️ How to Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Abdulkalam143/PassForge.git

# 2. Navigate into the folder
cd PassForge

# 3. Open in browser
# Simply open index.html in any modern browser
# OR use VS Code Live Server extension
```

No build steps. No npm install. Just open and run. ✅

---

## 💡 Key Learnings

- **JavaScript execution order matters** — the DOM isn't ready until `DOMContentLoaded` fires
- **`Math.random()` ≠ secure** — always use `crypto.getRandomValues()` for anything security-related
- **Fisher-Yates shuffle** is the correct way to randomize array positions without bias
- **Rejection sampling** eliminates modulo bias when mapping random numbers to a range
- Building without frameworks forces you to truly understand what's happening under the hood

---

## 🔗 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shaik-abdul-kalam)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Abdulkalam143)
[![Portfolio](https://img.shields.io/badge/Portfolio-00ffcc?style=for-the-badge&logo=firefox&logoColor=black)](https://abdulkalam143.github.io)

---

## 📅 #100DaysOfCode Journey

| Day | Project |
|-----|---------|
| Day 3 | [ShopNova — Amazon-style E-commerce UI](https://github.com/Abdulkalam143/ShopNova) |
| Day 4–5 | [ViewTube — YouTube Clone](https://github.com/Abdulkalam143/Youtube-Clone-ViewTube) |
| Day 7–8 | [Interactive 3D Portfolio](https://github.com/Abdulkalam143/Interactive-3D-portfolio) |
| Day 9 | [Rapido Clone — Bike Taxi App](https://github.com/Abdulkalam143/Rapido-Clone) |
| **Day 11** | **PassForge — Password Generator** ← You are here |

---

> *"Don't just build projects. Understand why they break."*

⭐ Star this repo if you found it helpful!
