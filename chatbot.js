(() => {
  const WORKER_URL = "https://africa-awake-ai.muhds1040.workers.dev";
  const history = [];
  const language = () => {
    try { return localStorage.getItem("aam-language") || document.documentElement.lang || "en"; }
    catch(e) { return document.documentElement.lang || "en"; }
  };
  const copy = {
    ha:{open:"Tambayi AI",title:"AFRICA AWAKE AI",sub:"Mataimakin ilimi da tarihin Afirka",placeholder:"Rubuta tambayarka...",send:"Aika",note:"AI na iya yin kuskure. Ka tabbatar da muhimman bayanai.",welcome:"Sannu! Ni ne AFRICA AWAKE AI. Wace tambaya kake da ita?",thinking:"Ina tunani...",error:"An samu matsala wajen haɗuwa da AI. Ka sake gwadawa.",setup:"Ana shirya sabis ɗin AI. Ka sake gwadawa nan ba da jimawa ba."},
    en:{open:"Ask AI",title:"AFRICA AWAKE AI",sub:"Your African history and knowledge assistant",placeholder:"Type your question...",send:"Send",note:"AI can make mistakes. Verify important information.",welcome:"Hello! I'm AFRICA AWAKE AI. What would you like to learn today?",thinking:"Thinking...",error:"I couldn't reach the AI service. Please try again.",setup:"The AI service is being configured. Please try again soon."},
    fr:{open:"Demander à l’IA",title:"AFRICA AWAKE AI",sub:"Votre assistant sur l’Afrique, son histoire et ses savoirs",placeholder:"Écrivez votre question...",send:"Envoyer",note:"L’IA peut se tromper. Vérifiez les informations importantes.",welcome:"Bonjour ! Je suis AFRICA AWAKE AI. Que souhaitez-vous apprendre aujourd’hui ?",thinking:"Réflexion en cours...",error:"Impossible de joindre le service IA. Veuillez réessayer.",setup:"Le service IA est en cours de configuration. Réessayez bientôt."},
    ar:{open:"اسأل الذكاء الاصطناعي",title:"AFRICA AWAKE AI",sub:"مساعدك في تاريخ أفريقيا ومعارفها",placeholder:"اكتب سؤالك...",send:"إرسال",note:"قد يخطئ الذكاء الاصطناعي. تحقق من المعلومات المهمة.",welcome:"مرحباً! أنا AFRICA AWAKE AI. ماذا تريد أن تتعلم اليوم؟",thinking:"جارٍ التفكير...",error:"تعذر الاتصال بخدمة الذكاء الاصطناعي. حاول مرة أخرى.",setup:"يجري إعداد خدمة الذكاء الاصطناعي. حاول مرة أخرى قريباً."}
  };
  const labels = () => copy[language()] || copy.en;
  const launcher = document.createElement("button");
  launcher.id = "aam-chat-launcher";
  launcher.type = "button";
  launcher.className = "notranslate";
  const panel = document.createElement("section");
  panel.id = "aam-chat-panel";
  panel.className = "notranslate";
  panel.setAttribute("aria-label", "Africa Awake AI chat");
  panel.innerHTML = `
    <div id="aam-chat-head"><div><strong id="aam-chat-title"></strong><small id="aam-chat-sub"></small></div><button id="aam-chat-close" type="button" aria-label="Close chat">×</button></div>
    <div id="aam-chat-messages" aria-live="polite"></div>
    <form id="aam-chat-form"><textarea id="aam-chat-input" rows="1" maxlength="2000"></textarea><button id="aam-chat-send" type="submit"></button></form>
    <div id="aam-chat-note"></div>`;
  document.body.append(launcher, panel);
  const messagesEl = panel.querySelector("#aam-chat-messages");
  const input = panel.querySelector("#aam-chat-input");
  const send = panel.querySelector("#aam-chat-send");
  const form = panel.querySelector("#aam-chat-form");
  function addMessage(text, who, extra = "") {
    const el = document.createElement("div");
    el.className = "aam-chat-msg " + (who === "user" ? "aam-user" : "aam-bot") + (extra ? " " + extra : "");
    el.textContent = text;
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }
  function refreshLabels() {
    const t = labels();
    const lang = language();
    launcher.textContent = t.open;
    panel.querySelector("#aam-chat-title").textContent = t.title;
    panel.querySelector("#aam-chat-sub").textContent = t.sub;
    panel.querySelector("#aam-chat-close").setAttribute("aria-label", lang==="ha"?"Rufe tattaunawa":lang==="fr"?"Fermer le chat":lang==="ar"?"إغلاق المحادثة":"Close chat");
    input.placeholder = t.placeholder;
    send.textContent = t.send;
    panel.querySelector("#aam-chat-note").textContent = t.note;
    panel.dir = lang==="ar" ? "rtl" : "ltr";
    launcher.dir = lang==="ar" ? "rtl" : "ltr";
    if (!messagesEl.children.length) addMessage(t.welcome, "assistant");
    else if (history.length===0 && messagesEl.children.length===1) messagesEl.firstElementChild.textContent=t.welcome;
  }
  launcher.addEventListener("click", () => {
    panel.classList.add("aam-open");
    refreshLabels();
    input.focus();
  });
  panel.querySelector("#aam-chat-close").addEventListener("click", () => panel.classList.remove("aam-open"));
  document.addEventListener("aam-language-changed", refreshLabels);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || send.disabled) return;
    if (WORKER_URL.includes("PASTE_CLOUDFLARE")) { addMessage(labels().setup, "assistant", "aam-error"); return; }
    const lang=language();
    const langNames={ha:"Hausa",en:"English",fr:"French",ar:"Arabic"};
    addMessage(question, "user");
    history.push({ role: "user", content: question });
    while (history.length > 10) history.shift();
    input.value = "";
    send.disabled = true;
    const pending = addMessage(labels().thinking, "assistant");
    try {
      const systemMessage={role:"system",content:"You are AFRICA AWAKE AI. Always answer in "+(langNames[lang]||"English")+". Keep the answer in the user's selected language unless the user explicitly requests another language. Be accurate, respectful and clear."};
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language:lang, messages: [systemMessage, ...history] })
      });
      const data = await response.json();
      if (!response.ok || !data.answer) throw new Error(data.error || "Request failed");
      pending.textContent = data.answer;
      history.push({ role: "assistant", content: data.answer });
      while (history.length > 10) history.shift();
    } catch (error) {
      pending.textContent = labels().error;
      pending.classList.add("aam-error");
    } finally {
      send.disabled = false;
      messagesEl.scrollTop = messagesEl.scrollHeight;
      input.focus();
    }
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") panel.classList.remove("aam-open"); });
  refreshLabels();
})();