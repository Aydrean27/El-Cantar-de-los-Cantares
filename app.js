(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const KEY = {prefs:"vocesCasaPrefs", user:"vocesCasaUser", accounts:"vocesCasaAccounts", bookings:"vocesCasaBookings"};
  const read = (key, fallback) => { try { const value=localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch (_) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} };
  const prefs = Object.assign({theme:"light",lang:"es",season:"auto",effects:true,motion:true}, read(KEY.prefs, {}));
  let user = read(KEY.user, null);
  let accounts = read(KEY.accounts, []);
  let bookings = read(KEY.bookings, []);
  const root = document.documentElement;
  const t = (es,en) => prefs.lang === "es" ? es : en;
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const attrs = (es,en) => ' data-es="' + esc(es) + '" data-en="' + esc(en) + '"';
  const members = [
    ["Integrante 1","VOZ PRINCIPAL","LEAD VOCAL","Le pone intención a cada verso y guía la melodía con una voz cálida.","She brings feeling to every verse and leads the melody with a warm voice."],
    ["Integrante 2","GUITARRA Y COROS","GUITAR AND HARMONY","Acompaña con guitarra y suma armonías para que cada coro crezca.","He accompanies on guitar and adds harmonies to lift every chorus."],
    ["Integrante 3","GUITARRA Y ARMONÍA","GUITAR AND HARMONY","Cuida el ritmo y los acordes; encuentra el detalle musical que suma.","He keeps the rhythm and chords steady, always finding the right detail."],
    ["Integrante 4","PERCUSIÓN Y COROS","PERCUSSION AND HARMONY","Suma energía, percusión ligera y coros que invitan a cantar.","He brings energy, gentle percussion, and harmonies that invite everyone to sing."]
  ];
  const occasions = [
    ["✳","Navidad","Christmas","Villancicos, familia y un recuerdo especial.","Carols, family, and a special memory.","Clásicos navideños, canciones para compartir y un momento musical para reunir a todos en casa.","Holiday classics, songs to share, and a musical moment to bring everyone together."],
    ["✦","Encendida de arbolitos","Tree lighting","Dale música al inicio de la temporada.","Add music to the start of the season.","Acompañamos el encendido con villancicos y canciones festivas para cantar en familia.","We add carols and festive songs to the lighting for the family to sing together."],
    ["♫","Cumpleaños","Birthdays","Un saludo que se convierte en sorpresa.","A greeting that becomes a surprise.","Saludo personalizado, canciones favoritas y un espacio para que toda la familia se una al coro.","A personal greeting, favorite songs, and a moment for the family to join the chorus."],
    ["✿","Día de las Madres","Mother's Day","Un gracias cantado desde el corazón.","A heartfelt thank-you, sung out loud.","Canciones dedicadas a mamá y un mensaje especial para compartir en familia.","Songs for Mom and a special message to share with the family."],
    ["♡","San Valentín","Valentine's Day","Una dedicatoria para decir lo importante.","A dedication for the things that matter.","Una selección romántica para parejas, amistades o alguien especial.","A romantic set for a partner, a friend, or someone special."],
    ["✧","Otras celebraciones","Other celebrations","Aniversarios, logros y encuentros inesperados.","Anniversaries, milestones, and happy reunions.","Adaptamos repertorio y dedicatorias para aniversarios, graduaciones y reuniones.","We tailor the songs and dedication for anniversaries, graduations, and get-togethers."]
  ];
  const gallery = [
    ["photo","FOTO","Una sorpresa llena de canciones","A song-filled surprise","Foto real · Serenata de cumpleaños en Panamá Oeste","Real photo · Birthday serenade in West Panama","visual-one","♬"],
    ["video","VIDEO","La música abre la temporada","Music opens the season","Video / Muestra · Encendida de arbolitos","Video / Clip · Tree lighting","visual-two","▶"],
    ["photo","FOTO","Una dedicatoria para recordar","A dedication to remember","Foto real · San Valentín","Real photo · Valentine's Day","visual-three","✿"],
    ["video","MUESTRA","Todos cantan el coro","Everyone sings along","Video / Muestra · Serenata en familia","Video / Clip · Family serenade","visual-four","▶"],
    ["photo","FOTO","Un abrazo convertido en canción","A hug turned into a song","Foto real · Día de las Madres","Real photo · Mother's Day","visual-five","♫"]
  ];
  let revealObserver=null;
  if("IntersectionObserver" in window) revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  function observeReveals(scope=document){
    const selector=".hero-copy,.hero-art,.hero-foot,.preview .section-heading,.preview-row button,.page-intro,.story-art,.story-copy,.members>.section-heading,.member-card,.content-section>.section-heading,.occasion-card,.gallery-toolbar,.gallery-item,.gallery-note,.form-panel,.booking-aside,.footer-main,.footer-bottom";
    scope.querySelectorAll(selector).forEach(el=>{if(!el.classList.contains("reveal")){el.classList.add("reveal");const i=el.parentElement?Array.from(el.parentElement.children).indexOf(el):0;el.style.setProperty("--reveal-delay",Math.min(Math.max(i,0),5)*70+"ms");}if(revealObserver)revealObserver.observe(el);else el.classList.add("is-visible");});
  }
  function renderCards() {
    $("#memberGrid").innerHTML = members.map((m,i) => '<article class="member-card"><div class="member-photo photo-' + ["one","two","three","four"][i] + '"><span' + attrs("Foto real · Integrante " + (i+1),"Real photo · Member " + (i+1)) + '>Foto real · Integrante ' + (i+1) + '</span><b>0' + (i+1) + '</b></div><div class="member-info"><small' + attrs(m[1],m[2]) + '>' + m[1] + '</small><h3>' + esc(m[0]) + '</h3><p' + attrs(m[3],m[4]) + '>' + m[3] + '</p></div></article>').join("");
    $("#occasionGrid").innerHTML = occasions.map((o,i) => '<button type="button" class="occasion-card" aria-expanded="false"><span class="occasion-number">0' + (i+1) + '</span><span class="occasion-icon" aria-hidden="true">' + o[0] + '</span><strong' + attrs(o[1],o[2]) + '>' + o[1] + '</strong><span class="teaser"' + attrs(o[3],o[4]) + '>' + o[3] + '</span><span class="detail"' + attrs(o[5],o[6]) + '>' + o[5] + '</span><i class="expand">+</i></button>').join("");
    $("#galleryGrid").innerHTML = gallery.map((g,i) => '<article class="gallery-item ' + (i===0?"tall":"") + '" data-type="' + g[0] + '"><div class="gallery-visual ' + g[6] + '"><span class="badge"' + attrs(g[1],g[1]==="FOTO"?"PHOTO":g[1]==="MUESTRA"?"CLIP":g[1]) + '>' + g[1] + '</span><b class="' + (g[7]==="▶"?"play":"") + '" aria-hidden="true">' + g[7] + '</b><span class="visual-label"' + attrs(g[4],g[5]) + '>' + g[4] + '</span></div><p><span' + attrs(g[2],g[3]) + '>' + g[2] + '</span><b>0' + (i+1) + '</b></p></article>').join("");
  }
  function savePrefs() { write(KEY.prefs,prefs); }
  function applyLanguage() {
    root.lang=prefs.lang;
    $$("[data-es][data-en]").forEach(el => { const value=el.dataset[prefs.lang]; if(value !== undefined) el.innerHTML=value; });
    $$("[data-es-placeholder][data-en-placeholder]").forEach(el => el.placeholder=el.dataset[prefs.lang+"Placeholder"]);
    $("#languageButton").textContent=prefs.lang.toUpperCase();
    $("#settingsLanguageButton").textContent=prefs.lang==="es"?"English":"Español";
    $("#themeButton").setAttribute("aria-label",t(prefs.theme==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro",prefs.theme==="dark"?"Switch to light mode":"Switch to dark mode"));
    $("#seasonSelect").setAttribute("aria-label",t("Seleccionar temporada","Choose a season"));
    $(".filters").setAttribute("aria-label",t("Filtros de galería","Gallery filters"));
    $("#menuToggle").setAttribute("aria-label",$("#menuToggle").getAttribute("aria-expanded")==="true"?t("Cerrar menú","Close menu"):t("Abrir menú","Open menu"));
    $("#settingsThemeButton").textContent=prefs.lang==="es"?(prefs.theme==="dark"?"Usar modo claro":"Usar modo oscuro"):(prefs.theme==="dark"?"Use light mode":"Use dark mode");
    renderBookings();
  }
  function setLanguage(lang, notify) { prefs.lang=lang;savePrefs();applyLanguage();updateProfile();if(notify)toast(t("Idioma actualizado","Language updated")); }
  function setTheme(theme, notify) { prefs.theme=theme;root.dataset.theme=theme;root.classList.toggle("dark",theme==="dark");const meta=$('meta[name="theme-color"]');if(meta)meta.content=theme==="dark"?"#414A1A":"#E6BC7A";savePrefs();applyLanguage();if(notify)toast(t("Tema actualizado","Theme updated")); }
  function effectiveSeason() {
    if(prefs.season!=="auto") return prefs.season;
    const d=new Date(),m=d.getMonth()+1,day=d.getDate();
    if((m===12&&day>=1&&day<=25))return "christmas";
    if((m===12&&day>=26)||(m===1&&day<=2))return "newyear";
    if(m===2&&day<=14)return "valentine";
    if(m===5&&day<=15)return "celebration";
    return "standard";
  }
  function renderSeason() {
    const layer=$("#seasonLayer");layer.replaceChildren();
    if(!prefs.effects)return;
    const season=effectiveSeason();if(season==="standard")return;
    for(let i=0;i<18;i++){
      const piece=document.createElement("span");
      piece.className="season-piece "+(season==="christmas"?"snow":season==="valentine"?"heart":"spark");
      if(season==="valentine")piece.textContent="♡";
      piece.style.setProperty("--x",((i*37)%101)+"%");
      piece.style.setProperty("--duration",(10+(i%8)*1.8)+"s");
      piece.style.setProperty("--delay",(-((i*7)%17))+"s");
      piece.style.setProperty("--drift",(((i%5)-2)*45)+"px");
      layer.append(piece);
    }
  }
  function setSeason(value,notify) { prefs.season=value;savePrefs();renderSeason();if(notify)toast(t("Efecto de temporada actualizado","Season effect updated")); }
  function toast(message) {
    const el=document.createElement("div");el.className="toast";el.textContent=message;$("#toastRegion").append(el);
    window.setTimeout(()=>{el.classList.add("out");window.setTimeout(()=>el.remove(),280);},3200);
  }
  let currentTab="home",transitionTimer=0;
  function playTabTransition(){const stage=$("#tabTransition");if(!stage||!prefs.motion||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;stage.dataset.season=prefs.effects?effectiveSeason():"standard";stage.classList.remove("playing");void stage.offsetWidth;stage.classList.add("playing");window.clearTimeout(transitionTimer);transitionTimer=window.setTimeout(()=>stage.classList.remove("playing"),1850);}
  function activateTab(name,scroll) {
    const target=$("#tab-"+name);if(!target)return;if(currentTab!==name){playTabTransition();currentTab=name;}
    $$(".tab-panel").forEach(el=>{const active=el===target;el.classList.toggle("active",active);el.hidden=!active;});
    $$(".nav-link").forEach(el=>el.classList.toggle("active",el.dataset.tab===name));
    $("#primaryNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");
    if(scroll!==false)window.scrollTo({top:0,behavior:prefs.motion?"smooth":"auto"});
    if(name==="booking")renderBookings();window.setTimeout(()=>observeReveals(target),40);window.setTimeout(()=>observeReveals(target),40);
  }
  function escapeMenu(){$("#primaryNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}
  function renderBookings() {
    const list=$("#bookingList"),profileList=$("#profileBookingList"),count=$("#bookingCount"),profileCount=$("#profileBookingCount");
    if(!list)return;
    count.textContent=String(bookings.length);profileCount.textContent=String(bookings.length);
    list.replaceChildren();profileList.replaceChildren();
    if(!bookings.length){const empty=document.createElement("p");empty.className="empty-bookings";empty.dataset.es="Tus solicitudes aparecerán aquí cuando envíes una reserva.";empty.dataset.en="Your requests will show up here after you send a booking.";empty.textContent=t(empty.dataset.es,empty.dataset.en);list.append(empty);profileList.append(empty.cloneNode(true));return;}
    bookings.slice().reverse().forEach(b=>{
      const entry=document.createElement("div");entry.className="booking-entry";
      const title=document.createElement("strong");title.textContent=b.occasion;
      const details=document.createElement("span");const when=b.date?new Date(b.date+"T12:00:00").toLocaleDateString(prefs.lang==="es"?"es-PA":"en-US",{day:"numeric",month:"short",year:"numeric"}):t("Fecha por coordinar","Date to be arranged");
      details.textContent=when+" · "+b.sector+" · "+b.name;
      entry.append(title,details);
      const copy=entry.cloneNode(true);list.append(entry);profileList.append(copy);
    });
  }
  function updateProfile() {
    const accountButton=$("#accountButton"),accountName=$("#accountName"),auth=$("#authView"),profile=$("#profileView");
    if(user){accountName.textContent=user.name.split(" ")[0];accountButton.setAttribute("aria-label",t("Cuenta de "+user.name,"Account for "+user.name));auth.hidden=true;profile.hidden=false;$("#profileName").textContent=user.name;$("#profileEmail").textContent=user.email||t("Acceso de prueba","Demo access");$("#profileAvatar").textContent=(user.name.trim()[0]||"V").toUpperCase();}
    else{accountName.textContent="";accountButton.setAttribute("aria-label",t("Cuenta","Account"));auth.hidden=false;profile.hidden=true;}
    renderBookings();
  }
  function openAccount() {
    const dialog=$("#accountDialog");$("#authView").hidden=!!user;$("#profileView").hidden=!user;
    $("#profileBookings").hidden=true;$("#profileInfo")?.remove();
    if(user){const info=document.createElement("div");info.id="profileInfo";info.className="profile-info";info.hidden=true;info.innerHTML="<p>"+esc(t("Nombre","Name"))+": <strong>"+esc(user.name)+"</strong></p><p>"+esc(t("Correo","Email"))+": <strong>"+esc(user.email||t("Invitado de prueba","Demo guest"))+"</strong></p>";$(".profile-actions")?.after(info);}
    if(!dialog.open)dialog.showModal();
    updateProfile();
  }
  function signIn(name,email) {
    user={name:name||"Invitado",email:email||""};write(KEY.user,user);updateProfile();$("#accountDialog").close();toast(t("Sesión iniciada","Signed in"));
  }
  function setAuthMode(mode) {
    $$(".auth-tab").forEach(x=>x.classList.toggle("active",x.dataset.auth===mode));
    $("#loginForm").hidden=mode!=="login";$("#registerForm").hidden=mode!=="register";
  }
  function filterGallery(filter) {
    $$(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));
    $$(".gallery-item").forEach(x=>x.hidden=filter!=="all"&&x.dataset.type!==filter);
  }
  function applyMotion() { root.classList.toggle("no-motion",!prefs.motion); }
  function updateSettings() {
    $("#effectsToggle").checked=prefs.effects;$("#motionToggle").checked=prefs.motion;
    $("#seasonSelect").value=prefs.season;$("#settingsThemeButton").textContent=prefs.lang==="es"?(prefs.theme==="dark"?"Usar modo claro":"Usar modo oscuro"):(prefs.theme==="dark"?"Use light mode":"Use dark mode");
    $("#settingsLanguageButton").textContent=prefs.lang==="es"?"English":"Español";
  }
  function persistBookings(){write(KEY.bookings,bookings);}
  renderCards();
  observeReveals();
  document.querySelector("main").id="inicio";
  $("#yearNow").textContent=new Date().getFullYear();
  root.dataset.theme=prefs.theme;root.classList.toggle("dark",prefs.theme==="dark");const themeMeta=$('meta[name="theme-color"]');if(themeMeta)themeMeta.content=prefs.theme==="dark"?"#414A1A":"#E6BC7A";applyMotion();applyLanguage();updateSettings();renderSeason();updateProfile();
  $("#seasonSelect").value=prefs.season;
  $$(".nav-link").forEach(btn=>btn.addEventListener("click",()=>activateTab(btn.dataset.tab)));
  $$("[data-go-tab]").forEach(btn=>btn.addEventListener("click",()=>{activateTab(btn.dataset.goTab);if($("#accountDialog").open)$("#accountDialog").close();}));
  $$("[data-tab-link]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();activateTab(link.dataset.tabLink);}));
  $("#menuToggle").addEventListener("click",()=>{const open=$("#menuToggle").getAttribute("aria-expanded")!=="true";$("#menuToggle").setAttribute("aria-expanded",String(open));$("#primaryNav").classList.toggle("open",open);$("#siteHeader").classList.remove("is-hidden");});
  $("#languageButton").addEventListener("click",()=>setLanguage(prefs.lang==="es"?"en":"es",true));
  $("#themeButton").addEventListener("click",()=>setTheme(prefs.theme==="light"?"dark":"light",true));
  $("#seasonSelect").addEventListener("change",e=>setSeason(e.target.value,true));
  $("#settingsButton").addEventListener("click",()=>{updateSettings();$("#settingsDialog").showModal();});
  $("#settingsThemeButton").addEventListener("click",()=>setTheme(prefs.theme==="light"?"dark":"light",false));
  $("#settingsLanguageButton").addEventListener("click",()=>setLanguage(prefs.lang==="es"?"en":"es",false));
  $("#effectsToggle").addEventListener("change",e=>{prefs.effects=e.target.checked;savePrefs();renderSeason();});
  $("#motionToggle").addEventListener("change",e=>{prefs.motion=e.target.checked;savePrefs();applyMotion();});
  $("#saveSettingsButton").addEventListener("click",()=>{$("#settingsDialog").close();toast(t("Ajustes guardados","Settings saved"));});
  $("#accountButton").addEventListener("click",openAccount);
  $("#manageBookingsButton").addEventListener("click",openAccount);
  $$(".auth-tab").forEach(btn=>btn.addEventListener("click",()=>setAuthMode(btn.dataset.auth)));
  $("#quickLogin").addEventListener("click",()=>signIn("Invitado de prueba",""));
  $("#loginForm").addEventListener("submit",e=>{e.preventDefault();const form=new FormData(e.currentTarget);const email=String(form.get("email")).trim().toLowerCase();const found=accounts.find(a=>a.email===email);const name=found?found.name:(email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,c=>c.toUpperCase())||"Invitado");signIn(name,email);});
  $("#registerForm").addEventListener("submit",e=>{e.preventDefault();const form=new FormData(e.currentTarget);const name=String(form.get("name")).trim();const email=String(form.get("email")).trim().toLowerCase();if(!accounts.some(a=>a.email===email)){accounts.push({name,email});write(KEY.accounts,accounts);}signIn(name,email);});
  $$(".profile-actions button").forEach(btn=>btn.addEventListener("click",()=>{const profileInfo=$("#profileInfo"),bookView=$("#profileBookings");if(btn.dataset.accountView==="bookings"){profileInfo.hidden=true;bookView.hidden=false;renderBookings();}else{bookView.hidden=true;if(!profileInfo){const info=document.createElement("div");info.id="profileInfo";info.className="profile-info";info.innerHTML="<p>"+esc(t("Nombre","Name"))+": <strong>"+esc(user.name)+"</strong></p><p>"+esc(t("Correo","Email"))+": <strong>"+esc(user.email||t("Invitado de prueba","Demo guest"))+"</strong></p>";$(".profile-actions").after(info);}$("#profileInfo").hidden=false;}}));
  $("#signOutButton").addEventListener("click",()=>{user=null;try{localStorage.removeItem(KEY.user);}catch(_){}updateProfile();$("#accountDialog").close();toast(t("Sesión cerrada","Signed out"));});
  $("#occasionGrid").addEventListener("click",e=>{const card=e.target.closest(".occasion-card");if(!card)return;const open=card.getAttribute("aria-expanded")!=="true";$$(".occasion-card").forEach(c=>c.setAttribute("aria-expanded","false"));card.setAttribute("aria-expanded",String(open));});
  $$(".filter").forEach(btn=>btn.addEventListener("click",()=>filterGallery(btn.dataset.filter)));
  $("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const form=new FormData(e.currentTarget);const item={name:String(form.get("name")).trim(),contact:String(form.get("contact")).trim(),occasion:String(form.get("occasion")),date:String(form.get("date")),sector:String(form.get("sector")),email:String(form.get("email")).trim(),message:String(form.get("message")).trim(),created:Date.now()};bookings.push(item);persistBookings();renderBookings();e.currentTarget.reset();toast(t("¡Solicitud guardada! La verás en Mis reservas.","Request saved! You can find it in My bookings."));});
  $("#backToTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:prefs.motion?"smooth":"auto"}));
  let previousY=window.scrollY,scrollLock=false;
  window.addEventListener("scroll",()=>{const y=window.scrollY;$("#backToTop").classList.toggle("visible",y>420);if(!scrollLock){if(y<100||y<previousY||$("#primaryNav").classList.contains("open")||$("#settingsDialog").open||$("#accountDialog").open)$("#siteHeader").classList.remove("is-hidden");else if(y>150)$("#siteHeader").classList.add("is-hidden");}previousY=y;},{passive:true});
  window.addEventListener("wheel",e=>{if(e.deltaY<0)$("#siteHeader").classList.remove("is-hidden");},{passive:true});
  window.addEventListener("resize",()=>{if(window.innerWidth>900)escapeMenu();});
})();