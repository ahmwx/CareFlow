import type { Metadata } from "next"
import { LegalPageShell } from "@/components/layout/LegalPageShell"
import { ManageConsentButton } from "@/components/layout/ManageConsentButton"

export const metadata: Metadata = {
  title: "Cookie & Storage Policy",
  description: "Detailed list of cookies and browser storage used by CareFlow AI.",
}

const storageItems = [
  { name: "NEXT_LOCALE", kind: "Essential Cookie", purpose: "Remembers your selected interface language across visits.", duration: "1 year" },
  { name: "careflow-consent", kind: "Essential Cookie / Local Storage", purpose: "Stores your cookie and storage consent choice.", duration: "1 year" },
  { name: "auth-storage", kind: "Essential Local Storage", purpose: "Maintains your signed-in session token and basic profile state.", duration: "Until sign-out" },
  { name: "careflow-theme", kind: "Preference Local Storage", purpose: "Saves your selected display theme (light, dark, warm, or system).", duration: "Persistent" },
  { name: "careflow-notifications-*", kind: "Functional Local Storage", purpose: "Caches recent in-app notifications scoped to your user ID.", duration: "Until cleared" },
  { name: "googtrans", kind: "Preference Cookie", purpose: "Used by Google Translate when viewing non-English machine-translated content.", duration: "Session" },
]

export default function CookiesPage() {
  return (
    <LegalPageShell
      eyebrow="Privacy & Transparency"
      title="Cookie & Storage Policy"
      description="CareFlow AI keeps browser storage minimal and transparent. We do not use advertising cookies or cross-site tracking pixels."
      lastUpdated="January 1, 2027"
    >
      <section>
        <h2>Manage Your Preferences</h2>
        <p className="mb-4">
          You can update your cookie and storage preference at any time using the control below.
        </p>
        <ManageConsentButton />
      </section>

      <section>
        <h2>Items Stored in Your Browser</h2>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-neutral-50 dark:bg-zinc-950 text-foreground border-b border-neutral-200 dark:border-zinc-800">
              <tr>
                <th className="px-4 py-3 font-semibold">Key</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
                <th className="px-4 py-3 font-semibold">Retention</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-zinc-800">
              {storageItems.map((item) => (
                <tr key={item.name}>
                  <td className="px-4 py-3 font-mono text-xs text-foreground whitespace-nowrap">{item.name}</td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap">{item.kind}</td>
                  <td className="px-4 py-3 text-xs">{item.purpose}</td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap">{item.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Browser Controls</h2>
        <p>
          You may clear or block cookies and local storage directly in your browser settings. Note that disabling essential cookies or storage will prevent sign-in and language persistence from functioning correctly.
        </p>
      </section>
    </LegalPageShell>
  )
}
