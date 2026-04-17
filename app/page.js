import Link from "next/link";
import "../styles/landing.css";

export default function LandingPage() {
  return (
    <div>
      <section className="landing-hero">
        <h1 className="landing-title">Slice Through the Document.</h1>
        <p className="landing-subtitle">
          Stop reading 40-page PDFs. Drop your document or paste your text, and
          instantly get the summary, the catch, and your action items.
        </p>
        <Link href="/app" className="btn landing-cta">
          Start Slicing Now
        </Link>
      </section>

      <section className="landing-features">
        <div className="input-box">
          <h3>Stateless & Secure</h3>
          <p>
            We process your data instantly. No databases. No stored files.
            Complete privacy.
          </p>
        </div>
        <div className="input-box">
          <h3>Lightning Fast</h3>
          <p>
            Powered by Groq LPUs, get your document breakdowns in milliseconds,
            not minutes.
          </p>
        </div>
        <div className="input-box">
          <h3>Laser Focused</h3>
          <p>
            We don't just summarize. We find the red flags ("the catch") and
            what you actually need to do.
          </p>
        </div>
      </section>
    </div>
  );
}
