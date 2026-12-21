const projects = window.PROJECTS;

const notes = {
  all: "点卡片或“查看详情”都能进入详情页；原项目路径在详情页里可以复制。",
  ai: "先看 01–03：检测模型、边缘语义通信、细胞核分割；04–07 是 Web 与小程序。",
  front: "先看 04–07：Vue/React 页面、上传/分页/图表和小程序交互。",
  backend: "先看 04–05、07：Node 代理、Flask + SQLite 表结构、云函数和角色。",
  full: "先看 04–07：从页面到接口到数据，一条链路怎么串起来。"
};

const grid = document.getElementById("projectGrid");
const roleNote = document.getElementById("roleNote");
const projectCount = document.getElementById("projectCount");
const tabs = document.querySelectorAll("#roleTabs button");

function card(p) {
  const points = p.points.map((x) => `<li>${x}</li>`).join("");
  const image = p.image
    ? `<img class="project-img" src="${p.image}" alt="${p.imageAlt}">`
    : "";
  return `
    <article class="project-card" id="project-${p.id}" data-href="project.html?id=${p.id}" tabindex="0" role="link" aria-label="查看${p.title}详情">
      <div class="project-top">
        <div>
          <div class="project-num">${p.id}</div>
          <h3 class="project-title">${p.title}</h3>
        </div>
        <div class="project-meta">${p.meta}</div>
      </div>
      <div class="tech">${p.tech}</div>
      <ul class="points">${points}</ul>
      ${image}
      <div class="result"><strong>结果：</strong>${p.result}</div>
      <div class="fit">适合岗位：${p.fit}</div>
      <div class="card-actions">
        <a class="detail-link" href="project.html?id=${p.id}">查看详情 →</a>
      </div>
    </article>
  `;
}

function render(role) {
  const list = projects.filter((p) => role === "all" || p.roles.includes(role));
  grid.innerHTML = list.map(card).join("");
  roleNote.textContent = notes[role];
  projectCount.textContent = `显示 ${list.length} 个项目`;
  tabs.forEach((b) => b.classList.toggle("active", b.dataset.role === role));
}

tabs.forEach((b) => {
  b.addEventListener("click", () => render(b.dataset.role));
});

grid.addEventListener("click", (e) => {
  const cardEl = e.target.closest(".project-card");
  if (!cardEl || e.target.closest("a, button")) return;
  window.location.href = cardEl.dataset.href;
});

grid.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const cardEl = e.target.closest(".project-card");
  if (!cardEl || e.target !== cardEl) return;
  e.preventDefault();
  window.location.href = cardEl.dataset.href;
});

render("all");
