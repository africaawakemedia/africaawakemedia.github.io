(function(){
  if(window.__AAM_LANGUAGE_READY) return;
  window.__AAM_LANGUAGE_READY = true;
  const supported = ["ha","en","fr","ar"];
  const names = {ha:"Hausa",en:"English",fr:"Français",ar:"العربية"};
  const labels = {ha:"HARSHE",en:"LANGUAGE",fr:"LANGUE",ar:"اللغة"};
  const saved = (()=>{try{return localStorage.getItem("aam-language")}catch(e){return null}})();
  const existing = document.getElementById("language");
  const current = supported.includes(saved) ? saved : (existing && supported.includes(existing.value) ? existing.value : "ha");
  let activeLang = current;
  const wrap = document.createElement("div");
  wrap.id = "aam-global-language";
  wrap.className = "notranslate";
  wrap.setAttribute("translate","no");
  const style=document.createElement("style");
  style.textContent="#aam-global-language{position:fixed;top:92px;right:12px;z-index:10001;display:flex;align-items:center;gap:7px;padding:6px 8px;border:1px solid #8d6b32;border-radius:10px;background:#111e;color:#f4d58f;box-shadow:0 5px 18px #0005;font:700 9px Arial,sans-serif;backdrop-filter:blur(8px)}#aam-global-language label{letter-spacing:.08em}#aam-global-language select{max-width:112px;background:#171717;color:#f7d991;border:1px solid #69522d;border-radius:6px;padding:7px;font:700 11px Arial,sans-serif}#google_translate_element{position:fixed!important;left:-10000px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important}.goog-te-banner-frame{display:none!important}body{top:0!important}.skiptranslate iframe{visibility:hidden!important}@media(max-width:600px){#aam-global-language{top:78px;right:8px;padding:5px 6px}#aam-global-language label{display:none}#aam-global-language select{max-width:104px;padding:7px}}";
  document.head.appendChild(style);
  const label = document.createElement("label");
  label.htmlFor = "aam-language-select";
  label.textContent = "LANGUAGE";
  const select = existing || document.createElement("select");
  if(!existing) select.id = "aam-language-select";
  select.setAttribute("aria-label","Choose website language");
  if(!existing){
    supported.forEach(code=>{const option=document.createElement("option");option.value=code;option.textContent=names[code];select.appendChild(option);});
  }else{
    [...select.options].forEach(o=>{if(!supported.includes(o.value))select.removeChild(o)});
  }
  label.htmlFor = select.id;
  wrap.append(label,select);
  document.body.appendChild(wrap);
  const hidden = document.createElement("div");
  hidden.id = "google_translate_element";
  hidden.setAttribute("aria-hidden","true");
  document.body.appendChild(hidden);
  document.querySelectorAll("[data-i18n],[data-aam-i18n]").forEach(el=>el.classList.add("notranslate"));
  document.querySelectorAll(".brand").forEach(el=>el.classList.add("notranslate"));
  document.querySelectorAll(".brand strong").forEach(el=>{el.textContent="AFRICA AWAKE";});
  document.querySelectorAll("footer small,.topline span").forEach(el=>{el.textContent=el.textContent.replace(/MR-ROCKY MEDIA/g,"AFRICA AWAKE MEDIA");});
  document.title=document.title.replace(/MR-ROCKY MEDIA|ROCKY AI ASSISTANT/g,"AFRICA AWAKE MEDIA");
  if(location.pathname.includes("/rocky-ai/")) document.querySelector(".app-shell")?.classList.add("notranslate");

  function cookie(value){
    document.cookie = "googtrans="+value+";path=/;max-age=31536000;SameSite=Lax";
    document.cookie = "googtrans="+value+";path=/;domain="+location.hostname+";max-age=31536000;SameSite=Lax";
  }
  function setLanguage(lang){
    if(!supported.includes(lang)) return;
    activeLang = lang;
    try{localStorage.setItem("aam-language",lang)}catch(e){}
    select.value = lang;
    label.textContent = labels[lang];
    select.setAttribute("aria-label",({ha:"Zaɓi harshen shafi",en:"Choose website language",fr:"Choisir la langue du site",ar:"اختر لغة الموقع"})[lang]);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    cookie("/ha/"+lang);
    document.dispatchEvent(new CustomEvent("aam-language-changed",{detail:{language:lang}}));
    const native = document.getElementById("language");
    if(native && native !== select && native.value !== lang){
      native.value = lang;
      native.dispatchEvent(new Event("change",{bubbles:true}));
    }
    const combo = document.querySelector(".goog-te-combo");
    if(combo && combo.value !== lang){combo.value = lang;combo.dispatchEvent(new Event("change"));}
  }
  select.addEventListener("change",()=>setLanguage(select.value));
  if(existing && existing !== select) existing.addEventListener("change",()=>setLanguage(existing.value));
  setLanguage(current);

  window.googleTranslateElementInit = function(){
    if(!window.google || !google.translate) return;
    new google.translate.TranslateElement({
      pageLanguage:"ha",
      includedLanguages:"ha,en,fr,ar",
      autoDisplay:false,
      multilanguagePage:true
    },"google_translate_element");
    setTimeout(()=>setLanguage(activeLang),700);
  };
  const googleScript = document.createElement("script");
  googleScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  googleScript.async = true;
  googleScript.onerror = ()=>{wrap.title="Automatic translation is temporarily unavailable";};
  document.head.appendChild(googleScript);
})();