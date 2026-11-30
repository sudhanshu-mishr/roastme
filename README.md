# ROAST.ME
Node 22 recommended. Run `npm install`, `npm run dev`, then open http://localhost:3000. Run `npm run build` to create `out/`. Deploy on Vercel using Next.js preset or static output directory `out`; no environment variables required. Serve locally with `npx serve out`.

Classic uses 216 original tag lines, 20 questions, 10 per quiz. AI is opt-in and selects a 1B q4f16 model from the installed WebLLM prebuilt registry at runtime. Model files may be downloaded from the registry's asset hosts; no hosted inference is used. WebLLM manages browser caching. AI chunks are buffered for safety; only progress is visible until the complete output passes the exact-sentence allowlist. This is intentionally restrictive. Download size is an estimate. History and nickname remain in browser storage; sharing explicitly exports the roast. Clear history removes saved roast entries, not the recent joke cache.

Build verification: dependency installation could not complete in the authoring environment due to registry DNS/network failure. Run the build locally before deploying. WebGPU inference and browser interactions have not been runtime-tested.
