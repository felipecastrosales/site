// Cloudflare Workers adapter (OpenNext). Every page is prerendered at build
// time, so the read-only cache built from the static assets is enough; the
// only server code at request time is /api/contact.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
