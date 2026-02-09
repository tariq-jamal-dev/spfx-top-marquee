# SPFx Top Marquee

## Summary

A lightweight, no-fuss notification bar for SharePoint Online built using an **SPFx Application Customizer**.

This extension injects a smooth, configurable scrolling marquee at the top placeholder of your site—ideal for announcements, system alerts, or corporate messages. Designed for enterprise environments, it is fast, dependency-free, and requires no SharePoint lists, APIs, or backend configuration.

> **Visual Preview:**
> ![SPFx Top Marquee Demo](./SPFx%20Top%20Marquee.gif)

---

## Applies to

* **SharePoint Framework (SPFx Extensions):** v1.x+
* **SharePoint Online:** Microsoft 365

----

## Prerequisites

* Standard SPFx development environment.
* No special backend prerequisites; works out of the box.

---

## Deployment & Installation

1. **Clone** the repository.
2. Open the **terminal** in the solution folder.
3. Execute the following commands:
```bash
npm install
gulp bundle --ship
gulp package-solution --ship

```


4. **Upload** the generated `.sppkg` file to your SharePoint App Catalog.
5. **Add** the app to your site.
6. **Register** the Application Custom Action via PowerShell or SharePoint admin tooling.

---

## Features

Extracted from a production implementation and refined for the community, this extension focuses on performance and simplicity.

### Key Capabilities

* **Dynamic Speed Calculation:** Scroll duration automatically adjusts based on message length to ensure readability.
* **Pause on Hover:** Implemented using pure CSS (`animation-play-state`) for zero JavaScript overhead during interaction.
* **Zero Backend Dependency:** Fully driven by Application Customizer properties—no SharePoint lists or REST calls required.
* **Enterprise-Ready Design:** Microsoft Fluent-style UI with minimal DOM impact and no external libraries.

---

## Configuration Properties

Behavior is controlled using simple JSON configuration via the `ClientSideComponentProperties`:

```json
{
  "message": "🚀 Welcome to the Portal! System maintenance at 10 PM.",
  "speed": 15,
  "backgroundColor": "#0078d4",
  "enabled": true
}

```

| Property | Description |
| --- | --- |
| `message` | Text displayed in the marquee. |
| `speed` | Scroll speed (higher = faster). |
| `backgroundColor` | Hex color for the banner background. |
| `enabled` | Toggle visibility without needing to redeploy. |

---

## Why this approach?

* **No list queries:** Zero performance penalties or "loading" flickers.
* **No APIs:** Avoids SharePoint REST API throttling risks.
* **No dependencies:** Safe for locked-down or highly governed tenants.

---

## References

* [Getting started with SharePoint Framework](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-development-environment)
* [Using the Top Placeholder](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/get-started/using-page-placeholder-with-extensions)
* [Microsoft 365 PnP](https://pnp.github.io/)

---

## Contributing

Feel free to fork and enhance this project. Pull requests for improvements or optimizations are welcome.

If you find this useful, a ⭐ on the repository is always appreciated!