# Exchange Rate Provider

A full-stack sample application that loads **daily foreign exchange rates** from the [Czech National Bank (CNB)](https://www.cnb.cz/en/) and displays them in a clean Angular dashboard.

- **Backend:** .NET Web API (fetches data from CNB, exposes JSON to the frontend)
- **Frontend:** Angular 19 + Tailwind CSS 4

---

## Table of contents

1. [What this project does](#what-this-project-does)
2. [Technologies used](#technologies-used)
3. [Prerequisites](#prerequisites)
4. [Folder structure](#folder-structure)
5. [Environment configuration](#environment-configuration)
6. [Backend setup and run](#backend-setup-and-run)
7. [Frontend setup and run](#frontend-setup-and-run)
8. [API URL configuration](#api-url-configuration)
9. [Build commands](#build-commands)
10. [Test commands](#test-commands)
11. [Troubleshooting](#troubleshooting)

---

## What this project does

1. The **.NET API** calls the official CNB API and returns exchange rates as JSON.
2. The **Angular app** calls your local API, then shows the data in a searchable, sortable, paginated table.

Default API address in development: `http://localhost:5055`

Default frontend address: `http://localhost:4200`

---

## Technologies used

| Layer | Technology |
|--------|------------|
| Backend | .NET 10, ASP.NET Core Web API, Swagger |
| Frontend | Angular 19, TypeScript, RxJS, Tailwind CSS 4 |
| Tests (frontend) | Jasmine, Karma |
| External data | CNB public API |

---

## Prerequisites

Install these **before** you start:

### Required for everyone

| Tool | Purpose | How to check |
|------|---------|--------------|
| [Git](https://git-scm.com/) | Clone the repository | `git --version` |
| [.NET SDK 10](https://dotnet.microsoft.com/download) | Run the API | `dotnet --version` |
| [Node.js 18+](https://nodejs.org/) (LTS recommended) | Run the Angular app | `node --version` |
| npm (comes with Node.js) | Install frontend packages | `npm --version` |

### Optional but helpful

- **Visual Studio 2022** or **Visual Studio Code** for editing code
- **Google Chrome** (Karma uses it for unit tests)

---

## Folder structure

```text
exchange-rate-provider/
├── README.md                          ← You are here
├── ExchangeRateProviderBackend/
│   ├── ExchangeRateProvider.slnx      ← Open this in Visual Studio
│   ├── ExchangeRate.API/              ← Web API entry point (Program.cs)
│   ├── ExchangeRate.Application/      ← Business logic
│   ├── ExchangeRate.Domain/           ← Domain models
│   └── ExchangeRate.Infrastructure/   ← CNB HTTP client & provider
└── ExchangeRateProviderFrontend/
    ├── src/
    │   ├── app/
    │   │   ├── core/services/         ← API calls
    │   │   └── features/exchange-rates/ ← Table UI (search, sort, pagination)
    │   └── environments/              ← API URL settings
    ├── angular.json
    └── package.json
```

---

## Environment configuration

### Backend (`appsettings.json`)

The API reads CNB settings from:

`ExchangeRateProviderBackend/ExchangeRate.API/appsettings.json`

```json
"ExternalApis": {
  "CnbBaseUrl": "https://api.cnb.cz/cnbapi/",
  "CnbEndpoint": "exrates/daily?lang=EN"
}
```

You normally **do not** need to change this unless CNB changes their API URL.

The API listens on **`http://localhost:5055`** (see `Properties/launchSettings.json`).

### Frontend (`environment.ts`)

Development API URL is configured in:

`ExchangeRateProviderFrontend/src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5055',
  exchangeRatesPath: '/api/exchange-rates',
};
```

Production settings live in `environment.prod.ts` (used when you run `ng build`).

---

## Backend setup and run

### Step 1 — Open a terminal

- **Windows:** PowerShell or Command Prompt  
- **macOS/Linux:** Terminal

### Step 2 — Go to the API project folder

```bash
cd ExchangeRateProviderBackend/ExchangeRate.API
```

*(Adjust the path if your repo is in a different location.)*

### Step 3 — Restore and run

```bash
dotnet restore
dotnet run
```

### Step 4 — Confirm it works

You should see output similar to:

```text
Now listening on: http://localhost:5055
```

Open in a browser:

- **Swagger UI:** http://localhost:5055/swagger  
- **Exchange rates JSON:** http://localhost:5055/api/exchange-rates  

Leave this terminal **open** while using the frontend.

### Alternative: run from Visual Studio

1. Open `ExchangeRateProviderBackend/ExchangeRateProvider.slnx`
2. Set **ExchangeRate.API** as the startup project
3. Press **F5** or click **Run**

---

## Frontend setup and run

Use a **second terminal** (keep the backend running).

### Step 1 — Go to the frontend folder

```bash
cd ExchangeRateProviderFrontend
```

### Step 2 — Install dependencies (first time only)

```bash
npm install
```

### Step 3 — Start the development server

```bash
npm start
```

Or:

```bash
ng serve
```

### Step 4 — Open the app

Browser: **http://localhost:4200**

You should see the exchange rate table. If you see an error, check [Troubleshooting](#troubleshooting).

---

## API URL configuration

The frontend builds the full URL like this:

```text
{apiUrl}{exchangeRatesPath}
```

Example in development:

```text
http://localhost:5055/api/exchange-rates
```

### Change the backend port

1. Edit `ExchangeRateProviderBackend/ExchangeRate.API/Properties/launchSettings.json`  
   - Update `applicationUrl` (e.g. `http://localhost:5055`)
2. Edit `ExchangeRateProviderFrontend/src/environments/environment.ts`  
   - Set `apiUrl` to the same base URL

### Production

`environment.prod.ts` uses a relative `apiUrl` (`''`) so the browser calls the same host that serves the Angular app. Update this when you deploy behind a reverse proxy or different domain.

---

## Build commands

### Backend

```bash
cd ExchangeRateProviderBackend/ExchangeRate.API
dotnet build
```

Release build:

```bash
dotnet build -c Release
```

### Frontend

```bash
cd ExchangeRateProviderFrontend
npm run build
```

Output folder: `ExchangeRateProviderFrontend/dist/exchange-rate-provider-frontend/`

---

## Test commands

### Frontend unit tests (Jasmine + Karma)

```bash
cd ExchangeRateProviderFrontend
npm test
```

Run once without watch mode:

```bash
npx ng test --no-watch --browsers=ChromeHeadless
```

Tests cover API service mapping, search filtering, sorting, and pagination helpers.

### Backend

This repository does not include a separate .NET test project yet. You can verify the API manually via Swagger or:

```bash
curl http://localhost:5055/api/exchange-rates
```

---

## Troubleshooting

### Frontend shows “Failed to load exchange rates”

| Check | Action |
|--------|--------|
| Is the API running? | Run `dotnet run` in `ExchangeRate.API` |
| Correct URL? | `environment.ts` → `apiUrl` must match `launchSettings.json` |
| Test API in browser | Open http://localhost:5055/api/exchange-rates |
| CORS | Backend enables CORS for Angular in `Program.cs` |

### `dotnet` command not found

Install the [.NET SDK](https://dotnet.microsoft.com/download) and restart your terminal.

### `ng` or `npm` command not found

Install [Node.js LTS](https://nodejs.org/), then run `npm install` in the frontend folder.

### Port 4200 or 5055 already in use

- Stop the other application using that port, **or**
- Frontend: `ng serve --port 4300`
- Backend: change `applicationUrl` in `launchSettings.json` and update `environment.ts`

### Tailwind styles not applied

Ensure `.postcssrc.json` exists in `ExchangeRateProviderFrontend` and `src/styles.css` contains:

```css
@import "tailwindcss";
```

Then restart `npm start`.

### Empty table but API returns data

The API returns `currencyCode`; the Angular service maps it to `code`. If you changed the API response shape, update `exchange-rate.service.ts`.

### CNB / network errors on backend

The server needs internet access to reach `https://api.cnb.cz`. Check firewall or proxy settings.

---

## Frontend features (summary)

- **Search** — filter by currency code or name (400ms debounce)
- **Sort** — click Code, Currency, Amount, or Rate headers (ascending / descending)
- **Pagination** — 10 rows per page by default; optional 25 or 50
- **Sticky header** — table body scrolls inside a fixed area; page does not grow endlessly

---

## License

Use this project for learning and interviews. Data © [Czech National Bank](https://www.cnb.cz/).
