// NovaSpace Chatbot (TypeScript, Frontend-only)
// Target: Browser (DOM). tsconfig: { "lib": ["dom", "es2020"], "strict": true }

(() => {
  // ========= Types =========
  type Intent =
    | "menu_main"
    | "planet_moon" | "planet_mars" | "planet_iss"
    | "ai_help"
    | "faq_space" | "about_spacevision" | "infos"
    | "fallback";

  interface Choice { label: string; intent: Intent }
  interface N8nPayload { text: string; choices?: Choice[] }
  type N8nResponse = { output?: N8nPayload } | N8nPayload;

  // ========= Config =========
  const CONFIG = {
    N8N_URL: "http://localhost:5678/webhook-test/chatbot-router",
    ROUTES: {
      MOON: "/moon",
      MARS: "/mars",
      ISS: "/iss",
      ABOUT: "/about",
    },
    UI: {
      launcherEmoji: "🛰️",
      botName: "NovaSpace Assistant",
      inputPlaceholder: 'Pose ta question… (ex: "Données Mars")',
      sendLabel: "Envoyer",
    },
  } as const;

  // ========= Helpers =========
  const $ = <T extends Element>(sel: string, root: Document | Element = document): T | null =>
    root.querySelector<T>(sel);

  // ========= Elements =========
  const launcher: HTMLButtonElement = document.createElement("button");
  launcher.className = "kg-chat-launcher";
  launcher.setAttribute("aria-label", "Ouvrir le chatbot");
  launcher.innerHTML = CONFIG.UI.launcherEmoji;

  const panel: HTMLDivElement = document.createElement("div");
  panel.className = "kg-chat-panel";
  panel.innerHTML = `
    <div class="kg-chat-header">
      <div class="title">${CONFIG.UI.botName}</div>
      <button class="close" aria-label="Fermer">✕</button>
    </div>
    <div class="kg-chat-body" id="kg-body" role="log" aria-live="polite"></div>
    <div class="kg-chat-footer">
      <input class="kg-input" id="kg-input" placeholder="${CONFIG.UI.inputPlaceholder}" />
      <button class="kg-send" id="kg-send">${CONFIG.UI.sendLabel}</button>
    </div>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  const body = $("#kg-body", panel) as HTMLDivElement;
  const input = $("#kg-input", panel) as HTMLInputElement;
  const sendBtn = $("#kg-send", panel) as HTMLButtonElement;
  const closeBtn = $(".close", panel) as HTMLButtonElement;

  // ========= n8n integration =========
  const ALLOWED_INTENTS: ReadonlySet<Intent> = new Set<Intent>([
    "menu_main", "planet_moon", "planet_mars", "planet_iss",
    "ai_help",
    "faq_space", "about_spacevision", "infos", "fallback",
  ]);

  async function askN8N(question: string): Promise<N8nPayload> {
    const res = await fetch(CONFIG.N8N_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    if (!res.ok) throw new Error(`n8n error: ${res.status}`);
    const data = (await res.json()) as N8nResponse;

    // Accepte { output: {...} } ou directement { text, choices }
    const payload = (data && "output" in data ? data.output : data) as N8nPayload | undefined;
    if (!payload || typeof payload.text !== "string") {
      throw new Error("Bad payload from n8n");
    }

    // Nettoie/limite les choices pour ne garder que les intents autorisées (max 4)
    const choices = Array.isArray(payload.choices)
      ? payload.choices
          .filter((c): c is Choice => Boolean(c && c.label && ALLOWED_INTENTS.has(c.intent)))
          .slice(0, 4)
      : [];

    return { text: payload.text, choices };
  }

  // ========= UI toggle =========
  const open = (): void => { panel.style.display = "flex"; launcher.style.display = "none"; input.focus(); };
  const close = (): void => { panel.style.display = "none"; launcher.style.display = "flex"; };
  launcher.addEventListener("click", open);
  closeBtn.addEventListener("click", close);

  // ========= Rendering =========
  function bot(text: string, choices: Choice[] = []): void {
    const wrap = document.createElement("div"); wrap.className = "kg-msg bot";
    const bubble = document.createElement("div"); bubble.className = "kg-bubble"; bubble.innerHTML = text;
    wrap.appendChild(bubble);

    if (choices.length) {
      const box = document.createElement("div"); box.className = "kg-choices";
      choices.forEach((c) => {
        const chip = document.createElement("button"); chip.className = "kg-chip"; chip.textContent = c.label;
        chip.addEventListener("click", () => handleIntent(c.intent));
        box.appendChild(chip);
      });
      bubble.appendChild(box);
    }

    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  function user(text: string): void {
    const wrap = document.createElement("div"); wrap.className = "kg-msg user";
    const bubble = document.createElement("div"); bubble.className = "kg-bubble"; bubble.textContent = text;
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  // ========= Intents =========
  function start(): void {
    bot(
      `<b>Bienvenue à bord de NovaSpace.</b><br/>` +
      `Je peux t'aider à explorer nos dashboards NASA.`,
      [
        { label: "Explorer la Lune 🌙", intent: "planet_moon" },
        { label: "Explorer Mars 🔴", intent: "planet_mars" },
        { label: "Explorer l’ISS 🛰️", intent: "planet_iss" },
        { label: "À propos", intent: "about_spacevision" },
      ]
    );
  }

  function handleIntent(intent: Intent): void {
    switch (intent) {
      case "menu_main":
        start();
        break;

      case "planet_moon":
        bot(
          `🌙 <b>La Lune</b><br/>Silence argenté, poussière d’étoiles, traces d’Apollo… Prêt pour un premier pas ?<br/>➤ Dashboard : <a href="${CONFIG.ROUTES.MOON}">${CONFIG.ROUTES.MOON}</a>`,
          [
            { label: "Voir le dashboard", intent: "planet_moon" },
            { label: "Aide Dashboard", intent: "ai_help" },
            { label: "Menu", intent: "menu_main" },
          ]
        );
        break;

      case "planet_mars":
        bot(
          `🔴 <b>Mars</b><br/>Horizon rouge, froid ancien, promesse d’avenir. Ose explorer la planète de demain.<br/>➤ Dashboard : <a href="${CONFIG.ROUTES.MARS}">${CONFIG.ROUTES.MARS}</a>`,
          [
            { label: "Voir le dashboard", intent: "planet_mars" },
            { label: "Aide Dashboard", intent: "ai_help" },
            { label: "Menu", intent: "menu_main" },
          ]
        );
        break;

      case "planet_iss":
        bot(
          `🛰️ <b>ISS</b><br/>Humanité en orbite : microgravité, science et coopération au-dessus de nos frontières.<br/>➤ Dashboard : <a href="${CONFIG.ROUTES.ISS}">${CONFIG.ROUTES.ISS}</a>`,
          [
            { label: "Voir le dashboard", intent: "planet_iss" },
            { label: "Aide Dashboard", intent: "ai_help" },
            { label: "Menu", intent: "menu_main" },
          ]
        );
        break;

      case "ai_help":
        bot(
          `🧠 <b>Aide Dashboard</b><br/>Tu peux demander par exemple :<br/>` +
          `• “Show me Mars radiation trends”<br/>` +
          `• “How does microgravity affect humans?”<br/>` +
          `• “Display Moon surface temperature chart”`
        );
        break;

      case "faq_space":
        bot(
          `❓ <b>FAQ</b><br/>• Comment naviguer ? Choisis une destination ci-dessous.<br/>• Où voir les graphes ? Sur chaque page destination.<br/>• Qu’est-ce que SpaceVision ? Visualisation IA des données NASA.`,
          [{ label: "Menu", intent: "menu_main" }]
        );
        break;

      case "about_spacevision":
        bot(
          `🌌 <b>À propos</b><br/>SpaceVision met les données NASA au service d’une exploration intelligente et immersive.<br/>Mission : inspirer, protéger, préparer l’humain à l’espace.`,
          [
            { label: "FAQ", intent: "faq_space" },
            { label: "Menu principal", intent: "menu_main" },
          ]
        );
        break;

      case "infos":
        bot(`ℹ️ <b>Infos</b><br/>Découvre la vision du projet et les contacts sur <a href="${CONFIG.ROUTES.ABOUT}">${CONFIG.ROUTES.ABOUT}</a>.`);
        break;

      case "fallback":
        bot(
          `📡 Signal temporairement faible… Choisis ta destination :`,
          [
            { label: "Lune 🌙", intent: "planet_moon" },
            { label: "Mars 🔴", intent: "planet_mars" },
            { label: "ISS 🛰️", intent: "planet_iss" },
          ]
        );
        break;

      default:
        // Exhaustive check
        const _never: never = intent; void _never;
        bot(`Je n’ai pas compris, veux-tu réessayer ?`, [{ label: "Menu principal", intent: "menu_main" }]);
    }
  }

  // ========= Free text routing (basic NL) =========
  function handleFreeText(text: string): void {
    const t = text.toLowerCase();
    if (/(moon|lune)/.test(t)) return handleIntent("planet_moon");
    if (/(mars)/.test(t)) return handleIntent("planet_mars");
    if (/(iss|station)/.test(t)) return handleIntent("planet_iss");
    if (/(aide|help|dashboard|graph|chart|donnée|data)/.test(t)) return handleIntent("ai_help");
    if (/(faq|question|questions)/.test(t)) return handleIntent("faq_space");
    if (/(about|à propos|apropos|info|infos|contact)/.test(t)) return handleIntent("about_spacevision");
    bot(`Je peux t’aider à explorer les données NASA. Où veux-tu aller ?`, [
      { label: "Lune 🌙", intent: "planet_moon" },
      { label: "Mars 🔴", intent: "planet_mars" },
      { label: "ISS 🛰️", intent: "planet_iss" },
    ]);
  }

  // ========= Events =========
  sendBtn.addEventListener("click", async () => {
    const val = input.value.trim();
    if (!val) return;
    user(val);
    input.value = "";
    try {
      const payload = await askN8N(val);
      bot(payload.text, payload.choices ?? []);
    } catch {
      handleIntent("fallback");
      handleFreeText(val);
    }
  });

  input.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter") sendBtn.click();
  });

  // ========= First open =========
  let greeted = false;
  launcher.addEventListener("click", () => {
    if (!greeted) { start(); greeted = true; }
  });
})();