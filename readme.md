# 🌀 Blurry Loading Project

A simple and visually appealing loading animation built with **HTML**, **CSS**, and **JavaScript**.  
As the percentage increases from 0% to 100%, the **background image** gradually becomes clear while a **green progress bar** fills up below the loading text.


## 📸 Preview

When you open the project:
- A blurred background image appears.
- A loading text (`0% → 100%`) displays in the center.
- A green progress bar underneath the text fills smoothly.
- Once the loading reaches 100%, both the text and bar fade out, leaving the clear image visible.

---

## 🧠 What I Learned

Through this project, I learned:
- How to use `setInterval()` to create smooth animations.
- How to use CSS `transition` and `filter` properties for fade and blur effects.
- How to dynamically update elements using JavaScript.
- How to link HTML, CSS, and JS files correctly.
- How to center elements using Flexbox.
- How to use a custom **scale function** to map one range of numbers to another.

---

## 🧩 Folder Structure



blurry-loading/
│
├── index.html # Main HTML file
├── style.css # Styling (background, text, progress bar)
├── script.js # Animation and logic
└── 1735635739874.jpg # Background image


---

## ⚙️ How It Works

1. **HTML** sets up the structure (background, loading text, and progress bar).  
2. **CSS** styles and positions the elements, adding smooth transitions.  
3. **JavaScript**:
   - Increases the `load` value from 0 → 100.
   - Updates the text, progress bar width, and background blur.
   - Uses a helper function `scale()` to smoothly map values.
   - Fades out the text and bar after completion.

---

## 🚀 How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/yourusername/blurry-loading.git


Open the project folder.

Double-click index.html or open it in your browser.

That’s it — your animation will start immediately!

# 🧮 The Scale Function

This small function maps one range of values to another — it’s the secret behind the smooth transitions:

const scale = (num, in_min, in_max, out_min, out_max) => {
  return ((num - in_min) * (out_max - out_min)) / 
         (in_max - in_min) + out_min;
};

## Screenshot
![Preview1](./screenshot%201.png)
![Preview2](./screenshot%202.png)

## 🌐 Live Demo
🔗 [View Project on GitHub Pages](https://ott-tech.github.io/blurry-loading/)

### 🧑🏽‍💻 Author

Oluwaferanmi Akinkuehin
Beginner Frontend Developer | Learning JavaScript
💡 "Every project, no matter how small, builds confidence."

## 🕊 License

This project is open source and available under the MIT License