# WhatsApp Enquiry Widget

A tiny, dependency-free, embeddable **floating WhatsApp button + pre-chat popup**
for any website. One script tag, no build step, no framework required — works on
a plain HTML page, WordPress, Shopify, or inside a React/Vue app just as well.

![size](https://img.shields.io/badge/size-~3KB%20gzipped-brightgreen)
![license](https://img.shields.io/badge/license-MIT-blue)
![dependencies](https://img.shields.io/badge/dependencies-0-success)

## Why

Most "WhatsApp chat button" snippets found online are either a single raw
`<a href="https://wa.me/...">` link (no greeting, no context) or a paid SaaS
widget that needs an account and adds tracking scripts. This is neither —
it's ~250 lines of plain JS you can read end-to-end, host yourself, and modify
freely.

## Quick start

```html
<script src="whatsapp-widget.js"
  data-phone="919953223647"
  data-name="Your Business"
  data-greeting="Hi! How can we help you today? 👋"
  data-message="Hi, I have a question."
  data-color="#25D366"
  data-delay="3000">
</script>
```

Drop that before `</body>` and you're done — no CSS file, no dependencies.

### Multiple departments (sales / support / etc.)

```html
<script src="whatsapp-widget.js"></script>
<script>
  WhatsAppWidget.init({
    phone: "919953223647",
    name: "Your Business",
    departments: [
      { label: "📦 Sales",   phone: "91XXXXXXXXXX", message: "Hi, I have a sales question." },
      { label: "🆘 Support", phone: "91YYYYYYYYYY", message: "Hi, I need support with an existing order." }
    ]
  });
</script>
```

See [`demo.html`](./demo.html) for a full working example.

## Configuration

| Option        | Type             | Default              | Description |
|---------------|------------------|-----------------------|-------------|
| `phone`       | string           | **required**          | Full number with country code, digits only |
| `name`        | string           | `"Chat with us"`      | Popup header title |
| `avatarUrl`   | string           | `""`                  | Optional circular avatar image |
| `greeting`    | string           | friendly default      | Message bubble text |
| `message`     | string           | generic                | Pre-filled text sent to WhatsApp |
| `position`    | `"left"\|"right"`| `"right"`             | Which screen corner |
| `color`       | string           | `#25D366`             | Accent color |
| `showPopup`   | boolean          | `true`                | Show greeting popup vs. direct-open |
| `popupDelay`  | number (ms)      | `2500`                | Auto-open delay (negative disables) |
| `departments` | array            | `[]`                  | Route to multiple numbers/messages |

## Accessibility & performance

- Zero dependencies, ~3KB gzipped
- Respects `prefers-reduced-motion`
- Button and dialog are keyboard/screen-reader labeled (`aria-label`, `role="dialog"`)
- No external requests except WhatsApp's own `wa.me` link on click

## Browser support

Works in all evergreen browsers (Chrome, Firefox, Safari, Edge). Uses only
`Object.assign`, template-free DOM construction, and `addEventListener` — no
transpilation needed.

## Contributing

Issues and PRs welcome — this is intentionally kept small and dependency-free;
please keep contributions in that spirit (no build tooling, no frameworks).

## License

MIT — see [LICENSE](./LICENSE). Free to use in personal and commercial projects.
