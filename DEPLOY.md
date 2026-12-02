# Deploy to Vercel

1. Push this folder to your GitHub repository (the folders `01-…` to `04-…`, `src/`, `public/`, `index.html`, `package.json` and the other files must be in the repository root).
2. Open <https://vercel.com/new>, import the repository and keep the detected settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Click **Deploy**. Every later `git push` redeploys the site automatically.
4. Put the Vercel link into `README.md` (the commented line at the top) and submit the same link in Moodle.

## Things you can edit

| What | File |
|---|---|
| GitHub repository link used by every “GitHub” button | `site.config.json` |
| Name, bio, skills, experience, certificates, language levels | `src/data/profile.ts` |
| Project titles, findings, tags, team names | `src/data/projects.ts` |
| Colours (dark and light theme) | `:root` and `.light` at the top of `src/index.css` |

An item in `profile.ts` with a `url` becomes a clickable link; without `url` it stays plain text. For example, add `url: "https://www.coursera.org/account/accomplishments/..."` to a certificate, or `orgUrl: "https://..."` to an internship.

After changing a notebook or a project README, run `npm run content` and commit the updated `src/content/` and `public/` files.
