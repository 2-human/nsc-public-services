/* Every word of "Ads, social and messages": simulated ads, native forms, posts, message threads and results. Layout and logic
 * are in media.js. All people, firms and numbers are invented. No ad account, page or phone number is connected.
 * What the screens claim about HubSpot, Google, Meta, LinkedIn and WhatsApp was checked in their help pages on 23 December 2026
 * (sources in tools/proposal/README.md). When real accounts are added to the demo, replace a screen with a picture of the real one. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {};
  var J = { first: 'Jordan', last: 'Ellis', name: 'Jordan Ellis', phone: '(212) 555-0147', email: 'jordan.ellis@example.com' };
  var M = { first: 'Morgan', last: 'Reyes', name: 'Morgan Reyes', email: 'morgan.reyes@example.com', job: 'HR manager', company: 'Harbor Pine Logistics', phone: '(212) 555-0171' };
  var SITE = '/debt-lawsuit-respond-on-time';
  var PRO = '<span class="xl-badge">Marketing Hub Professional</span>';

  /* what HubSpot sends back to the ad platform as a person moves forward */
  function back(net, path) {
    var site = path === 'site', meta = net === 'Meta';
    return {
      net: net, start: 'Move ' + J.first + ' forward', done: 'Start again',
      idle: 'Nothing has been sent yet. Move ' + J.first + ' forward and watch.',
      stages: [
        { name: 'Inquiry', team: 'The inquiry is on the lead board.', event: site ? 'Form sent' : (meta ? 'Lead' : 'New inquiry') },
        { name: 'Qualified', team: 'Intake has called. The firm can help.', event: meta && site ? '' : 'Qualified lead', none: 'Not sent. For Meta ads that lead to a website, HubSpot sends the form, not the later stages.' },
        { name: 'Client', team: 'The first payment has cleared.', event: meta && site ? '' : 'Client', none: 'Not sent to Meta. The result is still in your own report, beside the ad.' }],
      keys: net === 'Google' ? ['The number of the ad click', 'Email and phone, scrambled'] : ['Email and phone, scrambled'],
      sent: 'Sent to ' + net, notSent: 'Stays in HubSpot', matched: 'Matched by', never: 'Never sent: the debt, the court papers, notes or anything said on a call.'
    };
  }

  D.media = {
    ui: {
      back: '← Back', restart: 'Start again', sim: 'Simulation', simHub: 'Simulated HubSpot screen', stepOf: 'Step {n} of {t}',
      safe: 'This is a simulation. No ad account is connected, and nothing you press or type is sent anywhere. The people are invented.',
      how: 'How it works', why: 'Why it matters', needs: 'What it takes to connect', rules: 'Rules for debt-related firms', compare: 'The two side by side', names: { name: 'Name', phone: 'Phone', email: 'Email', debt: 'Total debt' }, sources: 'Labels in the address',
      saved: 'What HubSpot knows', about: 'About this person', activity: 'Activity', task: 'Next task',
      sponsored: 'Sponsored', submit: 'Submit', next: 'Next', required: 'Prefilled'
    },
    person: J, partner: M, first: { answer: 'I was sued', time: 'As soon as possible' },

    google: {
      route: '/media/google', eyebrow: 'Ads, social and messages · 1 of 6',
      title: 'A Google ad, from the search to the <em>client</em>',
      lede: 'Jordan searches for help with court papers. A Google ad can lead to your website, or open a short form right on Google. Try both and see what reaches HubSpot.',
      pickTitle: 'Where does the ad lead?',
      pick: [['site', 'To your website', 'A page about the problem, with your form and chat'], ['form', 'To a form on Google', 'Google calls it a lead form']],
      query: 'served court papers credit card debt',
      ad: { firm: 'Merrowfield Legal', url: 'merrowfield.demo › lawsuits', title: 'Sued Over a Debt? You Have a Deadline', text: 'Find out what your court papers mean and what you can do next. Talk to a debt-defense attorney. Attorney advertising.', formCta: 'Get a call back' },
      organic: [['How to answer a debt lawsuit', 'court-help.example', 'What a summons is, where to find the deadline and how to file an answer.'], ['What happens if you ignore a summons', 'legal-answers.example', 'If nobody answers, the court can decide without hearing your side.']],
      url: SITE + '?utm_source=adwords&utm_medium=ppc&utm_campaign=respond-in-time&utm_term=served+court+papers&hsa_net=adwords&hsa_cam=2101&hsa_grp=3307&hsa_ad=5512&hsa_kw=served+court+papers&gclid=sample-click-71',
      labels: [['utm_source', 'The platform: Google Ads'], ['utm_campaign', 'The campaign'], ['utm_term', 'The search words that showed the ad'], ['hsa_…', 'HubSpot\'s own labels for the campaign, ad group and ad'], ['gclid', 'The number of this one click, used later to report the result']],
      form: { head: 'Merrowfield Legal', title: 'Get a call about your court papers', text: 'Tell us how to reach you. An intake specialist will call.', ask: 'What is happening?', options: ['I was sued', 'Collectors are calling', 'My wages are being taken'], consent: 'By submitting, you agree to our privacy policy.', done: 'Thank you. We will call you.', doneText: 'Google shows this message. The person never left the search page.' },
      paths: {
        site: [
          { name: 'Search', screen: 'search', title: 'Jordan searches, your ad answers', text: 'The ad repeats the problem in Jordan\'s own words. Click the ad.', go: 'Click the ad' },
          { name: 'Website', screen: 'site', title: 'The page about lawsuits opens', text: 'This is the real page from the demo website. HubSpot added labels to the address, so the visit is tied to the ad.', go: 'See it in HubSpot' },
          { name: 'HubSpot', screen: 'record', title: 'One record, with the ad on it', text: 'The ad, the campaign and the search words are beside the answers. Whoever calls Jordan sees all of it.', go: 'See what Google learns' },
          { name: 'Result', screen: 'back', title: 'Tell Google who became a client', text: 'Google sees clicks. Only you know who signed. HubSpot can send that result back, so Google can look for more people like this one.' }],
        form: [
          { name: 'Search', screen: 'search', title: 'The same search, a different ad', text: 'This ad has a button that opens a form on the search page. Press it.', go: 'Open the form' },
          { name: 'Form', screen: 'gform', title: 'Most of it is filled in already', text: 'Google fills in the contact details from Jordan\'s account. Choose an answer and submit.', go: 'Submit the form' },
          { name: 'HubSpot', screen: 'record', title: 'HubSpot collects the answers', text: 'HubSpot picks up the form by itself. It can take up to two hours, so this path is slower than your own website.', go: 'See what Google learns' },
          { name: 'Result', screen: 'back', title: 'Tell Google who became a client', text: 'The result goes back the same way, whichever form the person used.' }]
      },
      record: {
        site: { source: 'Paid search · Google', props: [['Phone', J.phone], ['Email', J.email], ['Stage of the debt', 'Being sued'], ['Total debt', '$17,000'], ['State', 'New York'], ['Ad campaign', 'Respond in time'], ['Search words', 'served court papers']], activity: [['10:31 AM', 'Clicked an ad', 'Sued Over a Debt? You Have a Deadline. Campaign: Respond in time.'], ['10:31 AM', 'Viewed a page', 'Debt lawsuit: respond on time'], ['10:34 AM', 'Sent the website form', 'Six answers about the debt, plus agreement to calls and texts.']], task: 'Call Jordan Ellis. Due in 5 minutes.' },
        form: { source: 'Paid search · Google', props: [['Phone', J.phone], ['Email', J.email], ['What is happening', '{answer}'], ['Ad campaign', 'Respond in time'], ['Lead form', 'Call about court papers']], activity: [['10:32 AM', 'Filled in a Google lead form', 'Name, phone, email and one answer.'], ['Up to 2 hours later', 'Contact created in HubSpot', 'Collected from the Google Ads account.']], task: 'Call Jordan Ellis. Ask about the amount, the state and the court date.' }
      },
      back: { site: back('Google', 'site'), form: back('Google', 'form') },
      how: [['Connect the account once', 'Someone with administrator access to your Google Ads account signs in from HubSpot. Your campaigns, ads and costs appear there.'], ['Let HubSpot label the ads', 'It adds its labels to each ad\'s address. A visit, a form and later a client can be traced to the ad and the search words.'], ['Choose the results to send back', 'New inquiry, qualified, client. You decide which ones Google receives.']],
      why: 'An ad that brings many clicks is not always the ad that brings clients. With the source on every record, you can compare campaigns by clients. With the results sent back, Google can work toward the same goal.',
      compare: [['', 'Your website', 'A form on Google'], ['What you learn', 'The debt, the stage, the state and consent', 'Contact details and a few short answers'], ['When it reaches HubSpot', 'Right away', 'Up to two hours later'], ['Effort for the person', 'About two minutes', 'A few seconds'], ['Phone number and chat', 'Both, on the page', 'Neither'], ['A good use', 'Lawsuits and other cases with a deadline', 'A test beside the website, with quick call-backs']],
      needs: ['An active Google Ads account that belongs to your firm. HubSpot connects single accounts, not agency manager accounts.', 'An administrator of that account who signs in once.', 'Any HubSpot edition for the connection and the forms. Marketing Hub Starter or higher to send results back.', 'For Google\'s own form: automatic tagging switched on, and a link to your privacy policy.'],
      rules: 'Google requires a certificate for ads about debt settlement and debt management. Its page does not say how it treats law firms that defend debt lawsuits, so we settle that with Google before the first ad runs. Google also limits audiences built on money problems. We plan around what people search for instead.',
      next: [['/media/meta', 'Next: Facebook and Instagram ads']]
    },

    meta: {
      route: '/media/meta', eyebrow: 'Ads, social and messages · 2 of 6',
      title: 'One Facebook ad, <em>two</em> ways to answer',
      lede: 'People on Facebook and Instagram are not searching. Your ad interrupts them. It can take them to your website, or open a form inside the app. Meta calls that an instant form. Try both.',
      pickTitle: 'What happens when Jordan taps the ad?',
      pick: [['site', 'It opens your website', 'A regular ad'], ['form', 'It opens a form in the app', 'A native ad with an instant form']],
      ad: { firm: 'Merrowfield Legal', meta: 'Sponsored', text: 'Court papers do not have to mean a judgment. Find out what you can do before the deadline.', title: 'Served over a debt?', sub: 'Talk to a debt-defense attorney. Attorney advertising.', url: 'merrowfield.demo', ctaSite: 'Learn more', ctaForm: 'Get help' },
      url: SITE + '?utm_source=facebook&utm_medium=paid&utm_campaign=court-papers&hsa_net=facebook&hsa_cam=4410&hsa_grp=4421&hsa_ad=4437&fbclid=sample-click-18',
      labels: [['utm_source', 'The platform: Facebook'], ['utm_campaign', 'The campaign'], ['hsa_…', 'HubSpot\'s own labels for the campaign, ad set and ad'], ['fbclid', 'Facebook\'s number for this click']],
      form: { pages: [
        { kind: 'intro', title: 'You may have more options than you think', text: 'Answer two short questions and tell us how to reach you. An intake specialist will call.', list: ['Speak with a debt-defense firm', 'Bring your court papers to the call', 'Decide after you know your options'], go: 'Continue' },
        { kind: 'ask', title: 'Question 1 of 2', ask: 'What is happening?', key: 'answer', options: ['I was sued', 'Collectors are calling', 'My wages are being taken', 'I am behind on payments'] },
        { kind: 'ask', title: 'Question 2 of 2', ask: 'When is a good time to call?', key: 'time', options: ['As soon as possible', 'In the afternoon', 'In the evening'] },
        { kind: 'contact', title: 'Your contact details', text: 'Filled in from your Facebook profile.', go: 'Continue' },
        { kind: 'review', title: 'Check and send', text: 'Merrowfield Legal may call or text you about your request. Read the privacy policy.', tick: 'I agree to calls and texts about my request', go: 'Send' },
        { kind: 'done', title: 'Thank you, Jordan', text: 'We will call you. If your deadline is close, you can also call us now at (212) 555-0100.', go: 'Continue to HubSpot' }] },
      paths: {
        site: [
          { name: 'Ad', screen: 'feed', title: 'The ad appears between friends\' posts', text: 'Jordan did not ask for it, so the first line has to matter. Tap "Learn more".', go: 'Tap the ad' },
          { name: 'Website', screen: 'site', title: 'The website opens', text: 'This is the real page, as it looks on a phone. The phone number on it is now the one for Facebook ads.', go: 'See it in HubSpot' },
          { name: 'HubSpot', screen: 'record', title: 'A full inquiry', text: 'Jordan read a page and answered six questions. The first call can start with the case.', go: 'See what Meta learns' },
          { name: 'Result', screen: 'back', title: 'Tell Meta that the form was sent', text: 'HubSpot reports the form to Meta. The later stages stay in your own reports.' }],
        form: [
          { name: 'Ad', screen: 'feed', title: 'The same ad, with a different button', text: 'This one opens a form without leaving Facebook. Tap "Get help".', go: 'Tap the ad' },
          { name: 'Form', screen: 'mform', title: 'The form opens inside Facebook', text: 'Go through it as Jordan would. The contact details are already there.', go: 'Fill it in for me' },
          { name: 'HubSpot', screen: 'record', title: 'A short inquiry', text: 'You have a name, a number and two answers. The call has to find out the rest.', go: 'See what Meta learns' },
          { name: 'Result', screen: 'back', title: 'Tell Meta who became a client', text: 'For its own forms, Meta can receive each stage. It can then look for people who go further than the form.' }]
      },
      record: {
        site: { source: 'Paid social · Facebook', props: [['Phone', J.phone], ['Email', J.email], ['Stage of the debt', 'Being sued'], ['Total debt', '$17,000'], ['State', 'New York'], ['Ad campaign', 'Court papers']], activity: [['7:12 PM', 'Clicked an ad', 'Served over a debt? Campaign: Court papers.'], ['7:12 PM', 'Viewed a page', 'Debt lawsuit: respond on time'], ['7:16 PM', 'Sent the website form', 'Six answers about the debt, plus agreement to calls and texts.']], task: 'Call Jordan Ellis. Due in 5 minutes.' },
        form: { source: 'Paid social · Facebook', props: [['Phone', J.phone], ['Email', J.email], ['What is happening', '{answer}'], ['Best time to call', '{time}'], ['Ad campaign', 'Court papers'], ['Lead form', 'Court papers, two questions']], activity: [['7:13 PM', 'Filled in a Facebook lead ad form', 'Name, phone, email and two answers.'], ['After the form', 'Contact created in HubSpot', 'A follow-up can start from this form.']], task: 'Call Jordan Ellis. Ask about the amount, the state and the court date.' }
      },
      back: { site: back('Meta', 'site'), form: back('Meta', 'form') },
      how: [['One connection for Facebook and Instagram', 'Someone who manages your firm\'s Meta business account signs in from HubSpot. Ads, costs and forms come with it.'], ['Website ads carry labels', 'HubSpot marks the address of each ad. The website form saves the source too, so you have it twice.'], ['Instant forms arrive as contacts', 'HubSpot collects each one, creates or updates the contact and keeps the answers. Your own questions become fields on the record.']],
      why: 'Neither way is better by itself. Instant forms are easy, so more people send them, and some hardly remember it when you call. The website asks more of people and tells you more. Running both and comparing clients, not forms, shows which one earns its budget.',
      compare: [['', 'Regular ad, your website', 'Native ad, instant form'], ['Where it is filled in', 'On your page', 'Inside Facebook or Instagram'], ['Contact details', 'Typed by the person', 'Filled in from the profile, sometimes an old address'], ['What you learn', 'Six answers about the debt, and consent', 'A few short answers, and consent if you ask for it'], ['What else the person sees', 'Your page, phone number and chat', 'Only the form'], ['Sent back to Meta', 'The form', 'Each stage, up to client'], ['Follow-up', 'Call task within five minutes', 'Call quickly, before the person forgets']],
      needs: ['A Facebook page and an ad account in the same Meta business account.', 'A person who manages both and has access to the page\'s leads.', 'Any HubSpot edition for the connection and the forms. Marketing Hub Starter or higher for automatic follow-up and for sending results back.', 'The first forms can take up to two hours to appear after connecting.'],
      rules: 'In the United States, Meta puts ads for financial products and services in a special category with fewer targeting choices. We confirm with Meta whether your ads belong there. The sample form does not ask how much a person owes, because Meta restricts questions about personal finances. HubSpot also says that it does not track website visits from Meta campaigns set up with the "Leads" goal. The source saved by your own website form covers that gap.',
      next: [['/media/linkedin', 'Next: LinkedIn ads']]
    },

    linkedin: {
      route: '/media/linkedin', eyebrow: 'Ads, social and messages · 3 of 6',
      title: 'LinkedIn, for the people who <em>send</em> you clients',
      lede: 'Few people look for help with a debt lawsuit on LinkedIn. The people who meet them every day are there: HR managers, accountants, credit counselors and attorneys in other fields. This ad speaks to them.',
      ad: { firm: 'Merrowfield Legal', meta: 'Promoted', text: 'When an employee\'s wages are garnished, HR is often the first to know. Our two-page guide explains the paperwork and what the employee can do.', title: 'Wage garnishment: a guide for HR teams', cta: 'Download' },
      form: { title: 'Wage garnishment: a guide for HR teams', text: 'Your details come from your LinkedIn profile.', fields: [['First name', M.first], ['Last name', M.last], ['Work email', M.email], ['Job title', M.job], ['Company', M.company]], consent: 'Merrowfield Legal may contact me about this guide.', go: 'Submit', done: 'Thank you. Your guide is ready.', doneText: 'LinkedIn shows a link to the guide.' },
      paths: { form: [
        { name: 'Ad', screen: 'lifeed', title: 'Shown by job, not by problem', text: 'LinkedIn can choose people by job title, industry, company size and place. Press "Download".', go: 'Press Download' },
        { name: 'Form', screen: 'liform', title: 'Work details, already filled in', text: 'The form knows the company and the job title. One press sends it.', go: 'Submit the form' },
        { name: 'HubSpot', screen: 'record', title: 'A partner, not a client', text: 'Morgan is saved as a possible referral partner. The intake team is not asked to call about a debt.', go: 'See what happens later' },
        { name: 'Referral', screen: 'refer', title: 'The value shows up later', text: 'When Morgan sends someone to you, the new client is linked to Morgan. The ad gets the credit it deserves.' }] },
      record: { form: { who: 'partner', source: 'Paid social · LinkedIn', props: [['Work email', M.email], ['Job title', M.job], ['Company', M.company], ['Type', 'Referral partner'], ['Ad campaign', 'HR teams, New York'], ['Lead form', 'Wage garnishment guide']], activity: [['Tuesday', 'Filled in a LinkedIn lead gen form', 'Five details from the profile.'], ['Tuesday', 'Contact and company linked', 'Harbor Pine Logistics.']], task: 'Send the guide and offer a short call for the HR team.' } },
      refer: { title: 'Referred clients', from: 'Referred by', list: [['Avery Collins', 'Wage garnishment', 'Client, program month 2'], ['Riley Novak', 'Being sued', 'Qualified, agreement sent']], note: 'Invented example. LinkedIn can receive a stage change, such as "Client", when you choose to send it.' },
      how: [['Connect the ad account', 'An account manager of your LinkedIn ad account signs in from HubSpot. The same person needs a leads role on your company page.'], ['Forms sync by themselves', 'Each form creates or updates a contact. The email field has to be required, because HubSpot uses it to recognize the person.'], ['Partners go to their own list', 'They get different emails, a different task and a different report from people who need help.']],
      why: 'LinkedIn clicks usually cost more than clicks elsewhere. For a referral partner, that can be reasonable: one HR department may send you more than one person. HubSpot lets you check whether that is true for you.',
      needs: ['A LinkedIn ad account and a company page for your firm.', 'A person who is account manager on the first and can manage leads on the second.', 'Any HubSpot edition for the connection and the forms. Marketing Hub Starter or higher to send results back.'],
      rules: 'Check your state bar\'s rules on referrals before offering partners anything in return. The guide in this example is information, not a reward.',
      next: [['/media/social', 'Next: posts without a budget']]
    },

    social: {
      route: '/media/social', eyebrow: 'Ads, social and messages · 4 of 6',
      title: 'Write once, post to <em>every</em> page, answer in one place',
      lede: 'Organic posts are the ones you do not pay for. HubSpot can publish them to your pages, bring the comments back and show which posts led to an inquiry. Plan a post below.',
      steps: [
        { name: 'Write', title: 'Pick a post and the pages', text: 'Choose one of the three posts. Switch a network on or off and watch the preview.', go: 'Schedule it' },
        { name: 'Schedule', title: 'It is on the calendar', text: 'The whole month is in one view, so a colleague or an attorney can read a post before it goes out.', go: 'Go to Thursday' },
        { name: 'Comment', title: 'Someone comments', text: 'The comment arrives in HubSpot. You do not have to open each network to find it. Choose a reply.', go: 'Reply for me' },
        { name: 'Result', title: 'From a post to an inquiry', text: 'The link in the post is tracked. When someone who clicked it writes to you, the post is on their record.' }],
      nets: [['fb', 'Facebook', 'Merrowfield Legal'], ['ig', 'Instagram', 'merrowfieldlegal'], ['li', 'LinkedIn', 'Merrowfield Legal']],
      posts: [
        { name: 'Court papers', img: 'what-writing.jpg', text: 'Served with court papers over a debt? Write down the day you got them and keep the envelope. The deadline to answer is on the first pages, and it matters.', link: 'What to do after you are served' },
        { name: 'Ask for proof', img: 'why-desk.jpg', text: 'You can ask a debt collector to show what you owe and to whom. Ask in writing and keep a copy of your letter.', link: 'How to ask for proof of a debt' },
        { name: 'Calls at night', img: 'who-phone.jpg', text: 'Under federal law, debt collectors generally may not call before 8 AM or after 9 PM, your time. Keep a note of every call that comes outside those hours.', link: 'What collectors may not do' }],
      foot: 'Attorney advertising. General information, not legal advice.',
      words: { choose: 'Post', where: 'Publish to', preview: 'Preview', none: 'Switch on at least one network.', link: 'hubs.li/sample', igLink: 'Link in profile', igNote: 'Links in Instagram captions cannot be tapped, so the preview points to your profile instead.', cal: 'January 2027', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], planned: 'Planned', others: ['Office hours', 'Meet the team', 'Know your rights', 'Client question'], at: 'Thursday, 9:00 AM', inbox: 'Comments', commenter: 'Sam Porter', comment: 'I got papers last week but the debt is not even mine. Do I still have to answer?', replyTitle: 'Reply as Merrowfield Legal', replies: ['Hi Sam, please do not ignore the papers, even if you think the debt is not yours. We cannot discuss a case in public. Send us a private message or call (212) 555-0100.', 'Hi Sam, thank you for asking. A lawsuit usually needs an answer either way. Please message us privately so we can look at your situation.'], replied: 'Reply published on {net}', assign: 'Link Sam to a contact', assigned: 'Linked to Sam Porter, new contact', results: [['People who saw it', '1,840'], ['Link clicks', '46'], ['Comments', '7'], ['Inquiries', '2']], resultNote: 'Sample numbers for one post.', record: 'Sam Porter · Source: organic social, {net} · Sent the website form on Friday' },
      how: [['One calendar', 'Posts for Facebook, Instagram, LinkedIn, X, YouTube and TikTok are written and scheduled together.'], ['One list of comments', 'Comments and mentions come to HubSpot. You reply there and can link the person to a contact.'], ['One report', 'Reach and clicks per post, next to the visits and inquiries that followed.']],
      why: 'Many people read you for weeks before they write. Regular posts keep you in view, and a quick, careful reply shows how you treat people. The source on the record shows whether the effort leads anywhere.',
      needs: ['Marketing Hub Professional or higher for publishing, comments and Instagram messages.', 'A Facebook page, a LinkedIn page and an Instagram business account linked to the Facebook page.', 'An administrator of each page who signs in once. Facebook asks for this again every 90 days.'],
      rules: 'A public reply is still a law firm\'s public statement. The sample replies give no advice on a case and move the conversation to a private channel.',
      next: [['/media/inbox', 'Next: WhatsApp and Messenger']]
    },

    inbox: {
      route: '/media/inbox', eyebrow: 'Ads, social and messages · 5 of 6',
      title: 'WhatsApp and Messenger, in the <em>same</em> inbox',
      lede: 'Some people will not call and will not fill in a form, but they will send a message. Below you see the person\'s phone, and the inbox your team already uses for website chats. Play it step by step, or type in either one.',
      pickTitle: 'How does the person write?',
      pick: [['wa', 'WhatsApp', 'Jordan already sent your website form'], ['ms', 'Facebook Messenger', 'Casey found your Facebook page']],
      labels: { title: 'Conversations', box: 'New inquiries', person: 'The person\'s phone', team: 'Your team, in HubSpot', typeThem: 'Type as {n}', typeUs: 'Reply as Merrowfield Legal', send: 'Send', unknown: 'Unknown visitor', contact: 'Contact', none: 'No contact yet', empty: 'No message yet', open: 'Free reply open: {h} left', human: 'Automatic messages have stopped. A person can still reply: {h} left', closed: 'Free reply closed', closedHint: { wa: 'More than 24 hours have passed. Only an approved template can be sent.', ms: 'More than 7 days have passed. Call or email instead.' }, template: 'Approved template', auto: 'Automatic', you: 'Alex, intake', again: 'Play it again', done: 'That is the whole conversation.', later: { wa: 'One day later', ms: 'One day later', wk: 'One week later' } },
      others: [['Website chat', 'Avery C.', 'Yes, that is right'], ['Form', 'Riley N.', 'New form inquiry'], ['Email', 'Taylor D.', 'Re: your documents']],
      wa: {
        app: 'WhatsApp', name: 'Jordan', head: 'Merrowfield Legal', sub: 'Business account', hours: 24,
        script: [
          { by: 'them', text: 'Hello. I was handed court papers on Friday. They say I owe $17,000. Do I have to answer?', go: 'Send Jordan\'s message', tell: ['The message reaches your team', 'It lands beside the website chats. Nobody has to share a phone or a password.'], contact: { how: 'Matched by phone number', rows: [['Phone', J.phone], ['Debt', '$17,000, being sued'], ['First contact', 'Website form, Google ad'], ['Agreed to WhatsApp', 'Yes, on the form']] } },
          { by: 'us', text: 'Hello Jordan, this is Alex at Merrowfield Legal. I have your form here, thank you. Please do not ignore the papers. Is there a date on the first page?', go: 'Reply from HubSpot', tell: ['Alex already knows who this is', 'HubSpot recognized the phone number, so the form and the ad are on the right. Jordan does not have to explain again.'] },
          { by: 'them', text: 'It says 20 days. I got them on January 8.', go: 'Send Jordan\'s answer', tell: ['The conversation stays on the record', 'An attorney who opens Jordan\'s page tomorrow can read every line.'] },
          { by: 'us', text: 'Thank you. I will show this to an attorney today. Can we call you tomorrow at 2 PM?', go: 'Reply from HubSpot', tell: ['A free reply, for 24 hours', 'After each message from the person, WhatsApp gives you 24 hours to answer freely. The clock is above the reply box.'], task: 'Call Jordan, Wednesday 2 PM' },
          { by: 'time', key: 'wa', go: 'Let a day pass', tell: ['The window has closed', 'Jordan did not answer. After 24 hours, WhatsApp only lets you send a message it has approved in advance.'] },
          { by: 'tpl', text: 'Hello Jordan, this is a reminder of your call with Merrowfield Legal today at 2 PM. Reply here if you need another time.', go: 'Send an approved reminder', tell: ['An approved reminder goes out', 'It is allowed because Jordan agreed to WhatsApp messages and the text was approved. HubSpot can also send it by itself before each call.'] },
          { by: 'them', text: 'Thank you, 2 PM is fine.', go: 'Send Jordan\'s answer', tell: ['The window is open again', 'Jordan\'s answer starts a new 24 hours.'] }]
      },
      ms: {
        app: 'Messenger', name: 'Casey', head: 'Merrowfield Legal', sub: 'Law firm', hours: 24,
        script: [
          { by: 'them', text: 'Hi, do you help when debt collectors call me at work?', go: 'Send Casey\'s message', tell: ['A stranger writes to your page', 'Messenger does not pass on an email address or a phone number, so HubSpot cannot tell who this is yet.'], contact: { how: 'Not linked to a contact', rows: [['Came from', 'Facebook page']] } },
          { by: 'auto', text: 'Thank you for writing to Merrowfield Legal. A person will answer soon. In case we get cut off, what are your email address and phone number?', go: 'Let the automatic reply answer', tell: ['An automatic reply asks how to reach Casey', 'It works at night too. The question matters, because Messenger limits how long you can answer.'] },
          { by: 'them', text: 'casey.monroe@example.com, (646) 555-0163', go: 'Send Casey\'s answer', tell: ['Now there is a contact', 'With an email address, the conversation can be linked to a contact. If Casey ever sent a form, both are together.'], contact: { how: 'Linked by email address', name: 'Casey Monroe', rows: [['Email', 'casey.monroe@example.com'], ['Phone', '(646) 555-0163'], ['Came from', 'Facebook page'], ['Stage', 'New lead']] } },
          { by: 'us', text: 'Thank you, Casey. There are limits on calling people at work, and an attorney can tell you what applies to you. When did they last call?', go: 'Reply from HubSpot', tell: ['Alex takes over', 'The answer appears in Casey\'s Messenger under your firm\'s name.'] },
          { by: 'them', text: 'Yesterday, twice. My manager picked up.', go: 'Send Casey\'s answer', tell: ['Useful for the case', 'The date and the details are written down, in Casey\'s own words.'], task: 'Call Casey today' },
          { by: 'time', key: 'ms', go: 'Let a day pass', tell: ['Automatic messages stop after 24 hours', 'A person on your team can still answer for up to seven days after Casey\'s last message.'] },
          { by: 'us', text: 'Hi Casey, we tried to call you this morning. Is there a better time to reach you?', go: 'Reply from HubSpot', tell: ['A person can still reply', 'This one is written by Alex, so it is allowed.'] },
          { by: 'time', key: 'wk', go: 'Let a week pass', tell: ['Now Messenger is closed', 'You can no longer write there. Because the first reply asked for a phone number, you can still call.'] }]
      },
      how: [['Connect the channel', 'WhatsApp needs a business number, Messenger needs your Facebook page. Each is added to the inbox once.'], ['Decide who answers', 'Messages go to the same people and follow the same office hours as the website chat.'], ['Everything lands on the record', 'The conversation is on the contact, next to the forms, calls and debts.']],
      why: 'Without a shared inbox, messages sit on one person\'s phone. When that person is off, nobody answers, and the firm has no copy of what was said. Here the whole team sees the thread, and so does the attorney.',
      compare: [['', 'WhatsApp', 'Facebook Messenger'], ['What you connect', 'A business phone number', 'Your Facebook page'], ['How HubSpot recognizes the person', 'By phone number', 'After the person gives an email address'], ['Free replies', '24 hours after their last message', '24 hours, and up to 7 days when a person replies'], ['After that', 'Approved templates, if the person agreed', 'Phone or email'], ['HubSpot edition', 'Marketing or Service Hub Professional', 'Depends on how many people answer'], ['Good to know', 'Your number can stay in the WhatsApp Business app on a phone', 'Collect the phone number early']],
      needs: ['WhatsApp: a phone number, a Meta business account and its administrator, plus a HubSpot super admin.', 'WhatsApp templates: written with you and sent to Meta for approval. HubSpot includes 1,000 template messages a month. Your form also needs a line where people agree to WhatsApp messages.', 'Messenger: a Facebook page administrator who signs in once.', 'Instagram messages are answered in HubSpot too, in the social tool from the previous page, not in this inbox.'],
      rules: 'WhatsApp does not accept debt collection businesses. Your firm defends people against them, but the two can look alike to a reviewer, so we ask Meta to confirm before you print the number anywhere. Marketing messages to US numbers have been paused by Meta since April 2025, so plan WhatsApp for answers and reminders, not promotions.',
      next: [['/media/results', 'Next: what the money brought']]
    },

    results: {
      route: '/media/results', eyebrow: 'Ads, social and messages · 6 of 6',
      title: 'Which ad brought <em>clients</em>, not clicks',
      lede: 'With ads and clients in one system, you can judge a campaign by what it brought. Change the question below and watch the order change.',
      pickTitle: 'Judge the ads by',
      pick: [['cpc', 'Cost per click', 'What the ad platforms show first'], ['cpi', 'Cost per inquiry', 'Forms, chats and calls'], ['cpa', 'Cost per client', 'First payment cleared']],
      say: { cpc: 'By clicks, the Facebook ad to the website looks best. A click is only a visit.', cpi: 'By inquiries, the instant form wins easily. Its forms are quick to send.', cpa: 'By clients, the Google campaign about lawsuits comes first, although its clicks cost the most.' },
      head: ['Campaign', 'Spent', 'Clicks', 'Inquiries', 'Clients', 'Cost per client'], low: 'Lowest', chart: 'Cost for each campaign, lowest first', sample: 'Invented numbers for one sample month. They show how the report works, not what to expect.',
      rows: [['Google · Respond in time', 6200, 410, 62, 11], ['Google · Stop the calls', 3100, 390, 41, 4], ['Meta · Court papers, website', 2400, 1180, 38, 4], ['Meta · Court papers, instant form', 1800, 640, 72, 2], ['LinkedIn · HR teams', 900, 75, 9, 1]],
      how: [['Costs come from the ad accounts', 'HubSpot reads the amount spent on each campaign. Nobody copies numbers into a spreadsheet.'], ['Inquiries come from everywhere', 'Forms, chats, native forms and messages are contacts with a source.'], ['Clients come from your boards', 'When a first payment clears, the client counts for the ad that started it.']],
      why: 'A budget meeting is short when everyone looks at the same table. You move money from campaigns that bring forms to campaigns that bring clients, and you can say why.',
      note: 'Phone calls need call tracking that is connected to HubSpot. Without it, a caller has a source only when someone on your team records it.',
      needs: ['Costs and results by campaign: the ads tool, in every HubSpot edition.', 'Reports that give credit to several ads for one client: Marketing Hub Professional or higher.', 'Results sent back to the platforms: Marketing Hub Starter or higher. The edition sets how many kinds of results you can send.'],
      next: [['/scope', 'What we would build'], ['/next-steps', 'Next steps']]
    }
  };

  /* the introduction page, drawn by views.js like the other pages */
  function card(tag, title, text, to) { return '<a href="#' + to + '" class="xl-card"><span class="xl-tag">' + tag + '</span><h3>' + title + '</h3><p>' + text + '</p></a>'; }
  function table(rows) { return '<table class="xl-table"><thead><tr>' + rows[0].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  D.pages['/media'] = {
    eyebrow: 'Ads, social and messages', title: 'Every way people <em>find</em> you, in one place',
    lede: 'Google, Facebook, Instagram, LinkedIn, WhatsApp and Messenger can all be connected to HubSpot. These six simulations show what a person sees, what your team sees and what you learn.',
    body: '<div class="xl-prose"><h2>Paid ads</h2></div><div class="xl-grid">' +
        card('1', 'Google ads', 'An ad to your website, and a form that opens on Google.', '/media/google') +
        card('2', 'Facebook and Instagram ads', 'A regular ad beside a native one, with the same person and the same words.', '/media/meta') +
        card('3', 'LinkedIn ads', 'For HR teams and other people who send you clients.', '/media/linkedin') +
      '</div><div class="xl-prose"><h2>Posts, messages and results</h2></div><div class="xl-grid">' +
        card('4', 'Posts without a budget', 'Write once, publish to every page and answer comments in one list.', '/media/social') +
        card('5', 'WhatsApp and Messenger', 'Both in the inbox your team already uses for website chats.', '/media/inbox') +
        card('6', 'What the money brought', 'Compare campaigns by clients instead of clicks.', '/media/results') +
      '</div><div class="xl-prose"><h2>What is real here, and what is simulated</h2><p>The website and the HubSpot account in the rest of this proposal are working systems. The pages in this part are simulations, because the demo firm is invented and has no ad accounts, pages or WhatsApp number. The website that opens after a click is the real demo website. The rest follows HubSpot\'s and the platforms\' own documentation, as it stood in December 2026.</p><p>In your project, we connect your accounts and test each path with a real ad and a real message before you rely on it.</p><h2>What each connection brings</h2></div>' +
      table([['You connect', 'What comes into HubSpot', 'What can go back'], ['<b>Google Ads</b>', 'Campaigns, costs, clicks, and leads from Google\'s own forms', 'Inquiries, qualified leads and clients'], ['<b>Facebook and Instagram ads</b>', 'Campaigns, costs, clicks, and leads from instant forms', 'Forms, and for instant forms also the later stages'], ['<b>LinkedIn ads</b>', 'Campaigns, costs, clicks, and leads from lead gen forms', 'Stage changes, such as "Client"'], ['<b>Facebook, Instagram and LinkedIn pages</b> ' + PRO, 'Posts, comments, mentions and results', 'Posts and replies'], ['<b>WhatsApp</b> <span class="xl-badge">Professional</span>', 'Messages, matched by phone number', 'Replies and approved templates'], ['<b>Facebook Messenger</b>', 'Messages to your page', 'Replies']]) +
      '<div class="xl-prose"><h2>Four words worth knowing</h2><ul><li><b>Regular ad:</b> a click opens your website.</li><li><b>Native form:</b> a form that opens inside Google, Facebook or LinkedIn, with the contact details already filled in.</li><li><b>Organic:</b> posts you do not pay for.</li><li><b>Template:</b> a message WhatsApp has approved in advance.</li></ul></div>',
    next: [['/media/google', 'Start with a Google ad']]
  };
})();
