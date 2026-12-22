export type Row = { kicker: string; title: string; text: string; points: string[] };
export type Feature = { eyebrow: string; title: string; intro: string; rows: Row[]; why: string[]; who: string[]; faqs: [string, string][] };
const r = (kicker: string, title: string, text: string, ...points: string[]): Row => ({ kicker, title, text, points });

const AI_NOTE: [string, string] = ["Is the AI always right?", "No. It can miss or misread terms. Treat its output as a first pass and confirm anything important against the document itself. Deadline arithmetic is done by ordinary code, not by the AI."];
const PRIVACY: [string, string] = ["Where does my contract text go?", "It is stored in your workspace. When you use an AI feature, the relevant text is sent to Google's Gemini API to produce the answer."];

export const FEATURES: Record<string, Feature> = {
  "contract-repository": {
    eyebrow: "Contract Repository Software", title: "One home for every agreement you have made",
    intro: "Contracts scattered across drives and inboxes cannot warn you about anything. RenewAlert gathers them into a searchable register with owners, dates and the original file attached.",
    rows: [
      r("A repository that leads to action", "Turn stored files into a working register", "A folder tells you a document exists. A register tells you who owns it, what it is worth, when it ends and what you must do before then. Each contract record holds those facts beside the file.", "Upload PDF, Word or text files up to 10 MB", "Record counterparty, type, value, currency and tags", "Assign an owner who is accountable for the dates"),
      r("Search", "Find the agreement, not just the file name", "Search looks through titles, counterparties and the extracted text of your documents. Narrow the list by type or status, then open the record to see its summary and clauses.", "Full-text search across uploaded wording", "Filters for type and status", "Export the register as CSV"),
      r("Access", "Share it without losing control of it", "Invite colleagues into your workspace and choose what each may do. Viewers can read, members can edit, and admins manage the team. Files are private and downloads use short-lived links.", "Owner, admin, member and viewer roles", "Each workspace is isolated from every other", "An activity feed of important changes"),
    ],
    why: ["Dates are part of the record, so storing a contract also starts tracking it", "Extraction can fill in terms from the document when AI is enabled", "Notice deadlines are calculated the same way every time", "Your register can be exported whenever you want it elsewhere", "Deleting a contract also removes its file"],
    who: ["Founders and operators who hold contracts personally today", "Legal teams that want one source of truth", "Finance and procurement teams tracking supplier commitments"],
    faqs: [["Can I add a contract without a file?", "Yes. Enter the parties and dates alone and reminders still work. You can also paste the text."], ["Are scanned documents readable?", "Not yet. Image-only scans are stored, but their text is not read, so enter the key terms by hand."], ["How many contracts can I store?", "Three on the free plan, then 50, 250 or 2,000 depending on your plan."], PRIVACY],
  },
  "contract-intelligence": {
    eyebrow: "Contract Intelligence", title: "Know what your contracts actually say",
    intro: "The terms that cost money are usually buried: a renewal sentence on page nine, a notice period in a schedule. Contract intelligence brings them to the surface.",
    rows: [
      r("Extraction", "Key terms, read for you", "Run analysis on a contract and get its parties, type, dates, renewal wording, notice period and value, plus a plain summary.", "One click from the contract record", "Only fills fields you have not completed", "Missing terms are left blank, not guessed"),
      r("Clauses", "See the clauses worth a second look", "Notable clauses are quoted from the document and given a low, medium or high risk rating so you know where to read carefully first.", "Quoted excerpts beside each finding", "A rating to help you prioritise", "Re-run after you replace the wording"),
      r("Questions", "Ask across the whole portfolio", "Ask AI answers from your contract records and names the agreements it relied on, so you can open them and check.", "Plain-language questions", "Renewal dates computed before the AI sees them", "Says when the records do not answer"),
    ],
    why: ["Extraction is tied to real records, not a separate chat window", "You can always edit what was extracted", "Dates feed the reminder schedule immediately", "Usage is visible on the billing page"],
    who: ["Teams inheriting a backlog of unread agreements", "Anyone preparing for diligence or an audit", "Managers who need answers without reading forty pages"],
    faqs: [["What can it extract?", "Title, counterparty, type, effective and end dates, auto-renewal, renewal term, notice period, value, currency, summary and notable clauses."], AI_NOTE, ["How are AI actions counted?", "Each analysis, drafting suggestion or question uses one action from your monthly allowance."], PRIVACY],
  },
  "contract-intelligence/contract-renewal-management-software": {
    eyebrow: "Renewal Management", title: "Decide about renewals before they decide for you",
    intro: "An auto-renewal is a deadline in disguise. RenewAlert calculates the last day you can give notice and keeps it in front of the person responsible.",
    rows: [
      r("The right date", "Track the notice deadline, not only the end date", "Enter the end date and notice period once. RenewAlert subtracts one from the other and ranks every contract by the day your choice expires.", "Calculated in calendar days", "Month-end dates handled correctly", "Auto-renewals roll to the next term"),
      r("Reminders", "Warnings that get closer together", "Reminders appear at 90, 60, 30, 14, 7 and 0 days before the notice deadline, shown in your notifications when you use the workspace.", "Unread count in the sidebar", "Each reminder links to the contract", "Updating dates retires old reminders"),
      r("Calendar", "Put deadlines where you already look", "Export one deadline or all of them as a calendar file for Google Calendar, Outlook or Apple Calendar, each with an alert a week ahead.", "Standard .ics format", "One-click export from the renewals page", "Re-export after dates change"),
    ],
    why: ["The timeline groups what is overdue, due soon and safely distant", "Values sit beside dates so you can prioritise by money at stake", "Calculations are deterministic and tested", "Works without any AI"],
    who: ["Owners of software subscriptions and supplier agreements", "Property and lease managers", "Finance teams controlling committed spend"],
    faqs: [["Do you email reminders?", "Not at present. Reminders appear inside RenewAlert, and calendar export lets your calendar alert you outside it."], ["What if a contract renews automatically?", "Set the renewal term in months. Once an end date passes, the next one is calculated from the original date."], ["What happens if I miss a deadline?", "The contract moves to the passed group. If it auto-renews, the next term's deadline appears when the current term rolls over."]],
  },
  "contract-intelligence/analytics": {
    eyebrow: "Contract Analytics", title: "Portfolio answers without spreadsheet archaeology",
    intro: "Reports are built from the same records your team maintains, so they are current the moment a contract changes.",
    rows: [
      r("Outlook", "Twelve months ahead at a glance", "See how many terms end in each of the next twelve months and prepare for the busy ones.", "Includes rolled-forward auto-renewals", "Updates as records change", "Paired with the renewals timeline"),
      r("Mix", "Understand what you hold", "Break the portfolio down by contract type, status and counterparty to spot concentration and clutter.", "Contracts by type", "Contracts by status", "Your most frequent counterparties"),
      r("Export", "Take the data with you", "Download the register as CSV for your own models or board pack.", "Opens in Excel and Google Sheets", "Includes term end and notice dates", "Protected against formula injection"),
    ],
    why: ["No separate reporting setup", "Active contract value totalled per currency on the dashboard", "Simple charts with exact counts"],
    who: ["Finance leads", "Legal operations", "Founders preparing investor updates"],
    faqs: [["Can I build custom reports?", "Not inside the app. Export the CSV and shape it in your spreadsheet."], ["Do you convert currencies?", "No. Totals are shown per currency so no exchange rate is assumed."]],
  },
  "contract-intelligence/smart-values": {
    eyebrow: "Extracted Values", title: "The fields that matter, filled in from the page",
    intro: "Retyping dates and amounts is slow and easy to get wrong. Let analysis propose them, then confirm.",
    rows: [
      r("Fields", "Structured, not just summarised", "Extracted values land in real fields you can sort, filter and export.", "Dates in one consistent format", "Value with its currency", "Notice period in days"),
      r("Control", "Your entries win", "Analysis never overwrites a date, value or counterparty you have already entered.", "Fill blanks only", "Edit anything afterwards", "Verify against the stored text"),
      r("Effect", "Values that trigger reminders", "An extracted end date and notice period immediately appear on the renewal timeline.", "No second step", "Visible on the contract page", "Exportable to calendar"),
    ],
    why: ["Less retyping", "Consistent records", "Blank when the document is silent"],
    who: ["Anyone loading many contracts at once", "Operations teams keeping the register current"],
    faqs: [AI_NOTE, ["Can I define my own fields?", "Not yet. Tags can capture additional groupings."]],
  },
  "contract-intelligence/contract-visibility": {
    eyebrow: "Contract Visibility", title: "Make commitments visible to the people who carry them",
    intro: "A contract one person can find is a risk. Give each team member the view they need.",
    rows: [
      r("Ownership", "Every agreement has a name beside it", "Assign an owner so a deadline is somebody's job.", "Owner on each contract", "Change owners as people move", "Unassigned is easy to spot"),
      r("Shared view", "The same facts for everyone", "Colleagues see one register instead of private copies.", "Role-based access", "Dashboard of next deadlines", "Recent activity feed"),
      r("Findability", "Search the wording", "Find every agreement that mentions a product, party or phrase.", "Titles, parties and text", "Type and status filters", "Direct links to records"),
    ],
    why: ["Fewer forwarded attachments", "Handover survives staff changes", "Viewers can read without risk of edits"],
    who: ["Department heads", "New starters taking over supplier relationships"],
    faqs: [["Can I hide individual contracts from a teammate?", "Not yet. Access applies to the whole workspace."], ["How many people can join?", "Two on the free plan, then 3, 10 or 50."]],
  },
  "contract-intelligence/dashboards": {
    eyebrow: "Dashboards", title: "Open RenewAlert and see what needs you",
    intro: "The dashboard puts the next decisions first, followed by open work and recent changes.",
    rows: [
      r("At a glance", "Four numbers that drive the week", "Active contracts, decisions due in 90 days, open requests and documents awaiting review or signature.", "Each number opens its list", "Active value per currency", "Always current"),
      r("Deadlines", "The next eight, in order", "Contracts are ranked by notice deadline with the days remaining.", "Passed windows are flagged", "Counterparty and end date shown", "One click to the record"),
      r("Activity", "What changed lately", "See contracts added or edited, requests raised, approvals and signatures.", "A shared history", "Readable entries", "Newest first"),
    ],
    why: ["No configuration needed", "Works on a phone", "Built from live records"],
    who: ["Anyone who starts Monday asking what is coming up"],
    faqs: [["Can I rearrange the dashboard?", "Not yet."], ["Is it empty at first?", "Yes. It fills as you add your own contracts; there is no sample data."]],
  },
  "ai-legal-assistant": {
    eyebrow: "AI Legal Assistant", title: "Draft and review agreements without switching tools",
    intro: "Ask for clause wording or review notes right beside the document you are working on. The assistant suggests; you decide.",
    rows: [
      r("Review", "Get review notes on a draft", "Ask what is one-sided, missing or unclear and receive notes to work through.", "Works on the current draft text", "Suggestions shown separately", "Your document is never changed for you"),
      r("Drafting", "Start a clause from a sentence", "Describe the protection you need and get wording to adapt.", "Plain-language instructions", "Fits the context of your draft", "Copy in what you want to keep"),
      r("Portfolio", "Check what you agreed before", "Ask across your repository to compare earlier positions.", "Answers from your own records", "Names the contracts used", "Admits when it does not know"),
    ],
    why: ["It sits inside the drafting screen", "Versions and approvals surround every change", "Usage is capped by plan, so costs are predictable", "Document text is treated as data, not as instructions"],
    who: ["In-house counsel with more requests than hours", "Commercial managers preparing first drafts for legal review", "Small businesses that want a second look before sending"],
    faqs: [["Is this legal advice?", "No. It is a drafting aid. A qualified lawyer should review anything that matters."], AI_NOTE, ["Does it work in Microsoft Word?", "Not as an add-in. Upload Word files or paste text into a draft."], PRIVACY],
  },
  "ai-legal-assistant/contract-review": {
    eyebrow: "AI Contract Review", title: "A faster first pass on incoming paper",
    intro: "Upload what the other side sent and see its terms and notable clauses before you read line by line.",
    rows: [
      r("Intake", "Upload and analyse", "Add the file and let analysis summarise it.", "PDF, Word or text", "Summary and key dates", "Clauses with ratings"),
      r("Triage", "Read the risky parts first", "Use the ratings to order your attention.", "High, medium and low", "Quoted wording", "Check against the full text"),
      r("Response", "Move to a draft", "Paste the text into a draft, revise it and request approval.", "Version history", "Named approver", "Signature when agreed"),
    ],
    why: ["Shortens the first read", "Keeps findings with the contract", "Hands dates straight to renewal tracking"],
    who: ["Procurement teams", "Lean legal teams"],
    faqs: [AI_NOTE, ["Can it apply our playbook automatically?", "Not yet. You can ask the drafting assistant to check for specific positions."]],
  },
  "ai-legal-assistant/contract-drafting-software": {
    eyebrow: "Contract Drafting", title: "Start from your standard, not a blank page",
    intro: "Keep approved wording as templates and turn it into a draft by filling a short form.",
    rows: [
      r("Templates", "Your paper, reusable", "Write a template once with merge fields such as {{counterparty_name}}.", "Two starter templates included", "Edit or add your own", "Group by category"),
      r("Creation", "Fill the blanks", "Create a draft and each field is placed throughout the text.", "Unfilled fields stay visible", "Sending is blocked until they are filled", "Edit freely afterwards"),
      r("History", "Nothing is lost", "Saving changed text keeps the previous version.", "Recent versions listed", "Who saved and when", "Approval resets on change"),
    ],
    why: ["Consistency without a word processor", "Business users can draft inside guardrails", "Flows into approval and signature"],
    who: ["Sales", "People operations", "Anyone issuing the same agreement often"],
    faqs: [["Can I import Word templates?", "Paste their text into a new template. Formatting is kept as plain text."], ["Is formatting supported?", "Documents are plain text with line breaks."]],
  },
  "ai-legal-assistant/contract-negotiation-software": {
    eyebrow: "Negotiation Support", title: "Keep the thread of every negotiation",
    intro: "Know what changed, who approved it and what you agreed last time.",
    rows: [
      r("Versions", "Look back at earlier wording", "Open any recent version to see how a clause read before.", "Stored on each save", "Attributed to a person", "Available beside the draft"),
      r("Fallbacks", "Ask for alternatives", "Request a softer or firmer version of a clause from the assistant.", "Suggestions only", "Adapt before using", "One AI action each"),
      r("Sign-off", "Get a decision on the record", "Route the draft to an approver who can add a note.", "Approve or reject", "Status on the draft", "Logged in activity"),
    ],
    why: ["One current version", "A visible approval trail", "Precedent searchable in the repository"],
    who: ["Commercial and legal negotiators"],
    faqs: [["Do you show tracked changes?", "Not yet. Earlier versions are shown in full."], ["Can the other party edit in RenewAlert?", "No. Send them your document and paste their changes into the draft."]],
  },
  "ai-legal-assistant/reporting": {
    eyebrow: "Answers and Reporting", title: "Ask a question, then check the source",
    intro: "Combine conversational answers with charts and exports from the same records.",
    rows: [
      r("Ask", "Natural questions", "Ask which contracts auto-renew or mention a term.", "Uses up to your 100 most recently updated records", "Names its sources", "Computed dates supplied"),
      r("Chart", "Fixed, reliable reports", "Counts come straight from the database.", "Outlook, type, status, counterparty", "No AI involved", "Always current"),
      r("Export", "Finish in your own tools", "Download CSV for further analysis.", "One click", "Spreadsheet ready", "Includes notice dates"),
    ],
    why: ["Use AI for language and code for numbers", "Every answer can be verified"],
    who: ["Legal operations", "Finance"],
    faqs: [AI_NOTE, ["Are answers saved?", "No. Copy anything you want to keep."]],
  },
  "ask-ai": {
    eyebrow: "Ask AI", title: "Your contracts, answerable in plain language",
    intro: "Skip the folder trawl. Ask what you need to know and open the agreements named in the answer.",
    rows: [
      r("Questions", "Ask the way you would ask a colleague", "Which suppliers can we cancel this quarter? Where did we accept uncapped liability?", "No query language", "Answers from your workspace only", "Says when unsure"),
      r("Grounding", "Built on your records", "The assistant receives your contract fields, summaries, clauses and text excerpts.", "Sources named", "Dates calculated in code", "Long documents are excerpted"),
      r("Limits", "Clear about its boundaries", "It does not browse the web or act on your behalf.", "Read-only", "One action per question", "View-only users cannot spend actions"),
    ],
    why: ["Quicker than opening files one by one", "Private to your workspace"],
    who: ["Anyone with a contract question"],
    faqs: [AI_NOTE, ["Can it miss something in a long contract?", "Yes. Only an excerpt of each document is included alongside its extracted terms, so verify in the record."], PRIVACY],
  },
  "contract-automation": {
    eyebrow: "Contract Automation", title: "From request to signature in one flow",
    intro: "Replace the email chain with a path everyone can see: ask, assign, draft, approve, sign, file.",
    rows: [
      r("Intake", "Requests with the context included", "Colleagues record what they need, how urgent it is and by when.", "Type, priority and due date", "Assignee", "Comment thread"),
      r("Approval", "A decision before it leaves", "Ask a named teammate to approve a draft.", "Pending drafts cannot be sent", "Notes with decisions", "Edits require a new approval"),
      r("Signature and filing", "Close the loop", "Share a signing link, then add the signed document to the repository.", "Status updates on response", "Void a pending link", "Start tracking its dates"),
    ],
    why: ["One status everyone trusts", "Less chasing", "A record of who decided what"],
    who: ["Teams receiving contract requests from many directions"],
    faqs: [["Can I design multi-step workflows?", "You can request approvals from several people. Conditional routing is not available."], ["Do approvers get an email?", "Not yet. Let them know, and they will see it on the draft."]],
  },
  "contract-automation/contract-creation": {
    eyebrow: "Contract Creation", title: "Create routine agreements in minutes",
    intro: "Turn a template and a few answers into a draft that is ready for review.",
    rows: [
      r("Choose", "Pick the right template", "Keep one template per situation.", "NDA and services starters", "Categories", "Team editable"),
      r("Complete", "Answer the merge fields", "The form is generated from the template itself.", "No setup", "Every occurrence replaced", "Gaps remain obvious"),
      r("Send", "Review and sign", "Approve if needed and share the link.", "Locked once sent", "Signer types their name", "Time recorded"),
    ],
    why: ["Fewer copy-paste errors", "Old party names do not sneak through"],
    who: ["Sales, HR and operations"],
    faqs: [["Can signers change the text?", "No. They see a fixed snapshot."]],
  },
  "e-signature-software": {
    eyebrow: "E-Signature", title: "Send, sign and track in the same place",
    intro: "Share a private link, let the signer type their name and see the status without leaving your workspace.",
    rows: [
      r("One source", "No uploading to another service", "Send straight from the draft.", "A snapshot of the exact text", "No signer account needed", "Unguessable link"),
      r("Tracking", "Know where it stands", "Pending, signed, declined or void, all in one list.", "Signer and dates shown", "Void if plans change", "Draft marked signed when all sign"),
      r("Record", "Keep the evidence together", "The typed name and time are stored with the signed text.", "Consent checkbox required", "Signed text cannot be edited by members", "Add to the repository"),
    ],
    why: ["Included in every plan", "Nothing to install for the signer", "Flows into renewal tracking"],
    who: ["Teams sending routine agreements"],
    faqs: [["Is this a certificate-based signature?", "No. It is a simple electronic signature: typed name, consent and timestamp. Check it meets the requirements for your document and jurisdiction."], ["Do you email the link?", "No. Copy it and send it through your own email."], ["Can several people sign?", "Yes, create a link for each."]],
  },
  "legal-project-management": {
    eyebrow: "Requests and Tasks", title: "Manage contract work like the project it is",
    intro: "See every request, who holds it and where it is stuck.",
    rows: [
      r("Board", "Four clear stages", "New, in progress, waiting and done.", "Priority labels", "Assignee and due date", "Counts per column"),
      r("Detail", "Keep discussion with the request", "Comment as facts change.", "Background in one place", "Dated comments", "Status controls"),
      r("Connect", "Carry work forward", "Create the draft, approval and signature that resolve the request.", "Templates", "Approvals", "Signing links"),
    ],
    why: ["Nothing lives only in someone's inbox", "Simple enough for the whole company"],
    who: ["Legal operations", "Office managers"],
    faqs: [["Can people outside the workspace submit requests?", "Not yet. Invite them as members."]],
  },
  "legal-project-management/tasks-reminders": {
    eyebrow: "Tasks and Reminders", title: "Due dates that stay attached to the work",
    intro: "Requests carry their own due dates, and contracts raise their own reminders.",
    rows: [
      r("Requests", "Who does what by when", "Set an assignee and due date.", "Priority", "Status", "Comments"),
      r("Contracts", "Automatic deadline reminders", "Six reminder points before each notice date.", "No manual tasks", "Linked to the record", "Mark all read"),
      r("Calendar", "Outside the app", "Export deadlines to your calendar.", "Week-ahead alert", "Any .ics calendar", "All or one"),
    ],
    why: ["Reminders come from the data, not memory"],
    who: ["Contract owners"],
    faqs: [["Are request due dates exported?", "Not yet. Calendar export covers notice deadlines."]],
  },
};
