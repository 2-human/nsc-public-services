/* Every word of "AI apps and agents": five conversations with an AI app beside a HubSpot screen, and four jobs for HubSpot's own
 * agents. Layout and logic are in media.js (kind "ai"). The work is modeled on real client work, told without names.
 * People, firms and numbers in the simulations are invented. What the pages claim about HubSpot and AI apps was checked in HubSpot's
 * help pages on 23 December 2026 (sources in tools/proposal/README.md).
 * A step: name, title, text, go (button), say [[who, words]], ask (a list to approve), view (blocks of the HubSpot screen).
 * {n} is the number of approved items, {m} the number left out, taken from the latest list. A third entry in a say line shows it
 * only when that item was approved. from: 1 means only items approved in step 1 (counted from 0) are listed. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {}, M = D.media;
  var UI = {
    safe: 'This is a simulation. No AI is running here, and nothing you press is sent anywhere. The people and numbers are invented.',
    needs: 'What it takes', rules: 'What stays with people', proof: 'How we have used this'
  };
  M.ai = {
    mark: 'Attorney to confirm', you: 'You', tool: 'Looked up', empty: 'The conversation starts when you press the button.', approve: 'Approve {n}', none: 'Approve nothing', choice: 'Your decision', choiceHint: 'Nothing happens without it',
    end: 'That is the whole job.', app: ['Your AI app', 'Simulated conversation'], hub: ['HubSpot', 'Simulated HubSpot screen']
  };
  var OLD = ['Your current system', 'Simulated screen'], BOTH = ['Side by side', 'Simulated screen'];
  function eyebrow(n) { return 'AI apps and agents · ' + n + ' of 6'; }
  var OUT = 'Left out';

  M.review = {
    route: '/ai/review', eyebrow: eyebrow(1), ui: UI,
    title: 'Review the whole account <em>before you change it</em>',
    lede: 'Ask the AI app of your choice what is missing in your HubSpot account. It reads the records, counts, and comes back with a short list. You choose what gets fixed.',
    steps: [
      { name: 'Connect', title: 'Start with what the AI may see', text: 'Your AI app signs in as one of your users and can see only what that user can see. For a review, we also keep changes switched to "ask first".', go: 'Ask for a review',
        view: [{ h: 'What this connection allows' }, { table: [['Read leads, deals, debts and requests', 'Yes'], ['Change records', 'Only after you approve'], ['Fields marked as sensitive', 'Closed'], ['Delete anything', 'Not possible']] }] },
      { name: 'Read', title: 'One question, the whole account', text: 'The AI app reads each part of the account and counts. You asked for no names, so the answer has none.', go: 'See the findings',
        say: [['you', 'Review our HubSpot account. Use counts only, no names. What is missing, and what should we fix first?'], ['tool', 'Leads, deals, debts, client requests'], ['tool', 'Fields, stages and lists'], ['ai', 'I read 73 leads, 35 deals, 58 debts and 15 open requests. Most of it is in good order. Four things need attention.']],
        view: [{ h: 'What was read' }, { tiles: [['Leads', '73'], ['Deals', '35'], ['Debts', '58'], ['Open requests', '15']] }, { note: 'Counting by hand means opening every list. Here it is one question.' }] },
      { name: 'Decide', title: 'You choose what gets fixed', text: 'Each finding comes with a suggested action. Untick anything you do not want, then approve the rest.',
        say: [['ai', 'The most urgent one is the second. A debt in a lawsuit without an answer deadline is a risk today. Shall I create these?']],
        ask: [['src', 'A task to ask 11 people how they found you', 'Their leads have no ad source.', 1], ['dl', 'An urgent task for the legal team', 'Two debts in a lawsuit have no answer deadline.', 1], ['list', 'A list of 7 leads without a call for two days', 'Intake can work through it today.', 1], ['dup', 'A task to tidy up 6 fields that ask the same thing', 'Useful, but not urgent. It can wait.', 0]] },
      { name: 'Done', title: 'Done, with a record of who asked', text: 'HubSpot writes each change into its audit log, with the user\'s name. We check that this works with the app you choose.',
        say: [['ai', 'Created: {n}. Left out: {m}. Ask me the same question next month and I will compare the two reviews.']],
        view: [{ h: 'Created in HubSpot' }, { table: [{ id: 'dl', c: ['Add the answer deadline to two debts', 'Legal team'], on: 'Task, today' }, { id: 'src', c: ['Ask 11 people how they found you', 'Intake'], on: 'Task, this week' }, { id: 'list', c: ['Leads without a call for two days', 'Intake'], on: 'List, 7 leads' }, { id: 'dup', c: ['Tidy up 6 fields that repeat a question', 'Administrator'], on: 'Task, next month' }], off: OUT }] }],
    proof: 'For a US trade association and media company, we used an AI app to review a HubSpot account with more than 200,000 contacts, in counts only. It covered contacts, email subscriptions, social posts and marketing emails, and the result was a dated report. One finding: 24 kinds of email subscription, several of them duplicates, and none based on what people want to read about.',
    how: [['Ask in plain words', 'No report to build first. You ask the question the way you would ask a colleague.'], ['Get counts and reasons', 'Each finding says how many records it concerns and why it matters.'], ['Approve the fix', 'Tasks and lists are created only when you say yes.']],
    why: 'Accounts get untidy slowly, and nobody has a free week to check them. A regular review finds the missing deadline or the forgotten lead while it can still be put right.',
    needs: ['An AI app that HubSpot can connect to, on a plan that allows it. For this job it must be able to make changes, not only read. We help you choose.', 'A HubSpot super admin who approves the connection and chooses what it may see.'],
    rules: 'The AI suggests. A person decides what is urgent, who does the work and whether a legal deadline is right. A date in a lawsuit is always entered or confirmed by your legal team.',
    next: [['/ai/move', 'Next: move from your current system']]
  };

  M.move = {
    route: '/ai/move', eyebrow: eyebrow(2), ui: UI,
    title: 'Move from your current system, <em>stage by stage</em>',
    lede: 'Your current system has its own statuses, abbreviations and reports. Your AI app reads them, matches them to HubSpot and shows you every doubt before a client is moved.',
    steps: [
      { name: 'Read', title: 'First, understand the old system', text: 'The AI app reads the list of statuses and the reports your team uses today. It needs the structure, not the client files.', go: 'Ask for the match',
        say: [['you', 'Here are the statuses and reports from our current system. List every step a client passes through.'], ['tool', '41 statuses, 12 reports'], ['ai', 'A client passes through 23 steps. The other 18 statuses are old names or duplicates, and no current client has them.']],
        bar: OLD, view: [{ h: 'Statuses and how many people have them' }, { table: [['AGMT OUT', '9 people'], ['DOCS BACK', '6 people'], ['PMT1 OK', '31 people'], ['NSF', '12 people'], ['LIT SERVED', '8 people'], ['HOLD 2', '14 people']] }, { note: 'Six of the 41 statuses.' }] },
      { name: 'Match', title: 'Approve the match, line by line', text: 'The AI app suggests a HubSpot stage for each status. One of them is not clear, so it is left for a person who knows.',
        say: [['ai', 'Five of these six are clear. "HOLD 2" is used in two ways: for paused payments and for missing papers. Someone who works with these clients should decide.']],
        ask: [['a', 'AGMT OUT becomes "Agreement sent"', '9 people', 1], ['b', 'DOCS BACK becomes "Agreement signed"', '6 people', 1], ['c', 'PMT1 OK becomes "First payment cleared"', '31 people', 1], ['d', 'NSF becomes "Payment"', '12 people whose payment came back', 1], ['e', 'LIT SERVED becomes "Legal"', '8 people with a lawsuit', 1], ['f', 'HOLD 2 becomes "Paused"', '14 people. Not clear, ask the team first.', 0]] },
      { name: 'Test', title: 'Ten records first', text: 'A small test shows mistakes while they are easy to fix. The AI app compares both systems and points at the difference.', go: 'Move the rest',
        say: [['ai', 'Lines approved: {n}. I moved ten test records and compared them. Everything matches except one phone number, which has a digit missing in the old system too.']],
        bar: BOTH, view: [{ h: 'Ten test records' }, { table: [['', 'Old system', 'HubSpot'], ['Clients', '10', '10'], ['Debts', '27', '27'], ['Total debt', '$187,400', '$187,400'], ['Phone numbers', '10', '9, one to check']], head: 1 }] },
      { name: 'Compare', title: 'Then everyone, and a second count', text: 'The full set goes in with HubSpot\'s import tool. The AI app counts both sides again and writes a list of exceptions for your team.',
        say: [['tool', 'Clients, debts and payments in both systems'], ['ai', 'All 412 clients and 1,036 debts arrived. Five need a person, and I made a list with the reason for each.']],
        view: [{ h: 'After the import' }, { tiles: [['Clients', '412 of 412'], ['Debts', '1,036 of 1,036'], ['To check', '5']] }, { table: [{ id: 'a', c: ['AGMT OUT', '9 people'], on: 'Agreement sent' }, { id: 'b', c: ['DOCS BACK', '6 people'], on: 'Agreement signed' }, { id: 'c', c: ['PMT1 OK', '31 people'], on: 'First payment cleared' }, { id: 'd', c: ['NSF', '12 people'], on: 'Payment' }, { id: 'e', c: ['LIT SERVED', '8 people'], on: 'Legal' }, { id: 'f', c: ['HOLD 2', '14 people'], on: 'Paused' }], off: 'Waiting for your team' }] }],
    proof: 'For a US consumer debt-defense law firm, an AI app read the reporting dashboards the firm works with, listed every stage a person passes through, and rebuilt them as lead, deal and service stages in a HubSpot test account. We read structure and totals for that, not client files.',
    how: [['Read the structure', 'Statuses, fields and reports, with the number of people in each.'], ['Match and question', 'Clear cases get a suggestion. Unclear ones become a question for your team.'], ['Test and compare', 'Ten records first, then all of them, and the totals must agree.']],
    why: 'Most of the fear in changing systems is about losing something. Counting both sides, twice, replaces that fear with a short list of exceptions.',
    needs: ['An export or a read-only login to your current system.', 'One person from each team who knows what the statuses mean in practice.'],
    rules: 'Your team decides what each status means. Your attorneys confirm every client with a lawsuit after the move, one by one, before the old system is switched off.',
    next: [['/ai/morning', 'Next: the Monday report']]
  };

  M.morning = {
    route: '/ai/morning', eyebrow: eyebrow(3), ui: UI,
    title: 'Monday morning: what happened, and <em>what to change</em>',
    lede: 'Ad costs live in one system and clients in another. Your AI app can read both, put them side by side and tell you what it would change this week.',
    steps: [
      { name: 'Ask', title: 'One question instead of three logins', text: 'The AI app is connected to HubSpot and to your ad account. It reads last week in both.', go: 'Ask about last week',
        bar: BOTH, view: [{ h: 'Connected to this conversation' }, { table: [['HubSpot', 'Inquiries, agreements, first payments'], ['Google Ads', 'Campaigns, costs, search words']] }] },
      { name: 'Compare', title: 'The answer is about clients, not clicks', text: 'The campaign with the dearer inquiries brought the cheaper agreements. Neither system shows that on its own.', go: 'Look at the search words',
        say: [['you', 'What happened last week, and what should we change?'], ['tool', 'Google Ads: costs and search words'], ['tool', 'HubSpot: inquiries and agreements'], ['ai', '"Respond in time" costs more for each inquiry, $99 against $76. It costs less for each signed agreement, $493 against $760. I would not cut it.']],
        bar: BOTH, view: [{ h: 'Last week' }, { table: [['Campaign', 'Spent', 'Inquiries', 'Agreements'], ['Respond in time', '$1,480', '15', '3'], ['Stop the calls', '$760', '10', '1']], head: 1 }, { note: 'One week is a small sample. The AI app says so too, and compares with the weeks before.' }] },
      { name: 'Decide', title: 'What people typed before they clicked', text: 'Some searches cost money and never bring a client. The AI app groups them. You decide which ones to block.',
        say: [['ai', 'People used 412 different searches. Two groups do not fit your firm, one is a question for you, and one deserves a page of its own.']],
        ask: [['loan', 'Block searches for consolidation loans', '14 clicks, $96, no inquiries', 1], ['card', 'Block searches for card customer service', '11 clicks, $58, no inquiries', 1], ['free', 'Block searches for free legal aid', '9 clicks, $71. Some of these people may be yours to help.', 0], ['page', 'Plan a page about answering a summons', '6 clicks, two inquiries, and no page about it yet', 1]] },
      { name: 'Hand over', title: 'The list goes to the person who runs the ads', text: 'Nothing changes in the ad account by itself. The tasks are in HubSpot with the reason beside them.',
        say: [['ai', 'Tasks created: {n}. Left out: {m}. Next Monday I can show you what these changes did.']],
        view: [{ h: 'Tasks for marketing' }, { table: [{ id: 'loan', c: ['Block searches for consolidation loans', '$96 last week'], on: 'Task' }, { id: 'card', c: ['Block searches for card customer service', '$58 last week'], on: 'Task' }, { id: 'free', c: ['Block searches for free legal aid', '$71 last week'], on: 'Task' }, { id: 'page', c: ['Plan a page about answering a summons', 'Two inquiries'], on: 'Task' }], off: OUT }] }],
    proof: 'For the same debt-defense law firm, an AI app went through 3,668 searches from its Google Ads account and sorted them by what the person wanted. It suggested new pages and ads for the groups that had none. It also drafted a daily report that puts ads, landing pages and social posts on one page, with "Needs action" at the top.',
    how: [['Two systems, one answer', 'Costs come from the ad account, clients from HubSpot.'], ['Reasons, not only numbers', 'Every suggestion says what it is based on, so you can disagree with it.'], ['Read only by default', 'The AI app looks at the ad account. A person makes the change.']],
    why: 'A weekly look at search words is one of the best habits in paid search, and one of the first to be skipped in a busy week. When the reading is done for you, the habit lasts.',
    needs: ['The HubSpot connection, and a second connection to your ad account.', 'Ad sources saved on every inquiry, which the website in this proposal already does.'],
    rules: 'Your marketing lead decides on budgets and blocked searches. An attorney approves the words of every new ad and page.',
    next: [['/ai/content', 'Next: from a question to a page']]
  };

  M.content = {
    route: '/ai/content', eyebrow: eyebrow(4), ui: UI,
    title: 'From a common question to a page <em>your attorney approves</em>',
    lede: 'Your AI app can find what people ask, write the pages and place them in HubSpot as drafts. An attorney reads them before anyone else does.',
    steps: [
      { name: 'Find', title: 'Which questions have no answer yet?', text: 'The AI app compares what people search for with the pages you already have.', go: 'Choose what to write',
        say: [['you', 'What do people ask about court papers, and which of our pages answers it?'], ['tool', 'Search questions about debt lawsuits'], ['tool', 'All 57 pages of the website'], ['ai', 'Your lawsuit page answers the first question well. The other four have no page yet.']],
        bar: BOTH, view: [{ h: 'Questions and pages' }, { table: [['What people ask', 'Your page'], ['I was sued over a debt. What now?', 'Debt lawsuits'], ['How do I answer a summons?', 'None'], ['What if I miss the deadline?', 'None'], ['Who is the company suing me?', 'None'], ['Can I still settle after I am sued?', 'None']], head: 1 }] },
      { name: 'Choose', title: 'You choose the subjects', text: 'One page for ads and a few articles that lead to it. Untick what you do not need.',
        say: [['ai', 'I suggest one landing page and three articles. Each article answers one question and links to the page.']],
        ask: [['lp', 'Landing page: How to answer a summons', 'For the ads, with your usual form', 1], ['a1', 'Article: What happens if you miss the deadline', '', 1], ['a2', 'Article: Who is the company suing you', '', 1], ['a3', 'Article: Settling after a lawsuit starts', 'Close to legal advice. It needs the most care.', 1]], min: 1 },
      { name: 'Draft', title: 'Drafts, with the open questions marked', text: 'We tell the AI app not to guess the law. Where a fact depends on the state, it leaves a marked note for the attorney.', go: 'Send to the attorney',
        say: [['tool', 'Your page design, tone and disclosures'], ['ai', 'Drafts in HubSpot: {n}. Nothing is public. I marked every sentence an attorney should confirm.']],
        view: [{ h: 'A draft in HubSpot' }, { doc: ['Draft', 'You have a deadline. Here is what it means.', 'Court papers usually come with a date. By that date, the court expects a written answer.', 'Attorney to confirm: how many days a person has in each state we serve.', 'An answer does not have to be long. It tells the court that you want to be heard.'] }] },
      { name: 'Review', title: 'The attorney decides what goes out', text: 'Now you are the attorney. Tick the drafts that are ready. The others stay drafts, with your comments.',
        say: [['ai', 'The marked notes are answered.'], ['ai', 'One exception: the article about settling still has an open question.', 'a3']],
        ask: [['lp', 'Landing page: How to answer a summons', 'All notes answered', 1], ['a1', 'Article: What happens if you miss the deadline', 'All notes answered', 1], ['a2', 'Article: Who is the company suing you', 'All notes answered', 1], ['a3', 'Article: Settling after a lawsuit starts', 'One note is still open', 0]], from: 1 },
      { name: 'Publish', title: 'A person presses publish', text: 'Approved pages go to marketing, who check them on a phone and publish them.',
        say: [['ai', 'Approved: {n}. The rest wait for you.']],
        view: [{ h: 'Pages about court papers' }, { table: [{ id: 'lp', c: ['How to answer a summons', 'Landing page'], on: 'Approved' }, { id: 'a1', c: ['What happens if you miss the deadline', 'Article'], on: 'Approved' }, { id: 'a2', c: ['Who is the company suing you', 'Article'], on: 'Approved' }, { id: 'a3', c: ['Settling after a lawsuit starts', 'Article'], on: 'Approved' }], off: 'Still a draft', from: 1 }] }],
    proof: 'For the trade association, an AI app wrote a landing page and six articles around one of its courses, and placed all seven in HubSpot as drafts, with topics and a sign-up form in place. For the law firm, we use the same routine for landing pages and ad copy, and the firm approves each piece before it is used.',
    how: [['Start from questions', 'The subject is something people ask, and something your firm does.'], ['Write inside your rules', 'Your tone, your disclosures and your page design, every time.'], ['Stop at the draft', 'Drafts wait in HubSpot. Publishing is a decision for a person.']],
    why: 'Good pages usually wait for a free afternoon that never comes. When the attorney starts from a finished draft with three marked questions, the afternoon becomes a short read.',
    needs: ['The website on HubSpot, as in this proposal.', 'A page of rules for your copy: disclosures, words you avoid and claims you never make. We write it with you.', 'An attorney who reviews. This step cannot be left out.'],
    rules: 'An attorney reads every page before it is public. AI can sound certain and be wrong, above all about dates and state law.',
    next: [['/ai/cleanup', 'Next: a clean contact list']]
  };

  M.cleanup = {
    route: '/ai/cleanup', eyebrow: eyebrow(5), ui: UI,
    title: 'Clean the contact list, with <em>a yes before every change</em>',
    lede: 'Old contacts, duplicates and vendors make every report a little wrong. Your AI app sorts them and explains why. Nothing is removed until a person agrees.',
    steps: [
      { name: 'Sort', title: 'Everyone gets a group', text: 'The AI app looks at each contact\'s history and puts it in one of five groups.', go: 'See the suggestions',
        say: [['you', 'Sort our contacts. Who is a client, who asked for help, and who should not be here?'], ['tool', 'Contacts, calls, forms and debts'], ['ai', 'I sorted 1,240 contacts into five groups.']],
        view: [{ h: 'All contacts' }, { tiles: [['Clients', '318'], ['Asked for help', '702'], ['Creditors and vendors', '96'], ['Likely duplicates', '64'], ['No way to reach them', '60']] }] },
      { name: 'Decide', title: 'A suggestion for each group', text: 'Read the reason, then approve or untick. The last one is off, because it could close a door for someone.',
        say: [['ai', 'I kept 12 old contacts out of the removal list, because each has an open court case. Please look at the last suggestion before you approve it.']],
        ask: [['v', 'Mark 96 creditors and vendors as "Not a client"', 'They stop counting as leads in your reports.', 1], ['d', 'List 64 likely duplicates', 'With the reason why each pair looks the same.', 1], ['r', 'List 60 contacts to remove', 'No phone, no email, no debt and no case.', 1], ['o', 'Close 140 leads older than a year', 'Some asked you to call again later. Check first.', 0]] },
      { name: 'Prepare', title: 'The AI prepares, a person removes', text: 'Through HubSpot\'s official connections, an AI app cannot delete anything in HubSpot. It makes the lists. Someone on your team opens them and decides.',
        say: [['ai', 'Done: {n}. Left out: {m}. Everything is ready for you to check.']],
        view: [{ h: 'Ready in HubSpot' }, { table: [{ id: 'v', c: ['Creditors and vendors', '96'], on: 'Marked' }, { id: 'd', c: ['Likely duplicates', '64'], on: 'List to merge' }, { id: 'r', c: ['Contacts to remove', '60'], on: 'List to review' }, { id: 'o', c: ['Leads older than a year', '140'], on: 'Closed' }], off: 'Unchanged' }, { note: 'HubSpot keeps deleted contacts for 90 days, so a mistake can be undone.' }] }],
    proof: 'We did this in our own HubSpot account in December 2026. An AI app read through the contacts and wrote down who to keep and why. We approved the list, some were removed, and the ones we were unsure about stayed.',
    how: [['Reasons beside every line', 'You can check a suggestion without opening the contact.'], ['Protect first', 'Anyone with a debt, a case or a payment is left out of the removal list.'], ['Small steps', 'Changes run in small groups, so a problem shows early.']],
    why: 'Reports are only as good as the list behind them. After a cleanup, "how many people asked us for help" has one answer.',
    needs: ['The HubSpot connection, with changes set to "ask first".', 'A rule from your firm about how long you keep contact details. Client files have their own rules, which your attorneys know.'],
    rules: 'Merging and deleting are done by a person. Anything that belongs to a client file is decided by an attorney.',
    next: [['/ai/agents', 'Next: HubSpot\'s own agents']]
  };

  M.agents = {
    route: '/ai/agents', eyebrow: eyebrow(6), ui: { safe: UI.safe, needs: UI.needs, rules: 'Where we would be careful', compare: 'Who does what' },
    title: 'HubSpot\'s own agents, <em>one job each</em>',
    lede: 'An AI app is good at large jobs you ask for. HubSpot\'s agents live inside HubSpot and do one small job again and again. Choose a job and watch it.',
    pickTitle: 'Which job?',
    pick: [['customer', 'Answer at 11 PM', 'Customer agent'], ['assistant', 'Prepare for a call', 'Breeze Assistant'], ['data', 'Fill in a field', 'Data agent'], ['custom', 'Follow up on a returned payment', 'An agent made for your firm']],
    paths: {
      customer: { win: ['Website chat', 'Customer agent · 11:04 PM'], who: 'Visitor', steps: [
        { name: 'Prepare', title: 'It may only use pages you choose', text: 'The customer agent answers from content you give it. You also decide when it must stop and pass the person on.', go: 'A visitor writes',
          view: [{ h: 'What you set' }, { table: [['Answers from', 'Your service pages and questions page'], ['Never does', 'Say what someone should do in their case'], ['Hands over', 'When asked, when unsure, and for anything about a deadline'], ['Before launch', 'Your team tests it with real questions']] }] },
        { name: 'Answer', title: 'A careful answer, not legal advice', text: 'The agent explains what the page says and is open about what it cannot do.', go: 'The visitor replies',
          say: [['you', 'I got court papers today. Do I have to go to court?'], ['tool', 'Page: Debt lawsuits'], ['ai', 'Court papers usually come with a deadline to answer, so keep them safe and note the date. What you should do is a question for an attorney. I am an automated assistant. Shall I arrange a call for tomorrow morning?']],
          view: [{ h: 'Seen by your team' }, { table: [['Answer based on', 'Debt lawsuits'], ['Topic', 'Court papers'], ['Status', 'Open']] }] },
        { name: 'Hand over', title: 'A deadline goes to a person', text: 'As soon as a date is mentioned, the conversation goes to intake. The first call of the day starts with the facts.',
          say: [['you', 'Yes please. Jordan Ellis, (212) 555-0147. The paper says January 10.'], ['ai', 'Thank you, Jordan. An intake specialist will call you after 9 AM. Please keep the papers near the phone.']],
          view: [{ h: 'Jordan Ellis' }, { task: 'Call Jordan Ellis at 9 AM. Sued. Confirm the answer date: January 10.' }, { table: [['Phone', '(212) 555-0147'], ['Conversation', 'On the record'], ['Assigned to', 'Intake']] }, { note: 'HubSpot charges credits for a question the agent resolves. This one went to a person.' }] }] },
      assistant: { win: ['Breeze Assistant', 'Inside HubSpot'], who: 'You', steps: [
        { name: 'Ask', title: 'Two minutes before a call', text: 'You are about to call Taylor Dawson, a client you have never spoken to.', go: 'Ask for a summary',
          view: [{ h: 'Taylor Dawson (invented)' }, { table: [['Program', '10 of 24 payments cleared'], ['Debts', '2, about $17,000'], ['Stage', 'Court']] }] },
        { name: 'Summary', title: 'Ten months in four sentences', text: 'The assistant reads the record and the conversations. The record stays beside it, so you can check.', go: 'After the call',
          say: [['you', 'Summarize Taylor Dawson before I call.'], ['tool', 'The record, debts and activities'], ['ai', 'Taylor has paid $300 a month for ten months. Of two debts, one is being disputed and the other is in a lawsuit. The papers were served on December 11, and the answer is due on January 10. The court date is March 2.']],
          view: [{ h: 'Check it here' }, { table: [['Served', 'December 11, 2026'], ['Answer due', 'January 10, 2027'], ['Court date', 'March 2, 2027']] }] },
        { name: 'Note', title: 'The note writes itself, you save it', text: 'After the call, you say what happened. The assistant turns it into a note. You read it and save it.',
          say: [['you', 'Write a note: Taylor will email the court papers today and wants a call the week before the court date.'], ['ai', 'Here is the note, with a follow-up on February 23. Save it to the record?']],
          view: [{ h: 'Draft note' }, { doc: ['Not saved yet', 'Call with Taylor Dawson', 'Taylor will email the court papers today. Asked for a call the week before the court date.'] }, { task: 'Call Taylor on February 23' }, { note: 'The assistant is part of every HubSpot edition and uses no credits for this.' }] }] },
      data: { win: ['Data agent', 'Setting up a field'], who: 'You', steps: [
        { name: 'Describe', title: 'A question for every new lead', text: 'People name a collector on the phone, and it stays in the recording. You ask the agent to listen for it.', go: 'Try it on four leads',
          say: [['you', 'From the call transcript, which creditor or collector did the person name? If none, write "Not named".']],
          view: [{ h: 'New field: Collector named' }, { table: [['Reads', 'Call transcripts'], ['Fills', 'One field on the lead'], ['Costs', '10 credits for each answer']] }] },
        { name: 'Check', title: 'You check a few before it runs on all', text: 'The agent shows its answers first. Compare them with calls you know.', go: 'Use it',
          say: [['tool', '4 call transcripts'], ['ai', 'Three people named a collector. One did not.']],
          view: [{ h: 'Preview' }, { table: [['Lead', 'Collector named'], ['Lead 1', 'Cedar Recovery Group'], ['Lead 2', 'Not named'], ['Lead 3', 'Harbor Credit Services'], ['Lead 4', 'Cedar Recovery Group']], head: 1 }, { note: 'Invented collectors.' }] },
        { name: 'Use', title: 'Now you can count it', text: 'Which collectors do your callers meet most? The answer was in the recordings all along.',
          say: [['ai', 'The field is filled for 40 leads.']],
          view: [{ h: 'After 40 leads' }, { tiles: [['Named a collector', '29'], ['Not named', '11'], ['Credits used', '400']] }, { note: 'Negotiators see the collector before the first call to them.' }] }] },
      custom: { win: ['Returned payment helper', 'An agent made for your firm'], who: 'HubSpot', steps: [
        { name: 'Build', title: 'Describe the job in plain words', text: 'In HubSpot\'s agent builder, you write what the agent should do and choose what it may read and change.', go: 'Test it',
          view: [{ h: 'The instructions' }, { table: [['When', 'A client\'s payment comes back'], ['Read', 'The reason, earlier payments, the last conversation'], ['Write', 'A short brief for the caller and a draft message'], ['Never', 'Send anything, change a payment or mention fees']] }] },
        { name: 'Test', title: 'A trial run changes nothing', text: 'HubSpot can run the agent as a test. It shows the result, changes no records and uses no credits.', go: 'Switch it on',
          say: [['you', 'Payment returned: Felix Ibarra, December 6, insufficient funds.'], ['tool', 'Payments, conversations, program'], ['ai', 'Nine payments cleared before this one, and the bank tries again on December 11. Felix has asked before about a later payment date. Offer that first.']],
          view: [{ h: 'Draft message, not sent' }, { doc: ['Draft', 'About your December payment', 'Hi Felix, your December payment did not go through. This happens, and your program continues. Would a different payment date help? Call us, or reply with a good time.'] }] },
        { name: 'Work', title: 'It prepares, client service calls', text: 'Each returned payment arrives with a brief. A person makes the call and decides what to offer.',
          say: [['ai', 'Brief ready. Assigned to client service.']],
          view: [{ h: 'Felix Ibarra (invented)' }, { task: 'Call Felix today. Offer a later payment date.' }, { table: [['Prepared by', 'Returned payment helper'], ['Monthly limit', '100 runs, set by you']] }, { note: 'Agents you build yourself need HubSpot Professional or Enterprise, and each run uses credits.' }] }] }
    },
    how: [['One agent, one job', 'A narrow job is easy to describe, test and check.'], ['Test before launch', 'Your team tries each agent with real questions and reads the answers.'], ['Limit and review', 'You set a monthly limit, read a sample of the work and can switch it off at any time.']],
    why: 'The work in these four examples is small, frequent and easy to put off. Done every time, it gives your people more minutes with clients.',
    compare: [['', 'What it does for you', 'What a person does', 'Cost in HubSpot'], ['Customer agent', 'Answers questions from your own pages, on the website, email, WhatsApp or Facebook', 'Chooses the pages, reads conversations, takes over', 'Credits for each question it resolves'], ['Breeze Assistant', 'Summaries, notes and drafts while you work', 'Checks and saves', 'No credits. Every edition'], ['Data agent', 'Fills a field from calls, records or the web', 'Checks a sample', '10 credits for each answer'], ['Agents made for your firm', 'One job you describe, started by an event', 'Approves what goes to a client', 'Credits for each run. Professional or Enterprise'], ['Prospecting agent', 'Writes first emails to companies', 'Approves each email', '100 credits for each person']],
    needs: ['HubSpot credits. Your edition includes some each month, unused ones expire, and you can buy more. We estimate the use before anything is switched on.', 'A super admin who sets which data AI may use. HubSpot also has a switch for training its models on account data. It is on at first, and we go through it with you.'],
    rules: 'We would not use the prospecting agent to write to people who have been sued, because rules on attorney solicitation apply. It can help you reach partners, such as HR teams. The chat in the demo website uses fixed questions and no AI. The customer agent would be a later step, after your attorneys have approved its sources.',
    next: [['/scope', 'What we would build'], ['/ai', 'Back to the introduction']]
  };

  /* the introduction page, drawn by views.js like the other pages */
  function card(tag, title, text, to) { return '<a href="#' + to + '" class="xl-card"><span class="xl-tag">' + tag + '</span><h3>' + title + '</h3><p>' + text + '</p></a>'; }
  function table(rows) { return '<table class="xl-table"><thead><tr>' + rows[0].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  D.pages['/ai'] = {
    eyebrow: 'AI apps and agents', title: 'Less searching and typing, <em>more time for clients</em>',
    lede: 'Once your clients, debts and ads are in HubSpot, AI can work with them. The AI app of your choice takes on the large jobs you ask for. HubSpot\'s own agents do small ones all day. People keep the decisions.',
    body: '<div class="xl-prose"><h2>Work we already do with AI</h2><p>The first five journeys follow work we have done for clients and for ourselves, with other names and numbers. The sixth shows HubSpot\'s own agents. You approve or decline at each step, as you would in real life.</p></div><div class="xl-grid">' +
        card('1', 'Review the whole account', 'Find the missing deadline before it matters.', '/ai/review') +
        card('2', 'Move from your current system', 'Match old statuses to new stages, and count both sides.', '/ai/move') +
        card('3', 'The Monday report', 'Ad costs beside signed agreements, and what to change.', '/ai/morning') +
        card('4', 'From a question to a page', 'Drafts in HubSpot, with notes for your attorney.', '/ai/content') +
        card('5', 'A clean contact list', 'Sorted with reasons, changed only after a yes.', '/ai/cleanup') +
        card('6', 'HubSpot\'s own agents', 'Four small jobs: a late chat, a call, a field and a returned payment.', '/ai/agents') +
      '</div><div class="xl-prose"><h2>Three kinds of help, and when to use each</h2></div>' +
      table([['', 'Good for', 'Example', 'Who starts it'],
        ['<b>Automation</b>', 'Steps that are always the same', 'A new form becomes a lead and a call task', 'HubSpot, by a fixed rule'],
        ['<b>HubSpot\'s agents</b>', 'Small jobs that need some reading or writing', 'A short brief before a client is called', 'An event in HubSpot, or a person'],
        ['<b>The AI app of your choice</b>', 'Large or unusual jobs, across several systems', 'Compare last week\'s ads with signed agreements', 'A person who asks']]) +
      '<div class="xl-prose"><p>We start with automation, because it is predictable. We add AI where reading and writing take up your team\'s day.</p>' +
      '<h2>How your AI app reaches HubSpot</h2><p>HubSpot offers official connections for the best-known AI apps, and other apps can connect through MCP, a common standard that lets an AI assistant work with other software. You sign in with your own HubSpot user, and the app can see only what that user can see.</p><p>The apps are not equal. Some can only read, and some can change records but not pages. If you already use one, we check what it can do. If you do not, we help you choose.</p></div>' +
      table([['A full connection can', 'It cannot'],
        ['Read contacts, leads, deals, debts, requests, campaigns, pages and reports', 'See more than the person who connected it'],
        ['Create and update records, tasks, notes, lists and stages', 'Delete anything through HubSpot\'s official connections'],
        ['Prepare pages, articles and emails for you to approve', 'Read fields marked as sensitive, unless a super admin opens them']]) +
      '<div class="xl-prose"><h2>What we set up before anyone connects</h2><ul><li><b>Attorneys decide what AI may read.</b> The American Bar Association covers this in Formal Opinion 512: informed consent before confidential client information goes into an AI tool, a firm policy, and a lawyer who checks the result. We write your rules down with you first.</li><li><b>Changes ask first.</b> We set the app to show a change and wait for a yes.</li><li><b>Sensitive fields stay closed.</b> We mark them in HubSpot before the connection is made.</li><li><b>Every change leaves a trace.</b> HubSpot\'s audit log keeps the user\'s name with the change. We check this with the app you choose.</li><li><b>Your data should not be training material.</b> The terms differ by app and by plan. We read them with you, and choose a plan and settings that keep your data out of training.</li></ul>' +
      '<h2>What it costs</h2><p>Most AI apps need a paid plan for each person who uses the connection, and the price depends on the app. HubSpot\'s agents use HubSpot credits. Breeze Assistant does not. We estimate both before you decide, and you can start with one person and one job.</p>' +
      '<h2>What is real here, and what is simulated</h2><p>We built the demo website, much of the HubSpot account behind it and this proposal with the help of AI. The conversations in this part are simulations, because the demo firm has no real data to protect or to learn from.</p>' +
      '<h2>Four words worth knowing</h2><ul><li><b>AI app:</b> an AI assistant your team opens on a computer or phone. You write to it in plain words.</li><li><b>MCP:</b> the standard that connects an AI assistant to HubSpot, an ad account or another system.</li><li><b>Agent:</b> AI that carries out a job in several steps, inside limits you set.</li><li><b>Credits:</b> how HubSpot charges for the work of its agents.</li></ul></div>',
    next: [['/ai/review', 'Start with the account review'], ['/ai/agents', 'See HubSpot\'s agents']]
  };
})();
