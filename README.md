# AI harness tool

An Angular front end for the **AI harness tool – Rapid Prototype** flow: a six-step guided wizard that takes a user from source material to a reviewed, hand-off-ready prototype. The screens are built from `AI harness tool 1.pptx` and branded with the Capgemini logo (`public/images/capgeminiBlue.svg`).

> This is a UI prototype. Nothing is sent to a backend: uploads are not stored, the build is simulated, and all state lives in memory (it resets on page reload).

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build into dist/
npm test           # unit tests (Vitest)
```

## Screens

| Step | Route | Description |
|---|---|---|
| 01 Source | `/source` | Nothing selected by default. Choose **ZIP or image**, **Figma URL**, **Requirements** or **Existing app**. |
| 01 Source (variants) | `/source/zip`, `/source/figma`, `/source/requirements`, `/source/existing` | Upload area or URL field for the chosen source. URLs are validated. |
| 02 Tech stack | `/tech-stack` | React + Vite (recommended), Next.js, Angular or HTML + CSS. |
| 03 Project | `/project` | Start a new project (name) or use an existing GitHub repository. |
| 04 Build | `/build` | Build-complete summary with a preview of the generated site. |
| 05 Refine | `/refine` | Chat with the assistant and preview the result as Desktop (1440 × 900), Tablet (820 × 1180) or Mobile (390 × 844). |
| Sign-in placeholder | `/login` | Temporary page shown after **Sign out**. Replace with the real login screen. |

`/` and unknown URLs redirect to `/source`. Step 06 (Handoff) has no screen in the source deck; the **Handoff** button on the Refine screen only changes its label.

### Behaviour worth knowing

- **New prototype** (sidebar button, or the link in the empty Source state) resets the flow and selects *ZIP or image*. Both call `Wizard.startNew()`.
- The stepper shows no active step until a source is chosen. Completed steps are clickable.
- **Recent projects** shows at most two entries. **Create prototype** on the Project step adds the project to the top of the list.
- The user block at the bottom of the sidebar opens a menu with the user's name, role, email and **Sign out**.

## Project structure

```
src/
  styles.scss             Design tokens (CSS variables) and shared styles: buttons, cards, option tiles
  app/
    app.routes.ts         Lazy-loaded routes; wizard steps render inside the shell
    core/
      wizard.ts           Wizard state (signals): source, tech stack, project, current step
      projects.ts         In-memory "Recent projects" list
      auth.ts             Signed-in user (in-memory) and sign-out
    layout/
      shell.*             Sidebar, top bar, page heading and stepper
    pages/                One component per screen (source, tech-stack, project, build, refine, login)
    shared/
      icon.ts             Inline SVG icon set
      tech-logo.ts        Framework marks for the Tech stack screen
public/images/            Logo
```

Built with Angular (standalone components, signals, zoneless change detection) and SCSS. Fonts (Inter, Source Serif 4) load from Google Fonts.

## Hooking up the login screen

The shell reads the signed-in user from `Auth.user`. Until a login screen exists, a placeholder user is seeded in `src/app/core/auth.ts`. When you add login:

1. Build the page at `/login` (replace `src/app/pages/login.ts`).
2. On success call `Auth.signIn({ name, role, email })` and navigate to `/source`.
3. Remove the seeded placeholder user and, if needed, add a route guard that redirects to `/login` when `Auth.user()` is `null`.

## Known gaps

- No backend: file uploads, the Figma/app URLs, the build and the chat replies are simulated.
- No route guard yet, so every page is reachable without signing in.
- The sidebar's Help & guidance, Settings, Share and notification controls are visual only.
- The blue Capgemini logo has low contrast on the dark navy sidebar.
