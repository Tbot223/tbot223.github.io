const PROFILE = {
  handle: "Tbot223",
  email: "tbotxyz@gmail.com",
  github: "https://github.com/Tbot223",
  projects: [
    {
      "name": "tbot223-core",
      "tag": {
        "en": "Python · Open source",
        "ko": "Python · 오픈소스"
      },
      "desc": {
        "en": "Zero-dependency toolkit for explicit operation results, safe file I/O, logging, parallel execution, and localization.",
        "ko": "명시적 작업 결과, 안전한 파일 입출력, 로깅, 병렬 실행 및 다국어 지원을 제공하는 무의존성 툴킷."
      },
      "href": "https://github.com/Tbot223/tbot223-core",
      "meta": {
        "en": "Published on PyPI",
        "ko": "PyPI 배포"
      },
      "stack": "Python 3.10–3.14"
    },
    {
      "name": "tbot223-base",
      "tag": {
        "en": "Python · Open source",
        "ko": "Python · 오픈소스"
      },
      "desc": {
        "en": "A focused package for typed operation outcomes and public-safe error payloads at system boundaries.",
        "ko": "시스템 경계에서 타입 기반 작업 결과와 외부 공개에 안전한 오류 데이터를 교환하기 위한 패키지."
      },
      "href": "https://github.com/Tbot223/tbot223-base",
      "meta": {
        "en": "Alpha rebuild · Not for production",
        "ko": "알파 재구축 · 운영 사용 비권장"
      },
      "stack": "Python · API contracts"
    },
    {
      "name": "Stock Game",
      "tag": {
        "en": "Market simulation · Gen 1",
        "ko": "시장 시뮬레이션 · 1세대"
      },
      "desc": {
        "en": "Previously deployed real-time web game simulating stocks, commodities and cryptocurrencies with rule-based market dynamics, macroeconomic events, and sentiment. Includes a bilingual player wiki.",
        "ko": "실제 웹으로 배포했던 실시간 금융시장 게임. 규칙 기반 시장 동학, 거시경제 이벤트, 시장 심리를 통해 주식·원자재·암호화폐를 시뮬레이션하며 한·영 플레이어 위키를 제공합니다."
      },
      "href": null,
      "meta": {
        "en": "Previously deployed · Private source",
        "ko": "배포 경험 · 소스 비공개"
      },
      "stack": "Python · Flask · JavaScript · SSE"
    },
    {
      "name": {
        "en": "Next-generation market simulator",
        "ko": "차세대 금융시장 시뮬레이터"
      },
      "tag": {
        "en": "Market simulation · Gen 2",
        "ko": "시장 시뮬레이션 · 2세대"
      },
      "desc": {
        "en": "A Go-based successor focused on order matching, liquidity, macroeconomic modeling, risk controls, and direct player participation in price formation. Some features are still being developed or validated.",
        "ko": "주문 매칭, 유동성, 거시경제 모델링, 위험 관리와 플레이어의 가격 형성 참여에 집중한 Go 기반 후속 프로젝트. 일부 기능은 개발 또는 검증 단계입니다."
      },
      "href": null,
      "meta": {
        "en": "In development · Private source",
        "ko": "개발 중 · 소스 비공개"
      },
      "stack": "Go · TypeScript · Next.js · PostgreSQL · Docker"
    },
    {
      "name": "playground",
      "tag": {
        "en": "Experiments · Sandbox",
        "ko": "실험 · 샌드박스"
      },
      "desc": {
        "en": "A workspace for small tools, prototypes and architectural experiments.",
        "ko": "작은 도구, 프로토타입과 아키텍처 실험을 기록하는 작업 공간."
      },
      "href": "https://github.com/Tbot223/playground",
      "meta": {
        "en": "Experiments",
        "ko": "실험 및 학습"
      },
      "stack": "Python · Rust"
    },
    {
      "name": "tbot223.github.io",
      "tag": {
        "en": "Personal website",
        "ko": "개인 웹사이트"
      },
      "desc": {
        "en": "This bilingual portfolio, built without a frontend framework.",
        "ko": "프론트엔드 프레임워크 없이 구현한 현재의 한·영 포트폴리오."
      },
      "href": "https://github.com/Tbot223/tbot223.github.io",
      "meta": {
        "en": "Live website",
        "ko": "웹사이트 운영"
      },
      "stack": "HTML · CSS · JavaScript"
    }
  ]
};

/* ── i18n ─────────────────────────────────────────── */

const I18N = {
  ko: {
    description: "Tbot223 포트폴리오: 시스템 설계, 백엔드 엔지니어링, Python 라이브러리와 금융시장 시뮬레이션.",
    switchLanguage: "Switch to English",
    copyEmail: "이메일",
    navContact: "연락처",
    navNow: "현재",
    navProjects: "프로젝트",
    navHighlights: "개발 철학",
    navAbout: "소개",
    eyebrow: "Student · Builder",
    status: "배우고 만드는 중",
    title: '설계는 단단하게.<br/>디테일은 조용하게.',
    subtitle: "<b class=\"handle\">Tbot223</b> · Systems · Backend · Simulation<br/>Python과 Go로 예측 가능한 시스템을 만들며, 명확한 계약과 안정성, 측정 기반 성능 개선을 중요하게 생각합니다.",
    ctaProjects: "프로젝트 보기",
    ctaContact: "연락하기",
    aboutTitle: "소개",
    aboutDesc: "한국에서 독학으로 개발하는 고등학생입니다. 재사용 가능한 Python 라이브러리부터 실시간 금융시장 시뮬레이션까지 개발합니다. 직접 만들고, 공식 문서를 읽고, 가정을 검증하며 시스템을 개선하는 방식으로 배웁니다.",
    skillsTitle: "기술 및 도구",
    skillsDesc: "언어 · 인프라 · 관심 분야",
    highlightsTitle: "개발 철학",
    highlightsDesc: "개발할 때 중요하게 생각하는 것",
    h1Title: "안정성 우선",
    h1Desc: "실패 경로부터 설계하고 작업 결과를 명시적으로 표현하며 시스템 계약을 검증합니다.",
    h2Title: "측정 기반 성능 개선",
    h2Desc: "추측보다 프로파일링과 벤치마크를 통해 병목을 찾습니다.",
    h3Title: "유지보수 가능한 시스템",
    h3Desc: "명확한 경계와 유용한 문서를 선호하고 필요한 곳에만 복잡성을 둡니다.",
    projectsTitle: "주요 프로젝트",
    projectsDesc: "공개 및 비공개 프로젝트",
    nowTitle: "현재",
    nowDesc: "요즘 진행하는 작업",
    now1: "tbot223-core 유지보수 및 tbot223-base 알파 재구축",
    now2: "Go 기반 금융시장 시뮬레이터 개발",
    now3: "API 계약, 테스트 및 성능을 실험을 통해 개선",
    contactTitle: "연락처",
    contactEmail: "📩 Email 복사",
    footer: "tbot223. Minimal, fast, and clean.",
    toastCopied: "이메일 복사됨:",
    toastFail: "복사 실패! 수동 복사:",
    langBtn: "EN"
  },
  en: {
    description: "Tbot223 portfolio: systems, backend engineering, Python libraries, and financial market simulations.",
    switchLanguage: "Switch to Korean",
    copyEmail: "Email",
    navContact: "Contact",
    navNow: "Now",
    navProjects: "Projects",
    navHighlights: "Highlights",
    navAbout: "About",
    eyebrow: "Student · Builder",
    status: "Learning & building",
    title: 'Design it solid.<br/>Detail it quiet.',
    subtitle: "<b class=\"handle\">Tbot223</b> · Systems · Backend · Simulation<br/>I build predictable systems with Python and Go, focusing on explicit contracts, stability, and measured performance.",
    ctaProjects: "View Projects",
    ctaContact: "Get in Touch",
    aboutTitle: "About",
    aboutDesc: "I'm a self-taught high school developer in Korea. My projects range from reusable Python libraries to real-time financial market simulations. I learn by building, reading documentation, testing assumptions, and refining the systems I create.",
    skillsTitle: "Skills & tools",
    skillsDesc: "Languages · Infrastructure · Engineering interests",
    highlightsTitle: "Highlights",
    highlightsDesc: "What I value most",
    h1Title: "Stability-first",
    h1Desc: "Design failure paths first, make operation outcomes explicit, and verify system contracts.",
    h2Title: "Measured performance",
    h2Desc: "Find bottlenecks through profiling and benchmarks rather than assumptions.",
    h3Title: "Maintainable systems",
    h3Desc: "Keep boundaries clear, documentation useful, and complexity where it belongs.",
    projectsTitle: "Projects",
    projectsDesc: "Selected public and private work",
    nowTitle: "Now",
    nowDesc: "What I'm up to lately",
    now1: "Maintaining tbot223-core and rebuilding the tbot223-base alpha",
    now2: "Developing a Go-based financial market simulator",
    now3: "Refining API contracts, testing, and performance through experiments",
    contactTitle: "Contact",
    contactEmail: "📩 Copy Email",
    footer: "tbot223. Minimal, fast, and clean.",
    toastCopied: "Email copied:",
    toastFail: "Copy failed! Manual copy:",
    langBtn: "KO"
  }
};

let currentLang = "en";
try {
  const saved = localStorage.getItem("lang");
  if (Object.hasOwn(I18N, saved)) currentLang = saved;
} catch {
  // Language switching remains available without local storage.
}

function applyLang(lang){
  if (!Object.hasOwn(I18N, lang)) lang = "en";
  currentLang = lang;
  try { localStorage.setItem("lang", lang); } catch { /* optional persistence */ }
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
  if (langBtn) {
    langBtn.textContent = t.langBtn;
    langBtn.setAttribute("aria-label", t.switchLanguage);
  }
  document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);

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
  const localize = value => typeof value === "object" && value !== null
    ? value[currentLang] : value;
  root.innerHTML = PROFILE.projects.map(p => {
    const linked = Boolean(p.href);
    const open = linked
      ? `<a class="project" href="${escapeHtml(p.href)}" target="_blank" rel="noopener noreferrer">`
      : '<article class="project project--static">';
    const close = linked ? "</a>" : "</article>";
    return `
      ${open}
        <div class="project__top">
          <b>${escapeHtml(localize(p.name))}</b>
          <span class="tag">${escapeHtml(localize(p.tag))}</span>
        </div>
        <div class="project__desc">${escapeHtml(localize(p.desc))}</div>
        <div class="project__stack">${escapeHtml(p.stack)}</div>
        <div class="project__meta">
          <span class="meta">${escapeHtml(localize(p.meta))}</span>
          ${linked ? '<span class="arrow" aria-hidden="true">↗</span>' : ''}
        </div>
      ${close}
    `;
  }).join("");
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
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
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
  bind();
  applyLang(currentLang);
}
main();
