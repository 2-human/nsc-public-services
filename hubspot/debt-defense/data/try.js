/* Words for the working prototypes (proto.js). Plain language for people outside marketing.
 * House rules: North Star voice (no em dashes, no exclamation points, American spelling). The person is invented. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {};
  D.tryit = {
    sample: '/debt-lawsuit-respond-on-time',

    ui: {
      screen: 'Screen size', desktop: 'Computer', phone: 'Phone', office: 'Office hours', open: 'Office open', closed: 'Office closed', reset: 'Start over',
      frame: 'Demo website', how: 'How it works', why: 'Why it matters', live: 'Open this page on the real demo website',
      liveNote: 'It is a live site connected to HubSpot. If you send its form, use invented details.',
      safe: 'This is a working copy of the website. Click, scroll and type in it as you like. Nothing you enter leaves your browser.',
      called: 'This tap would call {n}. The firm would know the caller came from: {s}.'
    },

    /* the invented visitor the prototype plays */
    person: {
      firstname: 'Jordan', lastname: 'Ellis', phone: '(212) 555-0147', email: 'jordan.ellis@example.com', zip: '10001', residence_state: 'new_york',
      debt: 17000, debt_count: '2_3', debt_types: ['credit_card'], debt_stage: 'being_sued_served_papers', debt_security: 'unsecured', situation_notes: 'I was handed court papers on Friday.',
      words: { debt_count: '2–3 debts', debt_types: 'Credit card', debt_stage: 'Being Sued/Served Papers', debt_security: 'Unsecured (no collateral)', residence_state: 'New York' },
      chat: {
        landing: { stage: 'Sued or summoned', range: '$15,000+', firstname: 'Jordan', phone: '(212) 555-0147', email: 'jordan.ellis@example.com' },
        thanks: { check: 'Show my answers', recap: 'Update my answers', stage: 'Judgment Entered', count: '4–5 debts', types: 'Credit card, Medical bills', security: 'Unsecured (no collateral)', range: '$15,000+', notes: 'Please call after 5 PM, I work days.' }
      }
    },

    sources: {
      google: { name: 'Google ad', why: 'Google visitors see the Google number. When it rings, the firm knows a Google ad paid for the call.' },
      adwords: { name: 'Google ad' },   /* HubSpot's own label for Google Ads */
      facebook: { name: 'Facebook ad', why: 'Facebook and Instagram visitors see their own number, so those calls are counted apart from Google.' },
      meta: { name: 'Facebook or Instagram ad' },
      bing: { name: 'Bing ad', why: 'Bing visitors see a third number. Small channels often look worthless until their calls are counted.' },
      none: { name: 'No ad', why: 'Someone who typed the address or found the page on their own sees the page\'s standard number.' }
    },

    /* the form's own questions, as the website sends them in its recap */
    questions: { total_debt: 'Total debt', debt_count: 'How many debts do you have?', debt_types: 'What types of debt do you have?', debt_stage: 'What stage is your debt at?', debt_security: 'Is your debt secured or unsecured?', state: 'State' },
    labels: { name: 'Name', phone: 'Phone', email: 'Email', total: 'Total debt', range: 'Debt range', count: 'Debts', types: 'Type', stage: 'Situation', security: 'Secured', state: 'State', note: 'Their note', source: 'Came from', page: 'Page', dialed: 'Number shown' },
    record: {
      title: 'What HubSpot knows', empty: 'Nothing about this visitor yet.', typing: 'Still nothing. The answers are on the page only, until the visitor sends them.', sending: 'The form is on its way.',
      saved: 'Now in HubSpot',
      afterForm: ['A lead was created in Intake, stage "New lead"', 'A task was created: call this person now, due in 5 minutes'],
      afterChat: ['The chat answers were saved on the contact', 'A lead was created in Intake, stage "New lead"', 'A task was created: call this person now, due in 5 minutes']
    },

    rules: {
      title: 'What the page is watching', asked: 'On the page for 5 seconds, or scrolled down a little', touched: 'Started the form or tapped the phone number', small: 'On a phone',
      waiting: 'Chat: waiting.', opened: 'Chat: opened by itself, once for this visit.', byVisitor: 'Chat: opened by the visitor.',
      stayTouched: 'Chat: stays closed. This visitor is already on the way to contacting the firm.', staySmall: 'Chat: stays closed. On a small screen it would cover the page. The visitor can still tap the icon.'
    },

    /* the two chat scripts of the demo account, word for word (website/chat.md) */
    chat: {
      title: 'Merrowfield Legal', close: 'Close chat', openIt: 'Open chat', answer: 'Your answer', send: 'Send', done: 'Done', badEmail: 'Please enter a valid email address.',
      landing: {
        first: 'stage',
        steps: {
          stage: { say: 'Which of these best describes your situation?', options: [['Sued or summoned', 'range'], ['Judgment entered', 'range'], ['Wages garnished', 'range'], ['Collectors harassing me', 'range'], ['Something else', 'tell'], ['Already a client', 'client']] },
          tell: { say: 'Tell me briefly what\'s happening.', input: 'text', next: 'range' },
          client: { say: 'Your team can help you right away at (212) 555-0100.', end: true },
          range: { say: 'Roughly how much debt is involved?', options: [['Under $8,000'], ['$8,000 - $15,000'], ['$15,000+']], next: 'firstname' },
          firstname: { say: 'What\'s your first name?', input: 'text', hint: 'First name', next: 'phone' },
          phone: { say: 'What\'s the best phone number to reach you?', input: 'tel', hint: '(212) 555-0147', next: 'email' },
          email: { say: 'And your email?', input: 'email', hint: 'name@example.com', next: 'end' },
          end: { whenOpen: 'Thanks. One of our team is joining the chat now.', whenClosed: 'Thanks. Our team is offline right now. We\'ll call you first thing the next business morning. Or call us now at (212) 555-0100.', end: true }
        }
      },
      thanks: {
        first: 'check',
        steps: {
          check: { say: 'Would you like to check what you sent us?', options: [['Show my answers']], next: 'recap' },
          recap: { say: 'Here\'s what you told us in the form:\n{recap}\nIs that right?', options: [['Yes, that\'s right', 'notes'], ['Update my answers', 'stage']] },
          stage: { say: 'What stage is your debt at?', saves: 'debt_stage', options: [['Behind On Payments'], ['In Collections'], ['Being Sued/Served Papers'], ['Judgment Entered'], ['Wage Garnishment']], next: 'count' },
          count: { say: 'How many debts do you have?', saves: 'debt_count', options: [['1 debt'], ['2–3 debts'], ['4–5 debts'], ['6 or more']], next: 'types' },
          types: { say: 'What types of debt do you have?', saves: 'debt_types', several: ['Credit card', 'Medical bills', 'Personal or payday loan', 'Auto loan', 'Student loan', 'Other'], next: 'security' },
          security: { say: 'Is your debt secured or unsecured?', saves: 'debt_security', options: [['Unsecured (no collateral)'], ['Secured (collateral)'], ['Not sure']], next: 'range' },
          range: { say: 'Roughly how much debt is involved?', saves: 'chat_debt_range', options: [['Under $8,000'], ['$8,000 - $15,000'], ['$15,000+']], next: 'notes' },
          notes: { say: 'Anything else we should know before we call?', saves: 'chat_notes', input: 'text', next: 'end' },
          end: { whenOpen: 'Timing matters with a case like this. It might take a minute or two. Or call us now at (212) 555-0100.', whenClosed: 'Thanks, {first}. Our team is offline right now. We\'ll call you at {phone} first thing the next business morning. If you\'d like to talk sooner, call us at (212) 555-0100, Monday to Friday, 9 AM to 9 PM ET.', end: true }
        }
      }
    },

    visit: {
      route: '/try/visit', live: '/debt-lawsuit-respond-on-time?utm_source=google', eyebrow: 'Try the website · 1 of 6',
      title: 'One visit, from the ad to the <em>first call</em>',
      lede: 'Be the visitor. Jordan was handed court papers on Friday, went looking for help and clicked an ad. Follow the visit below, or let the page play it for you and watch what the firm learns.',
      pickTitle: 'Which ad did Jordan click?',
      pick: [['src:google', 'Google ad', 'Sued by a creditor? You have a deadline to answer.'], ['src:meta', 'Facebook ad', 'Court papers do not have to mean judgment.'], ['src:bing', 'Bing ad', 'Served with a debt lawsuit? Talk to an attorney.']],
      start: '/debt-lawsuit-respond-on-time?utm_source=google&utm_medium=cpc&utm_campaign=sued', playing: 'Playing. Watch the page on the left.',
      steps: [
        { name: 'Ad', title: 'The ad', text: 'Pick an ad above.' },
        { name: 'Page', title: 'A page about their exact problem', text: 'The ad promised help with a lawsuit, so the page talks about lawsuits and nothing else. The phone number belongs to this ad. After a few seconds, a chat offers help.', buttons: [['fill', 'Fill in and send the form for me'], ['chat', 'Use the chat for me instead']] },
        { name: 'Form or chat', title: 'Two ways to answer the same questions', text: 'Some people like forms, others would rather chat. Both ask about the debt first and the contact details last.', buttons: [['fill', 'Finish the form for me'], ['chat', 'Finish the chat for me']] },
        { name: 'Thank you', title: 'The visit is not over', text: 'The page repeats what Jordan sent. In a few seconds a chat offers to check the answers, so a wrong one is fixed before the call.', buttons: [['chat', 'Answer the chat for me']] },
        { name: 'Call', title: 'Ready for the call', text: 'The person who calls Jordan already knows the situation, the amount, the state and which ad worked. Nobody typed it in.', buttons: [['reset', 'Play it again']] }
      ],
      how: [['The ad and the page match', 'Each ad leads to a page about the problem it named. People stay when the page sounds like their situation.'], ['The page collects, HubSpot remembers', 'Everything sent through the form or the chat lands on one record, together with the ad and the page it came from.'], ['The team gets a task', 'HubSpot creates the lead and a call task due in five minutes. The person at the desk sees who to call and why.']],
      why: 'People in this situation often contact more than one firm. The one that calls first, already knowing the story, has the advantage.',
      shot: 'leads-now', shotText: 'The list the intake team works from in HubSpot: new leads to call within five minutes.',
      next: [['/try/phone', 'Next: the right phone number'], ['/journey/sued', 'Follow a client all the way to court']]
    },

    phone: {
      route: '/try/phone', live: '/debt-lawsuit-respond-on-time?utm_source=bing', eyebrow: 'Try the website · 2 of 6',
      title: 'The phone number <em>changes</em> with the ad',
      lede: 'Many people call instead of filling in a form, and a call normally leaves no trace of the ad that caused it. So the page shows each visitor a number that belongs to their ad. Pick where the visitor came from and look at the number at the top of the page.',
      pickTitle: 'Where did the visitor come from?',
      pick: [['src:google', 'Google ad'], ['src:meta', 'Facebook or Instagram ad'], ['src:bing', 'Bing ad'], ['src:none', 'No ad', 'Typed the address']],
      start: '/debt-lawsuit-respond-on-time?utm_source=google&utm_medium=cpc&utm_campaign=sued',
      came: 'Came from: {s}', kept: 'Still the same number', keptText: 'The page remembers the number for 24 hours, so the thank-you page shows it again. A call made after the form is still counted for the right ad.', back: 'Back to the page', toThanks: 'Go to the thank-you page', list: 'This page\'s numbers',
      how: [['The ad leaves a label', 'When someone clicks an ad, its web address carries a short label, such as "google". You can see it in the address bar above.'], ['The page reads the label', 'It swaps in the matching number everywhere on the page: the header, the form and every call button.'], ['The number is remembered', 'For 24 hours the visitor keeps the same number, and it is saved with the form too.']],
      why: 'Without this, phone calls look like they came from nowhere, and the budget goes to whichever ad gets the most clicks. With it, you can see which ads make the phone ring.',
      note: 'The numbers here are samples (555) and do not ring. In a live setup each one is a real line that forwards to your team. On this page the standard number is the same as the Google one. Give it a number of its own if you want to count those callers apart.',
      shot: 'dash-intake', shotText: 'The intake dashboard in HubSpot, with inquiries counted by the ad source they came from (sample data).',
      next: [['/try/form-chat', 'Next: form and chat together']]
    },

    formchat: {
      route: '/try/form-chat', live: '/debt-lawsuit-respond-on-time', eyebrow: 'Try the website · 3 of 6',
      title: 'A chat that knows when to <em>stay quiet</em>',
      lede: 'The page has a form and a chat, and they never compete. The chat offers help to someone who is only reading. It keeps out of the way of someone who has started the form or is about to call. Pick a kind of visitor and watch.',
      pickTitle: 'What is the visitor doing?',
      pick: [['scene:read', 'Only reading', 'Scrolls, but contacts nobody'], ['scene:form', 'Starting the form', 'Presses "continue"'], ['scene:call', 'About to call', 'Taps the phone number'], ['scene:small', 'Reading on a phone', 'Small screen']],
      doit: 'Or go on from here:', fill: 'Fill in and send the form', chat: 'Use the chat', sent: 'The form was sent. On this page a different chat takes over. It is the next prototype.',
      how: [['It waits first', 'The chat opens after 5 seconds, or as soon as the visitor scrolls down a little. It does this once per visit.'], ['It watches for a decision', 'Touching the form or tapping the phone number tells the page that the visitor has chosen a way to get in touch. The chat stays closed.'], ['It respects small screens', 'On a phone the chat never opens by itself. During office hours a call button appears at the bottom instead.']],
      why: 'A chat that jumps in front of a half-finished form costs you the form. A chat that never speaks up misses the people who would have left without a word. This setup is made to keep both.',
      note: 'The chat asks the same questions as the form, in the same order: the situation first, the contact details last. HubSpot keeps the answers once the visitor gives an email address.',
      next: [['/try/thank-you', 'Next: the thank-you chat']]
    },

    thanks: {
      route: '/try/thank-you', live: '/debt-lawsuit-respond-on-time', eyebrow: 'Try the website · 4 of 6',
      title: 'After the form, a chat that <em>checks the answers</em>',
      lede: 'Most websites say "thank you" and stop. Here, a chat shows the visitor what they sent and asks if it is right. Jordan has just sent the form. Wait five seconds for the chat, or let the page play it, and watch the record on the right change.',
      waiting: ['The form has just been sent', 'The chat opens after 5 seconds. Someone who taps the phone number first is left alone.'],
      talking: ['The chat is checking the answers', 'Choose "Update my answers" to correct something. Each correction replaces the old answer in HubSpot.'],
      done: ['Ready for the call', 'Corrected answers show the old value crossed out. The note is saved too, so whoever calls has the latest story.'],
      play: 'Answer the chat for me', again: 'Play it again',
      how: [['It shows what was sent', 'The answers come from the form, so the visitor does not have to repeat anything.'], ['It fixes mistakes', 'If something changed or was wrong, a few taps correct it. The new answer replaces the old one on the record.'], ['It sets the right expectation', 'When the office is open, the chat hands over to a person. When it is closed, it says when the call will come. Switch the office hours above the page to see both.']],
      why: 'The minutes after a form is sent are when people are most willing to talk. This uses them to correct the facts, collect one more detail and tell the person what happens next.',
      note: 'In the demo account the chat runs with these exact words. The handover to a person needs your team connected to the inbox, which we set up at launch.',
      next: [['/try/campaigns', 'Next: campaign pages and their neighbors']]
    },

    campaigns: {
      route: '/try/campaigns', live: '/respond', eyebrow: 'Try the website · 5 of 6',
      title: 'Every campaign gets its own <em>small website</em>',
      lede: 'An ad usually leads to one page with no way to look around. Here, each campaign page is surrounded by its neighbors: pages for the other kinds of debt, written in the same tone. A visitor who clicked "Respond in time" can look at medical debt or garnishment and stay inside "Respond in time". Click any cell.',
      start: '/respond', corner: 'Campaign', home: 'Home', menu: 'Where this page\'s menu leads', inside: 'The menu on this page only leads to pages of this campaign, or to the ordinary page where the campaign has none of its own.', ordinary: 'The ordinary website, for people who arrive without an ad.',
      key: 'Each row is one campaign, each column one kind of debt. The first row is the ordinary website. A dashed cell means the campaign has no page of its own there, so it opens the ordinary page at the top of that column. The black cell is the page you are looking at.',
      shared: 'Uses the ordinary page',
      order: ['/', '/respond', '/fight-back', '/demand-proof', '/stop', '/make-them-pay', '/rights', '/reduce'],
      names: { '/': 'Ordinary website', '/respond': 'Respond in time', '/fight-back': 'Fight back', '/demand-proof': 'Make them prove it', '/stop': 'Stop the calls', '/make-them-pay': 'They broke the rules', '/rights': 'Know your rights', '/reduce': 'You may owe less' },
      how: [['The row is the message', 'Each campaign has one idea, such as "you have a deadline" or "make them prove it". It has a home page and landing pages that carry the idea.'], ['The column is the problem', 'Harassment, a lawsuit, credit cards, payday loans, medical bills or garnishment.'], ['The menu keeps them together', 'Home and Services lead to the same campaign\'s pages. The label from the ad travels along, so the phone number stays right.']],
      why: 'People with debt problems rarely have only one. If the page they land on is close but not quite right, the right one is a click away, and the message they responded to stays the same.',
      next: [['/try/originals', 'Next: many pages, one original']]
    },

    originals: {
      route: '/try/originals', live: '/debt-lawsuit-respond-on-time', eyebrow: 'Try the website · 6 of 6',
      title: 'Many pages for ads, <em>one</em> page for Google',
      lede: 'Five pages about debt lawsuits are useful for ads. In search results they would compete with each other. So every campaign page carries a quiet note for search engines: "the original is over there." Visitors never see the note. Open a family, click a page, and compare.',
      start: '/debt-lawsuit-respond-on-time', original: 'The original', count: '{n} campaign versions', homeName: 'Home page',
      visitor: 'What a visitor sees', google: 'What Google reads', see: 'Show me the original',
      visitorVariant: 'The full page, "{h}", in the campaign "{c}". Its own headline, its own phone number and its own neighbors.', visitorOriginal: 'The ordinary page, "{h}". This is the one people find through a search.',
      googleVariant: '"This page is a version of: {o}. Please list that one." The note is one line in the page\'s code:', googleOriginal: '"This is the original." The page points to itself:',
      how: [['One original for each problem', 'The ordinary website has a page for each kind of debt, written for people who find it through a search.'], ['Versions point back to it', '39 campaign pages name their original: 32 landing pages and 7 campaign home pages.'], ['The credit adds up in one place', 'Links and visits that mention a version help its original, instead of being split over many similar pages.']],
      why: 'You can test as many campaign pages as you like without hurting your place in search results. Add a page, try it, remove it. The ordinary website stays the one that ranks.',
      note: 'Search engines treat the note as a strong hint, not an order. They almost always follow it when the pages are truly similar, as these are. The demo website itself is hidden from search engines, because the firm is invented.',
      next: [['/media', 'Next: ads, social and messages'], ['/showcase', 'Follow a person through HubSpot'], ['/scope', 'What we would build']]
    }
  };
})();
