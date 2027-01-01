import Link from 'next/link';
import {sponsor} from './sponsor';
export const groups=[
  {
    "title": "Juwa777 basics",
    "items": [
      [
        "What is Juwa?",
        "Juwa, Juwa777, and Juwa 777 are names people use for the same Android and iPhone app with slots, fish shooting games, and keno."
      ],
      [
        "What types of games does Juwa777 offer?",
        "Juwa777 offers slots, fish shooting games, and keno. Use the gallery filters to compare the covers in each category."
      ],
      [
        "How many games are there?",
        "JUWA3X shows 57 game covers. We matched 42 to the Juwa777 games page and put 15 under Gallery additions. Your app may show a different selection."
      ],
      [
        "Is JUWA3X the official Juwa777 support team?",
        "No. Juwa777 account help goes to support@juwagame.com. This page answers download, login, and app questions from the guides."
      ],
      [
        "Is Juwa 2.0 the same as Juwa 777?",
        "Juwa 2.0 also offers browser access. Check which product and login address your account provider gave you before trying to sign in."
      ]
    ]
  },
  {
    "title": "Devices, downloads & connection",
    "items": [
      [
        "Do I need an app or account to use this website?",
        "The Juwa777 app is for Android and iOS. The guides and game covers on this website open in the browser with no Juwa777 login."
      ],
      [
        "Where can I download Juwa 777?",
        "Start at dl.juwa777.com on your phone. Use the Android option for an APK or open the page in Safari on iPhone. JUWA3X does not host the app."
      ],
      [
        "Is Juwa 777 on Google Play or the App Store?",
        "We have not verified a store listing for this app. Check the publisher and source before installing any app with a similar name."
      ],
      [
        "Does Juwa777 support Android and iPhone?",
        "Yes. Use the Android APK on Android and the iOS install on iPhone. An APK does not install on an iPhone."
      ],
      [
        "What are the system requirements?",
        "Check the current release and available storage on your device. The size and minimum system version can change with each release."
      ],
      [
        "Can I play Juwa777 games offline?",
        "No. Juwa777 games need an active internet connection on Android or iOS."
      ],
      [
        "What should I do if a Juwa777 game isn't loading?",
        "Check Wi-Fi and mobile data, install the latest Juwa777 update, and restart the phone. The troubleshooting guide walks through install, speed, and connection fixes."
      ]
    ]
  },
  {
    "title": "Accounts & support",
    "items": [
      [
        "How do I log in to Juwa 777?",
        "Open the Juwa 777 app and enter the player username and password. The download does not create an account. JUWA3X cannot sign you in or reset a password."
      ],
      [
        "Is an admin login the same as a player login?",
        "No. Player login opens the games. Admin or agent access is a separate tool. This site does not provide admin login help."
      ],
      [
        "Can JUWA3X fix a login problem or reset an account?",
        "JUWA3X cannot reset a password. Email support@juwagame.com for Juwa 777 app help or contact the provider that issued your account. Never send passwords or verification codes."
      ],
      [
        "Does Juwa777 require an account?",
        "The app uses a player account. The guides and covers on this website open without a Juwa777 login."
      ],
      [
        "What should I include in a support request?",
        "Name the app, the device and the screen where the problem occurred. Hide your personal information and never send a password or verification code."
      ]
    ]
  },
  {
    "title": "Entertainment, rewards & safety",
    "items": [
      [
        "Is everything described by Juwa777 free?",
        "The JUWA3X guides and browser mini-games are free. If an app or provider offers a promotion, check whether it requires payment and what restrictions apply before taking part."
      ],
      [
        "Can I win money or redeem a JUWA3X result?",
        "No. Our mini-games and animations are only for fun. Results have no monetary value and are not connected to an external account."
      ],
      [
        "Is the 100% welcome bonus a Juwa 777 signup offer?",
        `No. It belongs to Clash Casino, our sponsor. ${sponsor.details} Signing up or funding a wallet alone does not qualify. ${sponsor.eligibility}`
      ],
      [
        "Is there a verified Juwa 777 no-deposit code?",
        "We have no verified code. The Juwa777 FAQ describes virtual play without deposits, while an older bonus article mentions a deposit match. Check the current terms with the provider who issued your account."
      ],
      [
        "How can I keep a Juwa 777 session short?",
        "Set a phone timer before opening the app. Leave when the timer rings and disable app reminders in your phone’s notification settings. If you need a longer break, ask your account provider about limits or a pause. To look up a title without starting a game, use the JUWA3X gallery."
      ],
      [
        "How do I check the source of an app?",
        "Check the domain and publisher before installing. Stop if the device warns about the file or an unfamiliar profile. Availability and eligibility depend on your location."
      ],
      [
        "Are there any age restrictions for Juwa777?",
        "Yes. Juwa777 is for players 18 and older. Gameplay is for entertainment. Use juwa3x.com only as a guide to the app."
      ]
    ]
  }
];
export default function SupportFaq(){return <section className="support-faq worlds-faq" id="faq"><nav className="faq-topics" aria-label="FAQ topics">{groups.map((group,index)=><a key={group.title} href={'#faq-group-'+index}>{group.title}</a>)}</nav><div className="faq-groups">{groups.map((group,index)=><section id={'faq-group-'+index} key={group.title}><h2>{group.title}</h2>{group.items.map(([question,answer])=><details key={question} id={question==='How can I keep a Juwa 777 session short?'?'session-limits':undefined}><summary>{question}</summary><p>{answer}</p></details>)}</section>)}</div><div className="faq-reading"><h2>Related guides</h2><Link prefetch={false} href="/journal/juwa777-no-deposit-bonus">Check bonus terms →</Link><Link prefetch={false} href="/journal/what-is-juwa777">What is Juwa →</Link><Link prefetch={false} href="/journal/juwa777-download-guide">Download information →</Link><Link prefetch={false} href="/journal/juwa777-login">Juwa 777 login →</Link><Link prefetch={false} href="/journal/juwa-2-vs-juwa-777">Juwa 2.0 vs Juwa 777 →</Link><Link prefetch={false} href="/journal/juwa777-app-troubleshooting">Troubleshooting guide →</Link><Link prefetch={false} href="/games">Juwa games →</Link><Link prefetch={false} href="/journal/juwa-slots">Juwa slots →</Link><Link prefetch={false} href="/journal/juwa-fish-games">Juwa fish games →</Link><Link prefetch={false} href="/journal/juwa-keno">Juwa keno →</Link></div><p className="small-note">Juwa777 account help is <a href="mailto:support@juwagame.com">support@juwagame.com</a>.</p></section>}
