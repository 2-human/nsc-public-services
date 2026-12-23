/* Every word of the North Star pages and the HubSpot journeys. The prototypes' words are in data/try.js,
 * those of ads, posts and messages in data/media.js.
 * To address the proposal to one firm, set `firm` below, for example 'Example Law Firm'. Leave it empty for the general version.
 * House rules: second person, short sentences, no em dashes, no exclamation points, American spelling. We help and pursue; we
 * never promise outcomes. Page bodies are trusted HTML. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {}, firm = '', when = 'December 2026', yours = firm || 'your firm';
  function card(tag, title, text, to) { return '<' + (to ? 'a href="#' + to + '"' : 'div') + ' class="xl-card"><span class="xl-tag">' + tag + '</span><h3>' + title + '</h3><p>' + text + '</p></' + (to ? 'a' : 'div') + '>'; }
  function part(tag, title, items, to, link) { return '<div class="xl-card"><span class="xl-tag">' + tag + '</span><h3>' + title + '</h3><ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' + (to ? '<p class="xl-card__go"><a href="#' + to + '">' + link + '</a></p>' : '') + '</div>'; }
  function grid() { return '<div class="xl-grid">' + [].slice.call(arguments).join('') + '</div>'; }
  function prose(html) { return '<div class="xl-prose">' + html + '</div>'; }
  function table(head, rows) { return '<table class="xl-table">' + (head ? '<thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  var ENT = ' <span class="xl-badge">Enterprise</span>';

  /* the button at the foot of the menu, and the link on Next steps */
  D.book = { privacy: { label: 'Privacy policy', url: 'https://nsc.agency/privacy-policy.html' }, cookies: { label: 'Cookie settings', url: 'https://nsc.agency/cookie-policy.html#settings' }, url: 'https://nsc.agency/book-a-call', label: 'Book a Call', note: 'Opens the calendar in a new tab' };
  D.words = { enlarge: 'Enlarge', close: 'Close', where: 'Where:' };

  D.nav = [
    { id: 'proposal', sec: 'Proposal', items: [
      { label: 'Overview', route: '/proposal' }, { label: 'Your firm today', route: '/today' }, { label: 'Why HubSpot', route: '/why-hubspot' },
      { label: 'What we would build', route: '/scope' }, { label: 'Next steps', route: '/next-steps' }] },
    { id: 'try', sec: 'Try the website', items: [
      { label: 'Introduction', route: '/try' }, { label: '1. One whole visit', route: '/try/visit' }, { label: '2. Phone number by ad', route: '/try/phone' },
      { label: '3. Form and chat together', route: '/try/form-chat' }, { label: '4. Thank-you chat', route: '/try/thank-you' },
      { label: '5. Campaign pages', route: '/try/campaigns' }, { label: '6. One original for Google', route: '/try/originals' }] },
    { id: 'media', sec: 'Ads, social and messages', items: [
      { label: 'Introduction', route: '/media' }, { label: '1. Google ads', route: '/media/google' }, { label: '2. Facebook and Instagram ads', route: '/media/meta' },
      { label: '3. LinkedIn ads', route: '/media/linkedin' }, { label: '4. Posts and comments', route: '/media/social' },
      { label: '5. WhatsApp and Messenger', route: '/media/inbox' }, { label: '6. What the money brought', route: '/media/results' }] },
    { id: 'ai', sec: 'AI apps and agents', items: [
      { label: 'Introduction', route: '/ai' }, { label: '1. Review the whole account', route: '/ai/review' }, { label: '2. Move from your current system', route: '/ai/move' },
      { label: '3. The Monday report', route: '/ai/morning' }, { label: '4. From a question to a page', route: '/ai/content' },
      { label: '5. A clean contact list', route: '/ai/cleanup' }, { label: '6. HubSpot\'s own agents', route: '/ai/agents' }] },
    { id: 'showcase', sec: 'Follow a person through HubSpot', items: [
      { label: 'Introduction', route: '/showcase' }, { label: 'Every status, in order', route: '/statuses' },
      { label: 'Client: sued over a debt', route: '/journey/sued' }, { label: 'Client: collectors calling', route: '/journey/collectors' },
      { label: 'Client: a payment comes back', route: '/journey/payment' }, { label: 'Intake team', route: '/journey/intake' },
      { label: 'Legal team', route: '/journey/legal' }, { label: 'Negotiator', route: '/journey/negotiator' }, { label: 'Client service', route: '/journey/service' },
      { label: 'How the money moves', route: '/journey/money' }, { label: 'Managing partner and marketing', route: '/journey/management' }] },
    { id: 'north-star', sec: 'North Star', items: [
      { label: 'About North Star', route: '/about' }, { label: 'Who leads the work', route: '/lead' }, { label: 'Debt-defense track record', route: '/track-record' }] }
  ];

  D.pages = {
    '/proposal': {
      eyebrow: (firm ? 'Proposal for ' + firm : 'Proposal for a debt-defense firm') + ' · ' + when,
      title: 'One system for every person who <em>reaches out</em>, from the first click to the last settled debt',
      lede: 'We have built a complete HubSpot configuration for debt-defense firms, with the website included. It covers marketing, sales and client care, and it is working today. You start from a finished system and make it yours.',
      body: prose('<p>Most firms that move to a new system begin with an empty account. You would begin with a template that already knows what a debt, a creditor, an answer deadline and a returned payment are. We bring in your brand, your rules and your clients, and change what does not match the way you work.</p>' +
          '<h2>What is in the configuration</h2><p>Everything listed here is built, for an invented firm called Merrowfield Legal. The links take you to the parts you can try or see. The last part, AI, is shown as simulations and connected in your own account.</p>') +
        grid(
          part('Marketing', 'A complete website', ['57 pages in one design: a home page, six service pages, articles and legal pages', '32 campaign landing pages in seven groups, each group with its own small home page', 'One original named for each campaign page, so ad tests do not compete with your place in Google', 'One brand file for names, colors, fonts, logos and phone numbers'], '/try/campaigns', 'Try the campaign pages'),
          part('Marketing', 'Capture and source tracking', ['A three-step form that asks about the debt, the stage and the state', 'A page chat for people who hesitate, and a second chat after the form', 'A phone number on the page that changes with the ad source', 'The ad, campaign and page saved on every form inquiry, with consent to call and text'], '/try/visit', 'Try one whole visit'),
          part('Sales', 'Intake and agreements', ['A lead board with eight stages, from new lead to submitted or closed', 'An agreement board with five stages, up to the first cleared payment', 'Call lists, including new leads to call within five minutes', 'Reasons recorded for every person who does not become a client'], '/journey/intake', 'Follow the intake team'),
          part('Client care', 'Programs, debts and court dates', ['Records for programs, debts, program payments and client documents, all linked to the client' + ENT, 'A program board with ten stages and a debt board with nine', 'Answer deadlines, court dates and case details on each debt', 'Creditor pages with their negotiation rules', 'A client service board for requests, letters and cancellations'], '/journey/legal', 'Follow the legal team'),
          part('Your team', 'Screens and ready-made words', ['Nine record page layouts that show each team what it needs next', '27 saved lists, such as court cases by answer deadline and payment problems', '15 email templates and 14 short replies, from a missed call to a completed program', 'A quote template and an invoice layout in the firm\'s brand'], '/showcase', 'See the screens'),
          part('Management', 'Automation and reporting', ['Nine automations: new form inquiry, new chat, follow-up calls, welcome and check-ins, disputes, returned payments, pauses, cancellations and graduation', 'An intake dashboard with 13 reports, from ad source to first payment', 'A client dashboard with 10 reports on payments, debts, settlements and cancellations'], '/journey/management', 'See it as a managing partner'),
          part('AI', 'Your AI app and HubSpot\'s agents', ['The AI app of your choice, connected to HubSpot, for account reviews, imports, weekly reports and page drafts', 'Breeze Assistant for summaries before a call and notes after it', 'Agents for one job each: answer a late chat, fill in a field, prepare a call', 'Your attorneys decide what AI may read, and a person approves what it does'], '/ai', 'See the AI app and the agents at work')) +
        prose('<p>Behind these parts are about 180 fields made for debt-defense work, so your team does not have to invent them.</p><h2>What you can do with it</h2>') +
        table(['You want to', 'How the configuration helps', 'See it working'], [
          ['Put your budget where clients come from', 'Follow an inquiry from its ad to the agreement and the first payment. Compare sources by clients, not by clicks.', '<a href="#/journey/management">Managing partner and marketing</a>'],
          ['Launch a campaign for one problem', 'Start from a finished page about lawsuits, garnishment, medical bills or collector calls. Change the words and connect the ad.', '<a href="#/try/campaigns">Campaign pages</a>'],
          ['Connect your ads', 'Google, Facebook, Instagram and LinkedIn ads bring people to your website or open their own form. Both kinds arrive in HubSpot with the ad on the record.', '<a href="#/media">Ads, social and messages</a> (simulated)'],
          ['Answer WhatsApp and Messenger as a team', 'Messages arrive in the inbox your team uses for website chats, beside what you already know about the person.', '<a href="#/media/inbox">WhatsApp and Messenger</a> (simulated)'],
          ['Call new people quickly', 'An inquiry becomes a lead and a call task by itself. The caller already sees the kind of problem and how much debt is involved.', '<a href="#/journey/intake">Intake team</a>'],
          ['Help people who write at night', 'The chat collects the situation and the contact details, and tells the person when you will call.', '<a href="#/try/thank-you">Thank-you chat</a>'],
          ['Keep every court date in view', 'One list shows open cases by answer deadline. The nearest deadline sits at the top of the client\'s page.', '<a href="#/journey/legal">Legal team</a>'],
          ['Prepare for a negotiation', 'Every debt, offer and creditor rule is on one screen, next to what the client has paid.', '<a href="#/journey/negotiator">Negotiator</a>'],
          ['Keep clients in the program', 'A returned payment creates follow-up work. A request to pause or cancel reaches the person who can help.', '<a href="#/journey/payment">A payment comes back</a>'],
          ['Know what to change this week', 'Ask your AI app to put ad costs beside signed agreements. It answers with reasons and a short list to approve.', '<a href="#/ai/morning">The Monday report</a> (simulated)'],
          ['Take small jobs off your team', 'HubSpot\'s agents summarize a client before a call, fill in fields and prepare the follow-up. People check and decide.', '<a href="#/ai/agents">HubSpot\'s own agents</a> (simulated)'],
          ['Answer a client in one call', 'Payments, debts, documents and past conversations are on one record.', '<a href="#/journey/service">Client service</a>']]) +
        prose('<h2>What changes when it becomes yours</h2><ul><li><b>Your brand and words.</b> Logo, colors, disclosures, page copy and templates.</li><li><b>Your rules.</b> The states you serve, the debt amount you accept, your fees, your stages and your teams.</li><li><b>Your connections.</b> Phone lines, payment provider, e-signature, ad accounts, social pages and WhatsApp. These are added with you.</li><li><b>Your rules for AI.</b> What your AI app and HubSpot\'s agents may read, and who approves their work.</li><li><b>Your clients.</b> Current clients and their debts, brought across.</li></ul>' +
          '<p>In the demo, the two inquiry automations are on. The other seven are built and switched off, because its clients are invented. We turn each one on with you, after your team has checked it.</p><h2>Where to go next</h2>') +
        grid(
          card('Try it', 'Use the website yourself', 'Six working prototypes. Fill in the form, talk to the chat, change the ad and watch what the firm learns.', '/try'),
          card('Follow it', 'Follow a person through HubSpot', 'Nine step-by-step journeys: three clients and the teams who look after them.', '/showcase'),
          card('Ask it', 'AI apps and agents', 'Five jobs we already do with an AI app, and four for HubSpot\'s own agents.', '/ai'),
          card('Decide', 'What we would build', 'The configuration fitted to ' + yours + ', in seven phases.', '/scope'),
          card('Know us', 'Why North Star', 'We already do this work for a US consumer debt-defense law firm.', '/track-record')) +
        prose('<h2>Who built it</h2><p>We are North Star Communications. Throughout 2026 we have run marketing, landing pages, ads and lead handling for a US consumer debt-defense law firm. We know the work from the inside: the answer deadline that cannot slip, the caller who wants a person, the attorney whose time belongs to cases and not to data entry.</p>' +
          '<p>Merrowfield Legal does not exist. Its clients, phone numbers and email addresses are invented. The website and the HubSpot account behind it are real, and they work.</p>'),
      next: [['/try/visit', 'Start with one whole visit'], ['/today', 'Think about your firm first']]
    },
    '/today': {
      eyebrow: 'Proposal · 01', title: 'Eight questions about your firm <em>today</em>',
      lede: 'You can answer these in five minutes, without us. Every "no" or "not sure" is a place where people who need you are getting lost.',
      body: table(['Ask yourself', 'Why it matters', 'See it working'], [
        ['Do you know which ad made the phone ring yesterday?', 'Calls are often the best leads. If they cannot be traced, the budget follows clicks instead of clients.', '<a href="#/try/phone">Phone number by ad</a>'],
        ['Does someone who was sued land on a page about being sued?', 'People look for their own situation. A general page about debt makes them do the work.', '<a href="#/try/campaigns">Campaign pages</a>'],
        ['Does your first call start with the facts?', 'If the form asks only for a name and number, the person has to tell a hard story from the beginning.', '<a href="#/try/visit">One whole visit</a>'],
        ['What happens to someone who writes at 11 PM?', 'Many people look for help at night. Without an answer, they keep looking.', '<a href="#/try/thank-you">Thank-you chat</a>'],
        ['How long does a new inquiry wait for a call?', 'The first firm to call, already knowing the story, has the advantage.', '<a href="#/journey/intake">Intake team</a>'],
        ['Where are answer deadlines kept?', 'If the answer is a spreadsheet or a person\'s memory, one sick day is a risk.', '<a href="#/journey/legal">Legal team</a>'],
        ['When a client\'s payment bounces, who finds out, and when?', 'A client who misses a payment is a client about to leave. A quick call can keep the program alive.', '<a href="#/journey/payment">A payment comes back</a>'],
        ['Can you name the ad that brought in your best clients this year?', 'The answer needs the ad, the call, the agreement and the first payment in one place.', '<a href="#/journey/management">Managing partner and marketing</a>']]) +
        prose('<p>None of this is unusual. It is what a firm looks like when the legal work has grown faster than the tools around it.</p>'),
      next: [['/why-hubspot', 'Why HubSpot']]
    },
    '/why-hubspot': {
      eyebrow: 'Proposal · 02', title: 'Why HubSpot fits a <em>debt-defense</em> firm',
      lede: 'Your work is a chain: ad, page, form or call, intake, agreement, first payment, debts, lawsuits, settlements, service. Most firms run each link in a different tool. HubSpot can hold the whole chain in one place.',
      body: grid(
        card('Website', 'Pages, forms and chat together', 'Pages by situation, a form that asks the right questions and a chat that knows when to speak. Every visit is tied to the person who later signs.'),
        card('Records', 'Shaped like your practice', 'A record for each client, each program, each debt, each payment and each document, all linked. A creditor has its own page with its negotiation rules.'),
        card('Automation', 'The follow-up does not depend on memory', 'A new inquiry becomes a lead and a call task by itself. Missed calls, returned payments and check-ins can work the same way.'),
        card('Service', 'Clients are looked after', 'Questions become requests with an owner and a status, next to the client\'s debts and payments.'),
        card('Reporting', 'See what produces clients', 'Inquiries by ad, agreements by stage, clients by status. Spend can follow the sources that bring clients, not clicks.'),
        card('One vendor', 'Less to maintain', 'One login for website, form, chat, client records and reports.'),
        card('AI', 'AI apps and agents can work with it', 'With everything in one place, the AI app of your choice can review the account, compare ads with clients and draft pages. HubSpot\'s own agents take on small daily jobs.', '/ai')) +
        prose('<h2>What to know before deciding</h2><ul><li>The full build uses HubSpot Enterprise, mainly for the custom records such as debts and program payments. A Professional setup is possible with fewer features. We mark the Enterprise items in the scope.</li>' +
          '<li>HubSpot lists debt collection and forgiveness among restricted uses for its own text messaging. We would confirm your eligibility with HubSpot before relying on it, or connect a texting tool.</li>' +
          '<li>Client money does not move through HubSpot. Your payment provider keeps doing that, and HubSpot keeps the record.</li>' +
          '<li>AI needs rules before it needs access. Most AI apps need their own paid plan, HubSpot\'s agents use HubSpot credits, and your attorneys decide which client information either may read.</li>' +
          '<li>Your attorney-advertising and state disclosures stay as your team sets them. We build them into every page and template.</li></ul>'),
      next: [['/scope', 'What we would build']]
    },
    '/scope': {
      eyebrow: 'Proposal · 03', title: 'What we would build',
      lede: 'The template configuration you see in the demo, moved to your HubSpot account and fitted to your team, in seven phases. Each phase ends with something your team can use.',
      body: table(['Phase', 'What you get', 'Who uses it'], [
        ['<b>1. Foundations</b>', 'Account setup, users and teams; records for debts, enrollments, program payments and client documents' + ENT + '; the stages every person passes through; import of current clients', 'Everyone'],
        ['<b>2. Website</b>', 'Your site on HubSpot in your brand: the ordinary pages, campaign pages with their neighbors, one original for each problem, the three-step form, the thank-you page', 'Future clients, marketing'],
        ['<b>3. Capture</b>', 'A phone number for each ad source, the page chat and the thank-you chat with office hours, consent to call and text, the source saved on every inquiry, WhatsApp and Messenger in the same inbox', 'Future clients, intake'],
        ['<b>4. Intake and agreements</b>', 'New inquiry automation, call lists, follow-up calls, qualification at your own threshold, agreement tracking through to the first payment', 'Intake team'],
        ['<b>5. Program, legal and service</b>', 'Debt and lawsuit tracking with answer deadlines, negotiation lists, creditor pages with their rules, returned-payment follow-up, client requests, check-in calls', 'Negotiators, legal, client service'],
        ['<b>6. Reporting and growth</b>', 'Dashboards for intake, clients and marketing; Google, Meta and LinkedIn ads connected, with their own forms; results sent back to the ad platforms; posts and comments in one place; a testing routine for ads and pages', 'Managing partner, marketing'],
        ['<b>7. AI apps and agents</b>', 'Written rules for what AI may read and do; the AI app of your choice connected to HubSpot, with changes set to ask first; two or three agents tested with your team, with monthly limits; training for the people who use them', 'Managing partner, attorneys, every team']]) +
        prose('<h2>Working in the demo today, and what we would add</h2><ul><li><b>Working now:</b> the 57-page website, the form, both chats, phone numbers by source, the two automations that turn a form or a chat into a lead and a call task, all records and stages, saved lists and dashboards.</li>' +
          '<li><b>Built, switched off:</b> seven more automations for follow-up calls, welcome and check-in calls, disputes, returned payments, pauses, cancellations and graduation. They stay off in the demo, because its clients are invented.</li>' +
          '<li><b>Added with you:</b> real phone lines, your payment provider, e-signature, your ad accounts, social pages and WhatsApp number, and the people who answer. The <a href="#/media">simulations</a> show how these will work. Your AI app and HubSpot\'s agents are connected here too, and <a href="#/ai">six journeys</a> show what they do. A client portal, where clients see their own debts and payments, can follow later.</li></ul>' +
          '<p>We work in short cycles: build, put it in front of real people, measure, keep what works. You see each piece in the account as it is built.</p>'),
      next: [['/next-steps', 'Next steps'], ['/showcase', 'See it in HubSpot']]
    },
    '/next-steps': {
      eyebrow: 'Proposal · 04', title: 'Next steps', lede: 'A short path from this page to a system your team uses.',
      body: table(null, [
        ['<b>1. Walkthrough</b>', 'A 45-minute call. We walk the demo with your intake lead, an attorney and whoever owns marketing. You tell us where it does not match how you work.'],
        ['<b>2. Scope and price</b>', 'We confirm the phases, the HubSpot edition and the seats you need, and send a fixed price for each phase.'],
        ['<b>3. Phase 1 starts</b>', 'Foundations in your account, with your current clients imported. Much of the demo setup moves over as it is.']]) +
        prose('<p>Questions we will ask on the call: how people reach you today, who answers after hours, how answer deadlines are tracked now, what your payment provider can share, which client information your attorneys would let an AI assistant read, and how many new clients a month would make next year a good one.</p><div class="xl-next"><a class="xl-primary" href="' + D.book.url + '" target="_blank" rel="noopener" title="' + D.book.note + '">' + D.book.label + '</a></div>'),
      next: [['/about', 'About North Star'], ['/try', 'Try the website']]
    },
    '/try': {
      eyebrow: 'Try the website', title: 'Do not take our word for it. <em>Use it.</em>',
      lede: 'These are working copies of the demo website. You can scroll, type, send the form and answer the chat. A panel beside each one says, in plain words, what is happening and what the firm learns.',
      body: grid(
        card('1', 'One whole visit', 'From the ad to the first call, in two minutes. Start here.', '/try/visit'),
        card('2', 'The phone number changes with the ad', 'So you know which ad made the phone ring.', '/try/phone'),
        card('3', 'Form and chat work together', 'The chat helps people who hesitate and leaves the others alone.', '/try/form-chat'),
        card('4', 'A chat after the form', 'It repeats the answers, fixes mistakes and says when you will call.', '/try/thank-you'),
        card('5', 'Every campaign has its own small website', 'One landing page, surrounded by its neighbors.', '/try/campaigns'),
        card('6', 'Many pages for ads, one for Google', 'Test as many pages as you like without hurting your place in search.', '/try/originals')) +
        prose('<h2>Three words worth knowing</h2><ul><li><b>Landing page:</b> the page someone sees after clicking an ad.</li><li><b>Lead:</b> a person who has contacted you and is not a client yet.</li><li><b>Record:</b> everything HubSpot knows about one person, on one screen.</li></ul><p>Nothing you type in the prototypes is sent anywhere. The person who plays the visitor, Jordan Ellis, is invented.</p>'),
      next: [['/try/visit', 'Start with one whole visit']]
    },
    '/showcase': {
      eyebrow: 'Follow a person through HubSpot', title: 'What happens <em>after</em> the website',
      lede: 'The prototypes end when an inquiry reaches HubSpot. These journeys pick it up from there. Each one follows a person or a team step by step: a short explanation and a picture of the real screen.',
      body: prose('<p>The account belongs to Merrowfield Legal, an invented firm. We filled it with invented people at every stage, from a first inquiry to a finished program, so you can see how a working account looks. Select any picture to enlarge it.</p><h2>Clients</h2>') + grid(
        card('Client', 'Sued over a debt', 'From a Google ad to a court date nobody can miss.', '/journey/sued'),
        card('Client', 'Collectors calling', 'From a chat to a program that is almost half done.', '/journey/collectors'),
        card('Client', 'A payment comes back', 'What the firm does before the client gives up.', '/journey/payment')) + prose('<h2>The firm</h2>') + grid(
        card('Team', 'Intake team', 'New leads, calls, qualification and agreements.', '/journey/intake'),
        card('Team', 'Legal team', 'Lawsuits, answer deadlines and court dates.', '/journey/legal'),
        card('Team', 'Negotiator', 'Debts, creditors and offers.', '/journey/negotiator'),
        card('Team', 'Client service', 'Requests, documents and clients who want to leave.', '/journey/service'),
        card('Team', 'Managing partner and marketing', 'Dashboards, automation and pages.', '/journey/management')) + prose('<h2>End to end</h2>') + grid(
        card('Overview', 'Every status, in order', 'All 23 stages, from a new lead to a finished program, in one view.', '/statuses'),
        card('Overview', 'How the money moves', 'The plan, the monthly payments and what is saved for settlements.', '/journey/money')),
      next: [['/journey/sued', 'Start with the first journey']]
    },
    '/about': {
      eyebrow: 'North Star Communications', title: 'We close the gap between what an organization is and <em>how it communicates</em>',
      lede: 'North Star Communications is a communications and revenue-development agency, founded in 2019. We work with organizations at the moments when communications become consequential.',
      body: prose('<h2>What we do</h2>') + grid(
        card('Service', 'Brand Works', 'Develop and refresh the brand to stay relevant and visible.'), card('Service', 'Community Connect', 'Socialize the brand and values in the spaces audiences already gather.'),
        card('Service', 'Attention Grab', 'Get eyeballs on what matters and build clout.'), card('Service', 'RevDev', 'Develop and sustain healthy revenue streams. This proposal is RevDev work.'), card('Service', 'IRL', 'Get people into the room where it happens.')) +
        prose('<h2>How we work</h2><p>Four tracks run in parallel through every engagement: Discovery, Delivery, Validation and Integration. We treat assumptions about a market as hypotheses, build from reusable parts so testing is affordable, and call nothing a winner until the evidence clears a bar.</p><h2>What we value</h2><ul>' +
          '<li><b>Human First.</b> Technology is a tool that brings people closer together, not a substitute for real relationship. For a debt-defense firm, that means a frightened caller reaches a person quickly.</li><li><b>Zero Distance.</b> The best communications disappear: no friction, no noise, value flowing in both directions.</li><li><b>Sustainable Growth.</b> Growth that matches capacity, compounds over time and feeds itself.</li><li><b>Resilient Outcomes.</b> Work designed to hold up when markets shift and plans change.</li></ul>' +
          '<h2>HubSpot</h2><p>We have implemented HubSpot directly on client accounts for years. In December 2026 we began joining the HubSpot Solutions Partner Program.</p><p><a href="https://nsc.agency" target="_blank" rel="noopener">nsc.agency</a></p>'),
      next: [['/lead', 'Who leads the work'], ['/track-record', 'Debt-defense track record']]
    },
    '/lead': {
      eyebrow: 'North Star Communications', title: 'Miloš Milosavljević',
      photo: { name: 'milos', alt: 'Portrait of Miloš Milosavljević' },
      link: { url: 'https://www.linkedin.com/in/milosmilosavljevic/', label: 'Miloš on LinkedIn', note: '(opens in a new tab)' },
      lede: 'Owner of North Star Communications, and the person who leads the demo build. Product and marketing operations background, with a focus on systems that shorten the distance between a business and the people it serves.',
      body: prose('<h2>HubSpot credentials</h2><p>Miloš leads the HubSpot work on client accounts, and the demo in this proposal. Miloš earned nine HubSpot Academy certifications between 2016 and 2020, across marketing, sales and websites.</p>') + table(['HubSpot Academy certification', 'Area', 'Earned'], [
        ['HubSpot Marketing Software', 'Marketing', '2020'], ['Email Marketing', 'Marketing', '2020'], ['HubSpot CMS for Marketers', 'Website', '2020'],
        ['HubSpot Sales Software', 'Sales', '2020'], ['Frictionless Sales', 'Sales', '2020'], ['Inbound Sales', 'Sales', '2019'],
        ['Inbound Marketing', 'Marketing', '2019'], ['Inbound', 'Method', '2019'], ['Content Marketing', 'Marketing', '2016']
      ]) + prose('<p>HubSpot Solutions Partner Program: application in progress, December 2026.</p>'),
      next: [['/track-record', 'Debt-defense track record']]
    },
    '/track-record': {
      eyebrow: 'North Star Communications', title: 'We already do this work for a US consumer <em>debt-defense</em> law firm',
      lede: 'Throughout 2026 we have run marketing and lead handling for a US consumer debt-defense law firm. We keep its name private, and we would keep yours private too.',
      body: grid(
        card('Discovery', 'Seven situations', 'We mapped the market into distinct situations, each with its own language and urgency, and tested which ones produced clients.'),
        card('Landing pages', 'A cluster of pages by situation', 'More than 28 landing-page variants built from shared parts, plus a small website of service pages with its own menu.'),
        card('Ads', 'Google, Meta and Nextdoor', 'More than 36 ad-copy variations, weekly search-term reviews and a phone number for each ad group.'),
        card('Conversion', 'Chat and testing', 'A chat on the landing pages, a follow-up chat on the thank-you page, and tests that are read only after enough people have seen them.'),
        card('Organic', 'Four platforms, every week', 'A posting program across Facebook, Instagram, LinkedIn and Nextdoor, with tracked links.'),
        card('Operations', 'CRM, reporting and a shared hub', 'A map of their CRM, a daily performance report, and a marketing hub where the firm reviews and approves every asset.'),
        card('AI', 'AI in daily use', 'Search-term reviews, reporting, page drafts and the move from old dashboards to HubSpot stages, each approved by a person.', '/ai')) +
        prose('<p>What carries over to ' + yours + ': the situations, the page structure, the testing discipline and the rules we keep for legal advertising copy. We help and pursue. We never promise outcomes.</p>'),
      next: [['/next-steps', 'Next steps'], ['/try', 'Try the website']]
    }
  };

  var C = 'Follow a person · Client', T = 'Follow a person · The firm', TAYLOR = 'HubSpot › Contacts › Taylor Dawson';
  D.journeys = {
    '/journey/sued': {
      eyebrow: C, title: 'Sued over a debt', lede: 'Worried about court first, then handed the papers. This is the most urgent kind of client: a deadline is running and somebody has to watch it.',
      persona: { initials: 'TD', name: 'Taylor Dawson, New York (invented)', about: 'Owes about $17,000 on two accounts. In month ten of the program, a collection agency files a lawsuit over one of them.', goal: 'Wants to know that someone is watching the deadline and will stand next to them.' },
      steps: [
        { title: 'Taylor finds a page about this exact problem', text: 'Taylor is behind on two debts and afraid of being sued. A Google search leads to an ad about debt lawsuits, and the ad leads to a page about nothing else. The phone number on it belongs to that ad.', ad: { label: 'Sponsored · sample ad', url: 'merrowfield.demo/debt-lawsuit-respond-on-time', headline: 'Sued by a Creditor? | You Have a Deadline', desc: 'Our attorneys can help you respond in time. Free review of your case. Attorney Advertising.' }, go: ['/try/visit', 'Try this visit yourself'] },
        { title: 'The form becomes a lead within moments', text: 'HubSpot creates the lead and a task to call within five minutes. The list shows how each person reached out, so the caller knows what to expect.', where: 'HubSpot › Leads › New leads', shot: 'leads-now' },
        { title: 'One screen tells the whole story', text: 'Ten months later, everything about Taylor is still on one record. The nearest answer deadline and court date sit at the top, because right now nothing matters more.', where: TAYLOR, shot: 'contact-taylor' },
        { title: 'The agreement, the budget and the plan', text: 'The deal shows how Taylor became a client: agreement signed, plan agreed, first payment cleared. The budget taken on the call is here too.', where: 'HubSpot › Deals › Taylor Dawson · Program', shot: 'deal-taylor' },
        { title: 'Each debt has its own path', text: 'One of Taylor\'s debts is being disputed. The other is in a lawsuit. They move separately, and the record shows both, together with every monthly payment.', where: TAYLOR + ' › Debts and program', shot: 'contact-taylor-debts' },
        { title: 'The lawsuit carries its deadline', text: 'Served on December 11, 2026. Answer due January 10, 2027. Court date March 2, 2027. The case number and the court are on the same page, linked to Taylor and to the creditor.', where: 'HubSpot › Debts › the debt in the lawsuit', shot: 'debt-legal' },
        { title: 'The program knows Taylor is in court', text: 'The enrollment has moved to the stage "Court" and its status asks for a call. A client with a court date hears from the firm before they have to ask.', where: 'HubSpot › Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' }],
      next: [['/journey/legal', 'See it from the legal team\'s side'], ['/journey/collectors', 'Next client: collectors calling']]
    },
    '/journey/collectors': {
      eyebrow: C, title: 'Collectors calling', lede: 'Not sued, but the phone does not stop ringing. This person wants answers and is not ready to talk to anyone.',
      persona: { initials: 'EP', name: 'Elena Prescott, Ohio (invented)', about: 'Two debts, $8,000 in all. Found the firm through Bing and used the chat.', goal: 'Wants the pressure to ease and wants to understand the options first.' },
      steps: [
        { title: 'A page about the calls, and a chat that offers help', text: 'The campaign "Stop the calls" has its own small website. Elena reads, scrolls, and a chat opens with one easy question. No phone call needed.', go: ['/try/form-chat', 'Try the chat yourself'] },
        { title: 'A chat counts as much as a form', text: 'The answers are saved on the contact, and HubSpot creates the same lead and the same call task as it does for a form.', where: 'HubSpot › Leads › Intake board', shot: 'board-leads' },
        { title: 'Eleven payments later', text: 'Elena is a client now. At a glance: next payment, payments cleared so far, two debts in the program, and the amount saved for settlements.', where: 'HubSpot › Contacts › Elena Prescott', shot: 'contact-elena' },
        { title: 'Every step is on the timeline', text: 'Elena asked to move the payment date to the 15th. The request, the answer and every earlier step are listed in order, so nobody has to ask twice.', where: 'HubSpot › Contacts › Elena Prescott › Activities', shot: 'contact-elena-activity' },
        { title: 'Where this is going', text: 'This is another client who has finished. All three debts are settled, and the program status is "Graduated".', where: 'HubSpot › Contacts › Felix Whitlock (invented)', shot: 'contact-whitlock' }],
      next: [['/journey/payment', 'Next client: a payment comes back']]
    },
    '/journey/payment': {
      eyebrow: C, title: 'A payment comes back', lede: 'Programs rarely end with an argument. They end with a missed payment and a silence. This is how the silence is avoided.',
      persona: { initials: 'FI', name: 'Felix Ibarra, Texas (invented)', about: 'Three debts, $39,000 in all, 48 monthly payments. Nine have cleared. The December payment came back.', goal: 'Wants to stay in the program and is embarrassed to call.' },
      steps: [
        { title: 'The returned payment is recorded with its reason', text: 'The bank returned the payment for insufficient funds on December 6, with a second try planned for December 11. In a live setup, your payment provider would send this in each day.', where: 'HubSpot › Program payments › Returned payments', shot: 'returned' },
        { title: 'Felix moves to the stage "Payment"', text: 'His record says what happened and what is needed: a call. Whoever opens it sees the nine good payments too, which makes for a kinder conversation.', where: 'HubSpot › Contacts › Felix Ibarra', shot: 'contact-felix-i' },
        { title: 'The team works from one short list', text: 'Every client with a returned payment, the reason, how many in a row, and the next payment date. When the payment problem is solved, the client leaves the list.', where: 'HubSpot › Enrollments › Payment problems', shot: 'payment-problems' },
        { title: 'The reminders can run by themselves', text: 'An automation for returned payments is built and switched off in the demo. Switched on, it would assign the call and follow up until someone has spoken to the client.', where: 'HubSpot › Automation › Workflows', shot: 'workflows' }],
      next: [['/journey/service', 'See client service'], ['/journey/money', 'How the money moves']]
    },
    '/journey/intake': {
      eyebrow: T, title: 'Intake team', lede: 'Intake turns a frightened stranger into a client. Speed matters here more than anywhere else.',
      persona: { initials: 'IN', name: 'Intake specialist', about: 'Calls new leads, checks whether the firm can help and sends the agreement.', goal: 'Call every new lead within minutes and spend no time on data entry.' },
      steps: [
        { title: 'One list of people to call now', text: 'New leads from the form, the chat and the phone in one place. "Chatbot Assisted" means the person also used the chat.', where: 'HubSpot › Leads › New leads', shot: 'leads-now' },
        { title: 'The task creates itself', text: 'When a form arrives, HubSpot creates the lead, marks the person as a lead and adds the task "Call new inquiry now". In the demo the task has no owner. In your account it would go to whoever is on duty.', where: 'HubSpot › Automation › New inquiry', shot: 'workflow-new' },
        { title: 'A board that shows the real state of intake', text: 'New, calling, reached, qualified, submitted. In the demo, qualified means $6,000 or more of debt in a state the firm serves. You set your own line.', where: 'HubSpot › Leads › Intake board', shot: 'board-leads' },
        { title: 'From agreement to first payment', text: 'Once an agreement goes out, the person moves to a second board: sent, signed, enrolled, first payment cleared. Overdue ones are marked, so nobody waits in silence.', where: 'HubSpot › Deals', shot: 'board-deals' },
        { title: 'The numbers behind the day', text: 'Inquiries by form, chat and phone, by ad source and by number of call attempts.', where: 'HubSpot › Dashboards › Intake', shot: 'dash-intake' }],
      next: [['/journey/legal', 'Next: the legal team']]
    },
    '/journey/legal': {
      eyebrow: T, title: 'Legal team', lede: 'An attorney\'s time is the most valuable thing the firm has. The setup brings them the cases that need them, with the deadline in front.',
      persona: { initials: 'LT', name: 'Attorney and paralegal', about: 'Handle the lawsuits against clients in the program.', goal: 'Never miss an answer deadline, and see every case in one place.' },
      steps: [
        { title: 'Every court case, sorted by deadline', text: 'Six cases in the order of their answer deadlines, with the case number, the court and the kind of problem: summons, judgment or garnishment.', where: 'HubSpot › Debts › Court cases by answer deadline', shot: 'list-court' },
        { title: 'The case on one page', text: 'Dates, court, case number, balance, the original creditor and the current one. Opening the client takes one click.', where: 'HubSpot › Debts › the debt in the lawsuit', shot: 'debt-legal' },
        { title: 'The client\'s page changes with the case', text: 'As soon as a client has a debt in a lawsuit, a "Court deadline" card appears at the top of their record. Everyone who picks up the phone sees it.', where: TAYLOR, shot: 'contact-taylor' },
        { title: 'The papers are attached to the person', text: 'Agreements, notices and letters are records of their own with a type and a status, linked to the client.', where: 'HubSpot › Client documents', shot: 'documents' }],
      next: [['/journey/negotiator', 'Next: the negotiator']]
    },
    '/journey/negotiator': {
      eyebrow: T, title: 'Negotiator', lede: 'Negotiators work account by account. They need every debt, every creditor\'s rules and every offer in one place.',
      persona: { initials: 'NG', name: 'Negotiator', about: 'Works clients\' debts with creditors and debt buyers.', goal: 'Know which accounts to work on today and what the other side usually accepts.' },
      steps: [
        { title: 'Every debt on one board', text: 'From enrollment through dispute, collections and lawsuit to negotiation and settlement. 58 sample debts, each on its own path.', where: 'HubSpot › Debts › Debt resolution', shot: 'board-debts' },
        { title: 'The ones being negotiated now', text: '17 debts with the balance, the current offer and the date the first settlement payment would fall due.', where: 'HubSpot › Debts › Debts in negotiation', shot: 'list-negotiation' },
        { title: 'The creditor has a page too', text: 'How to reach them, their hours, the lowest settlement they usually take, the longest payment term, and every client debt they hold. That knowledge stays with the firm when a negotiator leaves.', where: 'HubSpot › Companies › Cedar Recovery Group (sample)', shot: 'creditor' },
        { title: 'The client\'s savings decide the timing', text: 'The client record shows how much has been saved for settlements, so an offer is made when it can be paid.', where: 'HubSpot › Contacts › Elena Prescott', shot: 'contact-elena' }],
      next: [['/journey/service', 'Next: client service']]
    },
    '/journey/service': {
      eyebrow: T, title: 'Client service', lede: 'A program runs for years. Clients who feel looked after are more likely to stay in it.',
      persona: { initials: 'CS', name: 'Client service specialist', about: 'Answers clients\' questions about payments, documents and letters they receive.', goal: 'Answer every client quickly, with the whole case in view.' },
      steps: [
        { title: 'Every question has a status', text: 'Payment date changes, document help, a letter that arrived. 15 open requests, and each one says who it is waiting for: the firm, the client or the creditor.', where: 'HubSpot › Tickets › Open client requests', shot: 'tickets' },
        { title: 'The request is next to the case', text: 'On the client\'s program page, the open request sits beside the debts, the payments and the documents. The answer can be right the first time.', where: 'HubSpot › Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' },
        { title: 'A client who wants to leave gets a call', text: 'This client asked to cancel. The status asks for a retention call, and the record shows what has already been achieved.', where: 'HubSpot › Contacts › Taylor Castillo (invented)', shot: 'contact-castillo' },
        { title: 'The whole client base by stage', text: 'Onboarding, processing, payment, legal, court, retention. A glance shows where attention is needed today.', where: 'HubSpot › Enrollments › Client program', shot: 'board-program' }],
      next: [['/journey/money', 'How the money moves']]
    },
    '/journey/money': {
      eyebrow: 'Follow a person · End to end', title: 'How the money moves', lede: 'Client money never passes through HubSpot. Your payment provider moves it. HubSpot keeps the record, so anyone at the firm can answer a question about it.',
      persona: { initials: 'TD', name: 'Taylor Dawson, New York (invented)', about: '$17,000 enrolled, $300 a month, ten of 24 payments cleared.', goal: 'Wants to know what is paid each month and what it is for.' },
      steps: [
        { title: 'The plan is agreed before anything is charged', text: 'Income, expenses and what is left over, then a monthly amount that fits. The plan is on the deal, beside the signed agreement.', where: 'HubSpot › Deals › Taylor Dawson · Program', shot: 'deal-taylor' },
        { title: 'Every payment is a line of its own', text: 'Each monthly payment has a due date, an amount and a result: cleared or returned.', where: TAYLOR + ' › Debts and program', shot: 'contact-taylor-debts' },
        { title: 'One place shows where the program stands', text: 'The agreed fee, the fee paid so far, the payments cleared and the funds saved for settlements.', where: 'HubSpot › Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' },
        { title: 'Offers are compared with the balance', text: 'The negotiator sees what is owed, what is offered and when the first settlement payment would be due.', where: 'HubSpot › Debts › Debts in negotiation', shot: 'list-negotiation' },
        { title: 'Returned payments stand out', text: 'Six in the demo, with the bank\'s reason and the date of the next try.', where: 'HubSpot › Program payments › Returned payments', shot: 'returned' }],
      next: [['/journey/management', 'Next: managing partner and marketing']]
    },
    '/journey/management': {
      eyebrow: T, title: 'Managing partner and marketing', lede: 'The view from above: what produces clients, what the automation is doing and where clients are getting stuck.',
      persona: { initials: 'MP', name: 'Managing partner and marketing lead', about: 'Decide where to spend, what to change on the site and how the teams are doing.', goal: 'Spend on what brings clients, and see problems before clients do.' },
      steps: [
        { title: 'Which ads and channels bring people in', text: 'In the demo: 32 inquiries by form, 22 by phone and 19 by chat. Google leads with 26, then Bing with 15 and Meta with 12. The page and the phone numbers collect this without anyone typing it.', where: 'HubSpot › Dashboards › Intake', shot: 'dash-intake' },
        { title: 'Which inquiries became clients', text: 'The deal is won when the first payment clears. That is the result worth sending back to Google and Meta, so their ads look for more people like this one.', where: 'HubSpot › Deals', shot: 'board-deals' },
        { title: 'How clients are doing', text: 'Clients by stage, reasons for leaving, debt by stage and clients by state.', where: 'HubSpot › Dashboards › Clients', shot: 'dash-clients' },
        { title: 'The automation in plain view', text: 'Every automation in one list, with its status. Each one can be opened and read step by step.', where: 'HubSpot › Automation › Workflows', shot: 'workflows' },
        { title: 'A website marketing can change', text: 'New campaign pages are built from the same blocks as the others, and each one names its original for Google.', go: ['/try/campaigns', 'Explore the campaign pages'] }],
      next: [['/scope', 'What we would build'], ['/next-steps', 'Next steps']]
    }
  };

  function st(name, count, means, next, end) { return { name: name, count: count, means: means, next: next, end: end }; }
  D.tours = {
    '/statuses': {
      eyebrow: 'Follow a person · End to end', title: 'Every status, <em>in order</em>',
      lede: 'A person passes through three stretches: as a lead with intake, as a deal from the agreement to the first payment, and as a client in the program. Select any stage to see what it means and what comes next.',
      labels: { stage: 'stage', means: 'What it means', next: 'What happens next', owner: 'Who has it', count: 'In the demo', example: 'See it on this screen:', prev: '← Previous', nextStage: 'Next stage →', bar: 'Every stage, in order', key: 'Dashed stages are ways out. The number under each name is how many invented records sit there in the demo account.' },
      bands: [
        { label: 'Lead', object: 'Intake', unit: 'lead', units: 'leads', shot: 'board-leads', where: 'HubSpot › Leads › Intake board', stages: [
          st('New lead', 8, 'A form, chat or call came in. Nobody has spoken to the person yet.', 'Intake calls within five minutes.'),
          st('Calling', 7, 'Intake is trying to reach the person.', 'Five to seven attempts over about two days.'),
          st('Reached', 4, 'Intake has spoken to the person.', 'Check the debt amount and the state.'),
          st('Qualified', 4, 'The firm can help: $6,000 or more of debt, in a state it serves. You set your own line.', 'Collect the details and agree on a plan.'),
          st('Submitted', 35, 'A file is created and handed over to the next board.', 'The agreement goes out.'),
          st('Not qualified', 5, 'Reached, but the firm cannot help. The reason is recorded.', 'The reasons show which ads attract the wrong people.', 1),
          st('Dead lead', 6, 'Every call attempt was used and nobody answered.', 'The person can be contacted again later, if they agreed to it.', 1),
          st('Lost', 4, 'The firm could help, but the person declined or went silent for 14 days.', 'The reason is kept for the next conversation.', 1)] },
        { label: 'Deal', object: 'Agreement to first payment', unit: 'deal', units: 'deals', shot: 'board-deals', where: 'HubSpot › Deals', stages: [
          st('Agreement sent', 4, 'The service agreement is out for signature.', 'A reminder if it is not signed.'),
          st('Agreement signed', 3, 'The agreement came back signed.', 'The program is checked and approved.'),
          st('Enrolled', 9, 'The program is approved and the payments are scheduled.', 'Wait for the first payment.'),
          st('First payment cleared', 14, 'The first payment arrived. The person is a client.', 'This is the result to send back to the ad platforms.', 2),
          st('Did not enroll', 5, 'The agreement fell through or the person chose another way.', 'The reason is recorded.', 1)] },
        { label: 'Client', object: 'Client program', unit: 'program', units: 'programs', shot: 'board-program', where: 'HubSpot › Enrollments › Client program', stages: [
          st('Onboarding', 3, 'A new client, waiting for the first payment.', 'A welcome call.'),
          st('Processing', 2, 'Payments arrive and the debts are being worked on.', 'Check-in calls at regular times.'),
          st('Payment', 2, 'A payment came back.', 'A call, then a new payment date.'),
          st('Legal', 3, 'One of the debts is in a lawsuit.', 'The answer deadline is set and watched.'),
          st('Court', 3, 'One of the debts is in court.', 'The client gets a call before the court date.'),
          st('Retention', 1, 'The client asked to cancel.', 'A conversation about what has been achieved and what is possible.'),
          st('Paused', 1, 'Payments are paused for an agreed time.', 'The program continues on the agreed date.'),
          st('Graduated', 3, 'The debts in the program are resolved. The program is done.', 'A closing letter.', 2),
          st('Cancelled', 1, 'The program ended early.', 'The reason is on file.', 1),
          st('Returned', 2, 'The agreement was signed, then the file was sent back.', 'Intake looks at it again.', 1)] }],
      next: [['/journey/sued', 'Follow Taylor through these stages']]
    }
  };
})();
