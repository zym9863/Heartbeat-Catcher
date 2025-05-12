# 心动捕手 (Heartbeat Catcher)

[English](./README_EN.md) | 简体中文

心动捕手是一款帮助用户发现和提升个人魅力的Web应用。通过科学的评估和互动练习，用户可以了解自己的魅力类型，掌握有效的社交技巧，在各种场合中展现最佳的自己。

## 功能特点

- **魅力类型评估**：通过科学的评估问卷，了解你的魅力特质和风格
- **个性化建议**：根据评估结果，获取针对性的建议和练习方案
- **情景模拟练习**：在真实场景中练习社交技巧，获得即时反馈
- **进度追踪**：记录你的练习历史和进步情况

## 技术栈

- **前端框架**：Vue 3 + TypeScript
- **构建工具**：Vite
- **UI组件库**：Element Plus
- **状态管理**：Pinia
- **路由管理**：Vue Router
- **样式处理**：SCSS

## 项目结构

```
src/
├── App.vue          # 应用主组件
├── main.ts          # 应用入口
├── components/      # 通用组件
├── views/           # 页面视图组件
│   ├── HomeView.vue           # 首页
│   ├── AssessmentView.vue     # 评估页面
│   ├── ResultView.vue         # 评估结果页面
│   ├── ScenarioView.vue       # 情景练习页面
│   └── ScenarioResultView.vue # 情景结果页面
├── router/          # 路由配置
├── data/            # 数据模型和静态数据
│   ├── assessmentData.ts      # 评估问题和魅力类型数据
│   └── scenarioData.ts        # 情景模拟数据
└── style.css        # 全局样式
```

## 开发指南

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```
