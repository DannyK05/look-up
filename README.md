# Look Up

**Look Up** is a search engine built from the ground up to explore how modern search systems work, from crawling and indexing web pages to retrieving and ranking relevant documents.

The project aims to provide a simple search experience backed by a custom-built search infrastructure rather than relying entirely on existing search engine services.

This repository contains the frontend application, responsible for providing the user interface through which users submit queries and explore search results.

**Live Demo:** [look-up-iota.vercel.app](https://look-up-iota.vercel.app)

**Backend Repository:** [DannyK05/search-engine](https://github.com/DannyK05/search-engine)

---

## Features

- **Search Interface:** Submit queries through a clean, interactive search interface.
- **Search Results:** Explore documents returned by the search API.
- **Asynchronous Data Fetching:** Manage server requests and cached responses using TanStack Query.
- **Interactive UI:** Smooth interface transitions and animations using Motion.
- **Responsive Design:** A modern interface designed for different screen sizes.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| Tailwind CSS 4 | Styling |
| TanStack Query | Server-state management and data fetching |
| Motion | Animations and transitions |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/DannyK05/look-up.git
   ```

2. Navigate into the project directory:

   ```bash
   cd look-up
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure the backend API connection using the environment configuration expected by the application.

5. Start the development server:

   ```bash
   npm run dev
   ```

The application will be available at:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Runs TypeScript checks and builds the application |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Previews the production build locally |

## Backend Integration

Look Up communicates with a separately developed backend that handles the core search engine functionality.

The backend consists of two major components:

**1. Web Crawler**

Responsible for discovering web pages, extracting their content, processing text, and indexing documents for search.

**2. Search API Server**

Responsible for accepting search queries, retrieving indexed documents, ranking results, and returning relevant responses to the frontend.

The backend uses Python, FastAPI, and PostgreSQL.

For more information about the crawling pipeline, indexing process, search implementation, and API architecture, visit:

[**Look Up Backend – search-engine**](https://github.com/DannyK05/search-engine)

## Deployment

The frontend is deployed on Vercel.

**Live Application:** [https://look-up-iota.vercel.app](https://look-up-iota.vercel.app)

To generate a production build locally:

```bash
npm run build
```

The optimized production files are generated in the `dist` directory.
