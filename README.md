# Linzhuo Bai Portfolio Website

A dark, tech-meets-personal portfolio website built with plain HTML, CSS, and JavaScript.

## Pages (16 total, 3 navigation levels)

**Level 1 — Main navigation**
- `index.html` — Landing page
- `about.html` — About me
- `video.html` — Self-introduction video placeholder
- `philosophy.html` — Learning philosophy
- `volunteer.html` — Volunteer & social practice
- `hobbies.html` — Hobbies & interests
- `resume.html` — Resume page with PDF download
- `contact.html` — Contact information

**Level 2 — Section hubs**
- `projects/index.html` — All projects overview
- `academics/index.html` — Academics overview

**Level 3 — Detail pages**
- `projects/robot-competition.html`
- `projects/challenge-cup.html`
- `projects/statistical-modeling.html`
- `academics/achievements.html`
- `academics/coursework.html`
- `academics/research.html`

## How to edit content

Most content is stored in `assets/js/data.js`. Open that file and change the text inside the quotes.

Common edits:
- **Name / bio / contact info**: edit `siteData.personal` and `siteData.contact`.
- **Projects**: edit `siteData.projects`. Adding a new project will automatically add it to the Projects overview page.
- **Courses / achievements / research**: edit `siteData.academics`.
- **Navigation**: edit `siteData.navigation`. If you add a page, add it there too.
- **Colors / fonts**: edit `assets/css/style.css`.

## How to add images

1. Put image files in `assets/images/`.
2. Update the image path in `data.js` or directly in the HTML file.

## How to add the self-introduction video

Open `video.html` and replace the placeholder block with either:
- An embed `<iframe>` from YouTube/Bilibili.
- A local `<video controls src="assets/videos/your-video.mp4"></video>` tag.

## How to update the resume PDF

Replace `assets/resume.pdf` with your latest PDF file. Keep the same filename.

## How to add or remove pages

1. Create a new `.html` file (copy an existing page as a template).
2. Update the page title, heading, and content.
3. Add the page to `siteData.navigation` in `data.js` so it appears in the menu.
4. Add a breadcrumb entry on the new page using `buildBreadcrumb([...])`.

## Deployment

This is a static website. It can be opened directly in a browser or deployed to any static hosting service.
