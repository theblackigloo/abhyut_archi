# Abhyutthanam Architecture — website

Plain static website (HTML, CSS, JavaScript and images). No build step is needed.

## Pages
- `index.html` — Home
- `projects.html` — all projects; each project is in `projects/`
- `upcoming.html` — upcoming designs, shown as 3D renders (old `/3d` links redirect here)
- `studio.html` — the studio and Ar. Vishal Sorathiya
- `contact.html` — contact details and FAQ

Photos are in `images/`, scripts in `js/`.

## Put it online with Vercel
1. Upload all these files to a GitHub repository, keeping the folders as they are.
2. On vercel.com: **Add New → Project**, pick the repository, leave every setting as it is, and click **Deploy**.
3. To use your own domain: Vercel → the project → **Settings → Domains**, add the domain, then copy the DNS records Vercel shows into the website of the company you bought the domain from.

Every time a file in the repository changes, Vercel updates the live site by itself within about a minute.
