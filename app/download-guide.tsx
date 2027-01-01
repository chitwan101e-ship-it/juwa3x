import Link from 'next/link';
const downloadUrl = 'https://dl.juwa777.com/';
const iosVideo = 'https://www.youtube.com/embed/hiIQrBmtJqg';

const androidSteps = [
  ['Check the download address', 'Open dl.juwa777.com on your Android phone. If you see an unfamiliar address or a request for a password or payment to download the file, stop and confirm the source with your account provider.'],
  ['Review the APK', 'An APK is an Android installation file. If you already downloaded a copy, check the filename and source in Downloads. Avoid copies forwarded through chat.'],
  ['Check the installation prompt', 'Confirm the app and publisher match what you expected before choosing Install. Keep Play Protect on. If it flags the file or you cannot verify the publisher, cancel the installation.'],
  ['Open the right app', 'When installation finishes, open Juwa 777. Use the player account issued for this app. If your instructions say Juwa 2.0, check the sign-in address with your provider.'],
] as const;

export default function DownloadGuide() {
  return (
    <div className="article-body download-guide">
      <section className="download-panel setup-start">
        <h2>Get the Juwa 777 app</h2>
        <p>JUWA3X is an independent guide. The download opens on <strong>dl.juwa777.com</strong>. Installing the app won’t create a player account.</p>
        <a className="button" href={downloadUrl}>Open Juwa download page ↗</a>
        <nav className="download-jumps" aria-label="Setup and sign-in help">
          <a href="#android-installation">Android APK</a>
          <a href="#ios-installation">iPhone setup</a>
          <Link prefetch={false} href="/journal/juwa777-login">Login help</Link>
        </nav>
      </section>

      <section id="android-installation">
        <h2>Juwa 777 on Android</h2>
        <ol className="download-steps">
          {androidSteps.map(([title, body], index) => (
            <li key={title} className="download-card">
              <span className="download-step-num" aria-hidden="true">{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
        <p>Seeing a warning? Read <a href="https://support.google.com/android/answer/9457058?hl=en">Google’s guidance on Android downloads</a> before proceeding.</p>
      </section>

      <section id="ios-installation">
        <h2>Juwa 777 on iPhone</h2>
        <div className="download-card">
          <p>Open <a href={downloadUrl}>dl.juwa777.com</a> in Safari. If you followed a link inside a messaging app, switch to Safari and open the address there. An Android APK won’t run on an iPhone.</p>
          <p>If the page offers an iOS version, check the publisher and distribution method before continuing. If all you see is an APK, pause and ask your provider for the iPhone option.</p>
          <p className="download-note">An unexpected request to trust an enterprise developer or install a management profile is a reason to stop. <a href="https://support.apple.com/en-us/118254">Apple explains who enterprise apps are for</a>.</p>
          <details className="download-video-block">
            <summary>Watch the iPhone walkthrough</summary>
            <p>Older screens may differ from your device. A video cannot verify the publisher of a file or profile.</p>
            <div className="ios-guide-video">
              <div className="ios-guide-video-frame">
                <iframe src={iosVideo} title="Juwa 777 iPhone installation walkthrough" allowFullScreen loading="lazy" />
              </div>
            </div>
          </details>
        </div>
      </section>

      <section>
        <h2>Where did setup stop?</h2>
        <dl className="download-info">
          <div><dt>No download</dt><dd>Check your browser’s Downloads list before trying again. On iPhone, use Safari.</dd></div>
          <div><dt>Install failed</dt><dd>Check available storage and the exact warning. See <Link prefetch={false} href="/journal/juwa777-app-troubleshooting">install and loading fixes</Link>.</dd></div>
          <div><dt>Login screen</dt><dd>The app has opened. Use <Link prefetch={false} href="/journal/juwa777-login">player login help</Link> if your account is missing or locked.</dd></div>
          <div><dt>Wrong version</dt><dd>Check <Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">Juwa 2.0 vs Juwa 777</Link> before requesting a reset.</dd></div>
        </dl>
        <p className="download-note">We checked the download page on December 31, 2026. We haven’t tested the installer or verified the files it serves. Clash Casino is a separate sponsor.</p>
      </section>
    </div>
  );
}
