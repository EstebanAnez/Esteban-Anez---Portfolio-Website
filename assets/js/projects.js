/* ============================================================
   projects.js, project data + rendering.
   ------------------------------------------------------------
   HOW TO EDIT YOUR PROJECTS
   All project content lives in the `portfolioData.projects` array
   below. Edit, add, or remove objects to update the site, no other
   file needs to change. Every field is optional except `id` and
   `title`; empty fields are simply not displayed.

   IMPORTANT: the data must stay embedded in this file. Do not move
   it to a JSON file loaded with fetch(), fetch() is blocked when
   the site is opened directly from the file system (file://).
   ============================================================ */

var portfolioData = {
  projects: [
    {
      id: 'yupana',
      homeResult: 'In its sample data, it flagged 5 of 68 upcoming production orders at risk, worth $11.9M, with the reasons for each one',
      title: 'Yupana: An AI Analyst for Purchasing and Supplier Data (ForgeHacks)',
      summary:
        'An AI analyst for purchasing and supplier data that checks the data before it answers and shows the rows and SQL behind every number.',
      description:
        'Yupana is an AI analyst for purchasing and supplier data. It runs four checks on raw SAP style tables before it answers, and it shows the rows and SQL behind every number. A Verified badge appears only when the totals match the risk engine, and the results can be handed off to a Google Sheet with live formulas. I built it solo for ForgeHacks in December 2026.',
      image: 'assets/projects/yupana.png',
      imageAlt: 'Yupana: Every number. Verified. The supply chain analyst that shows its work.',
      category: 'Supply Chain & AI',
      date: 'December 2026',
      organization: 'ForgeHacks',
      context: 'Solo build',
      problem:
        'An AI answer about purchasing is only as good as the data under it. When one supplier is entered twice, its spend is split and the ranking is wrong, and nobody can tell from the answer alone.',
      objective:
        'Check the data first, then answer in a way anyone can verify: the rows, the SQL and totals that match.',
      process: [
        'Ran four checks on raw SAP style tables before any question is answered',
        'Built a risk engine that flags upcoming production orders at risk and gives readable reasons for each one',
        'Gave the model metric definitions to work from instead of raw tables alone',
        'Added a Verified badge that shows only when the totals match the risk engine',
        'Built the Google Sheet hand off with live formulas and a Check tab that compares the totals',
        'Measured accuracy and safety with a fixed set of questions, and backed the code with 1,089 tests across 175 commits'
      ],
      tools: ['Python', 'DuckDB', 'SQL', 'Streamlit', 'OpenAI API', 'sqlglot', 'Google Sheets API', 'Playwright', 'GitHub Actions'],
      skills: ['Supply chain analytics', 'AI engineering', 'Data quality', 'AI evaluation'],
      results: [
        'Found a supplier entered twice: #11 and #13 as separate records, #4 with $45.0M once merged',
        'Found 5 of 68 upcoming production orders at risk, worth $11.9M, each with readable reasons',
        'With its metric definitions, the same model went from 5 of 31 (16%) on raw tables to 30.0 of 31 on average (97%) across three runs',
        '8 of 8 on safety',
        'The Check tab in the Google Sheet read back 178 of 178 totals matching'
      ],
      gallery: [
        {
          src: 'assets/images/projects/yupana-analyst-answer.webp', width: 1200, height: 675,
          alt: 'Yupana answering which production orders are at risk: 5 orders, $11.9M, a Verified badge and a table with the reasons for each order',
          caption: 'The Analyst: 5 orders at risk, $11.9M, with the Verified badge.'
        },
        {
          src: 'assets/images/projects/yupana-data-health.webp', width: 1191, height: 915,
          alt: 'Yupana Data health page with four checks and a note that one supplier appears twice, moving from #11 and #13 to #4 once merged',
          caption: 'Data health: four checks, and the supplier that was entered twice.'
        },
        {
          src: 'assets/images/projects/yupana-supply-risk.webp', width: 1191, height: 445,
          alt: 'Yupana Supply risk page showing 5 of 68 production orders at risk, worth $11.9M',
          caption: 'Supply risk: 5 of 68 upcoming production orders, $11.9M.'
        },
        {
          src: 'assets/images/projects/yupana-sheets-check.webp', width: 744, height: 704,
          alt: 'Yupana Workbook ready window listing the workbook tabs, with a Verified badge and 178 of 178 totals matching',
          caption: 'The Google Sheet hand off, with 178 of 178 totals matching.'
        }
      ],
      lessons:
        'Clear definitions matter as much as the model. The model stayed the same, and its answers went from 16% to 97% right once it knew what each metric meant.',
      githubUrl: 'https://github.com/EstebanAnez/yupana',
      liveUrl: 'https://yupana.streamlit.app/?tour=1',
      videoUrl: 'https://youtu.be/wsjGqY6QA0M',
      siteUrl: 'https://yupana-analyst.vercel.app',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Supply Chain', 'AI', 'SQL', 'Python'],
      featured: false
    },
    {
      id: 'testigo',
      title: 'Testigo: Witness for Person to Person Dollar Deals (Long Tail Hackathon)',
      summary:
        'A native Android app for the Solana Seeker that checks a dollar offer against a fair rate from live CoinGecko data, then watches Solana while you get paid and catches fake tokens and short payments.',
      description:
        'In Bolivia and across Latin America, people protect their savings by buying dollars from strangers in WhatsApp groups, and more of those deals now settle in USDT. The scams are simple: a token named "Tether USD" that is not real USDT, or a payment that arrives short. Testigo ("witness" in Spanish) sits in the middle of the deal. It reads an offer pasted or shared from a chat, judges the rate against CoinGecko data and local exchanges, shows a Solana Pay QR for the exact amount, verifies the payment on chain by mint, owner and amount, and anchors a receipt that both sides sign. It was built for the CoinGecko and Superteam Long Tail hackathon, Seeker Mobile Apps track.',
      image: 'assets/projects/testigo.png',
      imageAlt: 'Testigo: fake USDT caught, shown on a phone payment request screen',
      category: 'Blockchain & AI',
      date: 'December 2026',
      organization: 'Long Tail Hackathon by CoinGecko and Superteam, Seeker Mobile Apps track',
      context: 'Built in four days; results announced December 22, 2026',
      problem:
        'People trading dollars person to person cannot easily tell whether a rate is fair, whether the token they received is real USDT, or whether the full amount arrived before they hand over cash.',
      objective:
        'Give both sides of an in person deal a neutral witness that reads the chain, not the payer\'s screen, and leaves a receipt both can trust.',
      process: [
        'Built the Android app in React Native and Expo on Solana Mobile\'s template, with Mobile Wallet Adapter and Seeker Connect',
        'Parsed offers in Spanish and English, including local number formats and slang, into a Fair, Expensive or Too good to be true verdict',
        'Built a Hono proxy on Vercel that keeps the CoinGecko API key off the phone and serves fair ranges for seven currencies',
        'Verified payments on chain through Solana Pay references, checking mint, owner, amount and confirmation to flag fake tokens and short payments',
        'Added a receipt flow where both sides sign the deal hash and the hash is anchored in a devnet memo',
        'Shipped a signed release APK with a judge mode, 276 app tests and 85 proxy tests running in CI'
      ],
      tools: ['React Native', 'Expo', 'TypeScript', 'Solana Kit', 'Solana Pay', 'Mobile Wallet Adapter', 'CoinGecko API', 'Hono', 'Vercel'],
      skills: ['Mobile app development', 'Payments product design', 'Fraud detection', 'Product delivery'],
      results: [
        'Signed release APK on GitHub that runs end to end on devnet, with live CoinGecko data',
        'Catches fake USDT and short payments from real devnet transfers and explains each verdict in plain words',
        'Submitted to the Seeker Mobile Apps track, one of about 430 entries in that track and 4,000 across the hackathon'
      ],
      lessons:
        'Start from a problem you have seen up close. Every design choice was easier because I knew exactly how these deals happen back home.',
      githubUrl: 'https://github.com/EstebanAnez/testigo',
      liveUrl: '',
      videoUrl: 'https://youtu.be/mo7wvjigmIk',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Blockchain', 'Payments', 'Mobile', 'Full Stack'],
      featured: false
    },
    {
      id: 'safesend',
      homeResult: 'Working testnet app covered by 434 tests, 3rd place at the KU Blockchain Institute capstone',
      title: 'SafeSend Payee Check: Confirmation of Payee for Stablecoin Payouts',
      summary:
        'Stops businesses from paying the wrong wallet. Payees prove they control their address with a free signature, and every payout row is checked for lookalike addresses before anything is sent.',
      description:
        'Stablecoin payouts are irreversible, and finance teams paste wallet addresses from spreadsheets, invoices and emails. SafeSend brings the bank world\'s Confirmation of Payee to stablecoins. Each payee verifies their wallet once with a free EIP-712 signature, an address change needs approval from the old verified wallet, and every payout row comes back as Verified payee, Needs approval or Do not send, with the reason. It also offers an API any payout tool can call before sending, an exportable audit log and "Was this you?" alerts. It became our capstone for the KU Blockchain Institute Accelerator, where it placed third.',
      image: 'assets/projects/safesend.png',
      imageAlt: 'SafeSend logo with the tagline Check before you send',
      category: 'Blockchain & AI',
      date: 'December 2026',
      organization: 'KU Blockchain Institute (KUBI) Accelerator capstone',
      context: 'Cohort capstone with Ameya; I led the build',
      problem:
        'A fake "we changed our wallet" email or a lookalike address copied from history can send an irreversible payout to a scammer. Researchers have counted about 270 million address poisoning attacks on Ethereum and BSC.',
      objective:
        'Make a wallet address as trustworthy as a verified bank account before a business releases a payout.',
      process: [
        'Designed the payee verification flow with EIP-712 signatures, including smart wallets that are not yet deployed (ERC-6492)',
        'Built a rules engine that checks each payout row for unverified payees, changed addresses, cooling off periods and lookalikes of verified addresses',
        'Built the Next.js app, CSV payout check, approval flow with logged notes, audit log export and a public check API',
        'Tested it with 434 unit and integration tests, browser accessibility checks and a frozen evaluation set'
      ],
      tools: ['Next.js', 'TypeScript', 'viem', 'wagmi', 'Base Sepolia', 'EIP-712', 'Vitest', 'Playwright', 'Vercel'],
      skills: ['Payments risk', 'Product design', 'Full stack development', 'Team leadership'],
      results: [
        '3rd place, KU Blockchain Institute Accelerator capstone (December 2026)',
        'Live testnet prototype with a public demo and an API for payout tools'
      ],
      lessons:
        'Judges asked for more of the trust logic to live on chain. A strong payments product still has to show clearly why the blockchain part matters, and that is the next step for SafeSend.',
      githubUrl: 'https://github.com/EstebanAnez/safesend',
      liveUrl: 'https://safesend-one.vercel.app/business',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Blockchain', 'Payments', 'Risk', 'Full Stack'],
      featured: false
    },
    {
      id: 'agent-tip-jar',
      title: 'Agent Tip Jar: An AI Agent That Pays on Solana (Solana Challenge Winner)',
      summary:
        'An AI agent with its own Solana wallet. It pays for APIs over HTTP 402 (x402), tips people from plain English requests and leaves an onchain receipt for every payment.',
      description:
        'Built during the Solana workshop at the University Blockchain Conference 2026. You tell Claude Code who to tip in plain English, and it sends SOL with a memo explaining why, in one transaction. A second flow shows an agent paying for an API by itself: the server answers with HTTP 402 and a price, the agent pays on devnet with a one time nonce, and the server checks the transaction on chain before returning the answer.',
      image: 'assets/projects/agent-tip-jar.png',
      imageAlt: 'Agent Tip Jar title slide with a terminal showing a tip sent on devnet',
      category: 'Blockchain & AI',
      date: 'November 2026',
      organization: 'Solana Challenge, University Blockchain Conference 2026',
      context: 'Individual build during the conference workshop',
      problem:
        'AI agents can call tools but cannot easily pay for them, and payments made by software need a clear record of why they happened.',
      objective:
        'Show an agent that can pay and get paid on Solana safely, with spending limits and a verifiable receipt for every transfer.',
      process: [
        'Wrote the tip script that sends a transfer and a memo in one transaction and prints an Explorer receipt',
        'Built a small paid API that answers with HTTP 402, a price and a single use nonce',
        'Built the agent loop that pays automatically, refuses anything over 0.01 SOL or off devnet, and retries with the signature',
        'Connected it to Claude Code with the Solana Developer MCP so plain English requests run the right command'
      ],
      tools: ['TypeScript', 'Solana Kit', 'x402', 'Claude Code', 'Solana MCP', 'Node.js'],
      skills: ['AI agents', 'Blockchain payments', 'API design'],
      results: [
        'Winner, Solana Challenge at UBC 2026',
        'Real devnet receipts for the API payment and tips, linked in the repo'
      ],
      lessons: 'Agents need guardrails before they need features. A hard spending cap made the demo safe to run in front of anyone.',
      githubUrl: 'https://github.com/EstebanAnez/agent-tip-jar',
      liveUrl: 'https://estebananez.github.io/agent-tip-jar/',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Blockchain', 'AI', 'Agents', 'Payments'],
      featured: false
    },
    {
      id: 'snippet',
      title: 'Snippet: Onchain Clip Licensing (UBC 2026 Hackathon)',
      summary:
        'License a short stream or podcast clip with one Face ID tap, and every creator in it gets paid in USDC in the same transaction.',
      description:
        'Snippet lets media outlets, editors and brands license short clips from streams and podcasts. A buyer picks a clip and a license tier, approves with a passkey instead of a crypto wallet, and a Solidity contract on Circle\'s Arc network records the license and splits the USDC payment to the creator, contributors and platform in one atomic transaction. QuickNode Streams pushes every sale to a live feed and Discord alerts, ElevenLabs transcripts power quote search and captions, and a Grok ops agent writes payout notes and reviews new clip submissions.',
      image: 'assets/projects/snippet.png',
      imageAlt: 'Snippet banner: license the moment, pay everyone in it',
      category: 'Blockchain & AI',
      date: 'November 2026',
      organization: 'University Blockchain Conference 2026 Hackathon, UT Austin',
      context: 'Hackathon project with Riya Kesavan and Aditya Kulkarni; I led the build',
      problem:
        'Reusing a ten second clip legally means finding every rights holder, agreeing on a price and paying each one separately, so most clips are either used without permission or not used at all.',
      objective:
        'Make licensing a clip as easy as buying a song, with instant and transparent payouts to everyone who owns a piece of it.',
      process: [
        'Wrote and tested the SnippetLicenses smart contract in Solidity with Foundry (27 tests), including atomic multi party USDC splits',
        'Built the Next.js app with Circle Modular Wallets so buyers pay with Face ID and Circle Gas Station covers gas',
        'Indexed LicenseIssued events with QuickNode Streams into Supabase for a live sales feed and Discord creator alerts',
        'Used ElevenLabs speech to text word timestamps for captions, quote search and licensing the exact words in a clip',
        'Built a Grok ops agent that reads the sales feed, emails payout notes and daily reports, and reviews submissions against listing rules'
      ],
      tools: ['Solidity', 'Next.js', 'TypeScript', 'Circle (Arc, USDC, passkeys)', 'QuickNode Streams', 'Supabase', 'ElevenLabs', 'Grok', 'Vercel'],
      skills: ['Smart contract development', 'Full stack development', 'Payments product design', 'Team leadership'],
      results: [
        'Deployed live on Arc testnet with real onchain purchases and three way payment splits settling in about a second',
        'Submitted to the Consumer Apps and Best Use of Arc tracks plus QuickNode, ElevenLabs and Grok bounties'
      ],
      lessons:
        'The best crypto UX hides the crypto. Passkeys and sponsored gas let a first time buyer pay in USDC without ever seeing a wallet or a seed phrase.',
      githubUrl: 'https://github.com/EstebanAnez/snippet',
      liveUrl: 'https://snippet-gamma.vercel.app',
      videoUrl: 'https://www.youtube.com/watch?v=BNFDRMR4Yuw',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Blockchain', 'AI', 'Payments', 'Full Stack'],
      featured: false
    },
    {
      id: 'maple-research',
      title: 'Maple Finance (SYRUP) Crypto Research Thesis',
      summary:
        'A long thesis on an onchain institutional lender with a $0.17 price target, backed by every vault flow rebuilt from raw onchain data. Won first place in our track at the Franklin Templeton competition.',
      description:
        'For the Franklin Templeton Crypto Research Competition at the University Blockchain Conference, our team built a long thesis on Maple Finance (SYRUP), an onchain institutional lender. We set a $0.17 price target (27.7% upside) from probability weighted bear, base and bull revenue scenarios with sensitivity analysis, and tested the core credit claim directly on chain by rebuilding every deposit and withdrawal in Maple\'s two largest stablecoin vaults.',
      image: 'assets/projects/maple.png',
      imageAlt: 'Maple Finance research card showing the $0.17 price target, $360M of rebuilt vault flows and a 1st place badge',
      category: 'Crypto Research',
      date: 'November 2026',
      organization: 'Franklin Templeton Crypto Research Competition, University Blockchain Conference',
      context: 'Team research competition; first place in the Long under $250M track',
      problem:
        'Onchain lenders publish their own dashboards, but investors need independent evidence that redemptions clear and loans hold their value.',
      objective:
        'Value SYRUP with transparent scenarios and verify the lending book with raw onchain data instead of trusting reported numbers.',
      process: [
        'Built bear, base and bull revenue scenarios with probability weights and sensitivity analysis',
        'Queried raw onchain data with SQL in Allium to rebuild every deposit and withdrawal in the two largest stablecoin vaults',
        'Reconciled the rebuilt flows to Maple\'s own dashboard',
        'Pitched the thesis live to judges as a finalist and won the track'
      ],
      tools: ['SQL', 'Allium', 'Blockworks', 'Excel', 'Scenario analysis'],
      skills: ['Crypto research', 'Onchain data analysis', 'Valuation', 'Pitching'],
      results: [
        '$0.17 price target, 27.7% upside',
        'Showed $360M cleared over 24 days with no vault markdown, reconciling to Maple\'s dashboard within $2M',
        '1st place, Long under $250M track'
      ],
      lessons: 'In crypto the data is public, so the strongest argument is the one you can rebuild yourself from the chain.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Crypto', 'SQL', 'Valuation', 'Research'],
      featured: false
    },
    {
      id: 'equityiq',
      title: 'EquityIQ: AI Equity Research Assistant',
      summary:
        'A conversational AI agent that answers equity research questions using live market data, news, and document retrieval.',
      description:
        'EquityIQ is a deployed AI application that lets a user ask natural language questions about public companies and receive grounded answers. A LangGraph agent orchestrates a set of purpose built tools: market data through yfinance, current headlines through NewsAPI, and retrieval augmented answers over reference documents indexed in a FAISS vector store. The app is served through a Streamlit interface with persistent conversation history.',
      image: 'assets/projects/equityiq.png',
      imageAlt: 'EquityIQ banner showing an analysis request and the agent tools it calls',
      category: 'Business Analytics',
      date: '2026',
      organization: 'Independent project',
      context: 'Personal portfolio project',
      problem:
        'Basic equity research requires jumping between separate sources for prices, fundamentals, filings context, and news, which slows down early stage analysis.',
      objective:
        'Build a single conversational interface that consolidates market data, news, and document knowledge into direct, sourced answers.',
      process: [
        'Defined the research questions the agent should handle and mapped each to a dedicated tool',
        'Built LangChain tools for market data (yfinance), news retrieval (NewsAPI), and document Q&A',
        'Indexed reference documents in a FAISS vector store with OpenAI embeddings for retrieval augmented answers',
        'Orchestrated the tools with a LangGraph ReAct agent and managed conversation state across turns',
        'Deployed the application publicly on Streamlit Community Cloud with secrets managed outside the codebase'
      ],
      tools: ['Python', 'LangGraph', 'LangChain', 'OpenAI API', 'FAISS', 'yfinance', 'NewsAPI', 'Streamlit'],
      skills: ['AI application development', 'Financial data analysis', 'Retrieval augmented generation', 'Product thinking'],
      results: [
        'Working application deployed publicly and available as a live demo',
        'Reusable agent architecture later extended into a second AI analyst (Scout)'
      ],
      lessons:
        'Grounding an AI agent in verifiable data sources matters more than model sophistication. Tool design is where the analytical value is created.',
      githubUrl: 'https://github.com/EstebanAnez/EquityIQ',
      liveUrl: 'https://equityiq.streamlit.app',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['AI', 'Python', 'Finance', 'Agents'],
      featured: false
    },
    {
      id: 'enterprise-data-management',
      title: 'Enterprise Data Management: SQL, Warehousing, Spark and Graphs',
      summary:
        'A four part technical blog and code repository: auditing data with SQL, building a star schema warehouse in Oracle, Spark schema on read, and graph queries in Neo4j.',
      description:
        'Coursework from BSAN 726 at KU, written up as a public blog series with the code on GitHub. Every result is checked against a source total, a row count or the schema itself, which is how each post found a query that ran without errors but gave the wrong answer.',
      image: 'assets/projects/enterprise-data-management.png',
      imageAlt: 'Star schema with a sales fact table and customer, product and date dimensions',
      category: 'Data Engineering',
      date: 'December 2026',
      organization: 'BSAN 726, University of Kansas School of Business',
      context: 'Individual coursework, published as a blog series',
      problem:
        'Queries and pipelines often return confident numbers that are wrong: joins that duplicate rows, labels stored inconsistently, numbers read as text.',
      objective:
        'Build and document small but complete data systems, and show the checks that prove each result.',
      process: [
        'Audited a retail database in SQL and caught a GenAI join that double counted $5,400 in team sales',
        'Built a star schema warehouse with identity surrogate keys, a staging table and foreign keys, then reconciled rows, totals and keys against the source',
        'Explored 155,465 FAA wildlife strike reports with Spark SQL and fixed a revenue column that sorted as text',
        'Modeled 54,928 trade flows as a Neo4j graph and compared a Cypher pattern with the equivalent four join SQL query'
      ],
      tools: ['Oracle SQL', 'Spark SQL', 'PySpark', 'Neo4j', 'Cypher', 'draw.io'],
      skills: ['Data quality auditing', 'Dimensional modeling', 'ETL', 'Reconciliation', 'Reviewing AI generated code'],
      results: [
        'Warehouse reconciled to the source: 103 of 103 rows and $138,549.50 in both',
        'Four published blog posts with code, diagrams and result screenshots'
      ],
      lessons: 'A query that runs is not proof that it is right; reconcile every number against something you trust.',
      githubUrl: 'https://github.com/EstebanAnez/bsan726-enterprise-data-management',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: 'writing.html',
      tags: ['SQL', 'Data Engineering', 'Spark', 'Neo4j'],
      featured: false
    },
    {
      id: 'glassbox',
      title: 'Glassbox: Machine Learning Without the Black Box',
      summary:
        'A machine learning toolbox that takes someone who has never built a model from a spreadsheet to a decision they can defend, explaining every step in plain English.',
      description:
        'Glassbox is our team\'s final project for BSAN 750 (Foundations of Machine Learning and AI). One page walks through five steps: check the data for leakage and timing problems, choose the inputs, train and compare four models, see why the model made a prediction, and pick an action threshold based on what each mistake costs. Each step ends with a coach card that explains what the results show and what they cannot tell you.',
      image: 'assets/projects/glassbox.png',
      imageAlt: 'Glassbox home screen with five steps from data to decision',
      category: 'Machine Learning',
      date: 'December 2026',
      organization: 'BSAN 750, University of Kansas School of Business',
      context: 'Team project with Ben, Mason and Chase',
      problem:
        'A model score like "34% chance of cancellation" does not tell a manager whether the data can be trusted, why the model said it, or what a wrong call costs.',
      objective:
        'Build a tool that answers those three questions on screen with the user\'s own data.',
      process: [
        'Built a leakage detector and a prediction point check that leaves out details not known when the prediction is made',
        'Tuned logistic regression, random forest, gradient boosting and a neural network with 3 fold cross validation, then tested the chosen model once',
        'Explained single predictions with permutation importance and the one change that would flip the decision',
        'Turned the costs of catches, false alarms and misses into an action threshold and a drafted decision memo',
        'Added automated tests in GitHub Actions and deployed on Streamlit'
      ],
      tools: ['Python', 'scikit-learn', 'pandas', 'Streamlit', 'pytest', 'GitHub Actions'],
      skills: ['Machine learning', 'Explainable AI', 'Cost based decision making', 'Teamwork'],
      results: [
        'Live app deployed on Streamlit with a worked hotel cancellation example',
        'Test suite running on every change'
      ],
      lessons: 'A model is only useful when the person acting on it understands its limits.',
      githubUrl: 'https://github.com/x20xCurtiZx21x/Glassbox',
      liveUrl: 'https://glassbox-bsan750.streamlit.app',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Machine Learning', 'Python', 'AI'],
      featured: false
    },
    {
      id: 'apm-portfolio',
      title: 'Applied Portfolio Management: Investment Analyst',
      summary:
        'Equity analysis and valuation work for a student managed portfolio of roughly $572K, including a full DCF for Cheniere Energy.',
      description:
        'As an Investment Analyst in the University of Kansas Applied Portfolio Management program, I analyzed public equities for a real student managed portfolio of approximately $572,000. Work included building discounted cash flow models reconciled to Bloomberg actuals, evaluating sector positioning, and presenting buy and sell recommendations. My deepest coverage was Cheniere Energy (LNG), where I built and iterated a full DCF, alongside comparative analysis across holdings such as Pool Corp and a final group pitch recommending Micron Technology.',
      image: 'assets/projects/apm.png',
      imageAlt: 'Applied Portfolio Management card: $572K student managed fund, portfolio decisions',
      category: 'Investment Analysis',
      date: 'Jan 2026 to May 2026',
      organization: 'University of Kansas School of Business',
      context: 'Academic program managing real assets',
      problem:
        'The portfolio required ongoing coverage decisions, which holdings to keep, trim, or replace, supported by defensible valuation work rather than opinion.',
      objective:
        'Deliver institutional style equity research and clear buy/sell recommendations for portfolio decisions.',
      process: [
        'Built a multiversion DCF for Cheniere Energy, reconciling drivers and financials to Bloomberg actuals',
        'Analyzed weekly case companies across sectors, from Chipotle and ServiceNow to Quanta Services and Pool Corp',
        'Evaluated exit multiple frameworks (including EV/Revenue) for preprofit growth companies',
        'Presented recommendations to classmates and faculty, defending assumptions under questioning'
      ],
      tools: ['Bloomberg Terminal', 'Excel', 'Financial modeling', 'DCF / APV valuation'],
      skills: ['Equity valuation', 'Investment analysis', 'Stakeholder presentations', 'Financial statement analysis'],
      results: [
        'Contributed research to live portfolio decisions, including the group recommendation to sell Pool Corp and initiate a position in Micron Technology',
        'Completed a full Cheniere Energy DCF built on Bloomberg actuals through multiple review cycles'
      ],
      lessons:
        'A valuation is only as strong as its most questionable assumption, and presenting to a skeptical audience is the fastest way to find it.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Valuation', 'Equities', 'Bloomberg', 'Finance'],
      featured: false
    },
    {
      id: 'debt-forecasting',
      title: 'Public Debt Forecasting Model',
      summary:
        'Time series forecasting of public debt using NeuralProphet, ARIMA, and LASSO, awarded Best Poster at an international analytics competition.',
      description:
        'For the Manhattan University International Business Analytics Competition, this project compared forecasting models for public debt trajectories. It benchmarked a modern neural forecasting approach (NeuralProphet) against classical ARIMA models and LASSO regularized regression, evaluating fit and interpretability, and communicated the findings through a research poster. The project was advised by Professor Karthik Srinivasan.',
      image: 'assets/projects/debt-forecasting.png',
      imageAlt: 'Public debt forecasting card with actual and forecast lines and a Best Poster badge',
      category: 'Research',
      date: '2025',
      organization: 'Manhattan University International Business Analytics Competition',
      context: 'International student analytics competition',
      problem:
        'Public debt forecasts inform fiscal decisions, but different modeling families can produce meaningfully different trajectories from the same data.',
      objective:
        'Compare classical and modern forecasting approaches on public debt data and present the tradeoffs clearly to a nontechnical audience.',
      process: [
        'Prepared and explored historical public debt time series data',
        'Fit and tuned NeuralProphet, ARIMA, and LASSO models',
        'Compared model behavior, fit, and interpretability across approaches',
        'Designed a research poster translating the methodology and findings for a general audience'
      ],
      tools: ['Python', 'NeuralProphet', 'ARIMA', 'LASSO', 'Data visualization'],
      skills: ['Time series forecasting', 'Statistical modeling', 'Research communication'],
      results: ['Awarded Best Poster at the 2025 competition'],
      lessons:
        'Sophisticated models win attention, but a clear explanation of why a model behaves the way it does is what wins an audience.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Forecasting', 'Python', 'Data Visualization', 'Economics'],
      featured: false
    },
    {
      id: 'crime-hotspots',
      homeResult: '87% accuracy and 1st place at the KU AIO Analytics Competition',
      title: 'Crime Hotspot Classification and Forecasting',
      summary:
        'A machine learning model that flags crime hotspots across a city grid from 110,000+ geocoded records. 1st place at the KU AIO Analytics Competition.',
      description:
        'Using Kansas City Police Department call data, our team engineered spatial and temporal features from more than 110,000 geocoded records, aggregated them into roughly 870 one kilometer grid cells, and trained a class balanced classifier to identify likely hotspots. The model reached 87% accuracy and was evaluated with cross validation, a classification report and a confusion matrix.',
      image: 'assets/projects/crime-hotspots.png',
      imageAlt: 'Crime hotspot card showing a city grid heatmap and 87% model accuracy',
      category: 'Machine Learning',
      date: 'November 2025',
      organization: 'KU AIO Analytics Competition',
      context: 'Team analytics competition',
      problem:
        'Police resources are limited, and raw call logs do not show where risk concentrates or when.',
      objective:
        'Turn raw call records into a model that highlights where and when hotspots are likely, with honest documentation of its limits.',
      process: [
        'Cleaned and geocoded 110,000+ call records in Python',
        'Aggregated events into about 870 one kilometer grid cells with spatial and temporal features',
        'Trained a class balanced classifier with scikit-learn and evaluated it with cross validation',
        'Wrote a 20 page report on methodology and limitations and presented the findings'
      ],
      tools: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
      skills: ['Feature engineering', 'Classification', 'Model evaluation', 'Technical writing'],
      results: ['1st place, KU AIO Analytics Competition', '87% classification accuracy'],
      lessons: 'A model is only as useful as its documented limits. Explaining what it cannot do earned as much trust as the accuracy number.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Machine Learning', 'Python', 'Data Science'],
      featured: false
    },
    {
      id: 'scout',
      title: 'Scout: AI Business Analyst Agent',
      summary:
        'An AI business analyst that writes its own SQL over 540K retail transactions to answer revenue, expense and profit questions.',
      description:
        'Scout is an AI business analyst for a fictional online gift retailer, built on the same agent architecture as EquityIQ, focused on structured financial data instead of market research. A LangGraph ReAct agent uses custom tools, expense lookups, expense aggregation, SQLite transaction queries, and profit calculation, with a FAISS backed retrieval layer for reference knowledge, all wrapped in a Streamlit chat interface with conversation history.',
      image: 'assets/projects/scout.png',
      imageAlt: 'Scout banner showing a plain English question, the SQL Scout wrote and its answer',
      category: 'Business Analytics',
      date: '2026',
      organization: 'Independent project',
      context: 'Personal portfolio project',
      problem:
        'Answering routine financial questions from transaction data usually means writing ad hoc queries or spreadsheet formulas for every question.',
      objective:
        'Let a user ask financial questions in plain language and get computed, data backed answers from an underlying transactions database.',
      process: [
        'Modeled transaction data in SQLite and defined the analytical questions to support',
        'Wrote LangChain tools for expense retrieval, aggregation, transaction queries, and profit calculation',
        'Added a FAISS vector store so the agent can ground answers in reference documentation',
        'Built the Streamlit front end with multiturn conversation history'
      ],
      tools: ['Python', 'LangGraph', 'LangChain', 'SQLite', 'FAISS', 'OpenAI API', 'Streamlit'],
      skills: ['AI application development', 'SQL and data modeling', 'Financial analysis automation'],
      results: [
        'Answers questions over 541,909 transactions, with automated tests confirming that it cannot delete or change the data'
      ],
      lessons:
        'Deterministic calculation tools plus a language model beat a language model alone: let the model decide what to compute, not how to do arithmetic.',
      githubUrl: 'https://github.com/EstebanAnez/Scout',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['AI', 'Python', 'SQL', 'Agents'],
      featured: false
    },
    {
      id: 'homeward',
      title: 'Homeward: Hospital Discharge Planner',
      summary:
        'Plans the first 72 hours after a hospital discharge for family caregivers: what is missing, who helps and who pays.',
      description:
        'Homeward turns a discharge plan and the help a family already has into one simple plan. It spots gaps such as meals that only start tomorrow, asks family through a single link, points to real Lawrence and Douglas County programs, shows who pays for each item, and only marks a task done once it actually arrived and was used. Bilingual in English and Spanish and built to work on any phone.',
      image: 'assets/projects/homeward.png',
      imageAlt: 'Homeward banner showing a day one plan with completed, accepted and pending tasks',
      category: 'Health Innovation',
      date: 'October 2026',
      organization: 'KU "The First 72 Hours" Digital Health Venture Challenge',
      context: 'Venture challenge prototype',
      problem:
        'The first days after a hospital discharge are when care plans fall apart: meals, rides and deliveries slip through the cracks and families find out too late.',
      objective:
        'Give family caregivers one plan that closes gaps before they become problems and confirms that help really arrived.',
      process: [
        'Mapped the first 72 hours after discharge into concrete, non clinical tasks',
        'Researched and verified real local programs for meals, rides and in home help',
        'Designed a who pays view covering family, local programs, paid help and a simulated hospital support budget',
        'Built a bilingual single page web app and published a public preview on GitHub Pages'
      ],
      tools: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Product design'],
      skills: ['Product thinking', 'Healthcare operations', 'User research', 'Bilingual design'],
      results: ['Public preview live on GitHub Pages in English and Spanish'],
      lessons: 'A task is not done when someone says yes. It is done when the help arrives and gets used.',
      githubUrl: 'https://github.com/EstebanAnez/homeward',
      liveUrl: 'https://estebananez.github.io/homeward/',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Product', 'Health', 'Web'],
      featured: false
    },
    {
      id: 'united-rentals',
      title: 'United Rentals Equity Research Report',
      summary:
        'A full equity research report on United Rentals (URI) with DCF and APV valuations, prepared for an advanced corporate finance course.',
      description:
        'For FIN 448 at the University of Kansas, I produced an institutional style equity research report on United Rentals, the equipment rental company. The analysis covered business model and industry dynamics, historical financial performance, and intrinsic valuation through both a discounted cash flow model and an adjusted present value model, concluding in an investment recommendation.',
      image: 'assets/projects/united-rentals.png',
      imageAlt: 'United Rentals equity research card showing DCF and APV valuation',
      category: 'Finance',
      date: '2025',
      organization: 'University of Kansas, FIN 448',
      context: 'Advanced corporate finance coursework',
      problem:
        'Valuing a capital intensive, cyclical rental business requires reconciling leverage effects with operating performance, a single valuation method is not enough.',
      objective:
        'Value United Rentals through complementary DCF and APV frameworks and support a clear investment recommendation.',
      process: [
        'Analyzed the equipment rental industry, cycle exposure, and United Rentals\u2019 competitive position',
        'Built revenue, margin, and capital expenditure forecasts from historical financials',
        'Constructed DCF and APV models and reconciled the differences between the two approaches',
        'Wrote the full research report and investment recommendation'
      ],
      tools: ['Excel', 'Financial modeling', 'DCF / APV valuation'],
      skills: ['Equity research', 'Corporate finance', 'Report writing'],
      results: ['Complete equity research report with dual method valuation and recommendation'],
      lessons:
        'APV makes the value of financing decisions visible, separating operating value from leverage effects sharpens the story a DCF alone can blur.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Valuation', 'Equities', 'Finance'],
      featured: false
    },
    {
      id: 'amprius-pitch',
      title: 'Amprius Technologies Equity Pitch',
      summary:
        'A group equity pitch on a preprofit battery technology company, valued through an EV/Revenue exit multiple framework.',
      description:
        'As part of the Applied Portfolio Management program, my group pitched Amprius Technologies, a silicon anode battery maker with no current profitability. Because standard earnings based valuation breaks down for preprofit growth companies, we built the case around an EV/Revenue exit multiple framework, scenario based revenue trajectories, and an honest treatment of dilution and execution risk, then defended the pitch in front of the class.',
      image: 'assets/projects/amprius.png',
      imageAlt: 'Amprius Technologies pitch card with an EV to revenue valuation graphic',
      category: 'Investment Analysis',
      date: '2026',
      organization: 'University of Kansas School of Business',
      context: 'Group pitch, Applied Portfolio Management',
      problem:
        'Earnings based valuation methods produce meaningless answers for a company that has revenue growth but no profits, yet the investment decision still has to be made.',
      objective:
        'Build a defensible valuation and recommendation for a preprofit growth company using revenue based frameworks.',
      process: [
        'Analyzed the silicon anode battery market and Amprius\u2019 technology position',
        'Built scenario based revenue trajectories with explicit assumptions',
        'Applied an EV/Revenue exit multiple framework to translate scenarios into valuation ranges',
        'Presented and defended the pitch as a group in front of the class'
      ],
      tools: ['Excel', 'Financial modeling', 'Comparable company analysis'],
      skills: ['Growth company valuation', 'Teamwork', 'Presentation and defense'],
      results: ['Group pitch delivered and defended, with a valuation framework suited to preprofit companies'],
      lessons:
        'When the standard toolkit fails, the discipline is in making every replacement assumption explicit rather than hiding it inside a multiple.',
      githubUrl: '',
      liveUrl: '',
      dashboardUrl: '',
      reportUrl: '',
      tags: ['Valuation', 'Strategy', 'Equities'],
      featured: false
    }
  ]
};

/* ============================================================
   Rendering, featured cards (home), full library with search,
   category + tag filters, and an accessible case-study modal.
   ============================================================ */
(function () {
  'use strict';

  var projects = (portfolioData && portfolioData.projects) || [];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function linkButtons(p, small) {
    var cls = 'btn btn-outline' + (small ? ' btn-sm' : '');
    var out = [];
    if (p.liveUrl) out.push('<a class="' + cls + '" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">Live demo</a>');
    if (p.videoUrl) out.push('<a class="' + cls + '" href="' + esc(p.videoUrl) + '" target="_blank" rel="noopener">Demo video</a>');
    if (p.githubUrl) out.push('<a class="' + cls + '" href="' + esc(p.githubUrl) + '" target="_blank" rel="noopener">GitHub</a>');
    if (p.siteUrl) out.push('<a class="' + cls + '" href="' + esc(p.siteUrl) + '" target="_blank" rel="noopener">Project page</a>');
    if (p.dashboardUrl) out.push('<a class="' + cls + '" href="' + esc(p.dashboardUrl) + '" target="_blank" rel="noopener">Dashboard</a>');
    if (p.reportUrl) out.push('<a class="' + cls + '" href="' + esc(p.reportUrl) + '" target="_blank" rel="noopener">Report</a>');
    return out.join('');
  }

  function cardHtml(p, home) {
    var meta = [];
    if (p.category) meta.push('<span>' + esc(p.category) + '</span>');
    if (p.date) meta.push('<span class="dot" aria-hidden="true">·</span><span>' + esc(p.date) + '</span>');
    var chips = (p.tools || [])
      .slice(0, 5)
      .map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; })
      .join('');
    return (
      '<article class="project-card reveal" data-id="' + esc(p.id) + '">' +
      '<img src="' + esc(p.image || 'assets/projects/project-placeholder-01.png') + '" alt="' + esc(p.imageAlt || '') + '" loading="lazy" width="1200" height="675">' +
      '<div class="project-card-body">' +
      '<p class="project-card-meta">' + meta.join('') + '</p>' +
      '<h3>' + esc(p.title) + '</h3>' +
      (p.summary ? '<p class="summary">' + esc(p.summary) + '</p>' : '') +
      (p.problem ? '<p class="problem"><strong>Problem:</strong> ' + esc(p.problem) + '</p>' : '') +
      (home === true && p.results && p.results.length ? '<p class="problem"><strong>Result:</strong> ' + esc(p.homeResult || p.results[0]) + '</p>' : '') +
      (chips ? '<ul class="chips" aria-label="Tools used">' + chips + '</ul>' : '') +
      '<div class="project-card-footer">' +
      '<button type="button" class="btn btn-primary btn-sm view-case" data-id="' + esc(p.id) + '">View case study</button>' +
      linkButtons(p, true) +
      '</div></div></article>'
    );
  }

  function caseSection(label, bodyHtml) {
    if (!bodyHtml) return '';
    return '<div class="case-section"><p class="case-label">' + label + '</p>' + bodyHtml + '</div>';
  }

  function list(items) {
    if (!items || !items.length) return '';
    return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }

  function chipList(items, cls) {
    if (!items || !items.length) return '';
    return (
      '<ul class="chips">' +
      items.map(function (i) { return '<li class="chip ' + (cls || '') + '">' + esc(i) + '</li>'; }).join('') +
      '</ul>'
    );
  }

  function galleryHtml(items) {
    if (!items || !items.length) return '';
    return items.map(function (g) {
      return '<figure class="case-shot"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" width="' + esc(g.width) + '" height="' + esc(g.height) + '">' +
        (g.caption ? '<figcaption>' + esc(g.caption) + '</figcaption>' : '') + '</figure>';
    }).join('');
  }

  function caseHtml(p) {
    var metaBits = [p.organization, p.context, p.date].filter(Boolean).map(esc).join(' · ');
    return (
      (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || '') + '" loading="lazy" width="1200" height="675">' : '') +
      (metaBits ? '<p class="mono muted" style="font-size:.8rem">' + metaBits + '</p>' : '') +
      caseSection('Overview', p.description ? '<p>' + esc(p.description) + '</p>' : '') +
      caseSection('Business problem', p.problem ? '<p>' + esc(p.problem) + '</p>' : '') +
      caseSection('Objective', p.objective ? '<p>' + esc(p.objective) + '</p>' : '') +
      caseSection('Process', list(p.process)) +
      caseSection('Tools & technologies', chipList(p.tools)) +
      caseSection('Key skills', chipList(p.skills, 'chip-accent')) +
      caseSection('Results', list(p.results)) +
      caseSection('Screenshots', galleryHtml(p.gallery)) +
      caseSection('Lessons learned', p.lessons ? '<p>' + esc(p.lessons) + '</p>' : '') +
      (linkButtons(p) ? '<div class="case-links">' + linkButtons(p) + '</div>' : '')
    );
  }

  /* ---------- Modal ---------- */
  var dialog = null;
  var lastFocus = null;

  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'modal';
    dialog.setAttribute('aria-labelledby', 'modal-title');
    dialog.innerHTML =
      '<div class="modal-head">' +
      '<div><p class="case-label" id="modal-kicker"></p><h2 id="modal-title"></h2></div>' +
      '<button type="button" class="modal-close" aria-label="Close case study">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      '</button></div><div class="modal-body" id="modal-body"></div>';
    document.body.appendChild(dialog);
    dialog.querySelector('.modal-close').addEventListener('click', closeModal);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeModal(); // click on backdrop
    });
    dialog.addEventListener('close', function () {
      if (lastFocus) lastFocus.focus();
    });
    return dialog;
  }

  function openModal(p, trigger) {
    var d = ensureDialog();
    lastFocus = trigger || document.activeElement;
    d.querySelector('#modal-kicker').textContent = p.category || 'Case study';
    d.querySelector('#modal-title').textContent = p.title || '';
    d.querySelector('#modal-body').innerHTML = caseHtml(p);
    if (typeof d.showModal === 'function') {
      d.showModal(); // native focus trap + Escape handling
      d.querySelector('.modal-close').focus();
    } else {
      d.setAttribute('open', '');
    }
    d.querySelector('.modal-body').scrollTop = 0;
  }

  function closeModal() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  function bindCaseButtons(root) {
    root.addEventListener('click', function (e) {
      var btn = e.target.closest('.view-case');
      if (!btn) return;
      var p = projects.find(function (x) { return x.id === btn.getAttribute('data-id'); });
      if (p) openModal(p, btn);
    });
  }

  /* ---------- Featured grid (home page) ---------- */
  function renderFeatured() {
    var host = document.getElementById('featured-projects');
    if (!host) return;
    var order = ['yupana', 'scout', 'crime-hotspots', 'safesend']; // home page picks, in this order
    var featured = order
      .map(function (id) { return projects.find(function (p) { return p.id === id; }); })
      .filter(Boolean);
    if (!featured.length) featured = projects.slice(0, 3);
    host.innerHTML = featured.map(function (p) { return cardHtml(p, true); }).join('');
    bindCaseButtons(host);
  }

  /* ---------- Full library (projects page) ---------- */
  function renderLibrary() {
    var host = document.getElementById('projects-grid');
    if (!host) return;

    var searchInput = document.getElementById('project-search');
    var catHost = document.getElementById('category-filters');
    var tagHost = document.getElementById('tag-filters');
    var statusEl = document.getElementById('filter-status');
    var emptyEl = document.getElementById('projects-empty');

    var state = { q: '', category: 'All Projects', tag: null };

    var categories = ['All Projects'].concat(
      projects
        .map(function (p) { return p.category; })
        .filter(function (c, i, a) { return c && a.indexOf(c) === i; })
        .sort()
    );
    var tags = projects
      .reduce(function (acc, p) { return acc.concat(p.tags || []); }, [])
      .filter(function (t, i, a) { return a.indexOf(t) === i; })
      .sort();

    function filterBtn(label, group) {
      return (
        '<button type="button" class="filter-btn" data-group="' + group + '" data-value="' + esc(label) + '" aria-pressed="false">' +
        esc(label) + '</button>'
      );
    }

    if (catHost) catHost.innerHTML = categories.map(function (c) { return filterBtn(c, 'category'); }).join('');
    if (tagHost) tagHost.innerHTML = tags.map(function (t) { return filterBtn(t, 'tag'); }).join('');

    function haystack(p) {
      return [
        p.title, p.summary, p.description, p.category, p.organization, p.context,
        (p.tools || []).join(' '), (p.skills || []).join(' '), (p.tags || []).join(' ')
      ].join(' ').toLowerCase();
    }

    function matches(p) {
      if (state.category !== 'All Projects' && p.category !== state.category) return false;
      if (state.tag && (p.tags || []).indexOf(state.tag) === -1) return false;
      if (state.q && haystack(p).indexOf(state.q) === -1) return false;
      return true;
    }

    function syncButtons() {
      document.querySelectorAll('.filter-btn[data-group="category"]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === state.category));
      });
      document.querySelectorAll('.filter-btn[data-group="tag"]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === state.tag));
      });
    }

    function render() {
      var visible = projects.filter(matches);
      host.innerHTML = visible.map(function (p) { return cardHtml(p); }).join('');
      host.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
      if (emptyEl) emptyEl.hidden = visible.length > 0;
      if (statusEl) {
        statusEl.textContent =
          'Showing ' + visible.length + ' of ' + projects.length + ' projects' +
          (state.category !== 'All Projects' ? ' in ' + state.category : '') +
          (state.tag ? ', tagged ' + state.tag : '') +
          (state.q ? ', matching "' + state.q + '"' : '') + '.';
      }
      syncButtons();
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var group = btn.getAttribute('data-group');
      var value = btn.getAttribute('data-value');
      if (group === 'category') {
        state.category = value;
      } else if (group === 'tag') {
        state.tag = state.tag === value ? null : value; // toggle
      }
      render();
    });

    bindCaseButtons(host);
    render();

    // Direct link to a case study, e.g. projects.html#yupana
    var linked = projects.find(function (p) { return p.id === window.location.hash.slice(1); });
    if (linked) openModal(linked, host.querySelector('.view-case[data-id="' + linked.id + '"]'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderFeatured();
    renderLibrary();
  });
})();
