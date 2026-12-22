# Oracular Intelligence

A plain HTML website. Edit the files directly; there is no build step.

## Where to edit

| What you want to change | File |
| --- | --- |
| Home page text | `site/index.html` |
| What Happens in a Session | `site/what-happens-in-a-session/index.html` |
| About Anastasia | `site/about-anastasia/index.html` |
| Session details and contact form | `site/book-a-session/index.html` |
| Colors, fonts, spacing, and layout | `site/assets/styles.css` |
| Background waves | `site/assets/background.svg` |
| Mobile menu and form behavior | `site/assets/script.js` |
| Photographs and logo | `site/assets/images/` |

## Change or add text

Find the page heading in its HTML file. Edit the words between the tags.
Each paragraph has its own block, with blank lines between paragraphs.
To add another paragraph, copy this block and replace the words:

```html
<p>
    Write your new paragraph here.
</p>
```

For a new section heading, use:

```html
<h2>Your heading here</h2>
```

The HTML contains the text and structure. All styling is in `styles.css`.
The existing blog articles are under `site/blog-3-1/`.

## Workspace and hosting

Open `OracularIntelligence.code-workspace` to work on this repository.
Repository: https://github.com/anaharris-ms/oracular-intelligence

For Cloudflare Pages, use branch `main`, framework None, build command
`exit 0`, and output directory `site`.

The files are local. GitHub upload and Cloudflare deployment are still pending.
The existing Squarespace website is unchanged.
