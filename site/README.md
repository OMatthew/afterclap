# Afterclap illustrated archive

[Public site](https://afterclap.goodlifegames.io/) · [Channel](https://www.youtube.com/@afterclapstories). A dependency-free Node static build for the Cloudflare Pages direct-upload project `afterclap`. The existing site for Good Life Games runs separately. There is no background YouTube scraper. The existing Afterclap lead publishes during regular runs after public playback verification.

## Publication on the Mac

1. Verify the Afterclap channel, public Videos tab, working public playback and English captions. Use the actual published title and ID. A scheduled/private video, a date or an unlisted link alone cannot establish publication. Refresh time-sensitive claims and check the approved story log and review record. Never expose a private draft or analytics. If a public upload is missing, changed or restricted, investigate before deployment.
2. Keep unpublished article JSON, media and `approved.json` under `~/Desktop/Projects/afterclap-misc/site/`, outside Git. The approved file maps a slug to the SHA-256 fingerprint from independent review. It covers article bytes and illustrated assets in order. Build a private copy in scratch with the proposed article and media and run `node build.mjs --review` for the fingerprints. Have independent reviewers check sources, creative claims, labels, image placement and rendering. Recheck changed work before recording approval. No review files go to Pages. The balloon article is the public example.
3. On each publication run save a fresh, private JSON receipt with `channel` equal to https://www.youtube.com/@afterclapstories/videos, `date` in Chicago YYYY-MM-DD, and `films`, an array for **all** verified public long films. Each entry needs `story` (folder name), `id`, `title` (public YouTube title), and booleans `public`, `played`, `captions` set from observation. This is a trusted operator record. Never invent one to force a build. Use an absolute path outside Git.
4. From this directory run the following with the actual receipt and slug. The companion command rehearses the build before copying an approved article to the public checkout. Skip that command for a previously staged film. Check changes and rerun tests.

```sh
export AFTERCLAP_PUBLIC_RECEIPT=/absolute/path/to/private-check.json
node companion.mjs minefields "$AFTERCLAP_PUBLIC_RECEIPT"
node test.mjs
node pack.mjs > "$TMPDIR/afterclap-pages.json"
```

5. For new Shorts, match public items against `shorts.json` by ID. Reuse a reviewed illustration converted to WebP with a unique filename. Add the newest item first. Confirm public title and correct replacement version. Test filters, cover, direct links, article, mobile layout and playback. Use the existing project checks and authorized fresh publishing helper. Keep unreviewed changes out of the build.
6. Publish the **package only**. `pack.mjs` always rebuilds `_public`, checks links and outputs JSON with `files` and `headers`. The Cloudflare connector can deploy the package even when the shell is offline. Resolve the Pages API schemas with Cloudflare search. In Cloudflare execute, use the project's upload-token endpoint solely inside the request, then upload batches of assets to the Pages assets upload endpoint with the temporary bearer, passing each entry without its local `f` field. Do not log or return credentials. The manifest maps each slash-prefixed `f` to its `key`. Create a Pages deployment from a multipart form with manifest JSON, `_headers` as a file and `branch` set to `review` first. Add a noindex header for preview. Check a successful preview and the exact public content, then submit the same approved manifest with production headers to `main`. Reopen the live custom domain, test feature and archive, then record results. A Git push alone does not publish the site. On failure keep the last good production deployment, correct the issue and retry without re-uploading any video.
7. Commit only public entries, assets and non-sensitive QA notes. Keep receipts, review folders, raw media, future releases and account data local. The tests use isolated fixtures and never publish. The fallback build without a receipt requires live public YouTube metadata and a channel listing. Use a real fresh receipt on restricted hosts.

## Credits

The illustrations are from Afterclap productions. IM FELL English from Fontsource is bundled with its [SIL license](media/font-license.txt). The video player loads only on request. Story tips and corrections open the reader's email app.
