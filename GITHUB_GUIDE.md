# 发布到 GitHub · 操作步骤

本指南手把手说明如何把本项目放到你自己的 GitHub 仓库，并开启在线预览（GitHub Pages）。  
全程只需 **建一个空仓库 + 几条命令**，约 5 分钟。

> 下文中 `<仓库名>` 与 `<你的用户名>` 请替换为实际值，本项目建议仓库名 `shanhe-jingwei`（山河经纬）。

---

## 前置准备

1. 注册并登录 [GitHub](https://github.com)。
2. 安装 [Git](https://git-scm.com/download/win)（Windows 安装完成后可在「Git Bash」或 PowerShell 中使用 `git`）。
3. 配置提交身份（只需一次）：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

4. **发布前**：打开 `LICENSE`，把 `[YOUR NAME]` 改成你的署名；按需修改 `README.md` 顶部的项目简介与仓库链接。

---

## 第一步：在 GitHub 上创建空仓库

1. 登录 GitHub，点右上角 **＋ → New repository**。
2. 填写：
   - **Repository name**：`shanhe-jingwei`
   - **Description**（可选）：`山河经纬 · 历史时空图谱 | 卷一 大唐 · 玉牒序（人物编年与世系），渐次纳入疆域舆图`
   - 选 **Public**（公开，才能免费用 GitHub Pages）或 Private
   - **不要勾选** "Add a README file"、".gitignore"、"license" —— 保持仓库为空，避免与本地文件冲突
3. 点 **Create repository**。
4. 创建后页面会出现一个仓库地址，形如：
   `https://github.com/<你的用户名>/<仓库名>.git`

---

## 第二步：本地初始化并提交

在项目文件夹 `shanhe-jingwei/` 中打开 Git Bash（或 PowerShell / 终端）。

> 本项目本地**已完成** `git init`、设为 `main` 分支并完成首次提交，你无需重复执行以下命令；仅在从零重建时才需要：

```bash
# 进入项目目录（按你的实际路径调整）
cd "D:/WorkBuddy/2026-12-22-20-54-44/shanhe-jingwei"

# 初始化 git 仓库，并把默认分支设为 main
git init
git branch -M main

# 加入全部文件
git add .

# 首次提交
git commit -m "初版：山河经纬·卷一 大唐·玉牒序"
```

可先预览将要提交的文件，确认没有多余内容：

```bash
git status
```

---

## 第三步：关联远程仓库并推送

把 `<你的用户名>` 和 `<仓库名>` 替换后执行：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

**关于登录验证**：GitHub 已不再支持用账号密码推送 HTTPS，需要 **Personal Access Token（PAT）**：

1. GitHub 右上角头像 → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token**
2. 勾选 `repo` 权限，生成并**立即复制**令牌（只显示一次）。
3. 执行 `git push` 时，在提示输入密码处粘贴该令牌（不是账号密码）。

> 若更偏好 SSH，可配置 [SSH key](https://docs.github.com/zh/authentication/connecting-to-github-with-ssh) 后把 remote 地址换成 `git@github.com:<你的用户名>/<仓库名>.git`。

推送成功后刷新 GitHub 仓库页面，即可看到所有文件与渲染好的 README 说明页。

---

## 第四步：开启 GitHub Pages（在线访问）

1. 进入仓库 → **Settings → Pages**。
2. **Build and deployment → Source** 选择 **Deploy from a branch**。
3. **Branch** 选 `main`，文件夹选 `/ (root)`，点 **Save**。
4. 等待 1–2 分钟，页面顶部会给出访问地址：
   `https://<你的用户名>.github.io/<仓库名>/`

以后每次 `git push`，站点会自动更新。

---

## 后续更新流程

每次修改完内容，只需三条命令：

```bash
git add .
git commit -m "简要说明本次改动"
git push
```

---

## 常见问题

| 现象 | 处理 |
| --- | --- |
| `git push` 报 `Authentication failed` | 用 PAT 代替密码，或改用 SSH |
| 报 `remote origin already exists` | 先 `git remote remove origin` 再重新 add |
| 报 `failed to push some refs` | 可能在网页端改过文件，先 `git pull --rebase origin main` 再 push |
| Pages 页面 404 | 确认 Source 为 `main` + `/ (root)`，且仓库根目录确有 `index.html`；等待一分钟后重试 |
| 中文路径乱码 | 建议在 Git Bash 中操作，或 `git config --global core.quotepath false` |
| 预览图太大 | `assets/` 下两张 PNG 约 3.6 MB，GitHub 完全可正常托管，无需处理 |

---

## 可选：完善仓库门面

- **About（右侧栏）**：添加 Description、Website（填 Pages 地址）、Topics（如 `chinese-history`、`tang-dynasty`、`historical-atlas`、`timeline`、`data-visualization`）。
- **自定义域名**：Pages 设置中可绑定已备案的自定义域名（需国内服务器备案后再接入）。
- **置顶说明**：`README.md` 会自动显示为仓库首页，包含项目预览图与完整使用说明，无需额外操作。
