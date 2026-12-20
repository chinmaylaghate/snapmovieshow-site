# SnapMovieShow website

The public website for SnapMovieShow, served by GitHub Pages. It holds the App Store's required pages:

| Page | File | App Store Connect field |
| --- | --- | --- |
| Home | `index.html` | Marketing URL |
| Privacy policy | `privacy.html` | Privacy Policy URL |
| Support | `support.html` | Support URL |
| Press kit | `press.html` | Useful for featuring nominations and press |

Plain HTML and one stylesheet (`assets/style.css`), with no build step or dependencies. Colours follow the app's design tokens (dark first, marquee amber `#FFB020`), with a light theme for `prefers-color-scheme: light`.

## Editing

- **Support email:** search for `snapmovieshow.app@gmail.com` and replace every match.
- **App Store link:** when the app is live, change the hero button in `index.html` to the App Store URL and label it "Download on the App Store" (use Apple's official badge).
- **Screenshots:** `assets/img/screens/`: `*-iphone.png` and `*-web.webp` are the raw shots framed in Apple's official iPhone 18 Pro Max bezel (Apple Design Resources); `*-full.png` are the captioned App Store versions.
- **Privacy policy:** update the effective date whenever the app's data practices change.

## Publishing

Settings, Pages: deploy from the `main` branch, folder `/ (root)`. The site is then at `https://chinmaylaghate.github.io/snapmovieshow-site/`.
