// ---------- 1. БАЗА ІНСТРУМЕНТІВ ----------
// Ціни приблизні, у $ на місяць. 0 = безкоштовний план.
// Перед здачею перевірте ціни на офіційних сайтах і запишіть дату в README.
const S = "Студент", F = "Фрілансер", B = "Малий бізнес";
const P = "Продуктивність", D = "Дизайн", M = "Маркетинг", L = "Навчання";

const tools = [
  // --- Продуктивність: безкоштовні ---
  { name: "Trello (безкоштовний)", price: 0, goals: [P], niches: [F, B] },
  { name: "Todoist (безкоштовний)", price: 0, goals: [P], niches: [S, F] },
  { name: "Notion (безкоштовний)", price: 0, goals: [P, L], niches: [S, F, B] },
  { name: "Obsidian", price: 0, goals: [P, L], niches: [S, F] },
  { name: "Google Календар", price: 0, goals: [P], niches: [S, F, B] },
  { name: "Google Keep", price: 0, goals: [P], niches: [S] },
  { name: "Microsoft To Do", price: 0, goals: [P], niches: [S, F] },
  { name: "Asana (безкоштовний)", price: 0, goals: [P], niches: [F, B] },
  { name: "ClickUp (безкоштовний)", price: 0, goals: [P], niches: [F, B] },
  { name: "Slack (безкоштовний)", price: 0, goals: [P], niches: [B] },
  { name: "Bitwarden", price: 0, goals: [P], niches: [S, F, B] },
  { name: "Forest", price: 0, goals: [P, L], niches: [S] },
  { name: "ChatGPT (безкоштовний)", price: 0, goals: [P, L, M], niches: [S, F, B] },
  { name: "Zoom (безкоштовний)", price: 0, goals: [P], niches: [F, B] },
  // --- Продуктивність: платні ---
  { name: "Notion Plus", price: 10, goals: [P, L], niches: [S, F, B] },
  { name: "Todoist Pro", price: 4, goals: [P], niches: [S, F] },
  { name: "Trello Standard", price: 5, goals: [P], niches: [F, B] },
  { name: "Asana Starter", price: 11, goals: [P], niches: [B] },
  { name: "Monday.com", price: 9, goals: [P], niches: [B] },
  { name: "ClickUp Unlimited", price: 7, goals: [P], niches: [F, B] },
  { name: "Google Workspace", price: 7, goals: [P], niches: [F, B] },
  { name: "Microsoft 365", price: 10, goals: [P], niches: [S, F, B] },
  { name: "Evernote Personal", price: 15, goals: [P, L], niches: [S, F] },
  { name: "Airtable Team", price: 20, goals: [P], niches: [B] },
  { name: "Zapier Starter", price: 20, goals: [P], niches: [F, B] },
  { name: "Calendly Standard", price: 10, goals: [P], niches: [F, B] },
  { name: "Toggl Track Starter", price: 9, goals: [P], niches: [F, B] },
  { name: "Loom Business", price: 15, goals: [P], niches: [F, B] },
  { name: "Dropbox Plus", price: 12, goals: [P], niches: [S, F, B] },
  { name: "1Password", price: 3, goals: [P], niches: [S, F, B] },
  { name: "Slack Pro", price: 9, goals: [P], niches: [B] },
  { name: "Grammarly Premium", price: 12, goals: [P, L], niches: [S, F] },
  { name: "ChatGPT Plus", price: 20, goals: [P, L, M], niches: [S, F, B] },
  { name: "Claude Pro", price: 20, goals: [P, L, M], niches: [S, F, B] },
  { name: "Motion", price: 19, goals: [P], niches: [F, B] },

  // --- Дизайн: безкоштовні ---
  { name: "Canva (безкоштовний)", price: 0, goals: [D, M], niches: [S, F, B] },
  { name: "Figma (безкоштовний)", price: 0, goals: [D], niches: [F, B] },
  { name: "Photopea", price: 0, goals: [D], niches: [S, F] },
  { name: "GIMP", price: 0, goals: [D], niches: [S, F] },
  { name: "Krita", price: 0, goals: [D], niches: [S, F] },
  { name: "Inkscape", price: 0, goals: [D], niches: [S, F] },
  { name: "Blender", price: 0, goals: [D], niches: [S, F] },
  { name: "Unsplash", price: 0, goals: [D, M], niches: [S, F, B] },
  { name: "Pexels", price: 0, goals: [D, M], niches: [S, F, B] },
  { name: "Coolors", price: 0, goals: [D], niches: [S, F, B] },
  { name: "Remove.bg", price: 0, goals: [D, M], niches: [F, B] },
  { name: "Adobe Express (безкоштовний)", price: 0, goals: [D, M], niches: [S, B] },
  { name: "Pixlr", price: 0, goals: [D], niches: [S] },
  { name: "Spline", price: 0, goals: [D], niches: [F] },
  // --- Дизайн: платні ---
  { name: "Canva Pro", price: 15, goals: [D, M], niches: [F, B] },
  { name: "Figma Professional", price: 15, goals: [D], niches: [F, B] },
  { name: "Adobe Photoshop", price: 23, goals: [D], niches: [F, B] },
  { name: "Adobe Illustrator", price: 23, goals: [D], niches: [F, B] },
  { name: "Adobe Creative Cloud (усі додатки)", price: 60, goals: [D], niches: [F, B] },
  { name: "Adobe Express Premium", price: 10, goals: [D, M], niches: [S, F, B] },
  { name: "Midjourney", price: 10, goals: [D], niches: [F, B] },
  { name: "Framer", price: 15, goals: [D], niches: [F, B] },
  { name: "Envato Elements", price: 17, goals: [D, M], niches: [F, B] },
  { name: "Freepik Premium", price: 12, goals: [D, M], niches: [S, F, B] },
  { name: "Shutterstock", price: 29, goals: [D, M], niches: [B] },
  { name: "Lightroom", price: 10, goals: [D], niches: [F] },

  // --- Маркетинг: безкоштовні ---
  { name: "Mailchimp (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "MailerLite (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "Brevo (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "Buffer (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "Google Analytics", price: 0, goals: [M], niches: [B] },
  { name: "Google Search Console", price: 0, goals: [M], niches: [B, F] },
  { name: "Hotjar (безкоштовний)", price: 0, goals: [M], niches: [B] },
  { name: "Meta Business Suite", price: 0, goals: [M], niches: [B, F] },
  { name: "HubSpot CRM", price: 0, goals: [M], niches: [B] },
  { name: "Linktree (безкоштовний)", price: 0, goals: [M], niches: [S, F] },
  { name: "Bitly (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "Metricool (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  { name: "Typeform (безкоштовний)", price: 0, goals: [M], niches: [F, B] },
  // --- Маркетинг: платні ---
  { name: "Mailchimp Standard", price: 20, goals: [M], niches: [B] },
  { name: "MailerLite Growing", price: 10, goals: [M], niches: [F, B] },
  { name: "Brevo Starter", price: 9, goals: [M], niches: [F, B] },
  { name: "Buffer Essentials", price: 6, goals: [M], niches: [F, B] },
  { name: "Later", price: 25, goals: [M], niches: [F, B] },
  { name: "Publer", price: 12, goals: [M], niches: [F, B] },
  { name: "Metricool Starter", price: 18, goals: [M], niches: [F, B] },
  { name: "Linktree Pro", price: 5, goals: [M], niches: [S, F] },
  { name: "Ubersuggest", price: 29, goals: [M], niches: [F, B] },
  { name: "Jasper", price: 39, goals: [M], niches: [B] },
  { name: "Typeform Basic", price: 25, goals: [M], niches: [B] },
  { name: "Tilda", price: 15, goals: [M], niches: [F, B] },
  { name: "Wix", price: 17, goals: [M], niches: [F, B] },
  { name: "Squarespace", price: 16, goals: [M], niches: [F, B] },
  { name: "Kit (ConvertKit) Creator", price: 25, goals: [M], niches: [F] },

  // --- Навчання: безкоштовні ---
  { name: "Anki", price: 0, goals: [L], niches: [S] },
  { name: "Khan Academy", price: 0, goals: [L], niches: [S] },
  { name: "Quizlet (безкоштовний)", price: 0, goals: [L], niches: [S] },
  { name: "Zotero", price: 0, goals: [L], niches: [S] },
  { name: "Google Scholar", price: 0, goals: [L], niches: [S] },
  { name: "Coursera (аудит курсів)", price: 0, goals: [L], niches: [S, F] },
  { name: "edX (аудит курсів)", price: 0, goals: [L], niches: [S] },
  { name: "Duolingo (безкоштовний)", price: 0, goals: [L], niches: [S, F] },
  { name: "Desmos", price: 0, goals: [L], niches: [S] },
  { name: "Otter.ai (безкоштовний)", price: 0, goals: [L, P], niches: [S, F] },
  { name: "YouTube", price: 0, goals: [L], niches: [S, F, B] },
  // --- Навчання: платні ---
  { name: "Duolingo Super", price: 7, goals: [L], niches: [S, F] },
  { name: "Quizlet Plus", price: 8, goals: [L], niches: [S] },
  { name: "Brilliant", price: 13, goals: [L], niches: [S, F] },
  { name: "Skillshare", price: 14, goals: [L], niches: [F, B] },
  { name: "Coursera Plus", price: 59, goals: [L], niches: [S, F] },
  { name: "LinkedIn Learning", price: 30, goals: [L], niches: [F, B] },
  { name: "Babbel", price: 14, goals: [L], niches: [S, F] },
  { name: "Busuu Premium", price: 10, goals: [L], niches: [S, F] },
  { name: "MasterClass", price: 10, goals: [L], niches: [F] },
  { name: "Perplexity Pro", price: 20, goals: [L, P], niches: [S, F] },
  { name: "Readwise", price: 10, goals: [L], niches: [S, F] },
  { name: "Speechify", price: 11, goals: [L], niches: [S] },
  { name: "Wolfram Alpha Pro", price: 7, goals: [L], niches: [S] },
  { name: "Otter.ai Pro", price: 17, goals: [L, P], niches: [S, F, B] }
];

// Максимум карток у результаті
const MAX_RESULTS = 8;

// ---------- 2. ФУНКЦІЯ ПІДБОРУ ----------
function recommend(budget, goal, niche, type) {
  // фільтр за метою
  let list = tools.filter(t => t.goals.includes(goal));

  // фільтр за типом: тільки безкоштовні / тільки платні / будь-які
  if (type === "free") list = list.filter(t => t.price === 0);
  if (type === "paid") list = list.filter(t => t.price > 0);

  // бали
  list.forEach(t => {
    t.score = 3;                                // збіг мети
    if (t.niches.includes(niche)) t.score += 2; // збіг ніші
    if (t.price === 0) t.score += 1;            // безкоштовний
  });

  // найкращі спочатку
  list.sort((a, b) => b.score - a.score);

  // набираємо, поки вкладаємось у бюджет і ліміт
  let total = 0;
  const chosen = [];
  for (const t of list) {
    if (chosen.length >= MAX_RESULTS) break;
    if (total + t.price <= budget) {
      chosen.push(t);
      total += t.price;
    }
  }
  return { chosen, total };
}

// ---------- 3. ПОЯСНЕННЯ ----------
function explain(t, goal, niche) {
  let text = `Підходить для мети «${goal}»`;
  if (t.niches.includes(niche)) text += `, добре працює для ніші «${niche}»`;
  text += t.price === 0
    ? ", має безкоштовний план."
    : `, коштує близько $${t.price}/міс і вкладається в бюджет.`;
  return text;
}

// ---------- 4. КНОПКА ----------
document.getElementById("btn").addEventListener("click", () => {
  const budget = Number(document.getElementById("budget").value);
  const goal = document.getElementById("goal").value;
  const niche = document.getElementById("niche").value;
  const type = document.getElementById("type").value;
  const result = document.getElementById("result");

  const { chosen, total } = recommend(budget, goal, niche, type);

  if (chosen.length === 0) {
    result.innerHTML = "<h2>Нічого не знайдено</h2><p>Спробуйте збільшити бюджет або змінити тип інструментів.</p>";
    return;
  }

  let html = `<h2>Ваш набір · $${total} з $${budget}</h2><div class="grid">`;
  chosen.forEach((t, i) => {
    html += `<div class="card">
      <span class="num">0${i + 1}</span>
      <b>${t.name}</b>
      <span class="price">${t.price === 0 ? "Free" : "$" + t.price + " / міс"}</span>
      <p>${explain(t, goal, niche)}</p>
    </div>`;
  });
  html += `</div>`;

  result.innerHTML = html;
  result.scrollIntoView({ behavior: "smooth" });
});