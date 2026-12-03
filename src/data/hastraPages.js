import h_0 from '../assets/cases/hastra/login.webp';
import h_1 from '../assets/cases/hastra/register.webp';
import h_2 from '../assets/cases/hastra/admin-portal.webp';
import h_3 from '../assets/cases/hastra/admin-project.webp';
import h_4 from '../assets/cases/hastra/admin-requirements.webp';
import h_5 from '../assets/cases/hastra/admin-billing.webp';
import h_6 from '../assets/cases/hastra/admin-delivery.webp';
import h_7 from '../assets/cases/hastra/admin-security.webp';
import h_8 from '../assets/cases/hastra/admin-attendance.webp';
import h_9 from '../assets/cases/hastra/employee-portal.webp';
import h_10 from '../assets/cases/hastra/employee-testing.webp';
import h_11 from '../assets/cases/hastra/employee-deployment.webp';
import h_12 from '../assets/cases/hastra/client-portal.webp';
import h_13 from '../assets/cases/hastra/client-requirements.webp';
import h_14 from '../assets/cases/hastra/sysadmin-portal.webp';
import h_15 from '../assets/cases/hastra/sysadmin-security.webp';
import h_16 from '../assets/cases/hastra/scan-center.webp';
import h_17 from '../assets/cases/hastra/labs-index.webp';
import h_18 from '../assets/cases/hastra/labs-crypto.webp';
import h_19 from '../assets/cases/hastra/labs-siem.webp';
import h_20 from '../assets/cases/hastra/labs-syllabus.webp';

// Page screenshots for the Hastra case study (dark theme, desktop width).
export const hastraPages = {
  title: 'Every page, by role',
  intro:
    'Hastra serves four kinds of user, and each sees a different set of pages. These screenshots are from the running app at desktop width in the dark theme, grouped from sign-in through the admin, employee, client and sysadmin areas to the free Labs.',
  items: [
    { src: h_0, caption: 'Client gateway sign-in', text: 'The sign-in page. It offers Google sign-in or e-mail and password, a reCAPTCHA check and a switch between the Enterprise workspace and Client gateway paths.' },
    { src: h_1, caption: 'Client onboarding', text: 'Registration for a client company or an individual. It collects company details and a logo, and sets up the workspace and role for the account.' },
    { src: h_2, caption: 'Admin portal', text: 'The admin home. One tile for each job: requirement review, deployment approvals, testing and bugs, delivery, billing, creating employees, the user directory, milestone sign-off, ephemeral dossiers and the Scan Center, with a note on the latest audit-log entry.' },
    { src: h_3, caption: 'Admin: project management', text: 'Create projects and review all projects with their status, client and requirements.' },
    { src: h_4, caption: 'Admin: requirement review', text: 'Counts of requirements by state with a table the admin works through, approving or sending each client requirement back.' },
    { src: h_5, caption: 'Admin: billing', text: 'Invoices for completed projects and their payment state. A settled invoice is what releases a deliverable to the client.' },
    { src: h_6, caption: 'Admin: delivery', text: 'Completed projects with their delivery and billing state.' },
    { src: h_7, caption: 'Admin: system security', text: 'Shows how many security controls are active (11 of 11), logged events, failed logins and a table of recent security activity.' },
    { src: h_8, caption: 'Admin: attendance', text: 'A monthly attendance matrix for employees, with manual attendance entry.' },
    { src: h_9, caption: 'Employee portal', text: 'The employee home: my tasks, my projects for team leads, requesting leave, milestone sign-off, ephemeral dossiers and the Scan Center.' },
    { src: h_10, caption: 'Employee: testing and QA', text: 'Report a bug, see bugs assigned to me and bugs I reported, and, for a team lead, all bugs, with a form for type, severity, project and description.' },
    { src: h_11, caption: 'Employee: deployment portal', text: 'Counts of projects ready for deployment, awaiting approval, deployed and completed, with a form to request a deployment.' },
    { src: h_12, caption: 'Client portal', text: 'The client home for a company: submit a new requirement, my requirements, my projects, milestone sign-off, ephemeral dossiers, requirement revisions and the Scan Center.' },
    { src: h_13, caption: 'Client: my requirements', text: 'Every requirement the company has submitted with a status tracker, so the client can see where each one stands.' },
    { src: h_14, caption: 'Sysadmin portal', text: 'The system administrator home: role management, activity logs and the Scan Center.' },
    { src: h_15, caption: 'Sysadmin: security dashboard', text: 'Live checks of the security controls, such as prepared statements on every query, CSRF tokens and rate limits, so claims are verified rather than assumed.' },
    { src: h_16, caption: 'Security Scan Center', text: 'Scan an uploaded source archive or import an OWASP ZAP report, then review the findings in a table.' },
    { src: h_17, caption: 'Hastra Labs: home', text: 'The free area that needs no account. It lists the three tools: cryptography and file armor, SIEM and threat intel, and the syllabus accelerator.' },
    { src: h_18, caption: 'Labs: crypto toolkit', text: 'Encrypt and decrypt text or files with classical and post-quantum algorithms, entirely in the browser.' },
    { src: h_19, caption: 'Labs: SIEM and threat intel simulator', text: 'Ingest a feed, normalise it to a fixed contract and review the result.' },
    { src: h_20, caption: 'Labs: syllabus accelerator', text: 'Drop a course outline and get topics, tutorial videos and a progress plan toward a target date.' },
  ],
};
