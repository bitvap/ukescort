# Deployment

This Nuxt application uses server routes for visitor geolocation and currency
rates, so deploy it to a host that supports a Node.js server. A static-only
host is not sufficient unless those API routes are separately hosted.

## Deploy to Render

The included `render.yaml` configures a Render Node web service.

1. Upload the project ZIP to a Git repository, or connect the repository to
   Render.
2. In Render, create a Blueprint using the repository's `render.yaml`, or
   create a Node web service with these commands:
   - Build: `npm ci && npm run build`
   - Start: `node .output/server/index.mjs`
3. Use Node.js 20 or newer. Set `NITRO_HOST` to `0.0.0.0` if the host does not
   set it automatically.
4. Configure the public contact number as `NUXT_PUBLIC_PHONE` in the host's
   environment settings. Use a real number you control in international
   format, such as `+44...`.
5. Deploy and verify the home page, a profile page, the location endpoint at
   `/api/location`, and the currency endpoint at `/api/currency`.

The repository currently has a reserved fictional UK drama number configured
as a placeholder. Replace it with a real, authorized contact number before
launch; the placeholder is not a working telephone or WhatsApp contact.

## Deploy on another Node.js host

1. Upload and extract the ZIP, keeping the project directory structure intact.
2. Install Node.js 20 or newer.
3. From the project directory, run:

   ```sh
   npm ci
   npm run build
   ```

4. Set `NODE_ENV=production`, `NITRO_HOST=0.0.0.0`, and
   `NUXT_PUBLIC_PHONE` to your real international contact number.
5. Start the server with:

   ```sh
   node .output/server/index.mjs
   ```

The host should route public HTTP traffic to the port assigned by the hosting
platform. Do not expose a development server as the production service.

## Local production check

```sh
npm ci
npm run build
npm run preview
```

`npm run preview` starts the built server locally for a final check.
