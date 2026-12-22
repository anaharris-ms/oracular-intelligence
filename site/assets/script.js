"use strict";

// Enables the compact navigation only when JavaScript is available.
document.documentElement.classList.add("has-js");

// Wires the accessible mobile menu while keeping plain HTML links usable.
function InitializeNavigation()
{
	const toggle = document.querySelector(".menu-toggle");
	const navigation = document.querySelector("#main-navigation");
	if (toggle && navigation)
	{
		// Keeps the visual state and assistive-technology state in sync.
		function SetOpen(isOpen)
		{
			toggle.setAttribute("aria-expanded", String(isOpen));
			navigation.dataset.open = String(isOpen);
			toggle.textContent = isOpen ? "Close" : "Menu";
		}

		// Opens or closes navigation from its keyboard-accessible button.
		function ToggleNavigation()
		{
			const isOpen = toggle.getAttribute("aria-expanded") === "true";
			SetOpen(!isOpen);
		}

		// Closes the menu and restores focus when Escape is pressed.
		function HandleEscape(event)
		{
			if (event.key === "Escape" && navigation.dataset.open === "true")
			{
				SetOpen(false);
				toggle.focus();
			}
		}

		// Collapses navigation after a visitor selects a destination.
		function HandleNavigationClick(event)
		{
			if (event.target instanceof Element && event.target.closest("a"))
			{
				SetOpen(false);
			}
		}

		toggle.addEventListener("click", ToggleNavigation);
		document.addEventListener("keydown", HandleEscape);
		navigation.addEventListener("click", HandleNavigationClick);
	}
}

// Adds inline delivery feedback to the standard HTML contact form.
function InitializeContactForm()
{
	const form = document.querySelector("#contact-form");
	const status = document.querySelector("#form-status");
	if (form && status && typeof window.fetch === "function")
	{
		const button = form.querySelector("button[type='submit']");
		let isSending = false;

		// Sends one message and keeps the visitor's text if delivery fails.
		async function SendMessageAsync(event)
		{
			event.preventDefault();
			if (!isSending && form.reportValidity())
			{
				isSending = true;
				button.disabled = true;
				button.textContent = "SENDING…";
				form.setAttribute("aria-busy", "true");
				status.hidden = false;
				status.dataset.state = "sending";
				status.textContent = "Sending your message…";
				const controller = new AbortController();

				// Stops waiting if the service cannot respond in a reasonable time.
				function AbortSlowRequest()
				{
					controller.abort();
				}

				const timeoutId = window.setTimeout(AbortSlowRequest, 20000);
				try
				{
					const message = new FormData(form);
					const response = await fetch(form.action,
					{
						method: "POST",
						body: message,
						headers: { Accept: "application/json" },
						signal: controller.signal
					});
					const result = await response.json();
					if (response.ok && result.success === true)
					{
						form.reset();
						status.dataset.state = "success";
						status.textContent = "Thank you! Your message has been sent.";
					}
					else
					{
						throw new Error("The message service did not confirm delivery.");
					}
				}
				catch (error)
				{
					status.dataset.state = "error";
					status.textContent = "Your message could not be confirmed as sent. Please try again, or email oracular.intelligence@gmail.com.";
				}
				finally
				{
					window.clearTimeout(timeoutId);
					isSending = false;
					button.disabled = false;
					button.textContent = "SEND";
					form.removeAttribute("aria-busy");
					status.focus();
				}
			}
		}

		form.addEventListener("submit", SendMessageAsync);
	}
}

InitializeNavigation();
InitializeContactForm();
