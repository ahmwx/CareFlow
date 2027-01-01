import type { Metadata } from "next"
import { LegalPageShell } from "@/components/layout/LegalPageShell"

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility capabilities and language support built into CareFlow AI.",
}

export default function AccessibilityPage() {
  return (
    <LegalPageShell
      eyebrow="Inclusive Design"
      title="Accessibility"
      description="CareFlow AI is designed to stay clear, readable, and comfortable across devices, visual preferences, and languages."
      lastUpdated="January 1, 2027"
    >
      <section>
        <h2>Built-In Accessibility Controls</h2>
        <ul>
          <li><strong>Text scaling:</strong> Switch between default (100%), large (115%), and extra-large (130%) display text inside the top navigation accessibility menu.</li>
          <li><strong>High contrast &amp; themes:</strong> Support for Light, Dark, Warm, and System themes plus a high-contrast display option.</li>
          <li><strong>Accessible / Senior view:</strong> Simplified, higher-clarity portal controls designed for lower visual clutter and easier tapping.</li>
          <li><strong>Keyboard &amp; touch ergonomics:</strong> Semantic landmarks, clear focus styles, accessible labels, and comfortable mobile tap targets.</li>
        </ul>
      </section>

      <section>
        <h2>Language &amp; Script Support</h2>
        <p>
          The interface supports 8 languages with dedicated native typography and proper right-to-left (RTL) direction for Urdu: English, Hindi, Marathi, Urdu, Tamil, Telugu, Bengali, and Gujarati.
        </p>
      </section>

      <section>
        <h2>Feedback</h2>
        <p>
          If you encounter an accessibility barrier, please let us know at{" "}
          <a href="mailto:support@careflow.ai">support@careflow.ai</a>.
        </p>
      </section>
    </LegalPageShell>
  )
}
