# Oracular Intelligence

## Edit the wording

Open a file in **site/content/**. These are ordinary text files using Markdown.
You do not need to open the HTML, CSS, or JavaScript to change the writing.

| Page or section | Text file |
| --- | --- |
| Homepage video below the navigation | `site/content/home/featured-video.md` |
| Homepage welcome | `site/content/home/welcome.md` |
| Homepage: Oracular Intelligence | `site/content/home/oracular-intelligence.md` |
| Homepage: An Ancient Practice | `site/content/home/ancient-practice.md` |
| Homepage: Ready to Begin | `site/content/home/ready-to-begin.md` |
| Quotation below your portrait | `site/content/home/plato-quote.md` |
| What Happens in a Session | `site/content/session.md` |
| Session videos: titles and YouTube links | `site/content/session-videos.md` |
| About Anastasia | `site/content/about.md` |
| Booking introduction, price and payment details | `site/content/booking.md` |
| Existing articles | `site/content/writing/` |
| Page not found | `site/content/not-found.md` |

Write normally. Leave a blank line between paragraphs. Add as many paragraphs
as you like. Use `#` for the page title and `##` for a section heading:

```markdown
# My page title

My first paragraph.

My next paragraph, with **bold words** or *italic words*.

## A new section

More writing goes here.

[Book a session](/book-a-session/)
```

Keep the quotation's `>` and its attribution on separate paragraphs.
To add a session video, add a link on its own line in `session-videos.md`:

```markdown
[My video title](https://www.youtube.com/watch?v=VIDEO_ID)
```

The website turns the video links into players automatically. Article titles
and preview text on the Writing page come from the article files automatically.

## Preview locally

Open `OracularIntelligence.code-workspace`. In a terminal in this repository:

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory site
```

Visit http://127.0.0.1:8000/. After saving a text file, refresh the browser.
Use this preview address rather than double-clicking an HTML file; the browser
loads the Markdown files using JavaScript.

The 2027 video mockups are under http://127.0.0.1:8000/mockups/home-predictions/.
They are local previews and are excluded from Git.

## Publish an update

Repository: https://github.com/anaharris-ms/oracular-intelligence

Cloudflare Workers serves this website's static files from `site/`. It is
connected to GitHub's `main` branch: committing and pushing to `main` publishes
an update. You can also edit a Markdown file on GitHub using the pencil button
and commit it there. Preview and review changes before committing to `main`.

## Appearance and layout

- `site/assets/styles.css`: colors, fonts, spacing, and layout.
- `site/assets/background.svg`: background waves.
- `site/assets/images/`: photographs and logo.
- Page HTML files: layout, navigation, and contact form fields.
- `site/assets/script.js`: mobile menu and contact form behavior.
- `site/assets/text.js`: reads Markdown and displays text and video links.
- `site/assets/vendor/`: local Markdown renderer and sanitizer, with licenses.

There is no framework, build command, package installation, or backend server.
The contact form sends through Web3Forms, as before.

## Traffic analytics

Umami's tracking snippet is in the `<head>` of each page HTML file. It tracks
`oracular-intelligence.net` and `www.oracular-intelligence.net`; local previews
and the workers.dev address are excluded. View traffic in your Umami dashboard.
When adding a new page, copy the head section so it includes the same snippet.
