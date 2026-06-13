import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Seven Essence",
  description: "Privacy policy for Seven Essence nail salon in Pangrati, Athens.",
  robots: { index: false, follow: false },
};

const sections = [
  {
    heading: "1. Who we are",
    body: `Seven Essence is a beauty salon located at 26 Antinoros Street, Pangrati, Athens 116 36, Greece. We are the data controller for any personal information you provide to us through this website or when booking an appointment.`,
  },
  {
    heading: "2. What data we collect",
    body: `When you make a booking or contact us, we may collect: your full name, email address, phone number, preferred service, appointment notes (e.g. allergies or preferences), and booking history. We collect only what is necessary to provide our services.`,
  },
  {
    heading: "3. How we use your data",
    body: `We use your personal data to: confirm and manage your appointments, send appointment reminders via email or SMS (with your consent), respond to your enquiries, and improve the quality of our services. We do not use your data for advertising or sell it to third parties.`,
  },
  {
    heading: "4. Legal basis (GDPR Article 6)",
    body: `We process your data on the following bases: (a) Contract — processing is necessary to fulfil your booking; (b) Legitimate Interests — to send appointment reminders and prevent no-shows; (c) Consent — for any marketing communications, which you may withdraw at any time.`,
  },
  {
    heading: "5. Third parties",
    body: `We use Treatwell (Wahanda Limited) as a booking platform. When you book through Treatwell, their privacy policy applies. We may use transactional email services to send confirmations. All third-party processors are GDPR-compliant and data is processed within the European Economic Area.`,
  },
  {
    heading: "6. Cookies",
    body: `This website uses strictly necessary cookies to ensure it functions correctly. No advertising or tracking cookies are used. You may decline non-essential cookies using the banner on your first visit. See our cookie settings for details.`,
  },
  {
    heading: "7. Data retention",
    body: `We retain appointment and contact data for up to 3 years from your last appointment, after which it is securely deleted. You may request earlier deletion at any time.`,
  },
  {
    heading: "8. Your rights",
    body: `Under GDPR (EU 2016/679) and Greek Law 4624/2019, you have the right to: access your personal data, correct inaccurate data, request deletion ("right to be forgotten"), restrict or object to processing, and data portability. To exercise any of these rights, contact us at hello@sevenessence.gr. You also have the right to lodge a complaint with the Hellenic Data Protection Authority (HDPA) at www.dpa.gr.`,
  },
  {
    heading: "9. Security",
    body: `We take reasonable technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure.`,
  },
  {
    heading: "10. Changes to this policy",
    body: `We may update this Privacy Policy from time to time. The date of the last revision is shown below. Continued use of our website after changes constitutes acceptance of the revised policy.`,
  },
  {
    heading: "11. Contact",
    body: `For any privacy-related questions, please contact us at: hello@sevenessence.gr or by visiting the salon at 26 Antinoros Street, Pangrati, Athens.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-ivory px-6 py-28 md:py-36">
      <div className="mx-auto max-w-2xl">
        {/* Back link */}
        <Link
          href="/"
          className="text-[10px] uppercase tracking-[0.22em] text-matte-black/45 hover:text-camel transition-colors"
        >
          ← Back to Seven Essence
        </Link>

        <h1 className="mt-8 font-serif text-4xl text-matte-black md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-matte-black/50">
          Last updated: May 2026 · Seven Essence, Pangrati, Athens
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-serif text-xl text-matte-black">{s.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-matte-black/65">
                {s.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-matte-black/8 pt-8 text-xs text-matte-black/35">
          <p>© {new Date().getFullYear()} Seven Essence · 26 Antinoros, Pangrati, Athens</p>
          <p className="mt-1">
            Supervised by the{" "}
            <a
              href="https://www.dpa.gr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-camel"
            >
              Hellenic Data Protection Authority (HDPA)
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
