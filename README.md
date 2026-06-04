# 📡 AI Radar - AI 工具情报站

发现最好的 AI 工具，提升你的工作效率。

## 🚀 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据**: JSON 文件
- **部署**: Vercel

## 📦 项目结构

```
ai-radar/
├── app/
│   ├── layout.tsx          # 全局布局
│   ├── page.tsx            # 首页
│   ├── globals.css         # 全局样式
│   ├── not-found.tsx       # 404 页面
│   ├── sitemap.ts          # SEO: sitemap.xml
│   ├── robots.ts           # SEO: robots.txt
│   └── tool/
│       └── [slug]/
│           └── page.tsx    # 工具详情页（动态路由）
├── components/
│   ├── Header.tsx          # 顶部导航
│   ├── Footer.tsx          # 底部
│   ├── SearchBar.tsx       # 搜索框
│   ├── CategoryFilter.tsx  # 分类筛选
│   ├── ToolCard.tsx        # 工具卡片
│   └── ToolGrid.tsx        # 工具网格
├── data/
│   └── tools.json          # 工具数据（24 个 AI 工具）
├── lib/
│   └── tools.ts            # 工具函数
├── types/
│   └── tool.ts             # 类型定义
├── public/
│   └── robots.txt          # SEO: robots.txt
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

## 🛠️ 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 打开浏览器

访问 http://localhost:3000

## 📝 添加新工具

只需编辑 `data/tools.json`，添加新的工具数据：

```json
{
  "slug": "tool-name",
  "name": "工具名称",
  "description": "工具描述",
  "category": "chatbot",
  "url": "https://example.com",
  "isFree": true,
  "features": ["特点1", "特点2"],
  "faq": [
    { "question": "问题？", "answer": "答案。" }
  ]
}
```

支持的分类: `chatbot`, `image`, `video`, `code`, `writing`, `search`, `audio`, `productivity`, `design`, `other`

## 🚀 部署到 Vercel

### 方法一：通过 GitHub

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "New Project"
4. 导入你的 GitHub 仓库
5. 点击 "Deploy"

### 方法二：通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel
```

## 📄 License

MIT
