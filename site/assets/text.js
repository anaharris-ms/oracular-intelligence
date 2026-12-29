/* Page writing lives in /content/*.md. This file only displays it. */
(function InitializePageText()
{
	"use strict";

	const files = new Map();
	const allowedTags = ["h1", "h2", "h3", "h4", "h5", "h6", "p", "a", "em", "strong", "blockquote", "ul", "ol", "li", "br", "hr", "code", "pre", "del"];

	async function ReadTextAsync(path)
	{
		const url = new URL(path, location.origin);
		if (url.origin !== location.origin || !url.pathname.startsWith("/content/") || !url.pathname.endsWith(".md"))
		{
			throw new Error("Page text must come from this website's content folder.");
		}
		if (!files.has(url.href))
		{
			files.set(url.href, FetchTextAsync(url));
		}
		return files.get(url.href);
	}

	async function FetchTextAsync(url)
	{
		const response = await fetch(url, { cache: "no-cache", signal: AbortSignal.timeout(10000) });
		if (!response.ok || response.headers.get("content-type")?.includes("text/html"))
		{
			throw new Error("The page text file could not be loaded.");
		}
		return response.text();
	}

	function ParseText(source)
	{
		const template = document.createElement("template");
		const markup = marked.parse(source.replace(/^[\u200B-\u200F\uFEFF]+/, ""), { async: false, gfm: true });
		template.innerHTML = DOMPurify.sanitize(markup, { ALLOWED_TAGS: allowedTags, ALLOWED_ATTR: ["href", "title", "start"] });
		return template.content;
	}

	function RenderQuote(host, fragment)
	{
		const quote = fragment.querySelector("blockquote");
		const attribution = [...fragment.children].find(node => node.tagName === "P");
		const caption = document.createElement("figcaption");
		if (attribution)
		{
			caption.append(...attribution.childNodes);
		}
		if (!quote)
		{
			throw new Error("Start the quotation with > in its text file.");
		}
		host.replaceChildren(quote, caption);
	}

	function GetYouTubeUrl(href)
	{
		const url = new URL(href, location.origin);
		const hosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];
		return url.protocol === "https:" && hosts.includes(url.hostname) ? url : null;
	}

	function GetVideoId(url)
	{
		let id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
		if (!id && /^\/(shorts|embed)\//.test(url.pathname))
		{
			id = url.pathname.split("/")[2];
		}
		return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null;
	}

	function RenderVideos(host, fragment)
	{
		const result = document.createDocumentFragment();
		const heading = fragment.querySelector("h1");
		if (heading)
		{
			host.setAttribute("aria-label", heading.textContent);
		}
		const links = [...fragment.querySelectorAll("a[href]")];
		const playlist = links.map(link => GetYouTubeUrl(link.href)).find(url => url?.searchParams.has("list"));
		for (const link of links)
		{
			const url = GetYouTubeUrl(link.href);
			const id = url ? GetVideoId(url) : null;
			if (id)
			{
				const figure = document.createElement("figure");
				const frame = document.createElement("iframe");
				const caption = document.createElement("figcaption");
				const title = document.createElement("h2");
				const embed = new URL("https://www.youtube-nocookie.com/embed/" + id);
				if (playlist)
				{
					embed.searchParams.set("list", playlist.searchParams.get("list"));
				}
				embed.searchParams.set("rel", "0");
				figure.className = "session-video";
				frame.src = embed.href;
				frame.title = link.textContent;
				frame.width = "560";
				frame.height = "315";
				frame.loading = "lazy";
				frame.referrerPolicy = "strict-origin-when-cross-origin";
				frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
				frame.allowFullscreen = true;
				title.append(link.cloneNode(true));
				caption.append(title);
				figure.append(frame, caption);
				result.append(figure);
			}
			else
			{
				const paragraph = document.createElement("p");
				paragraph.className = "playlist-link";
				paragraph.append(link.cloneNode(true));
				result.append(paragraph);
			}
		}
		host.replaceChildren(result);
	}

	function RenderText(host, fragment)
	{
		const format = host.dataset.format;
		if (format === "quote")
		{
			RenderQuote(host, fragment);
		}
		else if (format === "videos")
		{
			RenderVideos(host, fragment);
		}
		else if (format === "title")
		{
			host.textContent = fragment.querySelector("h1")?.textContent || "Read article";
		}
		else if (format === "excerpt")
		{
			const text = fragment.querySelector("p")?.textContent.trim() || "";
			host.textContent = text.length > 240 ? text.slice(0, 240).replace(/\s+\S*$/, "") + "\u2026" : text;
		}
		else
		{
			host.replaceChildren(fragment);
			if (host.hasAttribute("data-hero-copy"))
			{
				host.querySelector("p")?.classList.add("hero-deck");
			}
			if (host.hasAttribute("data-reflections"))
			{
				for (const paragraph of host.querySelectorAll("p"))
				{
					if ([...paragraph.childNodes].every(node => node.nodeType === Node.TEXT_NODE ? !node.textContent.trim() : ["EM", "BR"].includes(node.nodeName)))
					{
						paragraph.classList.add("reflection");
					}
				}
			}
		}
	}

	async function LoadTextAsync(host)
	{
		host.setAttribute("aria-busy", "true");
		try
		{
			const source = await ReadTextAsync(host.dataset.text);
			RenderText(host, ParseText(source));
			host.dataset.textState = "ready";
		}
		catch (error)
		{
			console.error("Could not display page text:", host.dataset.text, error);
			const link = document.createElement("a");
			link.href = host.dataset.text;
			link.textContent = "Open the text file";
			host.replaceChildren("The page text could not load. Please refresh, or ", link, ".");
			host.dataset.textState = "error";
		}
		finally
		{
			host.removeAttribute("aria-busy");
		}
	}

	window.SiteTextReady = Promise.all([...document.querySelectorAll("[data-text]")].map(LoadTextAsync));
}());
