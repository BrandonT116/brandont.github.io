# brandont.github.io
Personal Website

## Replacing images

Store project photos in `assets/portfolio/` and organization logos in
`assets/logos/`. Use a new filename to avoid browser caching. Search for
`IMAGE:` or `SLIDES:` in the HTML and edit the nearby image's `src` and
`alt`. Update the caption in `figcaption` when the subject changes.

| Location | File | Behavior |
| --- | --- | --- |
| Slideshow and recent work | `index.html` | Opens the linked project |
| Portfolio thumbnails | `projects.html` | Opens the project linked by the title |
| Portrait, logos and timeline | `about.html` | Enlarges the image |
| Project galleries | `projects/*.html` | Enlarges the image |

For example, use `assets/portfolio/board.webp` on a top-level page and
`../assets/portfolio/board.webp` inside a project page. Search for the old
filename to find every use. Keep the surrounding link or button intact.
For a wide thumbnail, add `landscape` to the article's classes. Remove
it for a single-column thumbnail.

BorgWarner logo, public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BorgWarner_Logo_Dark_Blue_%281%29.svg). The local fallback is an approximation.
