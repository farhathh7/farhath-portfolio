# Farhath M — Portfolio

A simple, responsive, single-page portfolio for a Cloud & DevOps learning journey.

## Run locally

No installation is required.

1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open `index.html` in a browser.

For the best development experience, use the VS Code **Live Server** extension and choose **Open with Live Server**.

## Files

- `index.html` — page content
- `styles.css` — all styling and responsive layout
- `script.js` — dark/light mode
- `README.md` — project notes
- `Dockerfile` — optional container setup
- `.dockerignore` — Docker ignore rules

## Docker

Docker is included only as an optional deployment setup. You do NOT need Docker installed to edit or view the portfolio.

Build:

```bash
docker build -t farhath-portfolio .
```

Run:

```bash
docker run --rm -p 8080:80 farhath-portfolio
```

Then open `http://localhost:8080`.

The Dockerfile uses Nginx only to serve the static website. It does not mean Docker is being presented as a current personal skill on the portfolio.

## Updating later

Keep the layout and edit the content in `index.html`.

As you actually learn and gain hands-on experience, update:
- Current Skill
- Currently Learning
- Hands-on Exposure
- Projects
- Learning Journey

Do not add a technology as a skill until you are comfortable explaining what you have actually done with it.
