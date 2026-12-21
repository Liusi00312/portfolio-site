# 刘思彤 · 作品集站点

这是一个纯静态网页，不需要构建工具。直接打开 `index.html` 就能看。

## 公网地址

已部署到 GitHub Pages：

```text
https://liusi00312.github.io/portfolio-site/
```

源码仓库：

```text
https://github.com/Liusi00312/portfolio-site
```

同一个站点按岗位分了阅读顺序：AI 算法看 01–03，前端看 04–05、06–07，后端看 04–05，全栈看 04–07。

## 本地预览

在本机执行：

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

然后打开 `http://127.0.0.1:8080/`。

## 文件说明

- `index.html`：页面结构、岗位筛选、项目卡片
- `style.css`：页面样式
- `projects-data.js`：7 个项目的数据（详情页和首页共用）
- `script.js`：首页卡片渲染和岗位筛选
- `project.html`：单个项目的详情页，地址形如 `project.html?id=01`
- `project.js`：详情页按 URL 里的 `id` 取项目数据
- `assets/photo.jpg`：证件照
- `assets/nuclei.png`：细胞核分割 AJI 对比图
- `assets/portfolio.pdf`：PDF 版作品集

## 项目原地址

详情页里的“原项目位置”写的是电脑上的本地路径，不是公网链接。首页的整张项目卡片和“查看详情”都能进入详情页；详情页里有“复制原项目路径”按钮，复制后在本机文件资源管理器地址栏粘贴即可打开。每个项目本身暂时没有独立仓库或在线演示。后续如果项目传到 GitHub 或部署了演示，在 `projects-data.js` 里给对应项目加 `link` 字段，再在详情页里换成可点击的仓库/演示地址即可。

## 以后更新

当前仓库是 `Liusi00312/portfolio-site`，Pages 来源为 `main` 分支的根目录。修改本地文件后：

```powershell
cd D:\KKKKKKKKK\portfolio-site
git add .
git commit -m "update portfolio"
git push
```

GitHub Pages 会自动重新构建，通常一两分钟后生效。这个仓库只放作品集网站，不要把 OneNET token、数据库密码、云开发密钥一起放进去。

## 发布前要改的地方

1. 现在整张项目卡片和“查看详情”都能点击，进去是 `project.html?id=xx`，里面能看到完整描述和原项目本地路径。项目级的公网仓库或在线演示还没有，详情页里用的是 GitHub Pages 入口和本机路径提示。
2. 代码传到 GitHub 后，在 `projects-data.js` 给对应项目补 `link` 字段，再在 `project.html` 的详情区加一个“查看代码 / 在线演示”按钮。
3. 如果要投递具体岗位，可以在对应的项目卡片里补充截图或录屏，尤其是 04–07 的页面交互。
