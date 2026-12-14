'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
    links?: SlideLink[];
    portrait?: string;
    stats?: boolean;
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
    {
        title: 'STATE',
        description: 'ECHELON, PRISM, XKEYSCORE, TEMPORA. Satellite traffic, metadata, calls and texts, emails and documents.',
        links: [
            { label: 'PRISM — EFF', href: 'https://www.eff.org/nsa-spying' },
            { label: 'XKEYSCORE — The Intercept', href: 'https://theintercept.com/2015/07/01/nsas-google-worlds-private-communications/' },
            { label: 'ECHELON', href: 'https://en.wikipedia.org/wiki/ECHELON' },
            { label: 'TEMPORA', href: 'https://en.wikipedia.org/wiki/Tempora' },
        ],
    },
    {
        title: 'COMMERCE',
        description: 'Cookies, search logs, keyloggers and streaming services turn browsing habits into profiles for advertising.',
        links: [
            { label: 'HTTP cookies', href: 'https://en.wikipedia.org/wiki/HTTP_cookie' },
            { label: 'Keystroke logging', href: 'https://en.wikipedia.org/wiki/Keystroke_logging' },
            { label: 'Google privacy policy', href: 'https://policies.google.com/privacy' },
        ],
    },
    {
        title: 'MOBILITY',
        description: 'Mast triangulation, GPS apps, the roving bug, mSpy and Mobile Tracker read location, messages and photos.',
        links: [
            { label: 'mSpy', href: 'https://www.mspy.com/' },
            { label: 'Roving bug', href: 'https://en.wikipedia.org/wiki/Roving_bug' },
            { label: 'Google Maps', href: 'https://www.google.com/maps' },
            { label: 'Uber', href: 'https://www.uber.com/' },
        ],
    },
    {
        title: 'DATA',
        description: 'Old surveillance picks a suspect, then investigates. Big data collects everyone, then looks for suspects.',
        links: [
            { label: 'boyd & Crawford, 2012', href: 'https://doi.org/10.1177/2053951712466472' },
            { label: 'HRW — Xinjiang platform', href: 'https://www.hrw.org/news/2018/02/27/china-big-data-fuels-crackdown-minority-region' },
        ],
    },
];

const PARTS: Part[] = [
    {
        no: '01',
        tag: 'LEAK',
        title: "Snowden's case: how people found out they were watched",
        summary: 'The public learned about mass surveillance through a leak and the press, not through any official disclosure.',
        img: '/art/snowden.webp',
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
                links: [
                    { label: 'Guardian — Verizon order', href: 'https://www.theguardian.com/world/2013/jun/06/nsa-phone-records-verizon-court-order' },
                    { label: 'Guardian — PRISM', href: 'https://www.theguardian.com/world/2013/jun/06/us-tech-giants-nsa-data' },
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
                links: [
                    { label: 'EFF — NSA spying', href: 'https://www.eff.org/nsa-spying' },
                    { label: 'The Intercept — XKEYSCORE', href: 'https://theintercept.com/2015/07/01/nsas-google-worlds-private-communications/' },
                    { label: 'EU Data Retention Directive', href: 'https://eur-lex.europa.eu/eli/dir/2006/24/oj' },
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
                links: [
                    { label: 'HTTP cookies', href: 'https://en.wikipedia.org/wiki/HTTP_cookie' },
                    { label: 'Keystroke logging', href: 'https://en.wikipedia.org/wiki/Keystroke_logging' },
                    { label: 'Google privacy policy', href: 'https://policies.google.com/privacy' },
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
                links: [
                    { label: 'mSpy', href: 'https://www.mspy.com/' },
                    { label: 'Roving bug', href: 'https://en.wikipedia.org/wiki/Roving_bug' },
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
            },
            {
                no: 12,
                title: 'What gets people flagged',
                points: [
                    'HRW found that the platform flagged Uyghurs for legal, everyday activities such as travel and personal relationships (SCMP).',
                    'Link to the chapter: profiling, dividuals and pre-emptive surveillance.',
                ],
                note: "Balance: China's embassy has denied allegations in related reports. Present these as findings by HRW and ASPI.",
            },
        ],
    },
    {
        no: '05',
        tag: 'GAZA',
        title: 'Palestinian journalists and state surveillance',
        summary: 'Profiling by data, applied with lethal consequences.',
        img: '/art/gaza.png',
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
                stats: true,
            },
            {
                no: 14,
                title: 'The surveillance argument',
                points: [
                    "CPJ argues that Israel's claims that journalists were \"not identified\" are not credible given its advanced surveillance and targeting capabilities.",
                    'CPJ also points to the labelling of journalists as "terrorists" without substantiated evidence and to drone strikes that suggest precise targeting.',
                ],
                note: 'Balance: the Israeli military has repeatedly denied targeting journalists.',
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
                links: [
                    { label: 'Amnesty — Pegasus report', href: 'https://www.amnesty.org/en/latest/research/2021/07/forensic-methodology-report-how-to-catch-nso-groups-pegasus/' },
                    { label: 'Citizen Lab — peer review', href: 'https://citizenlab.ca/amnesty-peer-review/' },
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
            },
        ],
    },
];

const STATS = [
    { value: '251', label: 'JOURNALISTS AND MEDIA WORKERS KILLED' },
    { value: '210', label: 'OF THEM PALESTINIANS IN GAZA' },
    { value: '64', label: 'AT LEAST, DIRECTLY TARGETED IN REPRISAL' },
];

const LEGAL = [
    {
        en: 'MOROCCO',
        items: [
            ['Constitution 2011, Article 24', ''],
            ['Code of Criminal Procedures, Articles 108–116', 'Lawful interception.'],
            ['Law 09-08', 'Personal data protection, enforced by CNDP.'],
            ['Penal Code, Article 447-1', 'Recording a private conversation without consent is a crime.'],
        ],
    },
    {
        en: 'UNITED STATES',
        items: [
            ['Fourth Amendment', 'Protects against unreasonable searches and seizures.'],
            ['FISA 1978 and the Patriot Act 2001', 'Expanded surveillance after 9/11.'],
            ['Section 702, FISA Amendment Act 2008', 'Allows data collection.'],
            ['USA Freedom Act 2015', 'Limited bulk data collection after Snowden.'],
        ],
    },
    {
        en: 'CHINA',
        items: [
            ['Constitution, Article 40', 'Privacy is not public inspection.'],
            ['National Intelligence Law 2017, Article 7', 'Citizens and companies must support state intelligence work.'],
            ['Cyber Security Law 2017', ''],
            ['Data Security Law 2021 and Personal Information Protection Law 2021', ''],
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

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
            },
        });

        tl.fromTo(topSliceRef.current, { xPercent: 10, scale: 1.1 }, { xPercent: -10, scale: 1, ease: 'none' }, 0);
        tl.fromTo(bottomSliceRef.current, { xPercent: -10, scale: 1.1 }, { xPercent: 10, scale: 1, ease: 'none' }, 0);

        tl.fromTo(
            titleRef.current,
            { opacity: 0, scale: 1.5, filter: 'blur(10px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'power2.out', duration: 0.5 },
            0.2
        );

        return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`relative w-full ${
                fill ? 'h-full' : compact ? 'h-[45vh] md:h-[60vh] my-16 md:my-24' : 'h-[70vh] md:h-screen my-16 md:my-24'
            } flex items-center justify-center overflow-hidden group`}
        >
            <div className={fill ? 'relative h-full w-full' : 'relative w-[90%] md:w-[60%] h-[70%] md:h-[80%]'}>
                <div
                    ref={topSliceRef}
                    className="absolute inset-0 z-10 overflow-hidden"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 55%)' }}
                >
                    <img
                        src={src}
                        alt={title}
                        className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700"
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
                        className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 transition-all duration-700"
                    />
                </div>

                <div className="absolute top-[50%] left-[-10%] right-[-10%] h-[1px] bg-white/20 z-20 rotate-[-2deg] opacity-0 group-hover:opacity-100 transition-all duration-500 blur-[1px]"></div>

                <h2
                    ref={titleRef}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 leading-none font-bold text-white mix-blend-difference pointer-events-none font-mono text-center ${
                        fill ? 'text-[14vw] lg:text-[6vw]' : 'text-[16vw] md:text-[11vw]'
                    }`}
                >
                    {title}
                </h2>
            </div>

            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 font-mono text-[14px] md:text-base text-white/50">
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

        const tween = gsap.fromTo(
            el,
            { opacity: 0, y: 40, filter: 'blur(10px)' },
            {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 1.2,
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

const SlideCard = ({ slide, part, onOpen }: { slide: Slide; part: Part; onOpen: (slide: Slide, part: Part) => void }) => {
    const teaser = slide.points?.[0] ?? slide.columns?.[0]?.items[0] ?? '';

    return (
        <button
            type="button"
            onClick={() => onOpen(slide, part)}
            className="group relative flex h-full min-h-0 w-full flex-col overflow-hidden border border-white/10 bg-[#050505] p-4 text-left transition-colors duration-300 hover:bg-white/[0.03] focus:outline-none focus-visible:border-red-500 md:p-5"
        >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 group-hover:opacity-100" />
            <span className="flex items-baseline justify-between gap-3 font-mono text-[12px] tracking-[0.35em] uppercase text-red-500 md:text-[13px]">
                SLIDE {String(slide.no).padStart(2, '0')}
                <span className="text-white/20">{`[${String(slide.no).padStart(2, '0')}/18]`}</span>
            </span>
            <span className="mt-2 block line-clamp-3 text-lg font-black uppercase leading-[1.1] tracking-tight text-white transition-colors duration-300 group-hover:text-red-500 md:text-xl xl:text-2xl">
                {slide.title}
            </span>
            <span className="mt-2 block min-h-0 flex-1 overflow-hidden line-clamp-3 font-mono text-[14px] leading-snug text-white/45 md:text-[15px]">
                {teaser}
            </span>
            <span className="mt-2 flex items-center justify-between font-mono text-[11px] tracking-[0.3em] uppercase text-white/30 group-hover:text-red-500 md:text-[12px]">
                Explain
                <span aria-hidden>+</span>
            </span>
        </button>
    );
};

const SlidePanel = ({ slide, part, onClose }: { slide: Slide; part: Part; onClose: () => void }) => {
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = previous;
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[80] overflow-y-auto bg-black/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Slide ${slide.no}: ${slide.title}`}
            onClick={onClose}
        >
            <div className="flex min-h-full items-start justify-center p-4 md:p-8">
                <div
                    className="relative w-full max-w-4xl border border-white/15 bg-[#080808] p-5 md:p-9"
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-5">
                        <div>
                            <p className="font-mono text-[12px] tracking-[0.4em] uppercase text-red-500 md:text-[13px]">
                                SLIDE {String(slide.no).padStart(2, '0')} / 18 · PART {part.no} // {part.tag}
                            </p>
                            <h4 className="mt-3 text-2xl font-black uppercase leading-tight tracking-tighter md:text-4xl">
                                {slide.title}
                            </h4>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="shrink-0 border border-white/20 px-3 py-2 font-mono text-[12px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:border-red-500 hover:text-red-500"
                            aria-label="Close"
                        >
                            Close ✕
                        </button>
                    </div>

                    {slide.portrait && (
                        <figure className="mt-6 flex flex-col gap-4 border border-white/10 p-4 sm:flex-row sm:items-center">
                            <img
                                src={slide.portrait}
                                alt="Edward Snowden"
                                className="h-[140px] w-[140px] shrink-0 object-cover grayscale"
                            />
                            <figcaption className="font-mono text-[14px] leading-relaxed text-white/40">
                                Edward Snowden, the contractor who copied the files and gave them to the press.
                            </figcaption>
                        </figure>
                    )}

                    {slide.columns && (
                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {slide.columns.map((col, i) => (
                                <div key={col.title} className={i === 0 ? 'border-l border-white/20 pl-4' : 'border-l border-red-600/50 pl-4'}>
                                    <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.3em] text-white/40">{col.title}</p>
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
                        <ul className="mt-6 space-y-3">
                            {slide.points.map((point, i) => (
                                <li key={i} className="flex gap-3">
                                    <span className="pt-1 font-mono text-[13px] text-red-600">{`0${i + 1}`}</span>
                                    <p className="font-mono text-[15px] leading-relaxed text-white/60 md:text-base">{point}</p>
                                </li>
                            ))}
                        </ul>
                    )}

                    {slide.stats && (
                        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
                            {STATS.map((stat) => (
                                <div key={stat.value}>
                                    <span className="block text-5xl font-black leading-none tracking-tighter md:text-6xl">
                                        {stat.value}
                                    </span>
                                    <span className="mt-3 block font-mono text-[12px] uppercase tracking-[0.25em] text-white/40">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                            <p className="font-mono text-[13px] leading-relaxed text-white/30 sm:col-span-3">
                                CPJ preliminary findings and analysis, March 2026. Figures are revised over time.
                            </p>
                        </div>
                    )}

                    {slide.links && (
                        <div className="mt-8 border-t border-white/10 pt-5">
                            <p className="font-mono text-[12px] uppercase tracking-[0.35em] text-white/35">Direct links</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {slide.links.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="border border-white/15 px-3 py-2 font-mono text-[13px] text-white/55 transition-colors hover:border-red-500 hover:text-red-500"
                                    >
                                        {link.label} ↗
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {slide.note && (
                        <div className="mt-8 border-l border-red-600/40 pl-4">
                            <p className="font-mono text-[14px] leading-relaxed text-white/35">{slide.note}</p>
                        </div>
                    )}

                    <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">
                        Click outside or press Esc to close
                    </p>
                </div>
            </div>
        </div>
    );
};

export default function RussianSamuraiPage() {
    const [openSlide, setOpenSlide] = useState<{ slide: Slide; part: Part } | null>(null);
    const closeSlide = useCallback(() => setOpenSlide(null), []);
    const openSlideCard = useCallback((slide: Slide, part: Part) => setOpenSlide({ slide, part }), []);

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

            <section className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10" id="parts">
                <div className="no-scrollbar mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col overflow-y-auto px-5 pb-6 pt-20 md:px-8 md:pt-24">
                    <p className="mb-5 font-mono text-[13px] md:text-base text-red-500 tracking-[0.5em] uppercase">SIX PARTS // 18 SLIDES</p>
                    <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
                        {PARTS.map((part) => (
                            <a
                                key={part.no}
                                href={`#part-${part.no}`}
                                className="group flex flex-col justify-center bg-[#050505] p-4 hover:bg-white/[0.03] transition-colors duration-500 md:p-5"
                            >
                                <div className="flex items-baseline justify-between mb-4">
                                    <span className="text-3xl md:text-4xl font-black leading-none text-white/10 group-hover:text-red-600/40 transition-colors duration-500">
                                        {part.no}
                                    </span>
                                    <span className="font-mono text-[13px] tracking-[0.3em] text-white/30">{part.tag}</span>
                                </div>
                                <p className="font-mono text-base md:text-lg text-white/70 leading-snug group-hover:text-white transition-colors duration-500">
                                    {part.title}
                                </p>
                                <p className="font-mono text-[14px] text-white/25 mt-3">
                                    SLIDES {part.slides[0].no}–{part.slides[part.slides.length - 1].no}
                                </p>
                            </a>
                        ))}
                    </div>

                    <div className="mt-auto pt-4">
                        <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-3">
                            {[
                                { label: 'LEGAL FRAMES', href: '#legal', note: 'MOROCCO · USA · CHINA' },
                                { label: 'CONCLUSION', href: '#conclusion', note: 'SLIDE 18' },
                                { label: 'SOURCES', href: '#sources', note: '13 REFERENCES' },
                            ].map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="group bg-[#050505] p-5 md:p-6 hover:bg-white/[0.03] transition-colors duration-500 flex items-baseline justify-between gap-4"
                                >
                                    <span className="font-mono text-[14px] tracking-[0.3em] text-white/70 group-hover:text-red-500 transition-colors duration-500">
                                        {item.label}
                                    </span>
                                    <span className="font-mono text-[13px] tracking-[0.2em] text-white/25">{item.note}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10">
                <div className="flex min-h-0 flex-1 flex-col px-5 pb-4 md:px-8 md:pb-6">
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4 pt-20 md:pt-24">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                            SYSTEM FUNCTIONS
                        </h2>
                        <p className="font-mono text-[12px] md:text-[13px] tracking-[0.5em] text-red-500 uppercase">
                            TOOLS OF SURVEILLANCE
                        </p>
                    </div>

                    <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                        {FEATURES.map((feature, i) => (
                            <div
                                key={feature.title}
                                className="group relative flex min-h-0 flex-col overflow-hidden border border-white/10 p-4 transition-colors duration-300 hover:bg-white/[0.02] md:p-6"
                            >
                                <div className="flex items-baseline justify-between gap-3">
                                    <h4 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-none text-white group-hover:text-red-500 transition-colors duration-500">
                                        {feature.title}
                                    </h4>
                                    <span className="font-mono text-[12px] tracking-[0.3em] text-white/20">{`[0${i + 1}]`}</span>
                                </div>
                                <p className="mt-2 font-mono text-[14px] md:text-base leading-snug text-white/50 line-clamp-4">
                                    {feature.description}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {feature.links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="border border-white/15 px-2.5 py-1.5 font-mono text-[12px] text-white/50 transition-colors hover:border-red-500 hover:text-red-500"
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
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
                    className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10"
                >
                    <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                        <div className="relative hidden min-h-0 overflow-hidden lg:block">
                            <SlicedImage
                                fill
                                src={part.img}
                                title={part.tag}
                                label={part.no === '01' ? 'PORTRAIT // EDWARD SNOWDEN' : `PART ${part.no} // 06`}
                            />
                        </div>

                        <div className="flex min-h-0 flex-col px-5 pb-4 pt-20 md:px-8 md:pb-6 md:pt-24">
                            <div className="flex items-start gap-4 border-b border-white/10 pb-4 md:gap-6">
                                <span className="text-4xl md:text-6xl font-black leading-none text-white/10">{part.no}</span>
                                <div className="min-w-0">
                                    <p className="font-mono text-[12px] md:text-[13px] tracking-[0.4em] text-red-500 uppercase">
                                        PART {part.no} // {part.tag} · SLIDES {part.slides[0].no}–{part.slides[part.slides.length - 1].no}
                                    </p>
                                    <h3 className="mt-2 text-2xl md:text-4xl font-black uppercase tracking-tighter leading-tight">
                                        {part.title}
                                    </h3>
                                    <p className="mt-2 max-w-3xl font-mono text-[14px] md:text-base leading-snug text-white/45">
                                        {part.summary}
                                    </p>
                                </div>
                            </div>

                            <div className="no-scrollbar mt-4 min-h-0 flex-1 overflow-y-auto">
                                <div className="grid h-full auto-rows-[minmax(140px,1fr)] grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                                    {part.slides.map((slide) => (
                                        <SlideCard key={slide.no} slide={slide} part={part} onOpen={openSlideCard} />
                                    ))}
                                </div>
                            </div>

                            <p className="pt-3 font-mono text-[11px] md:text-[12px] tracking-[0.3em] text-white/25 uppercase">
                                Click a slide to read the full explanation
                            </p>
                        </div>
                    </div>
                </section>
            ))}

            <section id="legal" className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-60 grayscale"
                    style={{ backgroundImage: "url('/art/law.jpg')" }}
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/45" />

                <div className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col px-5 pb-6 pt-20 md:px-8 md:pt-24">
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                            LEGAL FRAMES
                        </h2>
                        <p className="font-mono text-[12px] md:text-[13px] tracking-[0.4em] text-red-500 uppercase">
                            ACROSS THE GLOBE · MOROCCO · USA · CHINA
                        </p>
                    </div>

                    <div className="no-scrollbar mt-4 min-h-0 flex-1 overflow-y-auto">
                        <div className="grid h-full grid-cols-1 gap-px bg-white/10 md:grid-cols-3">
                            {LEGAL.map((block) => (
                                <div key={block.en} className="bg-[#050505]/95 p-5 md:p-6">
                                    <div className="flex items-baseline justify-between mb-4">
                                        <h4 className="text-xl md:text-2xl font-black uppercase tracking-tighter">{block.en}</h4>
                                    </div>
                                    <ul className="space-y-3">
                                        {block.items.map(([title, detail], j) => (
                                            <li key={j} className="border-t border-white/10 pt-3">
                                                <p className="font-mono text-[16px] md:text-[17px] leading-snug text-white/80">{title}</p>
                                                {detail && (
                                                    <p className="font-mono text-[15px] leading-snug text-white/40 mt-1.5">{detail}</p>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="conclusion" className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10">
                <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col px-5 pb-6 pt-20 md:px-8 md:pt-24">
                    <p className="font-mono text-[12px] md:text-[13px] text-red-500 tracking-[0.5em] uppercase">
                        SLIDE 18 // CONCLUSION
                    </p>
                    <h2 className="mt-3 text-3xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] max-w-4xl">
                        WHAT DO YOU ACCEPT WITHOUT READING?
                    </h2>
                    <ul className="mt-5 space-y-2.5 max-w-3xl">
                        {CONCLUSION.map((point, i) => (
                            <li key={i} className="flex gap-4">
                                <span className="font-mono text-[13px] text-red-600 pt-1">{`0${i + 1}`}</span>
                                <p className="font-mono text-base md:text-[17px] leading-snug text-white/50">{point}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-auto max-w-3xl border-l border-red-600/50 pl-5 pt-3">
                        <p className="font-mono text-[14px] leading-snug text-white/35">
                            Source: Understanding Digital Culture, p. 148. The chapter dates from about 2018, so Parts 1 to 3 are
                            background and Parts 4 to 6 carry the current evidence.
                        </p>
                    </div>
                </div>
            </section>

            <section id="sources" className="relative z-10 flex h-svh flex-col overflow-hidden border-t border-white/10">
                <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col px-5 pb-5 pt-20 md:px-8 md:pt-24">
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none">SOURCES</h2>
                        <p className="font-mono text-[12px] md:text-[13px] tracking-[0.4em] text-white/30 uppercase">
                            {SOURCES.length} REFERENCES · OPEN IN A NEW TAB
                        </p>
                    </div>
                    <div className="no-scrollbar mt-4 min-h-0 flex-1 overflow-y-auto">
                        <div className="grid grid-cols-1 gap-x-10 gap-y-1.5 md:grid-cols-2 lg:grid-cols-3">
                            {SOURCES.map((source) => (
                                <a
                                    key={source.href}
                                    href={source.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block border-b border-white/5 pb-1.5 font-mono text-[14px] leading-snug text-white/40 transition-colors hover:text-red-500"
                                >
                                    {source.label}
                                </a>
                            ))}
                        </div>
                    </div>
                    <p className="pt-4 font-mono text-[11px] md:text-[12px] tracking-[0.25em] text-white/25 uppercase">
                        Everyone Is Watching — Understanding Digital Culture, pp. 118–149 — 11 December 2026
                    </p>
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

            {openSlide && <SlidePanel slide={openSlide.slide} part={openSlide.part} onClose={closeSlide} />}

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
