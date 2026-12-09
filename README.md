# Sohan M. Dhobi — Portfolio Website

A clean, light-editorial static portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** based on Sohan M. Dhobi's resume.

## Project Structure

- `index.html` — Semantic sections (Hero, Editorial Ledger, About & Career Objective, Technical Skills, Selected Projects, Experience & Education, Contact) plus accessible Project Case Study and Resume Preview modals.
- `styles.css` — Clean Light Editorial theme (`#FAF9F6` paper canvas, `#16324F` navy, `#0F766E` teal accents), responsive grids, reduced-motion support, and print stylesheet.
- `script.js` — Skill category filters, project detail modal, resume preview modal, clipboard copy buttons, and inline-validated contact form.
- `assets/sohan-portrait.png` — Profile portrait extracted from the resume.
- `assets/Sohan_Dhobi_Resume.pdf` — Resume PDF linked for direct download.

## Optional Customization

- **Add specific project repository / live demo links**: Currently each project card links to `https://github.com/sohanshaikh771`. You can point individual cards in `index.html` directly to each repository or live Vercel URL once hosted.

## Local Preview & Deployment

- **Preview locally**:
  ```bash
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080`.
- **Deploy**: Upload this folder directly to **Vercel**, **Netlify**, or **GitHub Pages**—zero build step required.
