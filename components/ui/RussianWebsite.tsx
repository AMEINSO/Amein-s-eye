'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EyeIntro from './EyeIntro';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

type SlideLink = { label: string; href: string };

type Slide = {
    no: number;
    title: string;
    points?: string[];
    columns?: { title: string; items: string[] }[];
    note?: string;
    portrait?: string;
    detail?: string[];
    links?: SlideLink[];
};

type Part = {
    no: string;
    tag: string;
    title: string;
    summary: string;
    img: string;
    slides: Slide[];
};

const FEATURES = [
    { title: 'STATE', description: 'ECHELON, PRISM, XKEYSCORE, TEMPORA. Satellite traffic, metadata, calls and texts, emails and documents.' },
    { title: 'COMMERCE', description: 'Cookies, search logs, keyloggers and streaming services turn browsing habits into profiles for advertising.' },
    { title: 'MOBILITY', description: 'Mast triangulation, GPS apps, the roving bug, mSpy and Mobile Tracker read location, messages and photos.' },
    { title: 'DATA', description: 'Old surveillance picks a suspect, then investigates. Big data collects everyone, then looks for suspects.' },
];

const PARTS: Part[] = [
    {
        no: '01',
        tag: 'LEAK',
        title: "Snowden's case: how people found out they were watched",
        summary: 'The public learned about mass surveillance through a leak and the press, not through any official disclosure.',
        img: '/art/documents.jpg',
        slides: [
            {
                no: 1,
                title: 'The timeline',
                points: [
                    '5 June 2013: The Guardian reveals that the NSA forced Verizon to hand over the call records of 120 million subscribers.',
                    '6 June 2013: The Guardian and The Washington Post expose the PRISM programme, and Der Spiegel reveals spying on European diplomatic missions and the UN.',
                    'Most major tech companies (Microsoft, Google, Yahoo!, Facebook, YouTube, AOL, Skype, Apple) were complicit in the data gathering.',
                ],
                note: 'Source: Understanding Digital Culture, p. 118.',
                detail: [
                    'The Verizon order was a secret order from the foreign intelligence court. It was renewed every 90 days and it covered calls inside the United States, not only calls to suspects.',
                    'PRISM went further than cables: the companies gave the agency direct access to their servers, so the data came from the firms themselves.',
                ],
                links: [
                    { label: 'The Guardian — Verizon call records order', href: 'https://www.theguardian.com/world/2013/jun/06/nsa-phone-records-verizon-court-order' },
                    { label: 'The Guardian — PRISM and the tech companies', href: 'https://www.theguardian.com/world/2013/jun/06/us-tech-giants-nsa-data' },
                ],
            },
            {
                no: 2,
                title: 'The whistleblower',
                points: [
                    'Edward Snowden was a contractor (Dell, Booz Allen Hamilton) working at the NSA site in Hawaii.',
                    'He downloaded perhaps as many as 1.7 million documents and leaked about 200,000 to The Guardian.',
                    'He now lives in exile in Russia.',
                ],
                note: 'Note 1, p. 149.',
                portrait: '/art/snowden.webp',
                detail: [
                    'His job as a systems administrator gave him access to the agency archive and to internal wikis, so his copying looked like normal maintenance work.',
                    'He left Hawaii for Hong Kong before the first story appeared, and his identity was made public at his own request.',
                ],
                links: [
                    { label: 'The Guardian — Snowden, the whistleblower', href: 'https://www.theguardian.com/world/2013/jun/09/edward-snowden-nsa-whistleblower-surveillance' },
                ],
            },
            {
                no: 3,
                title: 'Why it mattered',
                points: [
                    'Foreign and domestic data cannot be separated on US servers, so American citizens were also exposed.',
                    'Allies were angry about the spying on their politicians and diplomats.',
                    'Most of the data the NSA collected was already being collected by companies such as Google and Facebook.',
                ],
                note: 'pp. 118–119.',
                detail: [
                    'The agency targeted foreign addresses, but the content sat on the same servers as US data. One query could return the communications of citizens by accident or by design.',
                    'The tapping of the German chancellor\u2019s phone and of UN offices turned a US debate into a diplomatic crisis with close allies.',
                ],
            },
        ],
    },
    {
        no: '02',
        tag: 'TOOLS',
        title: 'The tools of surveillance',
        summary: 'The chapter groups tools into state, commercial and mobile surveillance.',
        img: '/art/checkpoint.jpg',
        slides: [
            {
                no: 4,
                title: 'State tools',
                points: [
                    'ECHELON, PRISM, MARINA, MAINWAY, MYSTIC, DISHFIRE, XKEYSCORE, TEMPORA.',
                    'They intercept satellite traffic, collect metadata, calls and texts, and search emails, chats and documents.',
                    'Data retention laws (EU Data Retention Directive, 2006, and US and Swedish surveillance acts) force companies to store communications and give states access to data passing through their infrastructure.',
                ],
                note: 'pp. 125–128.',
                detail: [
                    'ECHELON is the oldest programme. Five countries run it together: the US, the UK, Canada, Australia and New Zealand, and it reads satellite and cable traffic.',
                    'XKEYSCORE is the search engine on top of the collected data. An analyst types a name, an address or an IP number and reads stored content from many countries.',
                ],
                links: [
                    { label: 'EFF — NSA spying on Americans', href: 'https://www.eff.org/nsa-spying' },
                    { label: 'Wikipedia — XKeyscore', href: 'https://en.wikipedia.org/wiki/XKeyscore' },
                    { label: 'Wikipedia — ECHELON', href: 'https://en.wikipedia.org/wiki/ECHELON' },
                    { label: 'EUR-Lex — Data Retention Directive 2006/24/EC', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32006L0024' },
                ],
            },
            {
                no: 5,
                title: 'Commercial tools',
                points: [
                    'Cookies, search engine logs, keyloggers, streaming services (Netflix, Spotify, YouTube).',
                    'They record browsing, searches, keystrokes and viewing habits.',
                    'The profiles they build feed advertising.',
                ],
                note: 'pp. 125–128.',
                detail: [
                    'A cookie identifies one browser across many sites, so separate visits become one history. Search logs add intent: what a person wanted, not only what they saw.',
                    'No warrant is needed, because the user accepted the terms of service at sign-up. Consent replaces legal permission.',
                ],
                links: [
                    { label: 'Google — Privacy Policy', href: 'https://policies.google.com/privacy' },
                    { label: 'Wikipedia — HTTP cookie', href: 'https://en.wikipedia.org/wiki/HTTP_cookie' },
                    { label: 'Wikipedia — Keystroke logging', href: 'https://en.wikipedia.org/wiki/Keystroke_logging' },
                ],
            },
            {
                no: 6,
                title: 'Mobile tools',
                points: [
                    'Mast triangulation, GPS apps (Uber, Google Maps), the roving bug, mSpy and Mobile Tracker.',
                    'They track location, read messages and photos, and switch on the microphone remotely.',
                ],
                note: 'pp. 125–128.',
                detail: [
                    'The phone reports its position to the network even when no app is open, so the operator can follow a person from mast to mast.',
                    'The roving bug switches on the microphone without a call. Commercial spyware such as mSpy sells the same access to private buyers.',
                ],
                links: [
                    { label: 'Wikipedia — Roving wiretap', href: 'https://en.wikipedia.org/wiki/Roving_wiretap' },
                    { label: 'mSpy — phone monitoring product', href: 'https://www.mspy.com/' },
                    { label: 'Google Maps', href: 'https://www.google.com/maps' },
                ],
            },
            {
                no: 7,
                title: 'A relatable example',
                points: [
                    'One OCD self-help book bought as a gift led to years of OCD recommendations and emails.',
                    'The profile is wrong, but anyone who sees those emails may assume it is right.',
                    'It shows how profiling works and how it can mislead.',
                ],
                note: 'p. 143.',
                detail: [
                    'Recommendation systems learn from a single signal and repeat it. One gift became a permanent label.',
                    'The label is used to judge the person, even when it is wrong. That is the risk of acting on data alone.',
                ],
            },
        ],
    },
    {
        no: '03',
        tag: 'BIG DATA',
        title: 'Big data: pros and cons',
        summary: 'The shift from watching a suspect to watching everyone, and the price of that shift.',
        img: '/art/tower.jpg',
        slides: [
            {
                no: 8,
                title: 'Definition',
                points: [
                    'Big data is "the capacity to search, aggregate and cross-reference large data sets" (boyd and Crawford, 2012).',
                    'Three developments made it possible: interactive technologies (social media, search, phones), cloud storage, and better algorithms.',
                    'The 3 Vs: volume, velocity, variety. Kitchin adds exhaustiveness, resolution, relationality and flexibility.',
                ],
                note: 'pp. 138–139.',
                detail: [
                    'boyd and Crawford warn that big data is not neutral. What is counted, and who is counted, shapes the answer.',
                    'Volume means more rows, velocity means data arrives all the time, and variety means text, images, location and sensor data arrive together.',
                ],
                links: [
                    { label: 'boyd and Crawford (2012) — Critical questions for big data', href: 'https://www.tandfonline.com/doi/full/10.1080/1369118X.2011.646268' },
                ],
            },
            {
                no: 9,
                title: 'The key shift',
                points: [
                    'Old surveillance picks a suspect, then investigates.',
                    'Big data collects everything about everyone, then looks for suspects.',
                    'Amoore: security is less interested in who a suspect is than in what a future subject might become.',
                    'People become "dividuals": profiles and data points (Deleuze).',
                ],
                note: 'p. 138.',
                detail: [
                    'Pre-emption replaces suspicion. The system acts on a probability about a future person, not on evidence of a past act.',
                    'A dividual is a person split into data points: a purchase, a location, a call. The whole person disappears from the file.',
                ],
            },
            {
                no: 10,
                title: 'Pros and cons',
                columns: [
                    {
                        title: 'Pros',
                        items: [
                            'More efficient, targeted advertising',
                            'Smarter cities: traffic flow, crime prediction',
                            'Personalised health care and disease tracking',
                            'Better customer service and innovation',
                        ],
                    },
                    {
                        title: 'Cons',
                        items: [
                            'Nobody asks for consent',
                            '"Anonymised" data can be de-anonymised',
                            'Data breaches (Yahoo, Facebook, Aadhaar)',
                            'Data never forgets, so there are no second chances',
                            'Feeling watched changes behaviour (self-censorship)',
                        ],
                    },
                ],
                points: [
                    'In 2017, two German researchers obtained one month of browsing data for 3 million users for free. As few as 10 web addresses were enough to identify individuals, including a judge and an MP.',
                ],
                note: 'pp. 140–147, evidence p. 141.',
                detail: [
                    'De-anonymisation works because few data points are unique. The 2017 German study needed about 10 web addresses to name one person.',
                    'Data that never forgets also blocks a second chance. Old behaviour follows a person for life.',
                ],
                links: [
                    { label: 'Wikipedia — De-anonymisation', href: 'https://en.wikipedia.org/wiki/De-anonymization' },
                ],
            },
        ],
    },
    {
        no: '04',
        tag: 'XINJIANG',
        title: 'Uyghur Muslims in China',
        summary: 'Xinjiang is a real-life version of the model of surveilling everyone and flagging suspects.',
        img: '/art/xinjiang.png',
        slides: [
            {
                no: 11,
                title: 'The system',
                points: [
                    'Human Rights Watch reported that Chinese authorities built a big data predictive policing programme in Xinjiang that flags individuals for investigation and detention.',
                    'The platform is called IJOP (Integrated Joint Operations Platform). Checkpoints feed it data and receive real-time predictive warnings to pick targets for checks.',
                    'Data comes from surveillance footage, "wifi sniffers" and security checkpoints (China Digital Times).',
                ],
                note: 'HRW, 2018.',
                detail: [
                    'IJOP joins police files, camera footage, wifi sniffers and checkpoint records, then scores each person and sends warnings to officers.',
                    'HRW based the report on an internal manual and on lists of people who were sent to detention programmes.',
                ],
                links: [
                    { label: 'Human Rights Watch — Big data fuels crackdown', href: 'https://www.hrw.org/news/2018/02/27/china-big-data-fuels-crackdown-minority-region' },
                    { label: 'China Digital Times — the Aksu list', href: 'https://chinadigitaltimes.net/2020/12/aksu-list-shows-arbitrary-imprisonment-extensive-surveillance-of-uyghurs/' },
                ],
            },
            {
                no: 12,
                title: 'What gets people flagged',
                points: [
                    'HRW found that the platform flagged Uyghurs for legal, everyday activities such as travel and personal relationships (SCMP).',
                    'Link to the chapter: profiling, dividuals and pre-emptive surveillance.',
                ],
                note: "Balance: China's embassy has denied allegations in related reports. Present these as findings by HRW and ASPI.",
                detail: [
                    'Flagged behaviour included travelling abroad, having relatives abroad, or using certain phone apps.',
                    'The system is predictive. It detains people for a risk score, before any offence is proven.',
                ],
                links: [
                    { label: 'SCMP — big data policing platform', href: 'https://www.scmp.com/tech/policy/article/3113208/chinas-big-data-policing-platform-arbitrarily-targets-uygurs-xinjiang' },
                ],
            },
        ],
    },
    {
        no: '05',
        tag: 'GAZA',
        title: 'Palestinian journalists and state surveillance',
        summary: 'Profiling by data, applied with lethal consequences.',
        img: '/art/gaza.webp',
        slides: [
            {
                no: 13,
                title: 'The numbers',
                points: [
                    'As of March 2026, CPJ preliminary findings count 251 journalists and media workers killed by Israel, 210 of them Palestinians in Gaza.',
                    "CPJ's analysis through mid-March 2026 says at least 64 were directly targeted and killed in reprisal for their work (GIJN).",
                    'Figures are revised over time, so state the date on the slide.',
                ],
                note: 'CPJ preliminary findings, March 2026.',
                detail: [
                    'CPJ counts only cases it can verify with two sources, so the real number may be higher.',
                    'The count is a snapshot. It changes as CPJ confirms each case, which is why the date stays on the slide.',
                ],
                links: [
                    { label: 'CPJ — journalist casualties in the Israel–Gaza conflict', href: 'https://cpj.org/2023/12/journalist-casualties-in-the-israel-gaza-conflict/' },
                    { label: 'GIJN — the killing of Palestinian journalists', href: 'https://gijn.org/stories/unprecedented-killing-palestinian-journalists-gaza-press-freedom/' },
                ],
            },
            {
                no: 14,
                title: 'The surveillance argument',
                points: [
                    'CPJ argues that Israel\'s claims that journalists were "not identified" are not credible given its advanced surveillance and targeting capabilities.',
                    'CPJ also points to the labelling of journalists as "terrorists" without substantiated evidence and to drone strikes that suggest precise targeting.',
                ],
                note: 'Balance: the Israeli military has repeatedly denied targeting journalists.',
                detail: [
                    'The argument rests on capability. An army that tracks phones and flies drones over a small area can identify a press vest and a known address.',
                    'Israel denies targeting journalists and says its strikes hit military targets. Present both claims; the sources are the evidence for the first.',
                ],
                links: [
                    { label: 'CPJ — documentation of Israeli harm against journalists', href: 'https://cpj.org/2026/04/cpj-documentation-of-israeli-harm-against-palestinian-journalists-media-workers/' },
                ],
            },
        ],
    },
    {
        no: '06',
        tag: 'MOROCCO',
        title: 'Free journalism in Morocco under monitoring',
        summary: 'Pegasus is digital surveillance, while Le Journal and TelQuel faced legal and financial pressure.',
        img: '/art/rabat.jpg',
        slides: [
            {
                no: 15,
                title: 'Digital surveillance: Pegasus',
                points: [
                    "Amnesty found that Omar Radi's phone was repeatedly targeted with NSO Group's Pegasus spyware between January 2019 and January 2020.",
                    "An October 2026 Amnesty report identifies Morocco's DGST as responsible for deploying Pegasus and for wider digital and physical surveillance of journalists (CPJ).",
                    'Radi reportedly had his apartment bugged, and Hicham Mansouri said years of surveillance contributed to his self-censorship.',
                    'Link to the chapter: the intrinsic loss of freedom, meaning self-censorship (pp. 146–147).',
                ],
                note: 'Balance: Morocco has repeatedly denied using spyware against its citizens.',
                detail: [
                    'Pegasus installs itself through a missed call or a text. It then sends messages, photos, location and microphone audio to the operator.',
                    'Amnesty found the spyware on Radi\u2019s phone by forensic analysis and linked the operator to the Moroccan state.',
                ],
                links: [
                    { label: 'Amnesty — whistleblower report on Morocco', href: 'https://www.amnesty.org/en/latest/news/2026/10/whistleblower-reveals-how-morocco-used-a-web-of-surveillance-to-silence-journalists/' },
                    { label: 'Citizen Lab — Pegasus research', href: 'https://citizenlab.ca/' },
                ],
            },
            {
                no: 16,
                title: 'Le Journal Hebdomadaire and TelQuel',
                points: [
                    "Le Journal closed in January 2010 after years of harassment and court battles, and TelQuel's group shut its Arabic weekly Nichane in 2010 after an advertising boycott (CPJ).",
                    'In an earlier episode, police seized copies of Nichane and TelQuel, and about 50,000 unassembled TelQuel copies were destroyed at the printing house (CPJ).',
                    'Use this as the older, pre-digital side of the same logic of control.',
                ],
                note: 'CPJ, Attacks on the Press 2010: Morocco.',
                detail: [
                    'An advertising boycott cuts revenue. Court cases add fines. The paper closes without any formal ban.',
                    'This is control without censorship. The state does not have to ban a paper if the paper cannot pay its staff.',
                ],
                links: [
                    { label: 'CPJ — Attacks on the Press 2010: Morocco', href: 'https://cpj.org/2011/02/attacks-on-the-press-2010-morocco/' },
                    { label: 'CPJ — government confiscates newsweeklies', href: 'https://cpj.org/?p=6023' },
                ],
            },
            {
                no: 17,
                title: 'Hamid El Mahdaoui (Badil.info)',
                points: [
                    'RSF reports that he faced five legal proceedings (RSF via ecoi.net).',
                    "TelQuel's archive notes a prison sentence and fine in November 2024 (TelQuel).",
                    'No source found ties him to spyware, so present him as judicial pressure and monitoring of speech online.',
                ],
                note: 'Spelling varies (El Mahdaoui, El Mehdaoui). Pick one.',
                detail: [
                    'Five separate proceedings, a prison sentence and a fine show judicial pressure used instead of direct censorship.',
                    'Monitoring online speech and prosecuting it gives the same result as censorship: silence.',
                ],
                links: [
                    { label: 'RSF via ecoi.net — one year after the royal pardon', href: 'https://www.ecoi.net/en/document/2128312.html' },
                    { label: 'TelQuel — press freedom archive', href: 'https://telquel.ma/tag/liberte-de-la-presse' },
                ],
            },
        ],
    },
];

const STATS = [
    { value: '251', label: 'JOURNALISTS AND MEDIA WORKERS KILLED' },
    { value: '210', label: 'OF THEM PALESTINIANS IN GAZA' },
    { value: '64', label: 'AT LEAST, DIRECTLY TARGETED IN REPRISAL' },
];

const LEGAL: { en: string; items: { title: string; detail?: string; href: string }[] }[] = [
    {
        en: 'MOROCCO',
        items: [
            {
                title: 'Constitution 2011, Article 24',
                detail: 'The right to private life and to secrecy of correspondence.',
                href: 'https://www.constituteproject.org/constitution/Morocco_2011',
            },
            {
                title: 'Code of Criminal Procedures, Articles 108–116',
                detail: 'Rules for lawful interception of communications.',
                href: 'https://www.justice.gov.ma/',
            },
            {
                title: 'Law 09-08',
                detail: 'Personal data protection, enforced by the CNDP.',
                href: 'https://www.cndp.ma/',
            },
            {
                title: 'Penal Code, Article 447-1',
                detail: 'Recording a private conversation without consent is a crime.',
                href: 'https://www.justice.gov.ma/',
            },
        ],
    },
    {
        en: 'UNITED STATES',
        items: [
            {
                title: 'Fourth Amendment',
                detail: 'Protects against unreasonable searches and seizures.',
                href: 'https://www.law.cornell.edu/constitution/fourth_amendment',
            },
            {
                title: 'FISA 1978',
                detail: 'Created the secret court that approves foreign intelligence surveillance.',
                href: 'https://en.wikipedia.org/wiki/Foreign_Intelligence_Surveillance_Act',
            },
            {
                title: 'Patriot Act 2001',
                detail: 'Expanded surveillance powers after 9/11.',
                href: 'https://en.wikipedia.org/wiki/Patriot_Act',
            },
            {
                title: 'Section 702, FISA Amendments Act 2008',
                detail: 'Allows collection of foreign targets\u2019 communications from US companies.',
                href: 'https://en.wikipedia.org/wiki/Foreign_Intelligence_Surveillance_Act#Section_702',
            },
            {
                title: 'USA Freedom Act 2015',
                detail: 'Ended bulk collection of call records after the Snowden leak.',
                href: 'https://en.wikipedia.org/wiki/USA_Freedom_Act',
            },
        ],
    },
    {
        en: 'CHINA',
        items: [
            {
                title: 'Constitution, Article 40',
                detail: 'Freedom and secrecy of correspondence, except by law.',
                href: 'https://www.constituteproject.org/constitution/China_2018',
            },
            {
                title: 'National Intelligence Law 2017, Article 7',
                detail: 'Citizens and companies must support state intelligence work.',
                href: 'https://en.wikipedia.org/wiki/National_Intelligence_Law_of_the_People%27s_Republic_of_China',
            },
            {
                title: 'Cyber Security Law 2017',
                detail: 'Data localisation and state access to networks.',
                href: 'https://www.chinalawtranslate.com/en/cybersecurity-law/',
            },
            {
                title: 'Data Security Law 2021',
                detail: 'Classifies data and restricts transfers abroad.',
                href: 'https://www.chinalawtranslate.com/en/datasecuritylaw/',
            },
            {
                title: 'Personal Information Protection Law 2021',
                detail: 'Consent rules for personal data, with security exceptions.',
                href: 'https://www.chinalawtranslate.com/en/pipl/',
            },
        ],
    },
];

const CONCLUSION = [
    'Surveillance is both state and corporate: "knowledge is power" and "knowledge is revenue".',
    'We have normalised it by clicking "accept terms and conditions" without reading.',
    'The groups most exposed are minorities and journalists.',
    'Closing question for the audience: what do you accept without reading?',
];

const SOURCES = [
    { label: 'HRW — China: Big Data Fuels Crackdown in Minority Region', href: 'https://www.hrw.org/news/2018/02/27/china-big-data-fuels-crackdown-minority-region' },
    { label: 'SCMP — HRW report on IJOP', href: 'https://www.scmp.com/tech/policy/article/3113208/chinas-big-data-policing-platform-arbitrarily-targets-uygurs-xinjiang' },
    { label: 'China Digital Times — Aksu list', href: 'https://chinadigitaltimes.net/2020/12/aksu-list-shows-arbitrary-imprisonment-extensive-surveillance-of-uyghurs/' },
    { label: 'CPJ — Journalist casualties in the Israel–Gaza conflict', href: 'https://cpj.org/2023/12/journalist-casualties-in-the-israel-gaza-conflict/' },
    { label: 'CPJ — Documentation of Israeli harm against Palestinian journalists', href: 'https://cpj.org/2026/04/cpj-documentation-of-israeli-harm-against-palestinian-journalists-media-workers/' },
    { label: 'GIJN — The killing of Palestinian journalists', href: 'https://gijn.org/stories/unprecedented-killing-palestinian-journalists-gaza-press-freedom/' },
    { label: 'Amnesty — Moroccan whistleblower report, October 2026', href: 'https://www.amnesty.org/en/latest/news/2026/10/whistleblower-reveals-how-morocco-used-a-web-of-surveillance-to-silence-journalists/' },
    { label: 'CPJ — Urges Morocco to end press surveillance', href: 'https://cpj.org/2026/10/cpj-urges-morocco-to-end-press-surveillance-following-amnesty-report/' },
    { label: 'Amnesty — Omar Radi', href: 'https://www.amnesty.org/en/latest/news/2020/06/omar-radi-moroccan-journalist-refuses-to-be-silenced/' },
    { label: 'CPJ — Attacks on the Press 2010: Morocco', href: 'https://cpj.org/2011/02/attacks-on-the-press-2010-morocco/' },
    { label: 'CPJ — Government confiscates newsweeklies', href: 'https://cpj.org/?p=6023' },
    { label: 'RSF via ecoi.net — One year after the royal pardon', href: 'https://www.ecoi.net/en/document/2128312.html' },
    { label: 'TelQuel — Press freedom archive', href: 'https://telquel.ma/tag/liberte-de-la-presse' },
];

const PART_COLS: Record<string, string> = {
    '01': 'lg:grid-cols-3',
    '02': 'lg:grid-cols-4',
    '03': 'lg:grid-cols-3',
    '04': 'lg:grid-cols-2',
    '05': 'lg:grid-cols-2',
    '06': 'lg:grid-cols-3',
};

const SlicedImage = ({
    src,
    title,
    label,
    compact = false,
    fill = false,
}: {
    src: string;
    title: string;
    label: string;
    compact?: boolean;
    fill?: boolean;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const topSliceRef = useRef<HTMLDivElement>(null);
    const bottomSliceRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            gsap.set(titleRef.current, { opacity: 1, scale: 1, filter: 'none' });
            return;
        }

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
            },
        });

        tl.fromTo(
            topSliceRef.current,
            { xPercent: 7, yPercent: 2, scale: 1.1 },
            { xPercent: -7, yPercent: -2, scale: 1, ease: 'none', duration: 1 },
            0
        );
        tl.fromTo(
            bottomSliceRef.current,
            { xPercent: -7, yPercent: -2, scale: 1.1 },
            { xPercent: 7, yPercent: 2, scale: 1, ease: 'none', duration: 1 },
            0
        );

        tl.fromTo(
            titleRef.current,
            { opacity: 0, scale: 1.3, filter: 'blur(12px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.4 },
            0.05
        );

        return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={
                fill
                    ? 'absolute inset-0 w-full h-full overflow-hidden'
                    : `relative w-full ${compact ? 'h-[45vh] md:h-[58vh]' : 'h-[70vh] md:h-screen'} flex items-center justify-center overflow-hidden my-16 md:my-24 group`
            }
        >
            <div className={fill ? 'relative w-full h-full' : 'relative w-[90%] md:w-[60%] h-[70%] md:h-[80%]'}>
                <div
                    ref={topSliceRef}
                    className="absolute inset-0 z-10 overflow-hidden"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 55%)' }}
                >
                    <img
                        src={src}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 mix-blend-overlay pointer-events-none"></div>
                </div>

                <div
                    ref={bottomSliceRef}
                    className="absolute inset-0 z-10 overflow-hidden"
                    style={{ clipPath: 'polygon(0 55%, 100% 45%, 100% 100%, 0 100%)' }}
                >
                    <img
                        src={src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700"
                    />
                </div>

                <div className="absolute top-[50%] left-[-10%] right-[-10%] h-[1px] bg-white/20 z-20 rotate-[-2deg] opacity-0 group-hover:opacity-100 transition-all duration-500 blur-[1px]"></div>

                <h2
                    ref={titleRef}
                    className={
                        fill
                            ? 'absolute top-1/2 right-[4%] -translate-y-1/2 z-30 text-[clamp(4rem,18vw,17rem)] leading-none font-bold tracking-tighter text-white/[0.16] pointer-events-none font-mono text-right opacity-0'
                            : 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 text-[16vw] md:text-[11vw] leading-none font-bold text-white mix-blend-difference pointer-events-none font-mono text-center opacity-0'
                    }
                >
                    {title}
                </h2>
            </div>

            <div
                className={
                    fill
                        ? 'absolute bottom-[clamp(1.25rem,3vh,2.5rem)] right-6 md:right-10 z-20 font-mono text-[12px] md:text-[13px] tracking-[0.35em] text-white/35 uppercase'
                        : 'absolute bottom-6 right-6 md:bottom-10 md:right-10 font-mono text-[14px] md:text-base text-white/50'
                }
            >
                {label}
            </div>
        </div>
    );
};

const TypeReveal = ({ text, className = '', start = 'top 85%' }: { text: string; className?: string; start?: string }) => {
    const containerRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.set(el.querySelectorAll('.type-char'), { opacity: 1, y: 0, filter: 'none' });
            return;
        }

        const chars = el.querySelectorAll('.type-char');
        const tween = gsap.fromTo(
            chars,
            { opacity: 0, y: 15, filter: 'blur(5px)' },
            {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 0.8,
                stagger: 0.02,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start,
                },
            }
        );

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [start]);

    const words = text.split(' ');

    return (
        <span ref={containerRef} className={`inline-block ${className}`}>
            {words.map((word, w) => (
                <span key={w} className="inline-block whitespace-nowrap">
                    {word.split('').map((char, i) => (
                        <span key={i} className="type-char opacity-0 inline-block">
                            {char}
                        </span>
                    ))}
                    {w < words.length - 1 && <span className="type-char opacity-0 inline-block">{'\u00A0'}</span>}
                </span>
            ))}
        </span>
    );
};

const RevealUp = ({ children, className = '', delay = 0, start = 'top 85%' }: { children: React.ReactNode; className?: string; delay?: number; start?: string }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.set(el, { opacity: 1, y: 0, filter: 'none' });
            return;
        }

        const tween = gsap.fromTo(
            el,
            { opacity: 0, y: 26, filter: 'blur(8px)' },
            {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 0.9,
                delay: delay,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start,
                },
            }
        );

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [delay, start]);

    return (
        <div ref={containerRef} className={`opacity-0 ${className}`}>
            {children}
        </div>
    );
};

const SlideCard = ({ slide, onOpen }: { slide: Slide; onOpen: () => void }) => {
    const teaser = slide.points?.[0] ?? slide.columns?.[0]?.items[0] ?? '';

    return (
        <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="group relative flex h-full w-full flex-col text-left border border-white/10 bg-black/55 backdrop-blur-sm p-5 md:p-6 hover:bg-black/75 hover:border-white/25 hover:-translate-y-0.5 transition-[transform,background-color,border-color,color] duration-500 ease-out motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
            <span className="pointer-events-none absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex items-baseline justify-between gap-3 mb-3">
                <span className="font-mono text-[13px] tracking-[0.35em] text-red-500 uppercase">
                    SLIDE {String(slide.no).padStart(2, '0')}
                </span>
                <span className="font-mono text-[13px] text-white/25">{`[${String(slide.no).padStart(2, '0')}/18]`}</span>
            </div>

            {slide.portrait && (
                <div className="mb-3 flex items-center gap-3">
                    <img
                        src={slide.portrait}
                        alt="Edward Snowden"
                        className="h-16 w-16 md:h-20 md:w-20 shrink-0 object-cover grayscale contrast-125"
                    />
                    <span className="block font-mono text-[13px] leading-snug text-white/35">
                        Edward Snowden, the contractor who copied the files and gave them to the press.
                    </span>
                </div>
            )}

            <span className="block text-xl md:text-2xl font-black uppercase tracking-tight mb-3 text-white group-hover:text-red-500 transition-colors duration-300">
                {slide.title}
            </span>

            <span className="block font-mono text-[15px] leading-relaxed text-white/50 line-clamp-3 md:line-clamp-4">{teaser}</span>

            <span className="mt-auto flex items-center justify-between pt-4 font-mono text-[13px] tracking-[0.3em] text-white/35 uppercase group-hover:text-red-500 transition-colors duration-300">
                Explain
                <span aria-hidden="true" className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                    →
                </span>
            </span>
        </button>
    );
};

const SlidePanel = ({ slide, part, onClose }: { slide: Slide; part: Part; onClose: () => void }) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        document.body.classList.add('panel-open');
        closeRef.current?.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('panel-open');
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[80] flex items-end md:items-center justify-center" role="dialog" aria-modal="true" aria-label={slide.title}>
            <button
                type="button"
                aria-label="Close explanation"
                onClick={onClose}
                className="absolute inset-0 w-full h-full cursor-default bg-black/80 backdrop-blur-sm animate-[fade-in_180ms_ease-out]"
            />
            <div
                ref={panelRef}
                className="relative w-full max-w-3xl max-h-[88svh] overflow-y-auto overscroll-contain border border-white/15 bg-[#080808] p-6 md:p-10 shadow-2xl animate-[panel-in_300ms_cubic-bezier(0.22,1,0.36,1)]"
            >
                <div className="flex items-start justify-between gap-6 mb-6">
                    <div>
                        <p className="font-mono text-[13px] tracking-[0.4em] text-red-500 uppercase mb-2">
                            PART {part.no} // SLIDE {String(slide.no).padStart(2, '0')}
                        </p>
                        <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight">{slide.title}</h3>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="shrink-0 border border-white/20 px-3 py-2 font-mono text-[13px] tracking-[0.2em] text-white/60 uppercase hover:border-red-500 hover:text-red-500 transition-colors duration-300"
                    >
                        Close
                    </button>
                </div>

                {slide.portrait && (
                    <div className="mb-8 flex items-center gap-5 border border-white/10 p-4">
                        <img src={slide.portrait} alt="Edward Snowden" className="h-28 w-28 shrink-0 object-cover grayscale contrast-125" />
                        <p className="font-mono text-[15px] leading-relaxed text-white/45">
                            Edward Snowden, the contractor who copied the files and gave them to the press.
                        </p>
                    </div>
                )}

                {slide.columns && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                        {slide.columns.map((col, i) => (
                            <div key={col.title} className={i === 0 ? 'border-l border-white/20 pl-4' : 'border-l border-red-600/50 pl-4'}>
                                <p className="font-mono text-[13px] tracking-[0.3em] text-white/40 uppercase mb-3">{col.title}</p>
                                <ul className="space-y-2">
                                    {col.items.map((item, j) => (
                                        <li key={j} className="font-mono text-[15px] leading-relaxed text-white/55">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}

                {slide.points && (
                    <ul className="space-y-4 mb-8">
                        {slide.points.map((point, i) => (
                            <li key={i} className="flex gap-3">
                                <span className="font-mono text-[13px] text-red-600 pt-1">{`0${i + 1}`}</span>
                                <p className="font-mono text-[16px] md:text-[17px] leading-relaxed text-white/60">{point}</p>
                            </li>
                        ))}
                    </ul>
                )}

                {slide.detail && (
                    <div className="mb-8">
                        <p className="font-mono text-[13px] tracking-[0.4em] text-red-500 uppercase mb-4">IN MORE DETAIL</p>
                        <ul className="space-y-3 pl-4 border-l border-red-600/40">
                            {slide.detail.map((line, i) => (
                                <li key={i} className="font-mono text-[16px] leading-relaxed text-white/55">
                                    {line}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {slide.links && slide.links.length > 0 && (
                    <div className="mb-8">
                        <p className="font-mono text-[13px] tracking-[0.4em] text-red-500 uppercase mb-3">SOURCES AND TOOLS</p>
                        <ul className="space-y-2">
                            {slide.links.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-baseline gap-2 font-mono text-[15px] text-white/50 hover:text-red-500 transition-colors duration-200 border-b border-white/10 pb-1"
                                    >
                                        {link.label}
                                        <span aria-hidden="true" className="text-red-500/60 group-hover:text-red-500">↗</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {slide.note && (
                    <div className="border-l border-white/20 pl-4">
                        <p className="font-mono text-[14px] leading-relaxed text-white/35">{slide.note}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default function RussianSamuraiPage() {
    const [openSlide, setOpenSlide] = useState<{ slide: Slide; part: Part } | null>(null);

    return (
        <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600 selection:text-white">
            <EyeIntro />

            <div
                className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'url("https://raw.githubusercontent.com/devloop01/webgl-slider/main/src/img/noise.png")',
                }}
            ></div>

            <header className="fixed top-0 left-0 w-full p-6 md:p-8 z-50 mix-blend-difference flex justify-between items-start font-mono text-[14px] md:text-lg">
                <div>
                    <p>PROTOCOL</p>
                    <p>EVERYONE_WATCHES</p>
                </div>
                <div className="text-right">
                    <p>RABAT // MOSCOW</p>
                    <p className="animate-pulse text-red-500">RECORDING...</p>
                </div>
            </header>

            <section className="relative h-[200vh]">
                <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6">
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
                    <span className="text-[30vw] font-bold leading-none tracking-tighter blur-sm text-red-600">WATCH</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[40%] pointer-events-none bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10 text-center space-y-5 md:space-y-7 flex flex-col items-center [text-shadow:0_0_48px_rgba(0,0,0,0.95),0_0_18px_rgba(0,0,0,0.8)]">
                    <TypeReveal
                        text="Scroll to Initialize"
                        start="top bottom"
                        className="font-mono text-red-500 text-[14px] md:text-lg tracking-[0.5em] uppercase block"
                    />
                    <RevealUp delay={0.2} start="top bottom" className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter">
                        EVERYONE <br />
                        <span className="text-transparent stroke-text">IS WATCHING</span>
                    </RevealUp>
                    <RevealUp delay={0.5} start="top bottom" className="font-mono text-[14px] md:text-base text-white/40 tracking-[0.3em] uppercase">
                        <span className="block sm:inline">18 slides · six parts</span>
                        <span className="hidden sm:inline"> · </span>
                        <span className="block sm:inline">20 minutes · 11 Dec 2026</span>
                    </RevealUp>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-7 md:bottom-10 flex flex-col items-center gap-3 pointer-events-none">
                    <span className="font-mono text-[13px] md:text-[14px] tracking-[0.45em] text-white/40 uppercase">Scroll</span>
                    <div className="w-px h-12 md:h-16 bg-gradient-to-b from-white to-transparent animate-[cue_2.2s_ease-in-out_infinite]" />
                </div>
                </div>
            </section>

            <section className="min-h-[40vh] flex items-center justify-center relative z-10 px-8 py-16 md:py-24">
                <div className="max-w-5xl mx-auto text-center space-y-8 flex flex-col items-center">
                    <RevealUp delay={0}>
                        <div className="w-16 h-1 bg-red-600 mx-auto"></div>
                    </RevealUp>
                    <h3 className="text-2xl md:text-5xl font-mono text-white/90 leading-tight uppercase font-medium tracking-tight">
                        <TypeReveal text="SURVEILLANCE IS BOTH STATE AND CORPORATE. KNOWLEDGE IS POWER, AND KNOWLEDGE IS REVENUE. WE NORMALISED IT BY CLICKING ACCEPT WITHOUT READING." />
                    </h3>
                </div>
            </section>

            <section className="relative z-10 px-8 py-16 md:py-24" id="parts">
                <div className="max-w-7xl mx-auto w-full">
                    <RevealUp>
                        <p className="font-mono text-base text-red-500 tracking-[0.5em] uppercase mb-10">SIX PARTS // 18 SLIDES</p>
                    </RevealUp>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
                        {PARTS.map((part) => (
                            <a
                                key={part.no}
                                href={`#part-${part.no}`}
                                className="group bg-[#050505] p-6 md:p-8 hover:bg-white/[0.03] transition-colors duration-300 block"
                            >
                                <div className="flex items-baseline justify-between mb-4">
                                    <span className="text-3xl md:text-4xl font-black leading-none text-white/10 group-hover:text-red-600/40 transition-colors duration-300">
                                        {part.no}
                                    </span>
                                    <span className="font-mono text-[13px] tracking-[0.3em] text-white/30">{part.tag}</span>
                                </div>
                                <p className="font-mono text-base md:text-lg text-white/70 leading-snug group-hover:text-white transition-colors duration-300">
                                    {part.title}
                                </p>
                                <p className="font-mono text-[14px] text-white/25 mt-3">
                                    SLIDES {part.slides[0].no}–{part.slides[part.slides.length - 1].no}
                                </p>
                            </a>
                        ))}
                    </div>

                    <RevealUp delay={0.1} className="mt-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10">
                            {[
                                { label: 'LEGAL FRAMES', href: '#legal', note: 'MOROCCO · USA · CHINA' },
                                { label: 'CONCLUSION', href: '#conclusion', note: 'SLIDE 18' },
                                { label: 'SOURCES', href: '#sources', note: '13 REFERENCES' },
                            ].map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="group bg-[#050505] p-5 md:p-6 hover:bg-white/[0.03] transition-colors duration-300 flex items-baseline justify-between gap-4"
                                >
                                    <span className="font-mono text-[14px] tracking-[0.3em] text-white/70 group-hover:text-red-500 transition-colors duration-300">
                                        {item.label}
                                    </span>
                                    <span className="font-mono text-[13px] tracking-[0.2em] text-white/25">{item.note}</span>
                                </a>
                            ))}
                        </div>
                    </RevealUp>
                </div>
            </section>

            <section className="min-h-[50vh] relative z-10 py-16 px-8 flex flex-col justify-center">
                <div className="max-w-7xl mx-auto w-full">
                    <h2 className="text-5xl md:text-7xl font-black uppercase mb-12 md:mb-16 text-center tracking-tighter">
                        SYSTEM FUNCTIONS
                        <span className="text-lg font-mono text-red-500 tracking-[0.5em] block mt-4">TOOLS OF SURVEILLANCE</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {FEATURES.map((feature, i) => (
                            <div
                                key={feature.title}
                                className="group relative border border-white/10 p-8 md:p-12 hover:bg-white/[0.02] transition-colors duration-300 overflow-hidden cursor-default"
                            >
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 -translate-x-full group-hover:opacity-100 group-hover:translate-x-full transition-all duration-1000 ease-in-out"></div>

                                <h4 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white group-hover:text-red-500 transition-colors duration-300">
                                    <TypeReveal text={feature.title} />
                                </h4>
                                <p className="font-mono text-lg md:text-xl text-white/50 group-hover:text-white/80 transition-colors duration-300">
                                    <TypeReveal text={feature.description} />
                                </p>
                                <div className="mt-12 text-base font-mono text-white/20 group-hover:text-red-500/50 transition-colors duration-300">
                                    DIRECT ACCESS [0{i + 1}]
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {PARTS.map((part) => (
                <section
                    key={part.no}
                    id={`part-${part.no}`}
                    className="relative z-10 overflow-hidden lg:h-svh lg:min-h-fit"
                >
                    <SlicedImage src={part.img} title={part.tag} label={`PART ${part.no} // 06`} fill />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/95 to-[#050505]/45" />
                    <div className="relative z-10 flex min-h-full flex-col justify-center px-6 md:px-10 py-[clamp(4.5rem,9vh,6.5rem)]">
                        <div className="mx-auto w-full max-w-7xl">
                            <RevealUp start="top 95%">
                                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4 md:mb-5 border-b border-white/10 pb-4 md:pb-5">
                                    <div className="flex items-start gap-4 md:gap-6">
                                        <span className="text-[clamp(2rem,4.5vw,3.75rem)] font-black leading-none text-white/15">
                                            {part.no}
                                        </span>
                                        <div>
                                            <p className="font-mono text-[13px] tracking-[0.4em] text-red-500 uppercase mb-2">
                                                PART {part.no} // {part.tag}
                                            </p>
                                            <h3 className="text-[clamp(1.3rem,1.7vw+0.85rem,2.35rem)] font-black uppercase tracking-tighter leading-tight max-w-3xl">
                                                {part.title}
                                            </h3>
                                        </div>
                                    </div>
                                    <p className="font-mono text-[13px] text-white/30 whitespace-nowrap">
                                        SLIDES {part.slides[0].no}–{part.slides[part.slides.length - 1].no}
                                    </p>
                                </div>
                            </RevealUp>

                            <RevealUp delay={0.08} start="top 95%">
                                <p className="font-mono text-base md:text-lg text-white/55 max-w-3xl leading-relaxed border-l border-red-600/60 pl-4 mb-5 md:mb-8">
                                    {part.summary}
                                </p>
                            </RevealUp>

                            <div
                                className={`grid grid-cols-1 sm:grid-cols-2 ${PART_COLS[part.no]} gap-[clamp(0.75rem,1.4vh,1.25rem)]`}
                            >
                                {part.slides.map((slide, i) => (
                                    <RevealUp
                                        key={slide.no}
                                        delay={0.12 + i * 0.04}
                                        start="top 100%"
                                        className="h-full"
                                    >
                                        <SlideCard slide={slide} onOpen={() => setOpenSlide({ slide, part })} />
                                    </RevealUp>
                                ))}
                            </div>

                            {part.no === '05' && (
                                <RevealUp delay={0.2} start="top 100%" className="mt-5">
                                    <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                                        {STATS.map((stat) => (
                                            <div key={stat.value}>
                                                <span className="block text-3xl md:text-5xl font-black leading-none tracking-tighter text-white/85">
                                                    {stat.value}
                                                </span>
                                                <span className="block mt-2 font-mono text-[11px] md:text-[12px] tracking-[0.2em] text-white/35 uppercase">
                                                    {stat.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </RevealUp>
                            )}
                        </div>
                    </div>
                </section>
            ))}

            <section id="legal" className="relative z-10 overflow-hidden lg:h-svh lg:min-h-fit">
                <SlicedImage src="/art/law.jpg" title="LAW" label="LEGAL FRAMES // GLOBAL" fill />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/95 to-[#050505]/50" />

                <div className="relative z-10 flex min-h-full flex-col justify-center px-6 md:px-10 py-[clamp(4rem,7vh,5rem)]">
                    <div className="mx-auto w-full max-w-7xl">
                        <RevealUp start="top 95%">
                            <div className="mb-4 md:mb-6">
                                <h2 className="text-[clamp(1.8rem,2.2vw+0.9rem,3.1rem)] font-black uppercase tracking-tighter">
                                    LEGAL FRAMES
                                    <span className="text-[13px] md:text-base font-mono text-red-500 tracking-[0.5em] block mt-1.5">
                                        ACROSS THE GLOBE
                                    </span>
                                </h2>
                                <p className="font-mono text-[13px] md:text-sm text-white/40 mt-2 max-w-3xl leading-relaxed">
                                    Each frame below is a law that allowed, limited or failed to stop surveillance. Click a law to read the text.
                                </p>
                            </div>
                        </RevealUp>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
                            {LEGAL.map((block, i) => (
                                <RevealUp key={block.en} delay={0.12 + i * 0.07} start="top 98%" className="bg-black/70 backdrop-blur-sm p-5 md:p-6">
                                    <h4 className="text-lg md:text-xl font-black uppercase tracking-tighter mb-3">{block.en}</h4>
                                    <ul className="space-y-2">
                                        {block.items.map((item) => (
                                            <li key={item.title} className="border-t border-white/10 pt-2">
                                                <a
                                                    href={item.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-baseline justify-between gap-3 font-mono text-[15px] leading-snug text-white/80 hover:text-red-500 transition-colors duration-200"
                                                >
                                                    {item.title}
                                                    <span aria-hidden="true" className="text-red-500/50 group-hover:text-red-500">↗</span>
                                                </a>
                                                {item.detail && (
                                                    <p className="legal-detail font-mono text-[13px] text-white/40 mt-1 leading-snug">{item.detail}</p>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </RevealUp>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="conclusion" className="relative z-10 px-8 py-20 md:py-28">
                <div className="max-w-7xl mx-auto w-full">
                    <RevealUp>
                        <p className="font-mono text-base text-red-500 tracking-[0.5em] uppercase mb-6">SLIDE 18 // CONCLUSION</p>
                    </RevealUp>
                    <RevealUp delay={0.1}>
                        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none max-w-4xl mb-12">
                            WHAT DO YOU ACCEPT WITHOUT READING?
                        </h2>
                    </RevealUp>
                    <ul className="space-y-4 max-w-3xl">
                        {CONCLUSION.map((point, i) => (
                            <li key={i} className="flex gap-4">
                                <span className="font-mono text-[14px] text-red-600 pt-1">{`0${i + 1}`}</span>
                                <p className="font-mono text-lg md:text-[18px] leading-relaxed text-white/50">{point}</p>
                            </li>
                        ))}
                    </ul>
                    <RevealUp delay={0.2} className="mt-10 border-l border-red-600/50 pl-5 max-w-3xl">
                        <p className="font-mono text-base leading-relaxed text-white/35">
                            Source: Understanding Digital Culture, p. 148. The chapter dates from about 2018, so Parts 1 to 3 are
                            background and Parts 4 to 6 carry the current evidence.
                        </p>
                    </RevealUp>
                </div>
            </section>

            <section id="sources" className="relative z-10 px-8 py-20 md:py-24">
                <div className="max-w-7xl mx-auto w-full">
                    <RevealUp>
                        <p className="font-mono text-base text-red-500 tracking-[0.5em] uppercase mb-12">SOURCES</p>
                    </RevealUp>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
                        {SOURCES.map((source) => (
                            <RevealUp key={source.href}>
                                <a
                                    href={source.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block font-mono text-[17px] text-white/40 hover:text-red-500 transition-colors duration-300 border-b border-white/5 pb-3"
                                >
                                    {source.label}
                                </a>
                            </RevealUp>
                        ))}
                    </div>
                    <RevealUp delay={0.2} className="mt-16">
                        <p className="font-mono text-[14px] tracking-[0.3em] text-white/25 uppercase">
                            Everyone Is Watching — Understanding Digital Culture, pp. 118–149 — 11 December 2026
                        </p>
                    </RevealUp>
                </div>
            </section>

            <footer className="h-[50vh] flex items-center justify-center bg-white text-black relative overflow-hidden px-8">
                <div className="text-center">
                    <h2 className="text-4xl md:text-8xl font-black uppercase mb-4 leading-none">
                        <TypeReveal text="WHAT DO YOU ACCEPT" />
                    </h2>
                    <div className="font-mono text-lg">
                        <TypeReveal text="WITHOUT READING — END OF PROTOCOL" />
                    </div>
                </div>
            </footer>

            {openSlide && <SlidePanel slide={openSlide.slide} part={openSlide.part} onClose={() => setOpenSlide(null)} />}

            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .stroke-text {
                    -webkit-text-stroke: 1px white;
                    color: transparent;
                }
                @keyframes scan {
                    0% {
                        transform: translateY(-100%);
                    }
                    100% {
                        transform: translateY(100vh);
                    }
                }
                .animate-scan {
                    animation: scan 4s linear infinite;
                }
            `}</style>
        </main>
    );
}
