# Graph & REST Playground (React + Vite + Apollo)

A modern demo app showcasing REST and GraphQL side-by-side with a clean React UI, Tailwind styling, and an Apollo GraphQL server that fetches data from JSONPlaceholder.

- Frontend: React + TypeScript + Vite + React Router + Tailwind + lucide-react
- Backend: Express + Apollo Server + GraphQL + Axios (JSONPlaceholder data)
- DX: Vite proxy for /graphql (to :4000), concurrently scripts, TypeScript, ESLint

## Project Structure

```
root/
├─ api/
│  └─ server.js                # Express + Apollo Server (GraphQL)
├─ src/
│  ├─ components/
│  │  └─ Layout.tsx            # Shared nav + layout
│  ├─ pages/
│  │  ├─ HomePage.tsx          # App hub
│  │  ├─ RestPlayground.tsx    # REST GET/POST + Raw JSON viewers
│  │  ├─ GraphQLPlayground.tsx # Query/variables editors + About GraphQL
│  │  ├─ DataBuilder.tsx       # Visual JSON builder (compose/validate/copy)
│  │  └─ NotFoundPage.tsx
│  ├─ routes/
│  │  └─ AppRoutes.tsx         # Router setup
│  ├─ App.tsx                  # Legacy UI (not used by router)
│  └─ main.tsx / index.css     # App bootstrap & styles
├─ vite.config.ts              # Vite + proxy for /graphql -> http://localhost:4000
├─ package.json                # Scripts and dependencies
└─ README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ recommended (tested with Node 20)

### Install
```
npm install
```

### Run (Development)
There are two common ways to run the app during development.

- Option A: Use the proxy on port 4000 (default)
  ```bash
  # terminal 1
  npm run dev:server        # starts GraphQL on http://localhost:4000

  # terminal 2
  npm run dev:client        # starts Vite on http://localhost:5173
  ```
  Or run both with one command:
  ```bash
  npm run dev:all
  ```

- Option B: If port 4000 is busy, run the API on 4001 (Windows PowerShell)
  ```powershell
  $env:PORT=4001; npm run dev:server   # starts GraphQL on http://localhost:4001
  npm run dev:client                   # starts Vite on http://localhost:5173
  ```

### URLs
- Frontend (Vite): http://localhost:5173
- GraphQL endpoint: http://localhost:4000/graphql (default) or http://localhost:4001/graphql (if you changed PORT)

Note: `vite.config.ts` proxies `/graphql` to `http://localhost:4000` during dev. The GraphQL Playground page can be configured to use either the proxy (`/graphql`) or a direct URL. If you use port 4001, the playground is set to `http://localhost:4001/graphql`.

## NPM Scripts
- `dev` / `dev:client`: start Vite dev server
- `dev:server`: start Node GraphQL server (`api/server.js`)
- `dev:all`: start both client and server via `concurrently`
- `build`: build the frontend for production
- `preview`: preview the production build locally
- `lint`: run ESLint

## Frontend
- Router (`src/routes/AppRoutes.tsx`) defines:
  - `/` Home
  - `/rest` REST Playground
  - `/graphql` GraphQL Playground
  - `/builder` JSON Data Builder
  - `*` NotFound
- Layout (`src/components/Layout.tsx`) provides navigation and consistent UI.

### REST Playground (`src/pages/RestPlayground.tsx`)
- Demo REST calls to JSONPlaceholder:
  - GET posts: `https://jsonplaceholder.typicode.com/posts`
  - GET users: `https://jsonplaceholder.typicode.com/users`
  - POST create post: `https://jsonplaceholder.typicode.com/posts`
- Features:
  - Fetch & display posts/users (loading/error states)
  - Create new post (title/body)
  - Toggle “Show Raw” to see the exact JSON payloads for posts/users

### GraphQL Playground (`src/pages/GraphQLPlayground.tsx`)
- Two editors: Query and Variables (JSON)
- Run button executes against the GraphQL server and prints the raw JSON `Result`
- “About GraphQL” section explains the schema, relations, and benefits vs REST
- Endpoint during dev:
  - Proxy flow: set fetch URL to `/graphql` and run server on 4000
  - Direct flow: set fetch URL to `http://localhost:4001/graphql` and run server on 4001

### Data Builder (`src/pages/DataBuilder.tsx`)
- Compose/validate/prettify/copy JSON
- Useful to craft mutation variables or REST payloads

## GraphQL Server (`api/server.js`)
- Express + Apollo Server; CORS enabled for the Vite origin
- Fetches data from JSONPlaceholder using Axios
- PORT is configurable via `PORT` env var (defaults to 4000)

### Schema Overview (simplified)
```graphql
type Post {
  id: ID!
  title: String
  body: String
  userId: Int
  user: User           # relation: resolved from userId
}

type User {
  id: ID!
  name: String
  email: String
  website: String
  posts(limit: Int): [Post]  # relation with argument
}

type Query {
  posts(limit: Int): [Post]
  users(limit: Int): [User]
  post(id: ID!): Post
  user(id: ID!): User
  searchPosts(q: String, title_like: String, limit: Int): [Post]
}

type Mutation {
  createPost(title: String!, body: String!, userId: Int!): Post
}
```

### Sample Operations
- Query
  ```graphql
  query($limit:Int){
    posts(limit:$limit){ id title body user { id name email } }
    users(limit:4){ id name email posts(limit:2){ id title } }
  }
  ```
  Variables
  ```json
  { "limit": 5 }
  ```
- Search
  ```graphql
  query {
    searchPosts(title_like: "qui", limit: 5) { id title }
  }
  ```
- Mutation
  ```graphql
  mutation {
    createPost(title:"New from GQL", body:"Hello", userId:1) { id title body userId }
  }
  ```

## Why GraphQL here vs REST?
- **Explicit relations**: `Post.user` and `User.posts(limit)` map data links directly
- **Field-level selection**: request exactly the fields needed (avoid over/under-fetching)
- **Arguments on fields/queries**: `limit`, `searchPosts` slice/filter server-side
- **Single endpoint, composable**: fetch multiple resources in one round trip
- **Typed & self-documenting**: strong schema + introspection → great tooling & safety

## Build & Preview (Frontend)
```
npm run build
npm run preview   # serves the built app
```

## Troubleshooting
- Port 4000 in use (EADDRINUSE):
  - Use port 4001 temporarily (Windows PowerShell):
    ```powershell
    $env:PORT=4001; npm run dev:server
    ```
  - Or find and free the process (Windows):
    ```powershell
    netstat -ano | findstr :4000
    taskkill /PID <PID> /F
    ```
- CORS during dev: use the Vite proxy by targeting `/graphql` from the client and running the API on 4000.

## Notes
- This project uses Tailwind CSS and lucide-react for a clean, modern UI.
- Legacy `src/App.tsx` is kept for reference but not used by the router.
- Consider adding Apollo Client on the frontend for normalized caching and type-safe operations.
