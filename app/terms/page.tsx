import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Terms of Service & Telemetry Notice | Zymore",
  description:
    "Terms of Service, software licensing, AI automation disclaimers, and anonymous install & usage telemetry opt-out policy for Zymore Technologies and Veil.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="site-shell">
      <SiteHeader active="none" />
      <main className="about-page" style={{ maxWidth: 840, margin: "0 auto", padding: "56px 24px 88px" }}>
        <section className="about-hero reveal">
          <p className="eyebrow">Legal &amp; Telemetry</p>
          <h1>Terms of Service &amp; Privacy Notice</h1>
          <p className="lead">
            Effective Date: December 21, 2026 · Zymore Technologies (Jay Abhay Mehta) ·{" "}
            <a href="mailto:support@zymore.tech">support@zymore.tech</a>
          </p>
        </section>

        <section style={{ display: "grid", gap: 22, lineHeight: 1.72, marginTop: 28 }}>
          <div>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing <strong>zymore.tech</strong>, <strong>labs.zymore.tech</strong>,{" "}
              <strong>callveil.zymore.tech</strong>, or downloading and running <strong>Veil</strong> (
              <code>veil-desktop</code>) or other Zymore Technologies software, you agree to these Terms of Service and
              applicable license agreements.
            </p>
          </div>

          <div>
            <h2>2. Open-Source &amp; Personal Non-Commercial Software</h2>
            <p>
              Open-source and source-available releases published by Zymore Labs (including Veil) are governed by their
              respective repository licenses. Veil is licensed strictly for personal, non-commercial use unless a
              separate commercial license is executed with Zymore Technologies.
            </p>
          </div>

          <div>
            <h2>3. AI &amp; Desktop Automation Disclaimers</h2>
            <p>
              Software tools and AI systems are provided &ldquo;AS IS&rdquo; without warranties of any kind. Users remain
              solely responsible for reviewing and authorizing actions performed on their devices, third-party accounts,
              or connected CLI/LLM providers.
            </p>
          </div>

          <div>
            <h2>4. Install &amp; Usage Telemetry for Quality Improvement (Opt-Out Available)</h2>
            <p>
              To measure reliability, active adoption, version health, and overall software quality,{" "}
              <strong>Veil collects minimal, anonymous install and usage telemetry by default</strong>:
            </p>
            <ul style={{ paddingLeft: 20, marginTop: 8, display: "grid", gap: 6 }}>
              <li>
                <strong>Collected fields:</strong> A randomly generated anonymous <code>install_id</code> (UUID stored
                in <code>%APPDATA%\Veil\config.json</code>), application version, OS family/release, startup/heartbeat
                timestamps, and aggregate launch count.
              </li>
              <li>
                <strong>Excluded data:</strong> We do not collect names, emails, keystrokes, screenshots, screen
                contents, voice audio, transcripts, chat history, prompts, file paths, or API keys in telemetry.
              </li>
              <li>
                <strong>Opt-out:</strong> Disable{" "}
                <em>&ldquo;Send anonymous install &amp; usage diagnostics&rdquo;</em> in{" "}
                <strong>Veil Settings &rarr; App Updates &amp; Version</strong> or set{" "}
                <code>&quot;telemetry_enabled&quot;: false</code> in <code>%APPDATA%\Veil\config.json</code>.
              </li>
            </ul>
          </div>

          <div>
            <h2>5. Limitation of Liability &amp; Contact</h2>
            <p>
              To the maximum extent permitted by law, Zymore Technologies is not liable for any indirect, incidental, or
              consequential damages arising from use of our websites or software. Questions may be sent to{" "}
              <a href="mailto:support@zymore.tech">support@zymore.tech</a> or via <Link href="/contact">Contact</Link>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
