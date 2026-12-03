(()=>{
 const WORKER_URL="https://africa-awake-ai.muhds1040.workers.dev";
 const $=s=>document.querySelector(s),messages=$("#messages"),input=$("#prompt"),send=$(".composer button");
 const conversation=[];
 const L={
 ha:{eyebrow:"MATAIMAKINKA NA AI",title:"Sannu! Me zan<br><em>taimaka maka?</em>",sub:"Tambaye ni da Hausa ko Turanci. Za mu tsara tunani, kasuwanci da ayyukanka tare.",quick:[["Taimakon kasuwanci","Tsare-tsare da tallace-tallace","Ka taimaka min da kasuwancina na AFRICA AWAKE MEDIA."],["Rubuta post","Website da kafafen sada zumunta","Ka rubuta min sabon post na AFRICA AWAKE MEDIA."],["Aikin waya","Dabaru da damar aiki","Nemo min hanyoyin samun aikin waya."],["Koyo da bincike","Bayani cikin sauƙi","Ka taimaka min in koyi sabon abu."]],chat:"Tattaunawa",ready:"A shirye",clear:"Goge",intro:"Ni ne AFRICA AWAKE AI. Ka rubuta tambayarka; zan amsa da harshen da ka zaɓa.",thinking:"Ina tunani...",error:"An samu matsala wajen haɗuwa da AI. Ka sake gwadawa.",placeholder:"Rubuta saƙonka...",disclaimer:"Kada ka aika kalmar sirri ko bayanan banki.",footer:"AFRICA AWAKE AI • HARSUNA HUƊU"},
 en:{eyebrow:"YOUR AFRICAN KNOWLEDGE ASSISTANT",title:"Hello! How can I<br><em>help you today?</em>",sub:"Ask me in Hausa, English, French or Arabic. Let's work on your ideas, business and daily tasks together.",quick:[["Business support","Planning and marketing","Help me plan my AFRICA AWAKE MEDIA project."],["Write a post","Website and social media","Write a fresh post for AFRICA AWAKE MEDIA."],["Phone-based work","Skills and opportunities","Find ways I can earn using my phone."],["Learn and research","Clear explanations","Help me learn something new."]],chat:"Conversation",ready:"Ready",clear:"Clear",intro:"I'm AFRICA AWAKE AI. Ask your question and I'll answer in your selected language.",thinking:"Thinking...",error:"I couldn't reach the AI service. Please try again.",placeholder:"Type your message...",disclaimer:"Don't share passwords or banking details.",footer:"AFRICA AWAKE AI • FOUR LANGUAGES"},
 fr:{eyebrow:"VOTRE ASSISTANT DE CONNAISSANCES AFRICAINES",title:"Bonjour ! Comment puis-je<br><em>vous aider aujourd’hui ?</em>",sub:"Posez vos questions en haoussa, anglais, français ou arabe. Développons ensemble vos idées et vos projets.",quick:[["Conseils commerciaux","Planification et marketing","Aidez-moi à planifier mon projet AFRICA AWAKE MEDIA."],["Rédiger un article","Site web et réseaux sociaux","Rédigez un nouvel article pour AFRICA AWAKE MEDIA."],["Travail sur téléphone","Compétences et opportunités","Trouvez des moyens de gagner de l’argent avec mon téléphone."],["Apprendre et rechercher","Explications simples","Aidez-moi à apprendre quelque chose de nouveau."]],chat:"Conversation",ready:"Prêt",clear:"Effacer",intro:"Je suis AFRICA AWAKE AI. Posez votre question et je répondrai dans la langue choisie.",thinking:"Réflexion en cours...",error:"Impossible de joindre le service IA. Veuillez réessayer.",placeholder:"Écrivez votre message...",disclaimer:"Ne partagez pas vos mots de passe ni vos coordonnées bancaires.",footer:"AFRICA AWAKE AI • QUATRE LANGUES"},
 ar:{eyebrow:"مساعدك للمعرفة الأفريقية",title:"مرحباً! كيف يمكنني<br><em>مساعدتك اليوم؟</em>",sub:"اسألني بالهوسا أو الإنجليزية أو الفرنسية أو العربية. لنعمل معاً على أفكارك ومشاريعك.",quick:[["دعم الأعمال","التخطيط والتسويق","ساعدني في التخطيط لمشروع AFRICA AWAKE MEDIA."],["كتابة منشور","الموقع ووسائل التواصل","اكتب منشوراً جديداً لـ AFRICA AWAKE MEDIA."],["العمل عبر الهاتف","المهارات والفرص","ابحث عن طرق لكسب المال باستخدام هاتفي."],["التعلم والبحث","شروحات واضحة","ساعدني على تعلم شيء جديد."]],chat:"المحادثة",ready:"جاهز",clear:"مسح",intro:"أنا AFRICA AWAKE AI. اكتب سؤالك وسأجيب باللغة التي اخترتها.",thinking:"جارٍ التفكير...",error:"تعذر الاتصال بخدمة الذكاء الاصطناعي. حاول مرة أخرى.",placeholder:"اكتب رسالتك...",disclaimer:"لا تشارك كلمات المرور أو البيانات المصرفية.",footer:"AFRICA AWAKE AI • أربع لغات"}
 };
 let lang=(()=>{try{return localStorage.getItem("aam-language")||"ha"}catch(e){return "ha"}})();
 const get=()=>L[lang]||L.ha;
 function add(text,who){const row=document.createElement("div");row.className="message "+who;if(who==="assistant"){const av=document.createElement("span");av.className="avatar";av.textContent="A";row.append(av)}const b=document.createElement("div");b.className="bubble";b.textContent=text;row.append(b);messages.append(row);messages.scrollTop=messages.scrollHeight;return b}
 function setLanguage(next){
  if(!L[next])return;lang=next;const t=get();
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.dir=lang==="ar"?"rtl":"ltr";
  $(".eyebrow").textContent=t.eyebrow;$(".welcome h1").innerHTML=t.title;$(".sub").textContent=t.sub;
  document.querySelectorAll(".quick").forEach((b,i)=>{b.querySelector("b").textContent=t.quick[i][0];b.querySelector("small").textContent=t.quick[i][1];b.dataset.prompt=t.quick[i][2]});
  $(".chat-head b").textContent=t.chat;$(".chat-head small span").textContent=t.ready;$("#clearChat").textContent=t.clear;
  input.placeholder=t.placeholder;input.setAttribute("aria-label",t.placeholder);$(".disclaimer").textContent=t.disclaimer;document.querySelector("footer").textContent=t.footer;
  if(conversation.length===0 && messages.children.length===1)messages.querySelector(".bubble").textContent=t.intro;
  try{localStorage.setItem("aam-language",lang)}catch(e){}
  const sel=$("#language");if(sel&&sel.value!==lang)sel.value=lang;
 }
 $("#chatForm").addEventListener("submit",async e=>{
  e.preventDefault();const q=input.value.trim();if(!q||send.disabled)return;
  add(q,"user");conversation.push({role:"user",content:q});while(conversation.length>10)conversation.shift();
  input.value="";send.disabled=true;const pending=add(get().thinking,"assistant");
  try{
   const response=await fetch(WORKER_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({language:lang,messages:conversation})});
   const data=await response.json();if(!response.ok||!data.answer)throw new Error(data.error||"Request failed");
   pending.textContent=data.answer;conversation.push({role:"assistant",content:data.answer});while(conversation.length>10)conversation.shift();
  }catch(err){pending.textContent=get().error;pending.classList.add("error")}
  finally{send.disabled=false;messages.scrollTop=messages.scrollHeight;input.focus()}
 });
 document.querySelectorAll(".quick").forEach(b=>b.addEventListener("click",()=>{input.value=b.dataset.prompt||"";input.focus()}));
 $("#language").addEventListener("change",e=>setLanguage(e.target.value));
 document.addEventListener("aam-language-changed",e=>setLanguage(e.detail.language));
 $("#clearChat").addEventListener("click",()=>{messages.innerHTML="";conversation.length=0;add(get().intro,"assistant")});
 setLanguage(lang);
 if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();