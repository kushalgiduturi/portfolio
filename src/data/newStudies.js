import secaucLogin from '../assets/cases/secauc/login.webp';
import secaucTrust from '../assets/cases/secauc/trust.webp';
import secaucRepCover from '../assets/cases/secauc/report-cover.webp';
import secaucRepFindings from '../assets/cases/secauc/report-findings.webp';
import secaucRepStandards from '../assets/cases/secauc/report-standards.webp';
import secaucRepDetail from '../assets/cases/secauc/report-detail.webp';
import secaucRepFix from '../assets/cases/secauc/report-remediation.webp';

import pqHome from '../assets/cases/pq-sse/index.webp';
import pqFeatures from '../assets/cases/pq-sse/features.webp';
import pqHow from '../assets/cases/pq-sse/how-it-works.webp';
import pqSecurity from '../assets/cases/pq-sse/security.webp';
import pqDownload from '../assets/cases/pq-sse/download.webp';
import pqInstall from '../assets/cases/pq-sse/install.webp';
import pqNotes from '../assets/cases/pq-sse/release-notes.webp';
import pqAppLight from '../assets/cases/pq-sse/app-light-workspace-alice.webp';
import pqAppDark from '../assets/cases/pq-sse/app-dark-workspace-alice.webp';
import pqAppEncrypt from '../assets/cases/pq-sse/app-dark-inspector-encrypt.webp';
import pqAppSearch from '../assets/cases/pq-sse/app-light-inspector-search.webp';
import pqJourney from '../assets/cases/pq-sse/app-journey.webp';
import pqStage from '../assets/cases/pq-sse/app-stage.webp';
import pqOwner from '../assets/cases/pq-sse/app-workspace-owner.webp';
import pqReceiver from '../assets/cases/pq-sse/app-workspace-receiver.webp';
import pqCloud from '../assets/cases/pq-sse/app-workspace-cloud.webp';
import pqLab from '../assets/cases/pq-sse/app-security-lab.webp';
import pqInsights from '../assets/cases/pq-sse/app-insights.webp';

import triQueue from '../assets/cases/triageai/queue.webp';
import triSubmit from '../assets/cases/triageai/submit.webp';
import triAnalytics from '../assets/cases/triageai/analytics.webp';
import triAudit from '../assets/cases/triageai/audit.webp';
import triComplaint from '../assets/cases/triageai/complaint.webp';

// Case studies for the newer projects. Every page described here was captured from the live site.
export const newStudies = [
  {
    slug: 'secauc',
    eyebrow: 'Case Study | Security Audit Platform',
    title: 'SecAuc',
    summary:
      'A web platform that runs security audits on source code and websites and produces audit-style reports. It is built around one promise: your code is processed in an isolated sandbox, held in memory only, destroyed after the scan, and never viewed by staff without your approval.',
    liveUrl: 'https://secauc.pages.dev/',
    repoUrl: 'https://github.com/kushalgiduturi/secauc',
    banner: secaucLogin,
    meta: [
      { label: 'Type', value: 'Web platform' },
      { label: 'Scans', value: 'Code and websites' },
      { label: 'Reports', value: 'HTML, PDF, JSON, SARIF' },
      { label: 'Status', value: 'Live' },
    ],
    overview: [
      'Running several separate security scanners, reading each tool\'s output and turning it into something a client or auditor can read is slow work. Uploading private source code to a third party also raises a fair question: who can see it?',
      'SecAuc puts the scanners behind one sign-in and one report. A person uploads a zip file, points it at a GitHub repository or calls the API, and the platform scans it and returns a report with each finding, where it is, which standard it maps to and how to fix it.',
      'Privacy is part of the product, not a footnote. The code is encrypted as soon as it arrives, kept in memory only, scanned without ever being run, and deleted the moment the scan ends. Every scan finishes with a signed deletion receipt that the owner can verify.',
    ],
    targetUsers: [
      'Developers and small teams who want a security audit of their code before release.',
      'Site owners who want a scan of a website they have verified they own.',
      'Anyone who needs an audit-style report and a record that their code was deleted afterwards.',
    ],
    goalsTitle: 'Privacy promises',
    designGoals: [
      'Code is held in memory only and destroyed after the scan, whether it succeeds or fails.',
      'Scanners run in sandboxes with no network access and a read-only view, and uploaded code is never executed.',
      'No standing staff access. Any exception needs the owner\'s approval and is logged where the owner can see it.',
      'Be honest about limits: automated scanning finds many issues but not all, and cannot certify compliance with any standard.',
    ],
    flowTitle: 'How a scan moves through SecAuc',
    flow: [
      'Upload. The code arrives as a zip upload, a GitHub repository or through the API.',
      'Encrypt. It is encrypted as it arrives with AES-256-GCM, using a key made for that one scan.',
      'Hold in memory. The key and the working copy live in RAM only, with no swap, and the archive is unpacked safely with git configuration disarmed.',
      'Scan in a sandbox. Scanners run with no network and a read-only view. The code is never run.',
      'Store findings. Only findings are saved. Short code snippets and HTTP evidence are encrypted with a key for the owner\'s account, and can be switched off per scan.',
      'Tear down and report. The archive, key and working copy are deleted and a signed receipt is issued, together with the report in HTML, PDF, JSON and SARIF.',
    ],
    features: {
      title: 'What it can do',
      items: [
        { name: 'Code and website scans', text: 'Scans uploaded code, GitHub repositories and websites. Website scans cover only verified sites and go through an egress gateway that blocks private addresses.' },
        { name: 'Standards-mapped findings', text: 'Each finding keeps its title, location, the standard it maps to and guidance on how to fix it.' },
        { name: 'Four report formats', text: 'Reports come as HTML, PDF, JSON and SARIF, plus the deletion receipt.' },
        { name: 'Signed deletion receipts', text: 'Every scan produces a receipt signed with an Ed25519 key. It records the archive\'s SHA-256, the deletion time and what was deleted, and anyone can verify it with the public key.' },
        { name: 'Masked secrets', text: 'Raw secret values found in code are never stored. Only a masked form is kept.' },
        { name: 'Optional AI help', text: 'Off by default. It runs only when switched on for one scan, after the owner reviews exactly what would be sent. Its answers are stored encrypted and labelled AI-generated, requires review.' },
        { name: 'Flexible sign-in', text: 'Sign in with an e-mail and password, GitHub or Google. Passwords are kept only as Argon2id hashes.' },
        { name: 'Retention you control', text: 'Findings and reports stay until the owner deletes them. A safety job clears anything left after a crash within 24 hours, and backups never include uploaded code.' },
      ],
    },
    pages: {
      title: 'Pages and the report',
      intro:
        'The scan dashboard sits behind sign-in, so it is not shown here. The first two pages are open to anyone on the live site. The rest are sections of the report SecAuc generates, shown for the project\'s own sample app so no client data appears.',
      items: [
        { src: secaucLogin, caption: 'Sign in', text: 'The entry page. It offers e-mail and password, GitHub or Google, a link to create an account, and a clear link to the Trust and privacy page before any code is ever uploaded.' },
        { src: secaucTrust, caption: 'Trust and privacy', text: 'Explains in plain words how data moves, from the browser to the encrypted memory-only copy, the sandboxed scanners and the teardown with a signed receipt. It also lists what is kept, what is not kept, how retention works, how to verify a deletion receipt and the limits the platform admits to.' },
        { src: secaucRepCover, caption: 'Report: cover and executive summary', text: 'The audit-style report SecAuc produces, shown here for the project\'s own deliberately vulnerable sample app, never a client. It opens with the scope, the scan period and a handling note, then an overall risk rating, a count of issues by severity, how many were seen on the live site and how many are potential, and the most important findings.' },
        { src: secaucRepFindings, caption: 'Report: findings summary', text: 'Findings grouped by severity, by OWASP Top 10:2025 category and by tool, so a reader sees both how bad things are and where they come from.' },
        { src: secaucRepStandards, caption: 'Report: standards mapping', text: 'Findings relevant to each standard, never a pass or fail. Tables show ASVS 5.0 requirements by level with how many were checked by automation, how many have relevant findings and how many were not tested, and each link is labeled curated or derived.' },
        { src: secaucRepDetail, caption: 'Report: a detailed finding', text: 'Every finding gets its own entry: severity, confidence, CVSS, CWE and CVE, the OWASP, ASVS and ISO 27001 Annex A references, where it was found, which tools reported it, a description, the impact, a short-term and long-term fix, and how to verify the fix.' },
        { src: secaucRepFix, caption: 'Report: remediation priorities', text: 'A ranked list of what to fix first, followed by strategic recommendations, the limits of automated scanning and the appendices.' },
      ],
    },
    architecture: {
      title: 'Architecture and trust model',
      paragraphs: [
        'The front end is a static site on Cloudflare Pages. The scanning engine is an open-source Python package in the repository (secauc_engine), which also contains the code that issues and verifies deletion receipts.',
        'The design treats the platform itself as untrusted by default. Scanners are isolated, code is only ever held encrypted or in memory, logs use an allowlist of fields so they never quote code, and the people who run the service have no standing access to anyone\'s data.',
      ],
      stack: ['Python engine', 'AES-256-GCM', 'Ed25519 receipts', 'Argon2id', 'SARIF', 'Sandboxed scanners', 'TLS', 'Cloudflare Pages'],
    },
    learningsTitle: 'Design decisions',
    learnings: [
      'A privacy claim is only believable if it can be checked, so every scan ends with a signed receipt that the owner can verify against the file they uploaded.',
      'Keeping code in memory only and never running it removes whole classes of risk, and it is easier to explain to users than a long list of controls.',
      'Saying plainly what the tool cannot do, such as certify compliance or scan pages behind a login, builds more trust than claiming full coverage.',
    ],
  },

  {
    slug: 'pq-sse-desktop',
    eyebrow: 'Case Study | Post-Quantum Cryptography',
    title: 'PQ-SSE Desktop',
    summary:
      'A Windows app that encrypts documents, lets the people you approve search them through a storage server that never sees the words, and checks that every answer is complete and unchanged. Its keys and signatures use the post-quantum standards ML-KEM and ML-DSA.',
    liveUrl: 'https://kushalgiduturi.github.io/pq-sse-desktop/',
    repoUrl: 'https://github.com/kushalgiduturi/pq-sse-desktop',
    banner: pqAppLight,
    meta: [
      { label: 'Platform', value: 'Windows 10 or 11, 64-bit' },
      { label: 'Cryptography', value: 'ML-KEM and ML-DSA' },
      { label: 'Version', value: '0.2.0 (2026-11-19)' },
      { label: 'Licence', value: 'Free and open source' },
    ],
    overview: [
      'Searchable encryption lets someone store documents on a server they do not trust and still search them. The idea is easy to state and hard to picture, because everything that makes it work happens out of sight: keys, secret addresses and signed answers.',
      'PQ-SSE Desktop makes it visible. It is built from the PQ-SSE research paper and runs the real system on one computer or across several, with the three parties shown separately: the data owner, the receivers and the cloud server. You can add documents, approve who may search which group, search, revoke someone and then attack the system to watch each attack fail.',
      'It is for students and teachers of cryptography, researchers reproducing the paper, and anyone who wants to watch searchable encryption run. It is research and teaching software. It has not been audited and should not protect real records.',
    ],
    targetUsers: [
      'Students and teachers of cryptography.',
      'Researchers reproducing the PQ-SSE paper.',
      'Anyone curious about how searchable encryption works in practice.',
    ],
    goalsTitle: 'Design goals',
    designGoals: [
      'The server never sees words, text or keys.',
      'Every answer is checked before anything is shown, and one failed check means nothing is shown.',
      'Usable by complete beginners, with a guided Learn mode that runs the real system.',
      'State the security limits plainly instead of overselling.',
    ],
    flowTitle: 'What happens when you search',
    flow: [
      'You type a word. It stays on your computer.',
      'The app makes a token: the word becomes a list of secret addresses, encrypted so that only the server can read the list.',
      'The server looks them up and returns what is stored at those addresses, with its signature. It never learns the word.',
      'The app checks the answer with 8 checks against the owner\'s signed summary. One failure and nothing is shown.',
      'You open what you may. Documents decrypt only with the keys of the groups you were approved for.',
    ],
    features: {
      title: 'What it can do',
      items: [
        { name: 'Lock and index documents', text: 'Add or import .txt, .md and .pdf files. Each one is encrypted before it leaves the owner\'s side, and an encrypted index makes it searchable.' },
        { name: 'Approve who may search which group', text: 'A person sends a signed join request. The owner sees its key fingerprint, ticks the groups they may search and approves.' },
        { name: 'Search without unlocking', text: 'Type one word. The app turns it into secret addresses and the server returns what is stored there without learning the word.' },
        { name: 'Check every answer', text: 'Before anything is shown, 8 checks confirm the answer is signed, complete, unchanged and recent.' },
        { name: 'Change the locks when someone leaves', text: 'Revoke a person: the server refuses their pass and each group they had gets a new key. Choose quick (policy R) or thorough (policy RE).' },
        { name: 'Attack it and watch it fail', text: '10 attacks by a cheating server or an outsider run on a throwaway copy, and each one shows the check that stopped it.' },
        { name: 'Journey', text: 'A guided lesson of 13 short steps that runs the real system in a separate practice area, plus 7 challenges.' },
        { name: 'GPU engine', text: 'An optional GPU engine speeds up building large indexes. For small ones it is slower than the processor.' },
      ],
    },
      labs: {
      title: 'Proof, not claims',
      intro: 'Numbers measured by the app\'s own benchmark on 2026-11-19 with ML-KEM-768 and ML-DSA-65, all three parties in one process.',
      items: [
        { name: '337 automated tests', text: 'All passed on the release build.' },
        { name: '10 of 10 attacks caught', text: 'Each attack is stopped by a named check.' },
        { name: '9.5 ms per search', text: 'Token, lookup and the 8 checks together. Revoking one person under policy R takes 89.0 ms.' },
      ],
    },
    pages: {
      title: 'Every page of the site and the app',
      intro:
        'The project has its own website that explains what the app does, how to install it and where its limits are. These are all seven pages, followed by every main screen of the app.',
      items: [
        { src: pqHome, caption: 'Home', text: 'States plainly what the app does, who it is for and who it is not for, with the download button, the feature overview, the five search steps and the measured numbers.' },
        { src: pqFeatures, caption: 'Features', text: 'Every feature grouped by task: protect and share, search and verify, change and revoke, learn and inspect, test and attack, measure, and run and manage. Each one says where to find it in the app, what the server sees, its limits and which test covers it.' },
        { src: pqHow, caption: 'How it works', text: 'Explains how the system works, step by step, in plain terms.' },
        { src: pqSecurity, caption: 'Security and privacy', text: 'The honest page. It says the app has not been audited, what the server still learns (sizes, counts, timing and repeated searches), what policy R does not protect and where classical TLS is still used.' },
        { src: pqDownload, caption: 'Download', text: 'The Windows installers, with the version, the release date and a note that the installers are not code signed, so Windows shows a warning first.' },
        { src: pqInstall, caption: 'Install', text: 'How to install and start the app on Windows.' },
        { src: pqNotes, caption: 'Release notes', text: 'The version history, with the current release 0.2.0 from 2026-11-19.' },
        { src: pqJourney, caption: 'App: Journey', text: 'A guided lesson of 13 short steps that runs the real system in a practice area, so your own data is never touched. Here it is step 10 of 13, Alice adds and deletes a document. The left side explains the step and offers Run this step for me, Let me try and Check my work. The right side, What just happened, explains the result and why the cloud cannot link the new entries to earlier searches (forward privacy).' },
        { src: pqStage, caption: 'App: Stage', text: 'Shows what each party holds and what moved between them: Alice the data owner with her Finance and Medical groups, the cloud as rented storage that is not trusted, with its 8 locked documents and 103 index entries shown as real stored bytes, and Bob the doctor who may search Finance. Tabs switch the lens to what Alice, Bob or the cloud sees, and Play the story for me replays every step.' },
        { src: pqOwner, caption: 'App: Workspace as the data owner', text: 'Alice\'s workspace. Her keys are unlocked, her documents are listed by group with Edit and Delete beside each one, and a form locks and uploads a new document. The people list on the left switches between Alice, Bob and the cloud.' },
        { src: pqReceiver, caption: 'App: Workspace as a receiver', text: 'Bob\'s workspace. He fetches his mailbox to collect the access pass, searches for the word invoice in Finance and sees the 3 matching documents. The Verify card lists the 8 checks run on the answer: state signature, segments complete, older segments final, freshness, no rollback, response signature, completeness and hash chain.' },
        { src: pqCloud, caption: 'App: Workspace as the cloud server', text: 'The cloud\'s workspace shows the server running on this computer only, and what it stores: locked documents and index entries as real encrypted bytes, as address and value pairs. It is a clear view of how little the server can learn.' },
        { src: pqLab, caption: 'App: Security Lab', text: 'Pick an attack and it runs for real on a throwaway copy of the system: drop, modify, reorder or truncate a result, substitute a document, replay, forge or roll back an update. Here Modify a result was caught by the hash chain check in Bob\'s Verify step, and the screen explains what would have happened without the protection.' },
        { src: pqInsights, caption: 'App: Insights', text: 'Measurements and settings. With 10,000 index entries the GPU computed the secret addresses faster than the CPU, but the whole index build was not faster in that run, and the page says so plainly. It also has the engine, appearance and data folder settings.' },
        { src: pqAppLight, caption: 'App: Workspace, light theme', text: 'The Workspace screen in the light theme as the data owner: keys unlocked, four documents in the group Finance and the fields to add another. A bar at the top says in one sentence what just happened.' },
        { src: pqAppDark, caption: 'App: Workspace, dark theme', text: 'The same Workspace screen in the dark theme.' },
        { src: pqAppEncrypt, caption: 'App: Stage screen, BuildIndex step', text: 'The inspector on the right replays the BuildIndex step: each document is encrypted with AES-256-GCM and every word gets a secret address, with tabs for In plain words, What moved, Under the hood and Why it is safe.' },
        { src: pqAppSearch, caption: 'App: Stage screen, Search step', text: 'The same screen in the light theme, replaying a search. The cloud checks that Receiver A may ask about Finance, fetches 2 scrambled entries and stamps its answer with a signature, and the top bar confirms that all 8 checks passed and 3 documents match.' },
      ],
    },
    architecture: {
      title: 'Architecture and limits',
      paragraphs: [
        'The post-quantum code is OpenSSL\'s ML-KEM and ML-DSA, used through a Python layer. The app ships as a Windows installer, with a small 2.1 MB web installer, and a pure Python fallback that is slow and not constant time.',
        'Across computers the server uses TLS with a classical key exchange, so documents and keys are protected by ML-KEM and ML-DSA but the traffic metadata only by classical TLS. The project says this openly on its Security page.',
      ],
      stack: ['ML-KEM', 'ML-DSA', 'AES-256-GCM', 'CGKO searchable encryption', 'Python', 'OpenSSL', 'CUDA', 'Windows installer'],
    },
    learningsTitle: 'Design decisions',
    learnings: [
      'Showing the three parties as separate screens makes a hard idea visible, because you can see what each one holds and what moved between them.',
      'Attacking the system on a throwaway copy turns security claims into something a learner can watch and check.',
      'A project like this earns trust by stating its limits, including that it has not been audited, on a page of its own.',
    ],
  },

  {
    slug: 'triage-ai',
    eyebrow: 'Case Study | AI Complaint Triage',
    title: 'TriageAI',
    summary:
      'A hackathon project that reads a complaint, masks personal data, identifies the issue and urgency, flags duplicates and recommends a department. It only ever suggests. A human reviewer makes the final decision, and every decision is logged.',
    liveUrl: 'https://triage-ai-g8f8.onrender.com/',
    repoUrl: 'https://github.com/kushalgiduturi/triage-ai',
    banner: triQueue,
    meta: [
      { label: 'Built for', value: 'Campuses and public services' },
      { label: 'Demo data', value: '400 synthetic complaints' },
      { label: 'Hosting', value: 'Render' },
      { label: 'Status', value: 'Live demo' },
    ],
    overview: [
      'Campuses and public offices receive complaints in every style: formal English, casual English, Hinglish, Telugu mixed with English. Staff read them one by one, miss that ten people reported the same broken lift, and treat a gas leak and a slow printer in the order they arrived.',
      'TriageAI does the first pass. It masks personal data, works out what the complaint is about and how urgent it is, finds earlier complaints that describe the same incident and suggests which department should handle it. The result waits in a queue for a human reviewer, who approves, edits, rejects or merges it.',
      'Nothing is decided by the AI alone. Each page says so, and every human action is recorded with the value before and after.',
    ],
    targetUsers: [
      'Campus administrators who receive hostel, mess, water, electricity and safety complaints.',
      'Public service offices that need urgent issues to reach the right department first.',
      'Reviewers who want to see why a complaint was routed the way it was.',
    ],
    goalsTitle: 'Design goals',
    designGoals: [
      'Put the most urgent complaints first, then the ones waiting longest.',
      'Keep a human in charge. The AI suggestion is labelled and never final.',
      'Protect people: contact details are never sent to the AI and personal data is masked first.',
      'Be measurable and fair: report accuracy, check bias by writing style and keep an audit trail.',
    ],
    flowTitle: 'What happens to a complaint',
    flow: [
      'Someone submits a complaint in any language or style, with a location and optional contact details.',
      'Personal data is masked. The contact field is never sent to the AI.',
      'The system extracts the issue, urgency, safety risk and sentiment, using Claude when available and an offline classifier (TF-IDF with logistic regression) otherwise.',
      'It searches for similar and duplicate complaints and groups them into one incident.',
      'It suggests a department and a confidence score, and marks low-confidence ones for manual triage.',
      'A reviewer approves, edits, rejects or merges the suggestion, and the audit log records the change.',
    ],
    features: {
      title: 'What it can do',
      items: [
        { name: 'Urgency-first review queue', text: 'Complaints are sorted by urgency, then by time reported, with filters for category, urgency, status and free-text search.' },
        { name: 'Suggested department', text: 'Each complaint gets a suggested department, a confidence score and a manual triage flag when the system is unsure.' },
        { name: 'Duplicate grouping', text: 'In the demo data, 137 complaints are grouped into 35 incidents with two or more reports. The largest incident has 9 reports.' },
        { name: 'Personal data masking', text: 'The reviewer can compare the original text with the masked text that was sent to the AI.' },
        { name: 'Analytics', text: 'Category and urgency distributions, duplicate incidents, human agreement and an offline evaluation.' },
        { name: 'Bias check by writing style', text: 'Outcomes are compared across casual English, formal English, Hinglish and Telugu English, to catch cases where the way someone writes changes how they are treated.' },
        { name: 'Audit log', text: 'Every human decision, newest first, with the value before and after. Reviewers can also include AI suggestions in the view.' },
        { name: 'Review history per complaint', text: 'Each complaint page keeps the full review history for that complaint.' },
      ],
    },
    pages: {
      title: 'Every page',
      intro: 'These are all five screens of the live demo, captured at desktop size.',
      items: [
        { src: triQueue, caption: 'Review queue', text: 'The home screen. Complaints waiting for review, sorted by urgency and then by time, with category, urgency and status filters, a search box, the suggested department, the number of reports, the confidence score and the status.' },
        { src: triSubmit, caption: 'Submit complaint', text: 'A form for the complaint text, the location and optional contact details. It explains the pipeline it runs: personal data masking, extraction, duplicate search, urgency and routing, ending in a suggestion that waits for a human reviewer.' },
        { src: triAnalytics, caption: 'Analytics', text: 'Totals and accuracy (91% category accuracy and 90% routing accuracy against the labels of 400 synthetic complaints, with a 28% manual triage rate), the category and urgency distributions, the largest duplicate incidents, the bias check by writing style and an offline evaluation.' },
        { src: triAudit, caption: 'Audit log', text: 'A record of every human action with timestamp, reviewer, action, complaint and the old and new values.' },
        { src: triComplaint, caption: 'Complaint detail', text: 'One complaint in full: the original text, the masked text sent to the AI, the AI summary with its top matches and severity, similar and duplicate complaints with similarity scores, and the review history. It opens with the line AI suggestion only, human decision required.' },
      ],
    },
    architecture: {
      title: 'How the pipeline is built',
      paragraphs: [
        'The pipeline runs masking, extraction, duplicate search, urgency scoring and routing in sequence. When Claude is available it is used for extraction and summaries. When it is not, an offline classifier takes over and the complaint page says which one produced the result.',
        'Accuracy is measured with an offline evaluation script on 400 synthetic complaints using 5-fold grouped cross-validation, which reports 90.0% category accuracy, an urgency macro-F1 of 0.90 and a duplicate precision of 0.90. The demo is hosted on Render.',
      ],
      stack: ['Claude (optional)', 'TF-IDF', 'Logistic regression', 'Duplicate search', 'PII masking', 'Audit log', 'Render'],
    },
    learningsTitle: 'Design decisions',
    learnings: [
      'Keeping the human as the final decision maker, and saying so on every page, makes the AI easier to trust and easier to correct.',
      'Duplicate grouping turns many reports of one problem into a single incident, so the loudest problem does not hide the urgent one.',
      'Publishing accuracy and a bias check by writing style makes the weak spots visible, such as the higher manual triage rate for Hinglish and Telugu English.',
    ],
  },
];
