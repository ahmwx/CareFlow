import type { Metadata } from "next"
import { Link } from "@/i18n/routing"
import { LegalPageShell } from "@/components/layout/LegalPageShell"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CareFlow AI collects, processes, protects, and deletes your personal and health information.",
}

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      description="This policy explains what information CareFlow AI collects, how it is processed to provide health management features, and the controls available to you."
      lastUpdated="January 1, 2027"
    >
      <section>
        <h2>1. Information We Collect</h2>
        <ul>
          <li><strong>Account details:</strong> Name, email address, role (patient or provider), optional phone number, gender, date of birth, and preferred language.</li>
          <li><strong>Health records you upload:</strong> Medical lab reports (PDF/image), medication schedules, daily check-ins, memos, and appointment requests.</li>
          <li><strong>Assistant context:</strong> Questions submitted to CareBot and structured excerpts used solely to generate contextual responses for your account.</li>
          <li><strong>Technical metadata:</strong> Basic request logs, authentication session tokens, and browser preferences described in our <Link href="/cookies">Cookie &amp; Storage Policy</Link>.</li>
        </ul>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To display your unified health timeline, medication reminders, and appointments.</li>
          <li>To extract structured metrics and plain-language summaries from uploaded reports.</li>
          <li>To connect patients with assigned healthcare providers through role-isolated portals.</li>
          <li>To maintain service reliability, authentication security, and notification delivery.</li>
        </ul>
      </section>

      <section>
        <h2>3. Infrastructure &amp; Third-Party Processors</h2>
        <p>CareFlow AI relies on established cloud services to operate:</p>
        <ul>
          <li><strong>NeonDB (PostgreSQL):</strong> Encrypted relational database for account and clinical records.</li>
          <li><strong>Cloudinary:</strong> Secure cloud storage for uploaded PDF and image documents.</li>
          <li><strong>Groq AI:</strong> Language and vision model inference to analyze uploaded reports and answer CareBot queries.</li>
          <li><strong>Vercel &amp; Render:</strong> Application hosting for the frontend and backend API services.</li>
        </ul>
      </section>

      <section>
        <h2>4. What We Do Not Do</h2>
        <ul>
          <li>We do not sell personal or health data to advertisers or data brokers.</li>
          <li>We do not embed third-party behavioral advertising trackers.</li>
          <li>We do not expose private patient or provider portal routes to search engine indexing.</li>
        </ul>
      </section>

      <section>
        <h2>5. Data Security &amp; Your Rights</h2>
        <p>
          Traffic is encrypted in transit over HTTPS/TLS, passwords are hashed, and API access is governed by JWT authentication and role-based access control. You may update your profile details or request account deletion from your account settings or by emailing{" "}
          <a href="mailto:support@careflow.ai">support@careflow.ai</a>.
        </p>
      </section>

      <section>
        <h2>6. Important Notice</h2>
        <p>
          CareFlow AI is an informational platform. Please review our{" "}
          <Link href="/medical-disclaimer">Medical &amp; AI Disclaimer</Link> before relying on automated summaries for healthcare decisions.
        </p>
      </section>
    </LegalPageShell>
  )
}
