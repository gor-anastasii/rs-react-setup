# Decision log — Character Catalog (Task 2)

## Architecture Decisions

#### Router

- **Decision:** Use TanStack Router.
- **Reason:** It provides type-safe routing, nested routes, dynamic route parameters, and URL search parameters. These features support the application's master-detail layout and URL-synchronized state.

#### Route organization

- **Decision:** Use file-based routing.
- **Reason:** Explore a different approach to route organization, focusing on filesystem-based route definitions and automatic route tree generation with type-safe route definitions.

#### URL schema

- **Decision:** Use a dynamic path parameter for the selected character ID. Store pagination and search state in query parameters.
- **Examples:**
  - `/characters?page=1`
  - `/characters?page=2`
  - `/characters?page=1&search=rick`
  - `/characters/42?page=1&search=rick`
  - `/about`
- **Reason:** The character ID identifies a specific resource, while query parameters preserve the list state. This supports direct links to character details and preserves pagination and search when opening or closing the detail view.

#### E2E test organization

- **Decision:** Organize Playwright tests by user scenario.
- **Planned structure:**
  - `pagination.spec.ts`
  - `search.spec.ts`
  - `character-details.spec.ts`
  - `about.spec.ts`
  - `not-found.spec.ts`
- **Reason:** Scenario-based organization makes tests easier to understand, maintain, and run independently. Shared actions can be extracted into helper functions when duplication appears.

### Planned

- Configure TanStack Router with file-based routing.
- Implement nested routes and the master-detail layout.
- Implement URL-synchronized pagination and search.
- Add unit tests with Vitest and React Testing Library.
- Add end-to-end tests with Playwright.

#### Unit testing strategy

- **Decision:** Mock the global `fetch` API in unit tests.
- **Reason:** This allows tests to simulate API responses with small response objects, verify request URLs and parameters, and test successful and failed network requests without making real HTTP calls.

#### About page

- **Decision:** Add an About page at `/about` using TanStack Router file-based routing.
- **Reason:** Provide a dedicated informational page and cover navigation to a static route.

#### Not Found page

- **Decision:** Add a global not-found page for unmatched routes.
- **Reason:** Provide a consistent user-friendly fallback when a requested URL does not match any application route.

#### Visual design

- **Decision:** Use a playful cartoon-inspired glassmorphism design with purple gradients, translucent surfaces, and mint accents.
- **Reason:** Create a consistent, visually engaging and responsive interface while preserving the existing routing and application logic.

## 2026-12-22 — Pagination E2E assertions

- **Did:** Defined assertions for the pagination E2E scenario.
- **Options considered:** URL + list content; URL + specific character.
- **Decision & justification:** URL + list content — проверяю переход по URL и наличие карточек, не привязывая тест к конкретным данным API.
- **Concepts explained:** Playwright role-based locators and user-visible assertions.
- **TODO:** Implement pagination E2E test.
