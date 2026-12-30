import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Semua halaman statis, jadi hasil build disajikan langsung dari aset.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
