export default function OutOfTabsPrivacy() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <header className="mb-12 border-b border-white/10 pb-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
          Out of Tabs · Chrome Extension
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-white/40">
          Last updated: December 17, 2026
        </p>

        <p className="mt-8 max-w-xl text-base leading-7 text-white/60">
          Your browsing data belongs to you. Out of Tabs is designed to keep
          everything on your device, without collecting or transmitting your
          personal information.
        </p>
      </header>

      <div className="space-y-12 text-[15px] leading-7 text-white/65">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            What Data We Collect
          </h2>
          <p>
            <strong className="font-semibold text-white">None.</strong> Out of
            Tabs does not collect, transmit, sell, or share any personal
            information, browsing history, tab URLs, analytics, or telemetry.
            There are no user accounts, no cloud sync, and no third-party
            tracking scripts.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            How Your Data Is Stored
          </h2>

          <p className="mb-4">
            All swept tab sessions, window labels, and Chrome Tab Group details
            (names, colors, and collapsed states) are stored{" "}
            <strong className="text-white">100% locally</strong> inside your
            browser using{" "}
            <code className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[13px] text-white/90">
              chrome.storage.local
            </code>
            .
          </p>

          <ul className="list-disc space-y-3 pl-5 marker:text-white/30">
            <li>
              Your data never leaves your computer unless you explicitly click{" "}
              <strong className="text-white">Export</strong> to save a local
              JSON backup file.
            </li>
            <li>
              Cached website icons are loaded directly from Chrome's local
              favicon cache without sending extra network requests to external
              servers.
            </li>
            <li>
              Uninstalling the extension removes all locally stored session data
              from Chrome.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Permissions Used
          </h2>

          <p className="mb-4">
            Out of Tabs requests only the browser permissions required to
            function:
          </p>

          <ul className="space-y-4">
            {[
              {
                name: "tabs",
                description:
                  "To read open tab details when sweeping a window, close swept tabs, and reopen tabs when restoring.",
              },
              {
                name: "storage",
                description:
                  "To save and search your swept sessions locally on your device.",
              },
              {
                name: "favicon",
                description:
                  "To display cached site icons inside the popup and on paused lazy-restore tabs.",
              },
              {
                name: "tabGroups",
                description:
                  "To save and restore native Chrome Tab Group names, colors, and collapsed states.",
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
            If future versions of Out of Tabs ever change how data is handled,
            this page will be updated with a new effective date before those
            changes take effect.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">Contact</h2>
          <p>
            If you have any questions about this privacy policy, you can reach
            the developer via the support contact listed on the Out of Tabs
            Chrome Web Store page or at{" "}
            <a
              href="https://axeldevelops.com"
              target="_blank"
              rel="noopener noreferrer"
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
