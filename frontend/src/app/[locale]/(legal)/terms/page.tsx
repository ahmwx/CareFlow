import type { Metadata } from "next"
import { Link } from "@/i18n/routing"
import { LegalPageShell } from "@/components/layout/LegalPageShell"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing access to and use of the CareFlow AI web application.",
}

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms of Service"
      description="By accessing or using CareFlow AI, you agree to the terms below."
      lastUpdated="January 1, 2027"
    >
      <section>
        <h2>1. Use of the Platform</h2>
        <p>
          CareFlow AI provides personal health record organization, automated lab report summarization, medication tracking, and provider coordination tools. You agree to use the service only for lawful purposes and in compliance with applicable regulations.
        </p>
      </section>

      <section>
        <h2>2. Account Responsibility</h2>
        <ul>
          <li>Provide accurate registration details and keep your login credentials confidential.</li>
          <li>Only upload medical records that belong to you or that you are legally authorized to manage.</li>
          <li>Notify us promptly if you suspect unauthorized access to your account.</li>
        </ul>
      </section>

      <section>
        <h2>3. Not Medical Advice</h2>
        <p>
          Automated report summaries and CareBot responses are provided strictly for informational support. They do not constitute medical advice, clinical diagnosis, or treatment recommendations. See the full{" "}
          <Link href="/medical-disclaimer">Medical &amp; AI Disclaimer</Link>.
        </p>
      </section>

      <section>
        <h2>4. Availability &amp; Software License</h2>
        <p>
          The CareFlow source code is released under the MIT License on GitHub. Hosted demo instances are provided on an &ldquo;as is&rdquo; basis without warranties of uninterrupted availability or clinical accuracy.
        </p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <p>
          Questions about these terms may be sent to{" "}
          <a href="mailto:support@careflow.ai">support@careflow.ai</a>.
        </p>
      </section>
    </LegalPageShell>
  )
}
