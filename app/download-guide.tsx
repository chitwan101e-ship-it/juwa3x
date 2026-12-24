const playUrl = 'https://clashcasino.xyz';
const iosVideo = 'https://www.youtube.com/embed/hiIQrBmtJqg';

const appInfo = [
  ['App Name', 'Juwa 777'],
  ['Version', 'Latest'],
  ['File Size', '69.06 MB'],
  ['License', 'Free'],
  ['System Requirements', 'Android 7.0 or higher / iOS compatible'],
] as const;

const androidSteps = [
  {
    title: 'Download the APK',
    body: 'Get the latest Juwa 777 APK from the official Juwa 777 site so the file is the real app. The download is usually quick, depending on your connection.',
    action: true,
  },
  {
    title: 'Open the downloaded file',
    body: 'When the download finishes, open your Downloads folder and tap juwa777.apk. A security warning is normal for apps installed outside the Play Store.',
  },
  {
    title: 'Allow the install if Android blocks it',
    body: 'If you see Installation Blocked, open Settings, then Security or Privacy. Turn on Unknown Sources or Install Unknown Apps so the phone can install this APK.',
    note: 'Turn that setting on only while you install a file you trust from the official Juwa 777 site.',
  },
  {
    title: 'Finish the install',
    body: 'Tap the APK again and follow the prompts. Installation usually takes 30 to 60 seconds. You will see a confirmation when Juwa 777 is on the phone.',
  },
  {
    title: 'Open the app',
    body: 'Find the Juwa 777 icon on the home screen or in the app drawer and open it. Allow the permissions it asks for on first launch. Then you can browse slots, fish shooting games, keno, and the rest of the library.',
  },
] as const;

const features = [
  ['100+ games', 'Slots, fish shooting games, keno, and instant-win titles in one app.'],
  ['Official file', 'Use the official Juwa 777 site so you install the verified app.'],
  ['Updates', 'New versions add games, fixes, and other app improvements.'],
  ['Smooth play', 'The app is built for quick loads and responsive controls.'],
] as const;

export default function DownloadGuide() {
  return (
    <div className="article-body download-guide">
      <p className="download-intro">
        This juwa3x.com guide explains how to{' '}
        <a href="#android-installation">download and install Juwa 777</a> on Android and iPhone. Get the latest file from the official site, then follow the steps for your phone. Entertainment only. 18+.
      </p>

      <section className="download-panel">
        <h2>Quick start</h2>
        <p>Jump to the steps you need:</p>
        <div className="download-jumps">
          <a className="button" href="#android-installation">Android install</a>
          <a className="button" href="#ios-installation">iPhone install</a>
        </div>
      </section>

      <section className="download-panel">
        <h2>Related help</h2>
        <p>If you need more than the install steps:</p>
        <ul className="download-help">
          <li><a href="/faq">How to log in to Juwa777</a></li>
          <li><a href="/faq">Juwa admin login help</a></li>
          <li><a href="/journal/juwa777-app-troubleshooting">App troubleshooting</a></li>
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

      <section id="ios-installation">
        <h2>iPhone install</h2>
        <div className="download-card">
          <p>
            On iPhone, get the iOS version from the official Juwa 777 site. After it downloads, open Settings, then General, then Device Management or Profiles &amp; Device Management, and trust the app. Follow the remaining prompts to finish.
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
          <a className="secondary-download" href={playUrl} target="_blank" rel="sponsored noreferrer">Play Now</a>
        </div>
      </section>

      <section id="android-installation">
        <h2>Android install</h2>
        <p>
          Android needs the APK from the official site, then a few phone settings if the install is blocked. Free at least 100 MB before you start. These five steps cover the full Android install.
        </p>
        <ol className="download-steps">
          {androidSteps.map((step, index) => (
            <li key={step.title} className="download-card">
              <span className="download-step-num">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {'note' in step && step.note ? <p className="download-note">{step.note}</p> : null}
                {'action' in step && step.action ? (
                  <a className="button" href={playUrl} target="_blank" rel="sponsored noreferrer">Play Now</a>
                ) : null}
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
        <p>Juwa 777 is a free app for Android and iOS. Once it is installed, open it and pick a slot, fish game, or keno title. The library has more than 100 games. Follow the steps above, and you can be in the app in a few minutes. Entertainment only. 18+.</p>
        <div className="download-cta">
          <a className="button" href={playUrl} target="_blank" rel="sponsored noreferrer">Play Now</a>
          <a className="read-link" href="/game-worlds">Explore games →</a>
        </div>
      </section>
    </div>
  );
}
