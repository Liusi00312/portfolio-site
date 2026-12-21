const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const project = (window.PROJECTS || []).find((p) => p.id === id);
const detail = document.getElementById("projectDetail");
const titleEl = document.getElementById("projectTitle");
const metaEl = document.getElementById("projectMeta");

if (!project) {
  titleEl.textContent = "没有找到这个项目";
  metaEl.textContent = "请返回作品集重新选择。";
  detail.innerHTML = '<p class="detail-source">这个项目编号不存在。</p>';
} else {
  document.title = `${project.title} · 刘思彤作品集`;
  titleEl.innerHTML = project.title;
  metaEl.textContent = `${project.meta} · 适合岗位：${project.fit}`;

  const points = project.points.map((x) => `<li>${x}</li>`).join("");
  const image = project.image
    ? `<img class="detail-image" src="${project.image}" alt="${project.imageAlt}">`
    : "";

  const repoBlock = project.repo
    ? `<div class="path-actions repo-actions">
        <a class="btn outline" href="${project.repo}" target="_blank" rel="noopener">查看项目源码 ↗</a>
        <span class="copy-hint">GitHub 公开仓库，已去掉 token、环境 ID、模型权重和数据集。</span>
      </div>`
    : "";

  detail.innerHTML = `
    <div class="tech">${project.tech}</div>
    <h2 class="detail-section-title">我做了什么</h2>
    <ul class="points detail-points">${points}</ul>
    ${image}
    <div class="result"><strong>结果：</strong>${project.result}</div>
    <div class="detail-source">
      <strong>原项目位置：</strong><code>${project.source || "暂无"}</code><br>
      <strong>公网地址：</strong><a href="https://liusi00312.github.io/portfolio-site/" target="_blank" rel="noopener">作品集公网入口</a>；${project.repo ? "项目源码见下方 GitHub 仓库。" : "单项目暂无独立仓库或在线演示。"}
      <div class="path-actions">
        <button class="btn outline copy-path" type="button" data-path="${project.source || ""}">复制原项目路径</button>
        <span class="copy-hint">原项目是你电脑上的文件夹，公网页面不能直接打开；复制路径后在文件资源管理器地址栏粘贴并回车即可。</span>
      </div>
      ${repoBlock}
    </div>
    <div class="detail-actions">
      <a class="btn primary" href="index.html">返回作品集</a>
    </div>
  `;

  const copyBtn = detail.querySelector(".copy-path");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.path);
        copyBtn.textContent = "已复制路径";
        setTimeout(() => { copyBtn.textContent = "复制原项目路径"; }, 2000);
      } catch (err) {
        copyBtn.textContent = "复制失败，请手动选择路径";
      }
    });
  }
}
