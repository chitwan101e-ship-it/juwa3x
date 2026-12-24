const officialDownload = 'https://www.juwa777.com/';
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
    title: 'Download the APK File',
    body: (
      <>
        Click the download button provided on this page to obtain the latest version of the Juwa 777 APK file. Ensure you&apos;re{' '}
        <a href={officialDownload} target="_blank" rel="noreferrer">downloading from our official website</a> to guarantee you receive the authentic, verified application. The download typically takes just a few moments depending on your internet connection speed.
      </>
    ),
    action: true,
  },
  {
    title: 'Locate and Initiate Installation',
    body: 'Once the download completes, navigate to your device\'s Downloads folder. You\'ll find the APK file named something like "juwa777.apk". Tap on the file to begin the installation process. Your device may prompt you with a security warning—this is normal for applications installed outside of official app stores.',
  },
  {
    title: 'Enable Installation from Unknown Sources',
    body: 'If you encounter an "Installation Blocked" message, you\'ll need to enable installation from unknown sources. Navigate to your device\'s Settings menu, then proceed to Security or Privacy settings. Locate the option labeled "Unknown Sources" or "Install Unknown Apps" and toggle it to enabled. This permission allows your device to install applications from sources other than the Google Play Store.',
    note: 'Note: This setting is a standard security feature. Only enable it when installing trusted applications from verified sources like our official website.',
  },
  {
    title: 'Complete the Installation',
    body: 'Return to the APK file and tap it again. Follow the on-screen installation prompts, which will guide you through the final steps. The installation process typically completes within 30-60 seconds. You\'ll see a confirmation message once the app has been successfully installed on your device.',
  },
  {
    title: 'Launch and Start Playing',
    body: 'After installation completes, locate the Juwa 777 app icon in your device\'s app drawer or home screen. Tap to launch the application. Upon first launch, you may be prompted to grant certain permissions—these are necessary for the app to function properly. Once you\'ve completed the initial setup, you\'ll have access to 14+ unique games and start earning real money! Enjoy playing different games in different slots, including slots, fish shooting games, keno, and more. Start exploring and enjoy the exciting world of social casino gaming!',
  },
] as const;

const features = [
  ['100+ Games', 'Access a diverse collection of slot games, fish shooting games, keno, and instant win games.'],
  ['Safe & Secure', 'Download from our official source ensures you receive the verified, secure application.'],
  ['Regular Updates', 'Stay current with the latest features, games, and improvements through regular app updates.'],
  ['Fast Performance', 'Optimized for smooth gameplay with quick loading times and responsive controls.'],
] as const;

export default function DownloadGuide() {
  return (
    <div className="article-body download-guide">
      <p className="download-intro">
        Get ready to experience the ultimate social casino gaming platform with Juwa 777. This comprehensive guide will walk you through{' '}
        <a href="#android-installation">downloading and installing the latest version of the Juwa 777 application</a> on both Android and iOS devices. Whether you&apos;re a first-time user or looking to update to the newest release, we&apos;ve got you covered with detailed, step-by-step instructions.
      </p>

      <section className="download-panel">
        <h2>Quick Start</h2>
        <p>Jump to the section you need:</p>
        <div className="download-jumps">
          <a className="button" href="#android-installation">Android Installation</a>
          <a className="button" href="#ios-installation">iOS Installation</a>
        </div>
      </section>

      <section className="download-panel">
        <h2>Related Help</h2>
        <p>Need more assistance? Check out these resources:</p>
        <ul className="download-help">
          <li><a href="/faq">How to Login to Juwa777</a></li>
          <li><a href="/faq">Juwa Admin Login Help</a></li>
          <li><a href="/journal/juwa777-app-troubleshooting">App Troubleshooting Guide</a></li>
        </ul>
      </section>

      <section>
        <h2>Application Information</h2>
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
        <h2>iOS Installation Instructions</h2>
        <div className="download-card">
          <p>
            For iOS users, the installation process follows a similar pattern but with platform-specific considerations.{' '}
            <a href={officialDownload} target="_blank" rel="noreferrer">Download the iOS version</a> directly from our official website. After downloading, you may need to manually trust the application in your iPhone&apos;s Settings under General, then Device Management or Profiles &amp; Device Management. Follow the on-screen prompts to complete the installation and begin your gaming journey.
          </p>
          <div className="download-video-block">
            <h3>Watch the Complete iOS Installation Guide</h3>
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
            <p className="download-video-caption">Follow along with this step-by-step video guide to install Juwa777 on your iOS device.</p>
          </div>
          <a className="secondary-download" href={officialDownload} target="_blank" rel="noreferrer">Download for iOS</a>
        </div>
      </section>

      <section id="android-installation">
        <h2>Android Installation Process</h2>
        <p>
          Installing Juwa 777 on your device is straightforward and secure when you follow the{' '}
          <a href="#android-installation">how to download Juwa 777</a> steps from our official source. Follow these detailed steps to get started with the latest version of the application.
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
                  <a className="button" href={officialDownload} target="_blank" rel="noreferrer">Download Juwa 777 Now</a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>What You Get with Juwa 777</h2>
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
        <h2>Conclusion</h2>
        <p>Juwa 777 APK is an Android application that you can also get for iOS devices. It is a Juwa Game slot application where you can play different games in different slots and earn real money. The app offers over 100 exciting games including slots, fish shooting games, keno, and more. Download the latest version today and enjoy playing 14+ unique games. The installation process is quick and straightforward—follow the steps outlined above, and you&apos;ll be playing in minutes. Start your gaming journey with Juwa 777 and experience the thrill of social casino gaming!</p>
        <div className="download-cta">
          <a className="button" href={officialDownload} target="_blank" rel="noreferrer">Download Juwa 777 Now</a>
          <a className="read-link" href="/game-worlds">Explore Games →</a>
        </div>
      </section>
    </div>
  );
}
