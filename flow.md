# Project structure and application flow

This project uses the Next.js App Router. Keep URL routing in `app/`, group reusable UI by the part of the product it serves, and keep catalog content and shared logic outside route files.

## Folder map

```text
app/                         URL routes, route metadata, layouts, and global styles
  api/                       HTTP route handlers (session API)
  dashboard/                 Student portal routes and portal layout
  courses/                   Course catalog and dynamic course/lesson routes
  resources/                 Resource library and generated topic/lesson routes
  {course-route}/page.tsx    Course-specific page JSX and metadata
  course-landing.module.css  Shared responsive styles for standalone course pages
  [other route folders]/     Marketing, policy, and informational pages
components/                  React UI grouped by feature
  auth/                      Sign-in and account screens
  cards/                     Shared course and resource cards
  courses/                   Catalog, lesson, and progress UI
  home/                      Homepage and its sections
    sections/student-menu.tsx Homepage InfiniteMenu student photo section
    sections/free-resources/ White homepage resource section, cards, icons, and styles
    sections/learner-gallery/ Static learner thumbnails and responsive gallery
    infinite-menu/           React Bits InfiniteMenu source, styles, and types
  imported-content/          Imported article rendering
  layout/                    Site header, footer, navigation, and transitions
  lms/                       Dashboard and learner portal views
  resources/                 Resource library and lesson UI
  skeleton/                  Loading placeholders
  ui/                        Small generic controls such as buttons and search
data/                        Course, lesson, resource, and LMS catalog definitions
lib/                         Shared logic and browser/server services
  lms-store.ts               Browser-side LMS state and persistence
  security.ts                Input checks and password helpers
  server-session.ts          Signed server session tokens
types/                       Shared TypeScript types
public/                      Static files served from the site root
scripts/                     Maintenance and generated-route scripts
```

Next.js treats folders under `app/` as route segments, but a URL is exposed only by a route file such as `page.tsx` or `route.ts`. Preserve existing route folder names when reorganizing: they define public URLs. Course landing pages keep their course-specific JSX, metadata, and content in their own route folder and share responsive presentation through `app/course-landing.module.css`. The large `app/resources/` tree contains topic and lesson route entry points; lesson content is authored in `data/` and route entry points are produced by `scripts/generate-resource-pages.mjs`.

## Request and UI flow

### Public page

1. A request URL selects a matching `app/**/page.tsx` route.
2. The route resolves its data from `data/`, and can set metadata using `app/site-metadata.ts`.
3. The route composes feature UI from `components/` and returns the page. Keep route files focused on URL parameters, metadata, data selection, and composition.
4. The root `app/layout.tsx` wraps the page with the site layout, header, footer, global styles, and page transition.

### Course and resource learning

1. `/courses` reads the course catalogs from `data/` and renders the catalog UI in `components/courses/`.
2. `/resources` reads subject and lesson definitions from `data/learning-resources.ts`, resolves query parameters, and passes the selected lesson to `components/resources/ResourceStudio.tsx`.
3. Individual `/resources/{subject}/{lesson}` routes render `components/resources/ResourceLessonPage.tsx`. Their small route files can be regenerated with `npm run generate:resource-pages`.
4. Course pages and lessons use the dynamic route segments under `app/courses/` and share UI in `components/courses/`.

### Course landing pages

Course landing routes such as `/autocad`, `/business-analytics`, and `/web-development` define their page JSX and course content in that route's `app/{course}/page.tsx`. Keep route metadata and course-specific headings, descriptions, outline topics, and FAQs beside that page. Use `app/course-landing.module.css` for the shared mobile-responsive layout; `/autocad` has additional page-specific styles in `app/autocad/autocad.module.css`.

### Student portal and sign-in

1. `app/dashboard/layout.tsx` wraps dashboard routes with `components/lms/LmsShell.tsx`.
2. Dashboard route files select the view in `components/lms/`.
3. `lib/lms-store.ts` owns the browser-side LMS state and storage behavior used by portal views.
4. `app/api/auth/session/route.ts` handles session GET, POST, and DELETE requests. It uses validation helpers from `lib/security.ts` and signed-cookie helpers from `lib/server-session.ts`.

## Where to make common changes

| Change | Start here |
| --- | --- |
| Add or change a URL | The matching folder under `app/`; use `page.tsx` for a page or `route.ts` for an API handler. |
| Change the shared site frame | `app/layout.tsx` and `components/layout/`. |
| Change homepage sections | `components/home/` and `components/home/sections/`; route metadata is in `app/page.tsx`. |
| Change the homepage student photo menu | `components/home/sections/student-menu.tsx` for its images and menu items; `components/home/infinite-menu/` for the React Bits component. It appears before the free-resources section in `components/home/AcademyHome.tsx`. |
| Change the homepage free resources section | `components/home/sections/free-resources/FreeResourcesSection.tsx` for the section content and links; `ResourceLinkCard.tsx` for each resource card; `ResourceIcon.tsx` for icons; `free-resources.module.css` for responsive layout and visuals. The section is placed in `components/home/AcademyHome.tsx`. |
| Change homepage learner thumbnails | `components/home/sections/learner-gallery/learner-gallery.ts` for the six image paths and captions; `LearnerGalleryCard.tsx` for each static thumbnail; `learner-gallery.module.css` for the white responsive layout. `LearnerGallerySection.tsx` is rendered in the homepage testimonial position from `components/home/AcademyHome.tsx`. |
| Change a course or lesson catalog | `data/courses.ts`, `data/lessons.ts`, `data/lms-courses.ts`, or the relevant `data/*-lessons.ts`; then update UI in `components/courses/` or `components/lms/`. |
| Change learning library content | `data/learning-resources.ts` and related files in `data/`; regenerate route entry points with `npm run generate:resource-pages`. |
| Change resource library UI | `components/resources/` and its route at `app/resources/page.tsx`. |
| Change portal screens or shell | `components/lms/` and `app/dashboard/`. |
| Change sign-in UI or session behavior | `components/auth/`, `app/api/auth/session/route.ts`, and the relevant helper in `lib/`. |
| Change global styles | `app/globals.css`; feature styles belong beside their feature component as CSS modules. |

## Clean-code and SOLID guidelines

- **Single responsibility:** Keep each route responsible for routing and composition; put feature rendering in its feature component and reusable rules in `lib/`.
- **Open for extension:** Add a new course or resource as data where possible; avoid adding another large conditional to a shared page component.
- **Substitutability:** Keep component props explicit and stable so a component can be replaced without callers depending on its internal state.
- **Interface segregation:** Give components only the props they need. Prefer focused types over a single all-purpose page or LMS type.
- **Dependency direction:** Feature UI can depend on shared UI and data types. Generic `components/ui/` should not import feature-specific code. Server-only session helpers should not be imported by client components.
- Keep browser state and event handlers in client components; leave route pages and layouts as server components unless they need browser interactivity.
- Keep data definitions separate from presentation. Use descriptive names and small functions that express one operation.
- Keep CSS modules beside the feature they style. Put styles in `app/globals.css` only when they apply across the site.
- Avoid barrel files that hide imports, empty placeholder folders, and abstractions used by only one call site. Extract a shared component or helper when there is a real repeated responsibility.

## Local development

Run `npm run dev` to start the app. Run `npm run typecheck` for TypeScript checking and `npm run build` for a production build. Use `npm run generate:resource-pages` after changing resource lesson route definitions.
