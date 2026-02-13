const PROFILE = {
  handle: "Tbot223",
  email: "tbotxyz@gmail.com",
  github: "https://github.com/Tbot223",
  projects: [
    {
      name: "tbot223-core",
      tag: "Python · Core Library",
      desc: "Result/Exception 기반 에러 모델 + 로깅/파일/유틸 구조를 모듈화한 코어 라이브러리.",
      href: "https://github.com/Tbot223/tbot223-core",
      meta: "Active"
    },
    {
      name: "playground",
      tag: "Experiments · Sandbox",
      desc: "아이디어/실험/프로토타입을 빠르게 쌓는 작업 공간. 작은 도구부터 구조 실험까지.",
      href: "https://github.com/Tbot223/playground",
      meta: "WIP"
    }
  ]
};

function $(id){ return document.getElementById(id); }

function setLinks(){
  $("githubBtn") && ($("githubBtn").href = PROFILE.github);
  $("githubBtn2") && ($("githubBtn2").href = PROFILE.github);
}

function renderProjects(){
  const root = $("projectsList");
  if (!root) return;

  root.innerHTML = PROFILE.projects.map(p => `
    <a class="project" href="${p.href}" target="_blank" rel="noreferrer">
      <div class="project__top">
        <b>${escapeHtml(p.name)}</b>
        <span class="tag">${escapeHtml(p.tag)}</span>
      </div>
      <div class="project__desc">${escapeHtml(p.desc)}</div>
      <div class="project__meta">
        <span class="meta">${escapeHtml(p.meta ?? "")}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  `).join("");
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
  try{
    await navigator.clipboard.writeText(PROFILE.email);
    toast(`이메일 복사됨: ${PROFILE.email}`);
  }catch{
    prompt("복사 실패! 수동 복사:", PROFILE.email);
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

function bind(){
  $("copyEmailBtn")?.addEventListener("click", copyEmail);
  $("copyEmailBtn2")?.addEventListener("click", copyEmail);
}

function main(){
  $("year").textContent = new Date().getFullYear();
  mountToastStyle();
  setLinks();
  renderProjects();
  bind();
}
main();
