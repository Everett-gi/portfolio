/* ============================================================
   i18n · português (padrão) e inglês
   - O texto em português é o que está escrito no próprio HTML;
     este arquivo guarda só a versão em inglês (dicionário EN).
   - Elementos traduzíveis usam atributos data-i18n* no HTML:
       data-i18n       conteúdo (aceita <strong>, <em>, <a>)
       data-i18n-ph    placeholder
       data-i18n-al    aria-label
       data-i18n-alt   alt de imagem
       data-i18n-href  link (ex.: currículo em PT ou EN)
       data-i18n-title <title> da aba   ·   data-i18n-desc meta description
   - Abre em português; a escolha fica salva (localStorage) e ?lang=en força o inglês.
   Para mudar um texto em inglês, edite a chave em EN abaixo.
   ============================================================ */
(function () {
  'use strict';

  var IDIOMAS = ['pt', 'en'];
  var HTML_LANG = { pt: 'pt-BR', en: 'en' };

  /* textos que só existem no JavaScript (a página de certificados usa) */
  var JS_PT = {
    'area.ciber': 'Cibersegurança', 'area.java': 'Java & Back-end', 'area.python-ia': 'Python & IA', 'area.front': 'Front-end',
    'area.dados': 'Dados & Analytics', 'area.cloud': 'Cloud & DevOps', 'area.redes': 'Redes & Infra', 'area.gestao': 'Gestão & Soft skills', 'area.idiomas': 'Idiomas',
    'arch.count': 'exibindo {n} de {total} certificados',
    'card.inspect': 'Ver certificado →', 'card.noImg': 'em andamento',
    'modal.noDetails': 'Detalhes ainda não catalogados para este certificado.',
    'f.whatsIntro': 'Olá, Gildean! Vi seu portfólio e gostaria de conversar.',
    'f.whatsNome': 'Nome', 'f.whatsEmpresa': 'Empresa', 'f.whatsMsg': 'Mensagem'
  };

  var EN = {
    /* meta e navegação */
    'meta.title': 'Gildean Monteiro · Full Stack, Networking & Security · Internship or Junior Role',
    'meta.desc': 'Portfolio of Gildean Monteiro, based in Petrópolis, Brazil, open to internships and junior roles in development, networking or cybersecurity. Finishing an ICT technologist degree, with Java 25, Spring Boot, PostgreSQL, Linux, Docker and Oracle Cloud, plus a production platform used by 80+ students.',
    'skip': 'Skip to content',
    'nav.aria': 'Main navigation', 'nav.inicio': 'Home', 'nav.sobre': 'About', 'nav.habilidades': 'Skills', 'nav.projetos': 'Projects',
    'nav.trajetoria': 'Journey', 'nav.faq': 'FAQ', 'nav.lang': 'PT', 'nav.langAria': 'Ver em português', 'nav.cta': 'Get in touch',

    /* hero */
    'hero.avail': 'Available',
    'hero.badge': 'Open to internships and junior roles',
    'hero.local': 'Petrópolis · RJ, Brazil · on-site, hybrid or remote',
    'hero.nomeSr': 'Gildean Monteiro, full stack development, networking and security',
    'hero.papel': 'Networking &amp; security',
    'mob.aria': 'Contact shortcuts',
    'hero.h1': 'I build, <em>secure</em> and run real systems, from the code to the server.',
    'hero.bio': 'I\'m finishing a <strong>technologist degree in ICT at FAETERJ</strong>, centered on networks, systems and security. I built and run <strong>Hub Atlética Dragões</strong>: the code (Java 25, Spring Boot, PostgreSQL, <strong>1,600+ automated tests</strong>) and the <strong>Linux server</strong> (Docker, HTTPS, daily backups). Certified in <strong>Ethical Hacking</strong> and training in the <strong>Hackers do Bem</strong> program. Looking for an internship or junior role in development, networking or security.',
    'hero.cta1': 'Download resume (PDF)', 'hero.cvHref': 'curriculo/Gildean_Monteiro_Resume_EN.pdf',
    'hero.cta2': 'See projects',
    'hero.cv2': 'Hiring for networking or security? <a href="curriculo/Gildean_Monteiro_Curriculo_Redes_Seguranca.pdf" download>Get that resume (in Portuguese)</a>',
    'hero.fotoAlt': 'Photo of Gildean Monteiro',
    'inst.label': 'Education and certifications from',

    /* § 01 */
    's1.label': 'Who will join your team',
    'ct.big': "Let's <em>talk</em>",
    's1.manifesto': 'I learn by building. I keep <strong>Hub Atlética Dragões</strong> running, used by more than 80 students, with Java, Spring Boot and PostgreSQL. I come from <strong>networking and security</strong>, so I protect every route from the very first commit. Before IT, I led an operation serving 700 customers a day. Now I want to <strong>join your team</strong> and ship things people actually use.',
    's1.lead': "I'm <strong>Gildean Monteiro</strong>. I study development, networking and security, <em>learn by building</em> and keep what I build running.",
    's1.p1': "I'm in the final stretch of a <strong>technologist degree in Information and Communication Technology at FAETERJ</strong>, a 2,420-hour program centered on computer networks, operating systems and information security, and I own <strong>Hub Atlética Dragões</strong>, the platform IT students use for grades, class schedules, study content, a digital student ID, room booking and e-sports championships. I model the database, write the back end, build the interface, configure the server and ship it.",
    's1.p2': "Security is my edge: I hold the <strong>HackerX Ethical Hacking certification</strong> and I've been in the <strong>Hackers do Bem</strong> program (Brazilian Ministry of Science and Technology / RNP) since April 2026. It changes how I write code: routes protected by default, personal data handled under LGPD (Brazil's GDPR) and security reviews of my own systems.",
    's1.p3': "Before IT, I was <strong>assistant manager of an operation serving 700+ customers a day</strong>. It taught me what no course does: communication, ownership and staying calm under pressure. Today I'm also an Academic Council member and President of Atlética Dragões, the student association.",
    's1.quote': "I don't just want to write code. I want to ship things people actually use.",
    's1.cardAria': 'Quick profile',
    's1.k1': 'Goal', 's1.v1': 'Internship or junior IT role', 's1.k2': 'Location', 's1.k3': 'Work model', 's1.v3': 'On-site · Hybrid · Remote',
    's1.k4': 'Education', 's1.v4': 'ICT technologist · FAETERJ (2027)', 's1.k5': 'Main stack', 's1.k6': 'Languages', 's1.v6': 'Portuguese native · Advanced English',
    's1.v7': 'Available for interviews', 's1.whats': 'Chat on WhatsApp',
    's1.whatsHref': 'https://wa.me/5524981312273?text=Hi%2C%20Gildean!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.',
    'm1': 'active accounts in the Hub', 'm2': 'automated tests in the Hub', 'm3': 'IT certificates', 'm4': 'customers a day led',

    /* § 02 */
    's2.label': 'Who this profile is for',
    's2.title': 'The <em>right</em> fit for your team',
    's2.sub': "Before you reach out, here's what I'm looking for and what I bring. It saves your time and mine.",
    's2.c1t': "I'm a good fit if you",
    's2.c1a': 'Have an internship or junior opening in development: Java back end, full stack or web',
    's2.c1b': 'Need someone in networking, infrastructure, cloud or support who can also code',
    's2.c1c': 'Are looking for an early-career information security profile',
    's2.c1d': 'Value someone who has shipped a system to production and looks after it after the deploy',
    's2.c2t': 'What I bring to the team',
    's2.c2a': 'Real production experience: deploys, backups, monitoring and incident fixes',
    's2.c2b': 'Attention to security and privacy from the first commit',
    's2.c2c': 'Clear communication, from years of customer service and team leadership',
    's2.c2d': 'Advanced English for reading documentation and talking with international teams',

    /* § 03 */
    's3.label': 'What I can do',
    's3.title': 'What I deliver <em>for your team</em>',
    's3.mix': 'What I <em>deliver</em> to <b>your team</b>',
    'h10tag1': 'Communication', 'h10tag2': 'Leadership', 'h10tag3': 'Customer service',
    's3.sub': 'I have used every item below in practice, in a production system or helping people. This is not a list of technologies I have “played with”.',
    'h1t': 'Java &amp; Spring Boot back end', 'h1d': 'REST APIs with Java 25 and Spring Boot 4.1 (I upgraded from 3.5 by comparing the responses of both versions): controllers, services, JPA/Hibernate and business rules covered by tests.',
    'h2t': 'APIs &amp; integrations', 'h2d': 'Integrations with an LLM (Groq), Google sign-in (OAuth2), SMTP email, S3 storage (Cloudflare R2) and Web Push notifications.',
    'h3t': 'PostgreSQL databases', 'h3d': 'Modeling, indexes and constraints, with the schema versioned in 54 Flyway migrations, rehearsed on a copy of the database before going live.',
    'h4t': 'Front end &amp; PWA', 'h4d': 'Responsive interfaces in HTML, CSS and JavaScript, an installable PWA, React 19 with Vite and care for accessibility (keyboard and AA contrast).',
    'h5t': 'Networking, Linux &amp; Cloud', 'h5d': 'A Linux server on Oracle Cloud managed over SSH, Caddy as a reverse proxy with automatic TLS, a custom domain, Docker Compose and CI/CD with GitHub Actions + GHCR, with versioned rollbacks.',
    'h6t': 'Security &amp; privacy', 'h6d': 'JWT + BCrypt, OAuth2, routes protected by default, rate limiting, CSP/HSTS, XSS and SQL injection defenses, user data export and deletion.',
    'h7t': 'Quality &amp; testing', 'h7d': '1,600+ automated tests (JUnit 5 and Mockito) and the habit of proving a fix works before deploying it.',
    'h8t': 'Applied AI', 'h8d': 'An LLM assistant with a deterministic FAQ and a cache to cut costs, graceful degradation when the quota runs out and RAG fundamentals.',
    'h9t': 'Tech support &amp; hardware', 'h9d': 'Building a computer, replacing parts, cleaning, formatting and installing Windows. Printers over USB, network and Wi-Fi, and support by remote access.',
    'h9tag1': 'Printers', 'h9tag2': 'Remote access',
    'h10t': 'Communication &amp; leadership', 'h10d': 'Two years as assistant manager (700+ customers a day) and student representation: explaining, negotiating priorities and working as a team.',

    /* § 04 */
    's4.label': 'Projects',
    's4.title': 'Real projects, <em>not just exercises</em>',
    's4.sub': "A sample of what I've built and shipped.",
    'p1.tag': 'Platform in production', 'p1.note': '80+ accounts',
    'p1.d': "FAETERJ IT students' web platform: grades and pass simulator, class schedule, study content, student ID with a verifiable QR code, room booking, e-sports and an AI assistant.",
    'p1.link': 'See it live ↗',
    'p7.tag': 'Own product', 'p7.note': 'live',
    'p7.d': 'Physiotherapy study platform where every piece of information shows its source and page: a 3D lab with 1,830 body structures, spaced repetition, quizzes, clinical cases and offline study.',
    'p7.l1': 'See it live ↗',
    'p2.tag': 'Personal project', 'p2.note': 'offline',
    'p2.d': 'Pop culture review platform (movies, series, games, books, albums and comics) with JWT authentication, Flyway migrations and LGPD-compliant terms acceptance. I deployed it on Oracle Cloud with Docker Compose and Caddy in 2025.',
    'p3.tag': 'This website', 'p3.t': 'Portfolio',
    'p3.d': 'Plain HTML, CSS and JavaScript with no dependencies or build step, in Portuguese and English, with security headers (CSP, HSTS, X-Frame-Options) set on Vercel.',
    'p3.link': 'See the code ↗',
    'p4.tag': 'In development',
    'p4.d': 'A RAG app to ask questions about documents: semantic search with embeddings and answers generated by the Anthropic API.',
    'p4.link': 'Follow on GitHub ↗',
    'p5.tag': 'Study',
    'p5.d': 'The classic rebuilt in plain JavaScript: canvas, collisions and scoring from scratch to strengthen logic and DOM skills.',
    'p5.link': 'See the code ↗',
    'p6.t': 'ONE challenges',
    'p6.d': 'Oracle Next Education projects with Alura: Secret Number game and Secret Santa, using functions, arrays and events in JavaScript.',
    'p6.tag': 'Logic', 'p6.l1': 'Secret Number ↗', 'p6.l2': 'Secret Santa ↗',
    'hub.pill': 'Own product · in production',
    'hub.title': 'I designed, built and keep <em>running</em> the platform for IT students',
    'hub.desc': 'Java 25 and Spring Boot 4.1 on the back end, PostgreSQL with 54 Flyway migrations, a plain JavaScript PWA front end, Docker and Caddy on Oracle Cloud. I migrated the infrastructure from AWS to Oracle and the monthly cost dropped from ~R$170 to zero, with about 2 minutes of downtime.',
    'hub.m1': 'automated tests', 'hub.m2': 'REST endpoints', 'hub.m3': 'monthly server cost',
    'hub.cta': 'Visit the Hub',
    'hub.obs': 'The code is private because the system stores real students’ data. I walk through the architecture and the code in a technical interview.',
    'hub.termAria': 'Terminal showing the state of the Hub in production',
    'fis.pill': 'Own product · live',
    'fis.title': '3D anatomy where <em>every piece of information</em> shows its source',
    'fis.desc': 'Physiotherapy study platform with 1,830 body structures, spaced repetition, quizzes and clinical cases. Kotlin and Spring Boot 4.2 on the back end, React 19 and Three.js on the front end, an encrypted SQLite database. Installs as an app and works offline.',
    'fis.cta': 'Open the 3D lab',
    'fis.telaAria': 'Open the Fisionation 3D lab',
    'fis.alt': 'Fisionation 3D lab with the deltoid muscle highlighted and, beside it, the card with origin, insertion, action and innervation',
    'fis.obs': 'Real app screen. 3D models from Anatomed, Z-Anatomy and BodyParts3D, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA</a>.',

    /* § 05 */
    's5.label': 'How I work',
    's5.title': 'A <em>predictable</em> way of working, with no deploy surprises',
    'pr1t': 'Understand', 'pr1d': 'Before writing code, I understand the problem and measure what is happening with real data.',
    'pr2t': 'Slice', 'pr2d': 'I split the work into small, complete deliveries, one at a time.',
    'pr3t': 'Build and test', 'pr3d': 'Code with tests, including the test that proves the bug will not come back.',
    'pr4t': 'Validate and ship', 'pr4d': 'Migrations rehearsed on a copy of the database, deploy through CI and a check in production.',
    'pr5t': 'Measure', 'pr5d': 'I watch logs and metrics after the deploy and adjust based on real usage.',

    /* § 06 */
    's6.label': 'Tech stack',
    's6.title': 'Technologies I have used <em>in real projects</em>, not just on my resume',
    'st3': 'Data', 'st5': 'Security &amp; AI',

    /* § 07 */
    's7.label': 'Education and experience',
    's7.title': 'A journey <em>built by doing</em>',
    's7.sub': 'Technology in my studies, projects and tech support; customer service and leadership at work. Both show in the way I work.',
    's7.exp': 'Work experience', 's7.edu': 'Education and courses',
    'e0d': 'Dec 2026 → present', 'e0t': 'Logistics Assistant <em>· Shopee</em>',
    'e0p': 'Moving, sorting and checking parcels, with daily targets and safety procedures.',
    'e6d': 'freelance jobs', 'e6t': 'Computer and printer maintenance <em>· Self-employed</em>',
    'e6p': 'For private clients, family and friends: building a computer, replacing parts, cleaning, formatting, installing Windows and printers (USB, network and Wi-Fi) and support by remote access.',
    'e1d': 'Nov 2025 → Sep 2026', 'e1t': 'Parking Operations Controller <em>· Estapar</em>',
    'e1p': 'Access control and traffic monitoring systems; incidents resolved in real time under security protocols. Completed Academia Estapar’s cybersecurity awareness track.',
    'e2d': 'Mar 2025 → Jul 2025', 'e2t': 'Receptionist <em>· Odonto Company</em>', 'e2p': 'In-person, phone and online patient service; appointment scheduling.',
    'e3d': 'Jun 2024 → Mar 2025', 'e3t': 'Young Apprentice <em>· CIEE</em>', 'e3p': 'Customer service and administrative support.',
    'e4d': 'Feb 2022 → Dec 2023', 'e4t': 'Assistant Manager <em>· Mega Lanches, São Paulo</em>', 'e4p': 'Led an operation serving 700+ customers a day: team scheduling and delegation, resources and process improvement.',
    'e5d': 'Aug 2018 → Dec 2020', 'e5t': 'Crew Member <em>· Mega Lanches, São Paulo</em>', 'e5p': 'Fast customer service and equipment operation with a focus on quality, until my promotion.',
    'f1d': 'Mar 2024 → 2027', 'f1t': 'Technologist Degree in Information and Communication Technology <em>· FAETERJ</em>',
    'f1p': '2,420-hour degree with 28 of 31 courses completed: networking, data communication, security and auditing, Linux operating systems, databases, C, C++ and Java (<a href="#graduacao">see the curriculum</a>). Academic Council member and President of Atlética Dragões since May 2024.',
    'gr.label': 'Degree · FAETERJ Petrópolis (FAETEC)',
    'gr.title': 'The <em>networking and security</em> foundation behind the code',
    'gr.desc': 'Technologist degree in Information and Communication Technology, an undergraduate program accredited by the Rio de Janeiro State Education Council. Five semesters that go from cabling to firewalls, through operating systems, databases and programming.',
    'gr.n1': 'course hours', 'gr.n2': 'courses completed', 'gr.n3': 'expected graduation',
    'gr.a': 'Networking &amp; data communication',
    'gr.a1t': 'Computer Networks 1', 'gr.a1': 'TCP/IP, IP addressing, structured cabling, DNS and SMTP',
    'gr.a2t': 'Computer Networks 2', 'gr.a2': 'RIP, OSPF and BGP routing, SNMP management and network design',
    'gr.a3t': 'Data Communication Principles', 'gr.a3': 'OSI model, IPv6, TCP and UDP, LAN and Wi-Fi',
    'gr.a4t': 'Data Communication Technologies', 'gr.a4': 'Sockets, threads and a port scanner',
    'gr.b': 'Security &amp; auditing',
    'gr.b1t': 'Information Security', 'gr.b1': 'Cryptography, hashing, digital signatures and certificates',
    'gr.b2t': 'Network defense', 'gr.b2': 'IDS and firewalls with iptables',
    'gr.b3t': 'Attacks and forensics', 'gr.b3': 'Malware, buffer overflow, DoS and computer forensics',
    'gr.b4t': 'Systems Security and Auditing', 'gr.b4': 'Access control, asset classification, auditing and ITIL v3',
    'gr.c': 'Systems &amp; infrastructure',
    'gr.c1t': 'Operating Systems 1', 'gr.c1': 'Processes, threads, memory and file systems',
    'gr.c2t': 'Operating Systems 2', 'gr.c2': 'Linux server: SSH, DNS, DHCP, Apache, NFS and iptables',
    'gr.c3t': 'Virtualization and cloud', 'gr.c3': 'Clusters, virtualization and cloud computing',
    'gr.c4t': 'Computer Organization 1 and 2', 'gr.c4': 'Architecture, memory and machine language',
    'gr.d': 'Development &amp; data',
    'gr.d1t': 'C and C++', 'gr.d1': 'Data structures and object orientation',
    'gr.d2t': 'Java Programming', 'gr.d2': 'OOP, exceptions, JDBC and sockets',
    'gr.d3t': 'Databases 1 and 2', 'gr.d3': 'ER modeling, normalization, SQL, triggers and optimization',
    'gr.d4t': 'IT management', 'gr.d4': 'Decision support, strategic planning and entrepreneurship',
    'gr.foot': 'Final semester: Quantitative Methods, Visual Programming and IT Law.',
    'st6': 'Networking &amp; Linux', 'st6p': 'Reverse proxy',
    'f2d': 'Apr 2026 → ongoing', 'f2t': 'Cybersecurity Training <em>· Hackers do Bem (MCTI/RNP)</em>',
    'f2p': 'National cybersecurity training program of the Brazilian Ministry of Science, Technology and Innovation, run by RNP.',
    'f3d': 'Feb 2025 → Mar 2026', 'f3t': 'Ethical Hacking &amp; Cybersecurity <em>· HackerX</em>',
    'f3p': 'Final certification and 17 modules: XSS, SQL injection, vulnerability scanning, sniffing and MITM, passwords, Wi-Fi and AI for security.',
    'f6t': 'Cisco Networking Academy <em>· Credly badges</em>',
    'f6p': 'Introduction to Cybersecurity, Digital Safety and Security Awareness, and Data Analytics Essentials.',
    'f4d': 'May 2025 → Jul 2025', 'f4t': 'Technology Residency <em>· Serratec</em>', 'f4p': 'Immersion in Python, IoT, Artificial Intelligence and Cloud, with team projects.',
    'f5t': 'Beginner Programming Track G8 <em>· Oracle ONE + Alura</em>', 'f5p': '70 hours of JavaScript logic, responsive HTML and CSS, Git and GitHub.',
    's7.note': 'Want it all in one document? <a href="curriculo/Gildean_Monteiro_Resume_EN.pdf" download>Download the resume in English</a>, the <a href="curriculo/Gildean_Monteiro_Curriculo.pdf" download>Portuguese version</a> or the <a href="curriculo/Gildean_Monteiro_Curriculo_Redes_Seguranca.pdf" download>networking and security version (in Portuguese)</a>. There are also versions for <a href="curriculo/Gildean_Monteiro_Curriculo_Suporte_TI.pdf" download>technical support</a>, <a href="curriculo/Gildean_Monteiro_Curriculo_Dados.pdf" download>data</a>, <a href="curriculo/Gildean_Monteiro_Curriculo_Automacao_IA.pdf" download>automation and AI</a>, and <a href="curriculo/Gildean_Monteiro_Curriculo_Estagio_Web.pdf" download>web development internships</a>, all in Portuguese.',

    /* § 08 */
    's8.label': 'Featured certificates',
    's8.title': 'Continuous learning, <em>proven</em>',
    'c1s': 'In progress', 'c1t': 'Cybersecurity Training', 'c1d': 'since Apr 2026',
    'c2s': 'Final certification', 'c2e': 'HackerX · 17 modules', 'c2d': 'Mar 2026',
    'c3s': '70 hours', 'c3t': 'Beginner Programming Track G8', 'c3d': 'Mar 2025',
    'c4s': 'Reading and listening', 'c4t': 'English · EF SET 82/100', 'c4d': 'Apr 2024',
    's8.cta': 'See all 40+ certificates',

    /* § 09 */
    's9.label': 'Recruiter questions',
    's9.title': 'Questions recruiters <em>ask before</em> reaching out',
    'q1': 'What kind of role are you looking for?',
    'a1': "An internship or junior role in development (Java back end or full stack), networking, infrastructure and cloud, or information security. I'm also open to other IT areas where I can learn fast and contribute.",
    'q7': 'What is your education?',
    'a7': 'I am in the final stretch of a technologist degree in Information and Communication Technology at FAETERJ Petrópolis, a 2,420-hour undergraduate program run by FAETEC, with graduation expected in 2027. I have completed 28 of the 31 courses, including Computer Networks 1 and 2, Data Communication, Information Security, Systems Security and Auditing, Operating Systems (with Linux server administration) and Databases. Quantitative Methods, Visual Programming and IT Law remain.',
    'q2': "What's your availability?",
    'a2': 'I live in Petrópolis (RJ, Brazil) and can work on-site, hybrid or remote. I currently work at Shopee as a Logistics Assistant, so we can agree on a start date and hours in the interview. I balance work with my degree at FAETERJ.',
    'q3': 'Have you worked in IT professionally?',
    'a3': 'Not yet in a formal IT position. On my own, yes: I have built a computer, replaced parts, formatted machines, set up printers and given support by remote access, for private clients, family and friends. My systems experience comes from Hub Atlética Dragões, which I built and run in production, my own projects such as Fisionation and OmniRate, the Serratec residency and my certifications. Professionally, I bring 6+ years of customer service and leadership, including two years as assistant manager.',
    'q4': 'Can I see the Hub’s code?',
    'a4': 'The repository is private because the system stores real students’ data. The site is live at atleticadragoes.com.br, with a visitor mode that needs no login, and I present the architecture, the code and the admin panel in a call or technical interview. This portfolio’s code is public on GitHub.',
    'q5': 'How do you use AI in development?',
    'a5': 'As a productivity tool, always with review, tests and validation before deploying. I also integrate LLMs into products: the Hub’s assistant answers students’ questions at a controlled cost.',
    'q6': 'What is your English level?',
    'a6': 'Advanced. My reading and comprehension are advanced, with a score of 82/100 on the EF SET (a reading and listening test), and my speaking is advanced too. I read technical documentation in English every day.',

    /* contato */
    'ct.title': 'Have an opening? Tell me and <em>I’ll reply fast</em>',
    'ct.sub': 'Send me the job description or book a call. I usually reply the same day.',
    'f.nome': 'Your name', 'f.empresa': 'Company (optional)', 'f.msg': 'Tell me about the role or opportunity',
    'f.erro': 'Please fill in your name and message.', 'f.enviar': 'Send via WhatsApp',
    'f.obs': 'Nothing is stored on this site: the form only builds the message and opens WhatsApp.',
    'f.whatsIntro': 'Hi, Gildean! I saw your portfolio and would like to talk.',
    'f.whatsNome': 'Name', 'f.whatsEmpresa': 'Company', 'f.whatsMsg': 'Message',
    'ch1': '+55 24 98131-2273 · fastest reply', 'ch6r': 'Phone', 'ch6': '+55 11 98295-3630 · calls', 'ch5r': 'Resume', 'ch5': 'Download PDF',

    /* rodapé e celular */
    'ft.sub': 'Full Stack, Networking &amp; Security&nbsp;· Petrópolis, Brazil', 'ft.nav': 'Navigation', 'ft.proj': 'Projects and credentials',
    'ft.certs': 'All certificates', 'ft.tel': 'Calls +55 11 98295-3630', 'ft.resumeEn': 'Currículo em português (PDF)', 'ft.ct': 'Contact',
    'ft.base': '© 2026 Gildean Monteiro do Nascimento · Handmade with HTML, CSS and JavaScript, no cookies and no trackers.',
    'mob.whats': 'WhatsApp', 'mob.cv': 'Resume',

    /* página de certificados */
    'cert.title': 'Certificates · Gildean Monteiro',
    'cert.desc': "Gildean Monteiro's full list of certificates, organized by area: cybersecurity, front end, Python & AI, cloud, management and languages.",
    'cert.back': '← Back to portfolio', 'cert.label': 'Full archive', 'cert.h1': 'All my <em>certificates</em>',
    'cert.sub': 'Organized by area of study. Filter, search and click a card to see the certificate.',
    'cert.searchPh': 'Search by name or issuer…', 'cert.searchAl': 'Search certificates', 'cert.filtersAl': 'Filter by area',
    'cert.loading': 'loading…', 'cert.empty': 'No certificate found. Adjust the filter or the search.',
    'cert.noscript': 'The certificate list needs JavaScript.',
    'farea.todas': 'All', 'farea.ciber': 'Cybersecurity', 'farea.front': 'Front end', 'farea.python-ia': 'Python & AI',
    'farea.dados': 'Data & Analytics', 'farea.cloud': 'Cloud & DevOps', 'farea.gestao': 'Management & Soft skills', 'farea.idiomas': 'Languages',
    'modal.closeA': 'Close', 'modal.close': 'Close', 'modal.noImg': 'Certificate image not attached yet.', 'modal.verify': 'Verify at the source ↗',
    'area.ciber': 'Cybersecurity', 'area.java': 'Java & Back end', 'area.python-ia': 'Python & AI', 'area.front': 'Front end',
    'area.dados': 'Data & Analytics', 'area.cloud': 'Cloud & DevOps', 'area.redes': 'Networks & Infra', 'area.gestao': 'Management & Soft skills', 'area.idiomas': 'Languages',
    'arch.count': 'showing {n} of {total} certificates',
    'card.inspect': 'See certificate →', 'card.noImg': 'in progress',
    'modal.noDetails': 'Details not catalogued yet for this certificate.'
  };

  /* ---------------- motor ---------------- */
  var ATRIBUTOS = [
    ['data-i18n-ph', 'placeholder'],
    ['data-i18n-al', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-href', 'href']
  ];
  var originais = new WeakMap();   // português lido do HTML, por elemento
  var titulo = { pt: document.title };
  var descMeta = document.querySelector('meta[data-i18n-desc]');
  var desc = { pt: descMeta ? descMeta.getAttribute('content') : '' };

  function guardar(lang) { try { localStorage.setItem('gm_lang', lang); } catch (e) { /* modo privado */ } }
  function recuperar() { try { return localStorage.getItem('gm_lang'); } catch (e) { return null; } }

  function detectar() {
    var param = new URLSearchParams(location.search).get('lang');
    if (param && IDIOMAS.indexOf(param) !== -1) return param;
    var salvo = recuperar();
    if (salvo && IDIOMAS.indexOf(salvo) !== -1) return salvo;
    return 'pt';   // o público principal é brasileiro: inglês só pelo botão ou por ?lang=en
  }

  var atual = detectar();

  function t(chave) {
    if (atual === 'en' && EN[chave] != null) return EN[chave];
    return JS_PT[chave] != null ? JS_PT[chave] : '';
  }

  function memoria(el) {
    var m = originais.get(el);
    if (!m) {
      m = { html: el.hasAttribute('data-i18n') ? el.innerHTML : null };
      ATRIBUTOS.forEach(function (par) {
        if (el.hasAttribute(par[0])) m[par[1]] = el.getAttribute(par[1]);
      });
      originais.set(el, m);
    }
    return m;
  }

  function aplicar() {
    var sel = '[data-i18n],[data-i18n-ph],[data-i18n-al],[data-i18n-alt],[data-i18n-href]';
    document.querySelectorAll(sel).forEach(function (el) {
      var m = memoria(el);
      if (m.html !== null) {
        var chave = el.getAttribute('data-i18n');
        // conteúdo vem do próprio HTML (PT) ou do dicionário local (EN): nunca de entrada do usuário
        el.innerHTML = (atual === 'en' && EN[chave] != null) ? EN[chave] : m.html;
      }
      ATRIBUTOS.forEach(function (par) {
        if (!el.hasAttribute(par[0])) return;
        var k = el.getAttribute(par[0]);
        var valor = (atual === 'en' && EN[k] != null) ? EN[k] : m[par[1]];
        if (valor != null) el.setAttribute(par[1], valor);
      });
    });

    var elTitulo = document.querySelector('[data-i18n-title]');
    if (elTitulo) {
      var kt = elTitulo.getAttribute('data-i18n-title');
      document.title = (atual === 'en' && EN[kt]) ? EN[kt] : titulo.pt;
    }
    if (descMeta) {
      var kd = descMeta.getAttribute('data-i18n-desc');
      descMeta.setAttribute('content', (atual === 'en' && EN[kd]) ? EN[kd] : desc.pt);
    }
    document.documentElement.setAttribute('lang', HTML_LANG[atual]);
  }

  function definir(lang) {
    if (IDIOMAS.indexOf(lang) === -1 || lang === atual) return;
    atual = lang;
    guardar(lang);
    aplicar();
    document.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang: lang } }));
  }

  var botao = document.getElementById('trocaIdioma');
  // Troca com cortina: um painel sobe com a sigla, os textos trocam por trás e ele sai por cima
  var cortina = null, trocando = false;
  function trocarComCortina(lang) {
    if (!document.body) { definir(lang); return; }
    if (trocando) return;
    trocando = true;
    if (!cortina) {
      cortina = document.createElement('div');
      cortina.className = 'cortina';
      cortina.setAttribute('aria-hidden', 'true');
      cortina.appendChild(document.createElement('span'));
      document.body.appendChild(cortina);
    }
    cortina.firstChild.textContent = lang.toUpperCase();
    void cortina.offsetWidth;
    cortina.classList.add('cortina-sobe');
    setTimeout(function () {
      definir(lang);
      cortina.classList.remove('cortina-sobe');
      cortina.classList.add('cortina-sai');
      setTimeout(function () { cortina.classList.remove('cortina-sai'); trocando = false; }, 460);
    }, 400);
  }
  if (botao) botao.addEventListener('click', function () { trocarComCortina(atual === 'pt' ? 'en' : 'pt'); });

  window.i18n = {
    t: t,
    get lang() { return atual; },
    set: definir
  };

  aplicar();
})();
