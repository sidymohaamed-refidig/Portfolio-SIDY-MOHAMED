---
name: Tailwind source scope in Replit
description: Avoid Turbopack build failures caused by external paths during Tailwind v4 source detection.
---

In this Replit environment, Tailwind v4 automatic source detection can include files from external artifact paths. Turbopack may then fail because a loader path is outside the configured project roots. Disable automatic detection with `source(none)` and explicitly register the app's source files with `@source`.

**Why:** The imported artifact environment exposed a mockup component outside the workspace; the default Tailwind scan caused the Next.js production build to panic.

**How to apply:** When setting up Tailwind v4 here, scope class scanning to the application's source directory. Also set `allowedDevOrigins` from `REPLIT_DEV_DOMAIN` so the proxied preview can use Next.js development resources.
