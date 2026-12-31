const iosVideo = 'https://www.youtube.com/embed/hiIQrBmtJqg';

const appInfo = [
  ['App Name', 'Juwa 777'],
  ['Also searched as', 'Juwa777, Juwa, Juwa 777 APK'],
  ['File Size', 'About 69.06 MB'],
  ['License', 'Free to download'],
  ['System Requirements', 'Android 7.0 or higher / iPhone via Safari'],
  ['App Store / Google Play', 'Not listed as the official Juwa 777 app'],
] as const;

const androidSteps = [
  {
    title: 'Get the APK from the official Juwa download page',
    body: 'Juwa 777 is not installed from Google Play. Open the official Juwa download page on the Android phone, then download the APK. Avoid mirror sites and files sent in chat.',
  },
  {
    title: 'Open the downloaded file',
    body: 'When the download finishes, open your Downloads folder and tap the Juwa APK. A security warning is normal for apps installed outside the Play Store.',
  },
  {
    title: 'Allow the install if Android blocks it',
    body: 'If you see Installation Blocked, open Settings, then Security or Privacy. Turn on Unknown Sources or Install Unknown Apps so the phone can install this APK.',
    note: 'Turn that setting on only while you install a file you trust from the official Juwa download page.',
  },
  {
    title: 'Finish the install',
    body: 'Tap the APK again and follow the prompts. Installation usually takes 30 to 60 seconds. You will see a confirmation when Juwa 777 is on the phone.',
  },
  {
    title: 'Open the app and use your player login',
    body: 'Find the Juwa 777 icon and open it. The download does not create an account. Use the player login you were given, then browse slots, fish shooting games, and keno.',
  },
] as const;

const features = [
  ['Slots, fish games, and keno', 'The lobby groups reel games, underwater fish tables, and keno titles in one app.'],
  ['Official file only', 'Use the official Juwa download page so the APK or iPhone install is the real app.'],
  ['Login is separate', 'Installing the app does not sign you in. Player login help is on the Juwa 777 login guide.'],
  ['Juwa 2.0 is different', 'Juwa 2.0 is a separate app with its own login. Do not mix the two downloads.'],
] as const;

export default function DownloadGuide() {
  return (
    <div className="article-body download-guide">
      <p className="download-intro">
        This guide explains how to download Juwa 777 on Android and iPhone. Juwa 777 is also searched as Juwa777, Juwa, and Juwa 777 APK. Get the current installer from the official Juwa download page, then follow the steps for your phone.
      </p>

      <section className="download-panel">
        <h2>Quick start</h2>
        <p>Jump to the steps you need:</p>
        <div className="download-jumps">
          <a className="button" href="#android-installation">Android APK install</a>
          <a className="button" href="#ios-installation">iPhone install</a>
        </div>
      </section>

      <section className="download-panel">
        <h2>Related help</h2>
        <p>If you need more than the install steps:</p>
        <ul className="download-help">
          <li><a href="/journal/juwa777-login">How to log in to Juwa 777</a></li>
          <li><a href="/journal/juwa-2-vs-juwa-777">Juwa 2.0 vs Juwa 777</a></li>
          <li><a href="/journal/juwa777-app-troubleshooting">App troubleshooting</a></li>
          <li><a href="/faq">Juwa777 FAQ</a></li>
        </ul>
      </section>

      <section>
        <h2>App details</h2>
        <dl className="download-info">
          {appInfo.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Is Juwa 777 on the App Store or Google Play?</h2>
        <p>
          The official Juwa 777 app is not listed on the Apple App Store or Google Play. Store listings that use a similar name are a different product unless the publisher matches the official Juwa download page. On Android the install is an APK. On iPhone the install starts in Safari, then iOS asks you to trust the developer profile.
        </p>
      </section>

      <section id="ios-installation">
        <h2>iPhone install</h2>
        <div className="download-card">
          <p>
            On iPhone, open the official Juwa download page in Safari. After the iOS file downloads, open Settings, then General, then VPN &amp; Device Management or Profiles &amp; Device Management, and trust the app. Follow the remaining prompts to finish. An Android APK will not install on an iPhone.
          </p>
          <div className="download-video-block">
            <h3>iOS install video</h3>
            <div className="ios-guide-video">
              <div className="ios-guide-video-frame">
                <iframe
                  src={iosVideo}
                  title="Juwa777 iOS Installation Guide"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
            <p className="download-video-caption">Watch the iPhone install steps, including the trust screen.</p>
          </div>
          <a className="read-link" href="/journal/juwa777-login">Next: Juwa 777 login →</a>
        </div>
      </section>

      <section id="android-installation">
        <h2>Android install</h2>
        <p>
          Android needs the APK from the official Juwa download page, then a few phone settings if the install is blocked. Free at least 100 MB before you start. These five steps cover the full Android install.
        </p>
        <ol className="download-steps">
          {androidSteps.map((step, index) => (
            <li key={step.title} className="download-card">
              <span className="download-step-num">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {'note' in step && step.note ? <p className="download-note">{step.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>What Juwa 777 includes</h2>
        <div className="download-features">
          {features.map(([title, body]) => (
            <article key={title} className="download-card">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>After you install</h2>
        <p>Once Juwa 777 is installed, open it and sign in with the player login. The download alone does not add an account. If the app will not open, use the troubleshooting guide.</p>
        <div className="download-cta">
          <a className="button" href="/journal/juwa777-login">Juwa 777 login guide</a>
          <a className="read-link" href="/game-worlds">Browse Juwa777 games →</a>
        </div>
      </section>
    </div>
  );
}
