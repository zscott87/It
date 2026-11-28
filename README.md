# I.T. by Z Solutions website

A responsive, accessible static website for I.T. by Z Solutions. It includes service information, mobile navigation, a callback-request form, and responsive layouts for phones, tablets, and desktops.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server. No build step or dependencies are required.

## Configure contact requests before publishing

Open `script.js` and set `BUSINESS_EMAIL` to the inbox that should receive website inquiries:

```js
const BUSINESS_EMAIL = 'your-business-email@example.com';
```

When configured, submitting the request form opens the visitor's default email app with the request addressed to that inbox. Visitors must send the prepared email. If no email is configured, the form copies the request details to the clipboard and displays instructions; this fallback is useful for previewing the site but is not a substitute for configuring a business contact address.

The site intentionally does not invent a phone number, service area, address, pricing, or opening hours. Add those details once available. The listed services are computer repair, cell phone support, network installation, remote support, and on-site support for residential and business customers.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub Pages will publish the static site. If you use another branch, select that branch instead. Allow a few minutes for the first deployment.

## Contact form limitation

This is a static website, so it has no server-side form processor and does not store or transmit submitted data automatically. The configured mailto flow relies on the visitor having an email application configured. For guaranteed website form delivery, connect a form provider or backend and update the submit handler in `script.js`.
