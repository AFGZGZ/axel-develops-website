export default function YsttPrivacy() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <header className="mb-12 border-b border-white/10 pb-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
          YouTube™ Subtitle to text downloader · Chrome Extension
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-white/40">
          Last updated: December 18, 2026
        </p>

        <p className="mt-8 max-w-xl text-base leading-7 text-white/60">
          Your viewing activity belongs to you. YouTube™ Subtitle to text
          downloader is built to run locally without collecting, selling, or
          transmitting your personal data.
        </p>
      </header>

      <div className="space-y-12 text-[15px] leading-7 text-white/65">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            What Data We Collect
          </h2>
          <p>
            <strong className="font-semibold text-white">None.</strong> YouTube™
            Subtitle to text downloader does not collect, transmit, sell, or
            share any personal information, browsing history, analytics, or
            telemetry. There are no user accounts, no remote servers, and no
            third-party tracking scripts.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            How Your Data Is Stored
          </h2>

          <p className="mb-4">
            Your preferred subtitle language is stored{" "}
            <strong className="text-white">locally</strong> in your browser
            using{" "}
            <code className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[13px] text-white/90">
              chrome.storage.local
            </code>
            , and the most recent non-auto-generated caption URL per tab is kept
            only in memory/session storage via{" "}
            <code className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[13px] text-white/90">
              chrome.storage.session
            </code>
            .
          </p>

          <ul className="list-disc space-y-3 pl-5 marker:text-white/30">
            <li>
              Subtitle downloads are fetched directly from YouTube in your
              browser and saved to your device as a{" "}
              <code className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[13px] text-white/90">
                .txt
              </code>{" "}
              file only when you click{" "}
              <strong className="text-white">Download</strong>.
            </li>
            <li>
              Per-tab session entries are cleared when a tab navigates to a new
              URL or closes.
            </li>
            <li>
              Uninstalling the extension removes all locally stored preferences
              from Chrome.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Permissions Used
          </h2>

          <p className="mb-4">
            YouTube™ Subtitle to text downloader requests only the browser
            permissions required to detect manual captions and export them:
          </p>

          <ul className="space-y-4">
            {[
              {
                name: "tabs",
                description:
                  "To check the active tab URL and ID so the toolbar icon enables on YouTube watch pages, clears stale per-tab caption state on navigation, and targets the right tab.",
              },
              {
                name: "storage",
                description:
                  "To persist your preferred subtitle language locally and temporarily cache per-tab caption URLs in session storage.",
              },
              {
                name: "webRequest",
                description:
                  "To observe requests to YouTube's timedtext endpoint in the service worker and capture non-auto-generated caption URLs as a fallback.",
              },
              {
                name: "scripting",
                description:
                  "To run a read-only MAIN-world check on the active YouTube watch page when the popup opens to read the video title and available manual caption tracks.",
              },
              {
                name: "*://*.youtube.com/*",
                description:
                  "Host permission scoped strictly to YouTube so the extension can identify watch pages, read player caption metadata, and fetch subtitle text you request.",
              },
            ].map((permission) => (
              <li
                key={permission.name}
                className="flex flex-col gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 sm:flex-row sm:items-start sm:gap-5"
              >
                <code className="w-fit shrink-0 rounded-md bg-white/[0.07] px-2.5 py-1 font-mono text-xs text-white/90">
                  {permission.name}
                </code>
                <p className="text-sm leading-6 text-white/55">
                  {permission.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Changes to This Policy
          </h2>
          <p>
            If future versions of YouTube™ Subtitle to text downloader ever
            change how data is handled, this page will be updated with a new
            effective date before those changes take effect.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">Contact</h2>
          <p>
            If you have any questions about this privacy policy, you can reach
            the developer via the support contact listed on the Chrome Web Store
            page or at{" "}
            <a
              href="mailto:contact@axeldevelops.com"
              className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
            >
              contact@axeldevelops.com
            </a>
            .
          </p>
        </section>
      </div>

      <footer className="mt-16 border-t border-white/10 pt-6">
        <p className="text-xs text-white/30">
          © {new Date().getFullYear()} Axel Develops. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
