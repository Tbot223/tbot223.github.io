const PROFILE = {
  handle: "Tbot223",
  email: "tbotxyz@gmail.com",
  github: "https://github.com/Tbot223",
  projects: [
    {
      name: "tbot223-core",
      tag: { ko: "Python · 코어 라이브러리", en: "Python · Core Library" },
      desc: {
        ko: "Result/Exception 기반 에러 모델 + 로깅/파일/유틸 구조를 모듈화한 코어 라이브러리.",
        en: "Core library with Result/Exception-based error model, logging, file, and utility modules."
      },
      href: "https://github.com/Tbot223/tbot223-core",
      meta: "Active"
    },
    {
      name: "playground",
      tag: { ko: "실험 · 샌드박스", en: "Experiments · Sandbox" },
      desc: {
        ko: "아이디어/실험/프로토타입을 빠르게 쌓는 작업 공간. 작은 도구부터 구조 실험까지.",
        en: "A workspace for quickly prototyping ideas — from small tools to structural experiments."
      },
      href: "https://github.com/Tbot223/playground",
      meta: "WIP"
    }
  ]
};

/* ── i18n ─────────────────────────────────────────── */

const I18N = {
  ko: {
    eyebrow: "Student · Builder",
    status: "Learning",
    title: '설계는 단단하게.<br/>디테일은 조용하게.',
    subtitle: '<b class="handle">Tbot223</b> · Systems · Performance · Tools<br/>Rust·Python으로 "깨지지 않는 구조"를 만들고, 안전성을 지키면서 측정 기반으로 최적화합니다.',
    ctaProjects: "프로젝트 보기",
    ctaContact: "연락하기",
    aboutTitle: "About",
    aboutDesc: '고등학생이며 독학으로 배우고 있습니다. "그냥 되게"보다 "왜 되는지"를 파고들고, 공식 문서를 읽으며 코드로 구조를 쌓아가는 시간이 가장 즐겁습니다.',
    skillsTitle: "Skills",
    skillsDesc: "관심 분야 / 자주 쓰는 도구",
    highlightsTitle: "Highlights",
    highlightsDesc: "내가 중요하게 보는 것",
    h1Title: "Stability-first",
    h1Desc: "실패 경로/예외부터 설계하고, 흔들리지 않는 기본기를 만듭니다.",
    h2Title: "Measured performance",
    h2Desc: "감이 아니라 측정으로 병목을 찾고, 필요한 최적화만 합니다.",
    h3Title: "Clean DX",
    h3Desc: "문서·에러 메시지·구성까지, 쓰는 사람이 헤매지 않는 구조로 만듭니다.",
    projectsTitle: "Projects",
    projectsDesc: "주요 작업물 · 클릭하면 GitHub로 이동",
    nowTitle: "Now",
    nowDesc: "요즘 하는 일",
    now1: "tbot223-core 라이브러리 구조 정리 및 모듈 개선",
    now2: "Rust 학습 및 구조 실험",
    now3: "버그 발견 시 수정 및 테스트·문서 보강",
    contactTitle: "Contact",
    contactEmail: "📩 Email 복사",
    footer: "tbot223. Minimal, fast, and clean.",
    toastCopied: "이메일 복사됨:",
    toastFail: "복사 실패! 수동 복사:",
    langBtn: "EN"
  },
  en: {
    eyebrow: "Student · Builder",
    status: "Learning",
    title: 'Design it solid.<br/>Detail it quiet.',
    subtitle: '<b class="handle">Tbot223</b> · Systems · Performance · Tools<br/>I build unbreakable structures with Rust & Python — optimizing by measurement while keeping safety first.',
    ctaProjects: "View Projects",
    ctaContact: "Get in Touch",
    aboutTitle: "About",
    aboutDesc: "Self-taught high school student. I dig into \"why it works\" rather than \"just make it work,\" reading official docs and building structure through code.",
    skillsTitle: "Skills",
    skillsDesc: "Interests / Frequently used tools",
    highlightsTitle: "Highlights",
    highlightsDesc: "What I value most",
    h1Title: "Stability-first",
    h1Desc: "Design failure paths and exceptions first — build a foundation that doesn't shake.",
    h2Title: "Measured performance",
    h2Desc: "Find bottlenecks through measurement, not gut feeling. Only optimize what's needed.",
    h3Title: "Clean DX",
    h3Desc: "Docs, error messages, and config — structured so users never get lost.",
    projectsTitle: "Projects",
    projectsDesc: "Selected work · Click to visit GitHub",
    nowTitle: "Now",
    nowDesc: "What I'm up to lately",
    now1: "Refining tbot223-core library structure and modules",
    now2: "Learning Rust and experimenting with architecture",
    now3: "Fixing bugs as found, improving tests and docs",
    contactTitle: "Contact",
    contactEmail: "📩 Copy Email",
    footer: "tbot223. Minimal, fast, and clean.",
    toastCopied: "Email copied:",
    toastFail: "Copy failed! Manual copy:",
    langBtn: "KO"
  }
};

let currentLang = localStorage.getItem("lang") || "en";

function applyLang(lang){
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.getElementById("root").lang = lang;

  const t = I18N[lang];

  // data-i18n (textContent)
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] != null) el.textContent = t[key];
  });

  // data-i18n-html (innerHTML — for <br/>, <b> etc.)
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] != null) el.innerHTML = t[key];
  });

  // lang toggle button text
  const langBtn = $("langBtn");
  if (langBtn) langBtn.textContent = t.langBtn;

  // re-render projects with correct language
  renderProjects();
}

function $(id){ return document.getElementById(id); }

function setLinks(){
  $("githubBtn") && ($("githubBtn").href = PROFILE.github);
  $("githubBtn2") && ($("githubBtn2").href = PROFILE.github);
}

function renderProjects(){
  const root = $("projectsList");
  if (!root) return;

  root.innerHTML = PROFILE.projects.map(p => {
    const tag = typeof p.tag === "object" ? p.tag[currentLang] : p.tag;
    const desc = typeof p.desc === "object" ? p.desc[currentLang] : p.desc;
    return `
    <a class="project" href="${p.href}" target="_blank" rel="noreferrer">
      <div class="project__top">
        <b>${escapeHtml(p.name)}</b>
        <span class="tag">${escapeHtml(tag)}</span>
      </div>
      <div class="project__desc">${escapeHtml(desc)}</div>
      <div class="project__meta">
        <span class="meta">${escapeHtml(p.meta ?? "")}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  `}).join("");
}

function escapeHtml(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#39;");
}

async function copyEmail(){
  const t = I18N[currentLang];
  try{
    await navigator.clipboard.writeText(PROFILE.email);
    toast(`${t.toastCopied} ${PROFILE.email}`);
  }catch{
    prompt(t.toastFail, PROFILE.email);
  }
}

function toast(msg){
  let t = document.querySelector(".toast");
  if(!t){
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>{ t.style.display="none"; }, 1600);
}

function mountToastStyle(){
  const s = document.createElement("style");
  s.textContent = `
    .toast{
      position:fixed; left:50%; bottom:18px; transform:translateX(-50%);
      padding:10px 12px; border-radius:999px;
      border:1px solid rgba(255,255,255,.14);
      background: rgba(15,15,18,.78);
      color: rgba(255,255,255,.88);
      font-size:13px;
      backdrop-filter: blur(14px);
      box-shadow: 0 16px 50px rgba(0,0,0,.45);
      display:none;
      z-index:9999;
    }
  `;
  document.head.appendChild(s);
}

function mountMouseLight(){
  if (window.matchMedia("(hover: none)").matches) return;
  const bg = document.querySelector(".bg");
  if (!bg) return;
  document.addEventListener("mousemove", e => {
    bg.style.setProperty("--mx", e.clientX + "px");
    bg.style.setProperty("--my", e.clientY + "px");
  });
}

function mountReveal(){
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

function bind(){
  $("copyEmailBtn")?.addEventListener("click", copyEmail);
  $("copyEmailBtn2")?.addEventListener("click", copyEmail);
  $("langBtn")?.addEventListener("click", () => {
    applyLang(currentLang === "ko" ? "en" : "ko");
  });
}

function main(){
  $("year").textContent = new Date().getFullYear();
  mountToastStyle();
  mountMouseLight();
  mountReveal();
  setLinks();
  renderProjects();
  bind();
  applyLang(currentLang);
}
main();
