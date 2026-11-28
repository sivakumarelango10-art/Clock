# TIME — World Clock

A clean, responsive 12-hour clock that automatically displays each visitor's local time.

## Features

- 12-hour time with AM/PM and live seconds
- Automatically uses the visitor's device timezone
- Local date, timezone name, and UTC offset
- Responsive layout for phones, tablets, and desktops
- No framework, build step, backend, API key, or environment variables
- Vercel-ready static deployment

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Keep the framework preset as **Other**.
3. Leave the build command and output directory empty (the site is served from the repository root).
4. Deploy.

Every visitor sees their own local time. The clock uses the browser's system clock and timezone; it does not detect or store a visitor's physical location.

## Run locally

Open `index.html` in a browser, or run a static server from the project directory:

```bash
npx serve .
```

## Tech

HTML, CSS, and vanilla JavaScript using the browser's built-in Intl date/time APIs.
