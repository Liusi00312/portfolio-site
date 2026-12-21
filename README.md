# 刘思彤 · 作品集站点

这是一个纯静态网页，不需要构建工具。直接打开 `index.html` 就能看；也可以放在 GitHub Pages、Vercel、Netlify 或任意静态服务器上。

## 本地预览

当前已在本机启动：

```text
http://127.0.0.1:8080/
```

同时已用 Cloudflare 临时隧道发布：

```text
https://expired-technician-important-think.trycloudflare.com/
```

这个地址只在当前闪电隧道进程运行时有效，电脑休眠、关机或隧道进程退出后会失效，重新启动通常会换一个新地址。需要长期固定地址，建议按下面的 GitHub Pages 步骤部署。

以后重新启动时，在当前目录执行：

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

详情页里的“原项目位置”写的是电脑上的本地路径，不是公网链接。现在可以通过上面的临时隧道进入作品集首页，再点每个项目的“查看详情”；每个项目本身暂时没有独立仓库或在线演示。后续如果项目传到 GitHub 或部署了演示，在 `projects-data.js` 里给对应项目加 `link` 字段，再在详情页里换成可点击的仓库/演示地址即可。

## 发布到 GitHub Pages

当前没有 GitHub 账号，也还没做固定托管；上面的临时隧道可以先用来投递。拿到 GitHub 账号后，按下面做就能换成长期地址：

1. 在 GitHub 新建一个公开仓库，比如 `portfolio`。
2. 在 `D:\KKKKKKKKK\portfolio-site` 打开 PowerShell，执行：

```powershell
git init
git add .
git commit -m "add portfolio"
git branch -M main
git remote add origin https://github.com/你的用户名/portfolio.git
git push -u origin main
```

3. 打开仓库 `Settings → Pages`，Source 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`。
4. 保存后等一两分钟，页面会生成在：

```text
https://你的用户名.github.io/portfolio/
```

注意：这个仓库只放作品集网站，不要把 OneNET token、数据库密码、云开发密钥一起放进去。

## 发布前要改的地方

1. 现在每个项目卡片下方都有“查看详情”，点进去是 `project.html?id=xx`，里面能看到完整描述和原项目本地路径。项目级的公网仓库或在线演示还没有，详情页里先写着临时隧道入口。
2. 代码传到 GitHub 后，在 `projects-data.js` 给对应项目补 `link` 字段，再在 `project.html` 的详情区加一个“查看代码 / 在线演示”按钮。
3. 如果要投递具体岗位，可以在对应的项目卡片里补充截图或录屏，尤其是 04–07 的页面交互。
