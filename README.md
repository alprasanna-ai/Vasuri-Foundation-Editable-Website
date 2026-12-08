# Vasuri Foundation — Editable Website

This is the source-code version of the approved website, with individual HTML files.
It uses **HTML, CSS, and JavaScript**. No React, Node.js, or extra build tools are required.

## Start here (MacBook + VS Code)
1. Extract this ZIP archive (double-click it in Finder).
2. Open Visual Studio Code → **File → Open Folder…** and select `Vasuri-Foundation-Editable-Website`.
3. In VS Code, click `index.html`.
4. Right-click in the editor → **Open with Live Server**.
   - If that menu item is missing, install **Live Server** by Ritwick Dey.
   - Your browser opens a local URL similar to `http://127.0.0.1:5500/index.html`.
5. Edit the HTML, then press **⌘ Command + S** to save. Live Server refreshes the preview.

## Which file should I edit?

| Your change | File |
|---|---|
| Homepage text, heading, buttons | `index.html` |
| President, Vice President, About Us | `about.html` |
| Temple Construction, new completed work | `what-we-do.html` |
| Newspaper clipping and date | `news.html` |
| Foundation photos, captions, dates | `gallery.html` |
| Join committee / volunteer text | `how-to-help.html` |
| Committee-interest form | `join.html` |
| Donation amount and frequency text | `donate.html` |
| Address, contact form | `contact.html` |
| Background, colors, fonts, logo size | `css/style.css` |
| Mobile menu, demo forms and donation buttons | `js/main.js` |
| Logo and actual photos | `assets/` |

All nine pages have links to one another. The header and footer markup is repeated in
each HTML file so every page can open independently. If you need to change the menu
or footer text, apply the same change across the nine files.

## Replace a photograph
- The existing real photos are `assets/event-photo-01.jpg` through `event-photo-07.jpg`.
- You may replace the image file while keeping the SAME filename, so the HTML need not change.
- If you add a new photo, put it in `assets/` and add a gallery card in `gallery.html`:

```html
<figure class="gallery-card">
  <img src="assets/my-new-photo.jpg" alt="Foundation activity photo" loading="lazy">
  <figcaption>
    <strong>Event name to confirm</strong>
    <span>Date to be confirmed</span>
  </figcaption>
</figure>
```

Only publish real event dates and descriptions that the foundation has verified.
The newspaper clipping is in `assets/newspaper-praja-jyothi-2025-08-04.jpg`.

## Editing organization details
- Name: **Vasuri Foundation**
- Location: **Sheikhpet, Hyderabad, Telangana 500008**
- President: **Vasam Surender**
- Vice President: **Vasam Aruna Devi**
- Confirmed dated activity: **Temple Construction — 22 April 2026**
- Existing clipping: **Praja Jyothi — 4 August 2025, page 4**

Do not include anyone's professional background without their permission.

## Forms and donations — NOT LIVE YET
The `contact.html` and `join.html` forms are for preview only. They do not transmit or
save visitor details. To activate these, choose a secure form provider and configure
delivery, spam protection, privacy, and notifications.

The donation page only demonstrates frequency and suggested amounts.
It does not charge money or collect card details. Before accepting donations, verify
the NGO's legal / banking details and configure a secure payment gateway.
Don't replace the demo with an unprotected bank or payment form.

## Logo
The exact approved V-shaped Vasuri Foundation logo was extracted from the approved
website into `assets/vasuri-logo-transparent.png`. It is used by both header and footer.
Its visible size uses `--vasuri-logo-width` in the CSS near the end of `css/style.css`.
The logo retains its original colors and transparent background.

## Reminder
`original-approved-preview.html` is included only as a one-file reference so you can
compare the appearance against the editable multi-page project. Edit `index.html`,
`about.html`, etc. for real changes, not that reference file.

Your website is local until published. A Live Server link works on your own computer,
not for everyone on the internet.
