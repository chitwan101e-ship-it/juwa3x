import Link from 'next/link';
import {pageMeta} from '../seo';

export const metadata = pageMeta(
  'Contact JUWA3X | Juwa 777 Guide Help',
  'Find Juwa 777 setup help and learn where to take an account issue. JUWA3X publishes independent guides and cannot reset your password.',
  '/contact',
);

export default function Contact() {
  return (
    <main className="wrap contact-page">
      <p className="eyebrow">JUWA3X CONTACT</p>
      <h1>Contact JUWA3X</h1>
      <p className="display-sub">Guide help and<br/><em>account support.</em></p>
      <p className="dek">JUWA3X publishes independent guides. For a locked account or balance question, contact the provider that issued your login. Never share your password or verification code.</p>
      <nav className="guide-links" aria-label="Juwa 777 guides">
        <Link prefetch={false} href="/faq">Juwa 777 FAQ</Link>
        <Link prefetch={false} href="/journal/juwa777-download-guide">Download Juwa 777</Link>
        <Link prefetch={false} href="/journal/juwa777-login">Juwa 777 login</Link>
        <Link prefetch={false} href="/journal/juwa777-app-troubleshooting">Troubleshooting</Link>
      </nav>
      <div className="contact-grid">
        <section className="support-card">
          <span className="support-number">01 / JUWA777 GUIDES</span>
          <h2>Download, bonus, and FAQ</h2>
          <p>The download guide covers Android and iPhone setup. If you saw a bonus advertised, check who issued it. The Clash Casino welcome offer belongs to our sponsor.</p>
          <Link prefetch={false} className="contact-status" href="/journal/juwa777-no-deposit-bonus">Check a Juwa 777 bonus offer</Link>
          <p className="small-note">juwa3x.com explains Juwa777. It does not take a password or reset a Juwa777 account.</p>
        </section>
        <section className="support-card">
          <span className="support-number">02 / JUWA777 APP</span>
          <h2>Juwa777 app not opening?</h2>
          <p>If Juwa777 will not install, runs slowly, or a game will not load, use the troubleshooting guide. Include your device model, app version and the exact error when asking your provider for help.</p>
          <p>For Juwa 777 app and sign-in help, email <a href="mailto:support@juwagame.com">support@juwagame.com</a>. Do not send passwords or codes.</p>
        </section>
      </div>
      <a className="button" href="mailto:support@juwagame.com">Email Juwa 777 support ↗</a>
    </main>
  );
}
