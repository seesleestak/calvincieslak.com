# calvincieslak.com

SvelteKit-powered personal site.

## Development

```sh
npm install
npm run dev
```

Create and preview a production build with:

```sh
npm run build
npm run preview
```

Pagination is served at `/music/1/`, `/music/2/`, and so on. The site root (`/`)
redirects to `/music/1/`.

Each video has a standalone page at `/music/video/{url}/`, using its `url` from
`src/videos.js`.
