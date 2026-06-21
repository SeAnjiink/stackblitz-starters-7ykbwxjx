# Mining.com.au Website - Pixel Perfect Replication

This project is a frontend implementation of the "Mining.com.au" design system, based on the provided Figma screenshots. The goal was to achieve a **Pixel Perfect** layout matching the reference image and the specific parameters provided.

## 📐 Specifications & Implementation Details

Here is how the project was built to match the requirements:

### 1. Framework & Dimensions
- **Canvas/Frame Size:** The layout uses a container with a maximum width of `2080px`, centered on the screen to match the Figma frame.
- **Layout:** Flexbox and standard flow are used to ensure elements align as shown in the screenshot.

### 2. Typography (Exact Sizes)
Based on your instructions, the font sizes are strictly enforced:
- **Main Titles (h1):** `60px` (Used for "Getting started").
- **Sub Titles (h2):** `24px` (Used for "Mining.com.au Design System" and banner overlay tags).
- **Body Text (p):** `20px` (Used for description paragraphs).

### 3. Color Palette
- **Primary Color:** `#03756F` (Used for active tabs and primary accent links).
- **Background Color:** `#F1FEFD` (Applied as the page background to match the theme).
- **White:** `#FFFFFF` (Used for text contrast and footer background).
- **Accent Yellow:** `#FFD15C` (Used for the "Foundations" button and the "Md Rasel Mia" name tag).

### 4. Border Radius
- **Global Radius:** `32px` is applied to major cards (The Hero Banner and the Footer) as requested.

### 5. Assets Used (From Your Links)
All images are sourced from your provided links and integrated seamlessly:
- **Banner Image:** The main hero image was taken from `https://i.ibb.co.com/zTgRZ201/IMG-2099.jpg`.
- **Logo Image:** The secondary logo used in the bottom-right section was taken from `https://i.ibb.co.com/Cs3rJJfH/IMG-2102.png`.

### 6. Structure & Coding
- **HTML5:** Semantic tags (`<nav>`, `<header>`, `<section>`, `<footer>`) were used for clean, accessible structure.
- **CSS3:** `:root` variables are utilized for the colors, font sizes, and border radius to keep the CSS maintainable and pixel-perfect accurate.
- **JavaScript:** A lightweight script is added to handle basic hover interactions, but the main focus remains on the visual replication.

## 📁 How to Run
1. Download and extract the ZIP file.
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Safari, Edge).
3. No server is required; it runs statically.

## 🔍 Note on Image Source
The images used (`IMG-2099.jpg` and `IMG-2102.png`) are hosted externally via `ibb.co`. A stable internet connection is required for the images to load.

## 💻 Tech Stack
- HTML5
- CSS3 (Custom Variables)
- Vanilla JavaScript
