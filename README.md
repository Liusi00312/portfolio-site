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

## 项目目录与源码

详情页显示本地项目目录，并提供“复制路径”按钮。03–07 项目在 `projects-data.js` 中配置了 `repo` 字段，详情页显示“查看项目源码”链接；01、02 暂未提供公开代码仓库。后续如需补充在线演示，可在 `projects-data.js` 中增加对应字段，并在详情页渲染按钮。

## 以后更新

当前仓库是 `Liusi00312/portfolio-site`，Pages 来源为 `main` 分支的根目录。修改本地文件后：

```powershell
cd D:\KKKKKKKKK\portfolio-site
git add .
git commit -m "update portfolio"
git push
```

GitHub Pages 会自动重新构建，通常一两分钟后生效。这个仓库只放作品集网站，不要把 OneNET token、数据库密码、云开发密钥一起放进去。

## 维护说明

1. 项目卡片和“查看详情”均可进入 `project.html?id=xx`。
2. 03–07 的源码仓库地址位于 `projects-data.js` 的 `repo` 字段。
3. 如需投递具体岗位，可在对应项目卡片中补充截图或录屏，尤其是 04–07 的页面交互。
