// "Ask about my work" bot. Runs fully in the browser: no API key, no server.
// It scores each answer by word overlap with the question (plus synonyms) and
// returns the best match. Answers are written from the case studies on this site.
(function () {
  const BASE = document.currentScript.dataset.base || '';
  const L = (path, text) => `<a href="${BASE}${path}">${text}</a>`;

  const KB = [
    {k: 'hire hiring help team value offer engagement plan 90 days first bring approach business understand fit with what would do for my', a: () =>
      `Nick starts by learning the business: one-on-ones with the people doing the work, mapping recurring tasks, and tracing numbers people argue about. Then he ships two quick wins, builds with the team, trains them, and measures the result. The ${L('work.html', 'Work with me page')} has his 90-day plan and a tool that shapes a plan for your team.`},

    {k: 'work working job current employer company now latest most recent role title netally channel account manager', a: () =>
      `Nick was most recently a Channel Account Manager at NetAlly, a network diagnostics company that sells through two-tier distribution. He covered Anixter/WESCO, two other national distributors and over 1,600 smaller resellers, and finished at 166% of a $5.4M annual bookings quota. He's now looking for his next role. Full details are on his ${L('resume.html', 'resume')}.`},
    {k: 'previous past history career before jobs worked employers companies timeline where', a: () =>
      `Nick was most recently a Channel Account Manager at NetAlly, managing distributors and over 1,600 resellers. Before that, he was a strategic planner and vendor manager at Tessco Technologies, a distributor of wireless and network infrastructure products. He grew a supplier portfolio from $33M to $53M in 12 months. He started his career at Johns Hopkins University and Johns Hopkins Hospital in contracts, compliance, and IT. Since 2026 he has also done independent consulting. See his ${L('resume.html', 'resume')}.`},
    {k: 'college university school degree education study studied graduate major umd maryland bachelor', a: () =>
      `Nick has a bachelor's degree in Environmental Science from University of Maryland Global Campus (formerly UMUC).`},
    {k: 'live lives living located location based city state timonium area hometown', a: () =>
      `Nick is based in Timonium, Maryland, near Baltimore.`},
    {k: 'tools software salesforce dynamics sap crm competencies strengths good at', a: () =>
      `On his resume: Salesforce, Dynamics (CRM), Outreach, Power BI, Tableau, Excel, PowerPoint, SAP and Claude. His core strengths are distributor management, reseller and MSP partners, partner recruitment and tiering, partner programs (deal registration, SPIFFs, MDF, rebates), partner enablement, POS analysis and product launches.`},
    {k: 'who nick about background summary yourself intro introduce', a: () =>
      `Nick Brown is a channel manager whose career runs through IT, compliance, contracts, distribution, and channel sales. He most recently managed over 1,600 reseller partners at a network diagnostics company that sells through two-tier distribution. Before that he was a vendor manager and strategic planner at a distributor, so he has worked both sides of the vendor and distributor relationship. This site shows the AI and data work he built in that role.`},
    {k: 'ai claude how use llm tools approach workflow pair program prompt', a: () =>
      `Nick drives the work and Claude helps him build it. He sets the goal from what the business needs and writes the rules and definitions, Claude helps write the code, and he checks every number against the source. He also built 11+ reusable Claude skills for recurring work (POS analysis, partner vetting, account plans, weekly reports) and a context file so every session starts with his accounts, channel model, and writing rules. See ${L('projects/claude-skills.html', 'Claude skills and AI workflow')}.`},
    {k: 'python code scripts programming language stack tech built', a: () =>
      `Most of the work is Python (csv, openpyxl, json) feeding self-contained HTML pages with Chart.js. A one-click batch file runs the whole chain each morning: scrub new distributor files, append to the POS ledger, rebuild the Excel dashboard, the tracker, and the insights page. The code for each piece is on its project page and in the ${L('code/', 'code folder')}.`},
    {k: 'dashboard insights partner page month picker repeat returning new gone quiet', a: () =>
      `The Partner Insights page answers who is buying, who is new, who came back, and who went quiet in any month. Python embeds the data and the browser does the month math, so the picker re-anchors every card, chart, and table without a rebuild. A BDR used its Declining, Stopped, and Gone Quiet buckets to work 336 partners in three waves. ${L('projects/partner-insights.html', 'Read it')} or ${L('demos/partner-insights.html', 'open the live demo')}.`},
    {k: 'tracker daily projection forecast month end seasonal pace run rate', a: () =>
      `The daily tracker rebuilt itself every morning from distributor POS files. Its month-end projection paces month-to-date revenue against how that calendar month normally books, because July is back-loaded and August is front-loaded. A flat run rate gets both wrong. Monthly forecasts used bear, base, and bull cases. ${L('projects/daily-tracker.html', 'Read it')} or ${L('demos/tracker.html', 'open the demo')}.`},
    {k: 'data quality clean dedupe duplicate double counting messy fix errors ledger merge', a: () =>
      `Nick found that cumulative distributor files were being added twice, because the line ID hashed raw Excel values (line 3 vs 3.0). One month read 93% high. He fixed the ID and wrote a cleanup script that skips rows it cannot safely tell apart. He also merged about 90 name splits, pulled 79 end users out of the reseller list and backfilled a missing month. ${L('projects/ledger-cleanup.html', 'See the cleanup')}.`},
    {k: 'segment segmentation tiers recency active slipping dormant lapsed target list', a: () =>
      `He replaced revenue bands with recency segments: Active (bought in 90 days), Slipping (4 to 12 months quiet), Dormant (13 to 24) and Lapsed (25+). Recency says who to call next, revenue bands do not. Partners were also tiered as Own It, Convert It, and Automate It. ${L('projects/segmentation.html', 'Try the segment explorer')}.`},
    {k: 'attribution impact measure causation selection effect touched untouched baseline proof', a: () =>
      `Partners he touched were up 28.5% on trailing 12 while untouched partners were down 11.1%. He did not claim that as impact. Outreach had just started, so the gap was a selection effect: it proved the targeting picked the right partners. He froze a baseline to rerun once the window was fair. ${L('projects/segmentation.html', 'More on this')}.`},
    {k: 'results numbers revenue quota growth performance achievement win', a: () =>
      `Nick finished at 166% of a $5.4M annual bookings quota, all sold through partners. He got a national distributor back to its pre-decline sales level within a quarter, grew a Cisco-focused reseller 66% in a year, and opened GHA Technologies as a new route that brought in just under $125K in 1.5 quarters. At Tessco he grew a supplier portfolio from $33M to $53M in 12 months.`},
    {k: 'skills claude custom list pos analysis vetting escalation email account planning weekly report', a: () =>
      `Custom skills include pos-analysis, partner-vetting, account-planning, weekly-activity-report, escalation-email, contact-finder, cold-email, copy-editing, and sales-enablement, plus a branded slide skill for QBR decks. Each one encodes how he actually does the task, so the output starts close to done. ${L('projects/claude-skills.html', 'See the skills')}.`},
    {k: 'vetting partner application approve decline hold inbound reseller qualify', a: () =>
      `His partner vetting rule: never approve on self-reported answers. Verify distributor activity first, ask open questions, flag competing lines and coverage gaps, and then recommend approve, hold or decline in one line. ${L('projects/claude-skills.html#vetting', 'Try the vetting demo')}.`},
    {k: 'offer builder salon color sales tool configurator order erp sap side project consulting consult freelance', a: () =>
      `The Offer Builder is consulting work for a global hair care company's salon color business. Its reps walk a new salon through each product line, and the tool maps their picks to promo order codes, sizes one shared starter kit by total units, and produces copy-paste lines for ERP entry. ${L('projects/offer-builder.html', 'Read it')} or ${L('demos/offer-builder.html', 'try it')}.`},
    {k: 'real data confidential fake synthetic masked privacy names numbers', a: () =>
      `Everything in the demos is synthetic. Partner names, end users, invoices, and dollars were generated to match the shape of the real ledger, then run through the same code. The ${L('code/make_synthetic_ledger.py', 'generator script')} is public.`},
    {k: 'this site bot chatbot how built work you are', a: () =>
      `This site is static HTML on GitHub Pages. I am a small search bot that runs in your browser. I match your question against answers written from the case studies. There is no AI model behind me and nothing you type leaves the page.`},
    {k: 'contact hire reach email linkedin talk interview resume available', a: () =>
      `Email Nick at <a href="mailto:nicholas.brown.umd@gmail.com">nicholas.brown.umd@gmail.com</a> or find him on <a href="https://www.linkedin.com/in/nick--brown" target="_blank" rel="noopener">LinkedIn</a>. His resume is ${L('resume.html', 'here')}.`},
    {k: 'roles job looking want next position channel enablement operations', a: () =>
      `Nick is looking at channel and partner management, partner enablement, and AI enablement roles, especially ones where AI adoption is part of the job.`},
    {k: 'newsletter campaign marketing email open rate webinar launch', a: () =>
      `He ran a six-issue plain-text partner newsletter (opens 23 to 28%, one short subject hit 67%) and a product launch newsletter that reached about 1,030 people. He also found the old list reached only 30 of 450 buying partners with a 23% hard bounce rate, and rebuilt it from the ledger.`},
    {k: 'excel powerpoint deck qbr report heat map xlsx pptx', a: () =>
      `Alongside the web pages he built Excel deliverables from POS data (YoY reports, monthly heat maps with sparklines, product deep-dives), an Excel dashboard with red/yellow/green partner status, and QBR decks generated from code.`},
    {k: 'remote hybrid onsite office relocate relocation commute in person travel', a: () =>
      `Nick works remote today and is looking for remote roles. He is also open to hybrid work near Baltimore for the right role. For travel needs on a specific role, ask him directly.`},
    {k: 'available availability consulting consultant freelance contract contractor part time project start', a: () =>
      `Yes. Nick is open to consulting and freelance projects as well as full-time roles. The salon offer builder on this site was a consulting project. ${L('work.html', 'Shape a plan for your team')} or email him to talk.`},
    {k: 'manage management lead leader leadership people direct reports supervise team led', a: () =>
      `Nick's roles have been individual contributor roles with a lot of leading across teams. He trained a national distributor's full sales team, ran supplier and distributor QBRs, escalated to a partner's VP and CRO, and built the call lists a BDR worked from for 336 partners.`},
    {k: 'biggest accomplishment proud best achievement highlight', a: () =>
      `Two stand out. At NetAlly he finished at 166% of a $5.4M annual bookings quota. At Tessco he grew a supplier portfolio from $33M to $53M in 12 months. On the data side, he caught a month in the sales ledger reading 93% high before it reached leadership.`},
    {k: 'train training trained teach teaching taught enablement workshop', a: () =>
      `Training runs through his whole career. At Johns Hopkins he trained people on technology. At NetAlly he trained a national distributor's full sales team for a utilities and rail push and ran partner enablement for two product launches. He also builds AI workflows written down so a whole team can use them.`},
    {k: 'distributor distributors distribution two tier anixter wesco ingram synnex', a: () =>
      `Nick has worked both sides of distribution. At Tessco, a distributor, he grew a supplier portfolio from $33M to $53M. At NetAlly, a vendor, he covered Anixter/WESCO and two other national distributors, ran their QBRs, and used their POS data to find growth and problems early.`},
    {k: 'certification certifications certified certificate license', a: () =>
      `No certifications are listed on his resume. Email Nick if a specific one matters for your role.`},
    {k: 'salary pay compensation rate rates cost price expect expectation', a: () =>
      `Nick prefers to talk about compensation and rates directly. Email him at <a href="mailto:nicholas.brown.umd@gmail.com">nicholas.brown.umd@gmail.com</a>.`},
    {k: 'fun hobby hobbies personal free time family interests outside', a: () =>
      `This site sticks to work. Ask Nick when you talk to him.`},
    {k: 'how many partners resellers book size accounts managed manage', a: () =>
      `At NetAlly Nick covered three national distributors and over 1,600 smaller resellers and MSPs.`},
    {k: 'why should hire strengths stand out different unique', a: () =>
      `He has worked both sides of the channel, as a vendor and as a distributor, and he builds his own data tools instead of waiting for them. His work here shows the pattern: find what's wrong in the numbers, fix it, and leave a tool the team keeps using. ${L('work.html', 'See what he would do for your team')}.`},
    {k: 'how long years experience tenure dates when started', a: () =>
      `Johns Hopkins from 2007 to 2023 (contracts, compliance, and IT), Tessco from 2023 to 2025 (vendor management), NetAlly from 2025 to 2026 (channel), and independent consulting since 2026. The ${L('resume.html', 'resume')} has the full history.`},
  ];
  const SYN = {aio: 'ai', ml: 'ai', gpt: 'ai', chatgpt: 'ai', anthropic: 'claude', py: 'python', viz: 'dashboard',
    chart: 'dashboard', charts: 'dashboard', report: 'dashboard', clean: 'clean', cleanup: 'clean', duplicates: 'duplicate',
    forecasting: 'forecast', predict: 'forecast', projection: 'projection', segments: 'segment', tier: 'tiers',
    hiring: 'hire', job: 'job', jobs: 'job', fake: 'fake', real: 'real', privacy: 'privacy', hello: 'intro', hi: 'intro', hey: 'intro'};
  const STOP = new Set('the a an and or of to in on for is are was were do does did how what why who with my your his he it this that you me can i about tell show any'.split(' '));
  const toks = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => SYN[w] || w).map(w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);
  const LOW = new Set(['nick', 'work', 'where', 'people', 'know', 'have', 'get', 'good', 'experience', 'brown', 'open']);
  const IDX = KB.map(e => new Set(toks(e.k)));

  // Fallback: search the resume line by line and quote the best match.
  function searchResume(t) {
    const R = window.RESUME || [];
    let best = null, top = 0;
    R.forEach(r => {
      const words = new Set(toks(r.t + ' ' + r.o + ' ' + r.s));
      let sc = r.s === 'Core Competencies' ? -1 : 0;
      t.forEach(w => { if (words.has(w)) sc += LOW.has(w) ? 0.5 : (w.length > 4 ? 2 : 1); });
      if (sc > top) { top = sc; best = r; }
    });
    if (!best || top < 2) return null;
    const where = best.o ? `at ${best.o}` : (best.s ? `under ${best.s}` : '');
    return {score: top, text: `From Nick's resume${where ? ' (' + where + ')' : ''}: ${best.t} ${L('resume.html', 'See the full resume')}.`};
  }
  const ORG = [
    [/hopkins|jhu|jhh/i, () => `Nick started his career at Johns Hopkins University and Johns Hopkins Hospital in Baltimore. As an IT / Multimedia Specialist he led a new vendor management system project, negotiated 30+ vendor contracts and cut tech spend 15%. As a Compliance Specialist he credentialed 218 providers during COVID-19. As a Contract and Sponsored Project Specialist he negotiated sponsor research agreements, some worth millions. ${L('resume.html', 'See the full resume')}.`],
    [/tessco/i, () => `At Tessco Technologies, a distributor of wireless and network infrastructure products, Nick was a strategic planner and vendor manager. He grew a supplier portfolio from $33M to $53M in 12 months, with $13M in gross profit, improved a supplier KPI index 30%, and cut product launch effort 40%. ${L('resume.html', 'See the full resume')}.`],
    [/\b(umd|umuc|university of maryland)\b/i, () => `Nick has a bachelor's degree in Environmental Science from University of Maryland Global Campus (formerly UMUC).`],
  ];
  function answer(q) {
    if (/how long|what year|when did|dates/i.test(q)) return KB.find(e => e.k.startsWith('how long')).a();
    for (const [re, f] of ORG) if (re.test(q)) return f();
    const t = toks(q);
    let best = -1, score = 0;
    IDX.forEach((set, i) => {
      let s = 0;
      t.forEach(w => { const wt = LOW.has(w) ? 0.5 : (w.length > 3 ? 2 : 1); if (set.has(w)) s += wt; else if (w.length > 3) for (const k of set) if (k.length > 3 && (k.startsWith(w) || w.startsWith(k))) { s += 1; break; } });
      if (s > score) { score = s; best = i; }
    });
    const hit = searchResume(t);
    if (hit && hit.score >= score + 2) return hit.text;
    if (best >= 0 && (score >= 1 || t.every(w => LOW.has(w)))) return KB[best].a();
    if (hit) return hit.text;
    return `I'm a simple search bot, so I don't have an answer for that one. Try asking about his jobs, results, or how he uses AI. Or email Nick at <a href="mailto:nicholas.brown.umd@gmail.com">nicholas.brown.umd@gmail.com</a>.`;
  }

  const SUG = ['What would Nick do for my team?', 'How does Nick use AI?', 'Where did Nick work?', 'What results did he get?', 'Is this real data?'];
  const html = `<button id="botBtn" aria-controls="bot" aria-expanded="false">Ask about my work</button>
  <div id="bot" role="dialog" aria-label="Ask about my work">
    <div class="top"><div><b>Ask about Nick's work</b><span>Runs in your browser. Answers come from this site.</span></div><button id="botX" aria-label="Close">&times;</button></div>
    <div id="botLog" aria-live="polite"></div>
    <form id="botForm"><input id="botIn" placeholder="Ask a question" autocomplete="off"><button>Ask</button></form>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
  const log = document.getElementById('botLog'), box = document.getElementById('bot'), btn = document.getElementById('botBtn');
  function add(text, who) { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = text; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function sugs() { const d = document.createElement('div'); d.className = 'sugs'; d.innerHTML = SUG.map(s => `<button type="button">${s}</button>`).join(''); d.querySelectorAll('button').forEach(b => b.onclick = () => ask(b.textContent)); log.appendChild(d); }
  function ask(q) { if (!q.trim()) return; add(q.replace(/</g, '&lt;'), 'me'); setTimeout(() => add(answer(q), 'bot'), 180); }
  let started = false;
  function toggle(open) { box.classList.toggle('on', open); btn.setAttribute('aria-expanded', open);
    if (open && !started) { started = true; add(`Hi. I can answer questions about Nick's projects, how he uses AI, and what he found in the data. Pick one or type your own.`, 'bot'); sugs(); }
    if (open) document.getElementById('botIn').focus(); }
  btn.onclick = () => toggle(!box.classList.contains('on'));
  document.getElementById('botX').onclick = () => toggle(false);
  document.getElementById('botForm').onsubmit = e => { e.preventDefault(); const i = document.getElementById('botIn'); ask(i.value); i.value = ''; };
  document.querySelectorAll('[data-ask]').forEach(el => el.onclick = e => { e.preventDefault(); toggle(true); ask(el.dataset.ask); });
  window.__botAnswer = answer;
})();
