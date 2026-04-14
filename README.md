# RemoViral (রিমোভাইরাল) ✨

**RemoViral** is a high-performance, browser-based video generation platform designed for social media creators. Built with Next.js, React 19, and Remotion, it allows you to create professional 9:16 vertical videos with **zero manual editing skills**.

## 🚀 Key Features

- **Programmatic Video**: High-end templates (`Hero`, `List`, `MultiFrame`) powered by [Remotion](https://remotion.dev).
- **In-Browser Rendering**: Export MP4 videos directly from your browser using FFmpeg WASM—no server costs required.
- **Cinematic Studio**: A pro-grade IDE with real-time previews, scene timelines, and property inspectors.
- **Bengali First**: Native support for Bengali typography (Hind Siliguri) and content localization.
- **Modern Stack**: Next.js 16 (App Router), React 19, Tailwind CSS 4, and Framer Motion.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) + [React 19](https://react.dev)
- **Video Engine**: [Remotion](https://remotion.dev)
- **Encoder**: [@ffmpeg/ffmpeg](https://github.com/ffmpegwasm/ffmpeg.wasm) (WASM)
- **Styling**: Tailwind CSS 4 & Framer Motion
- **Icons**: Lucide React
- **Validation**: Zod

## 🏁 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Start Development

```bash
npm run dev
```
Navigate to `http://localhost:3000` to see the landing page or `http://localhost:3000/editor` to open the studio.

### 3. Open Remotion Studio (for Template Dev)

```bash
npm run remotion
```

## 📦 Deployment & Rendering

### Local Rendering
```bash
npm run render
```

### AWS Lambda Rendering (Pro Feature)
This project is pre-configured for `@remotion/lambda`. 
1. Set up your AWS credentials in `.env`.
2. Run `node deploy.mjs` to bundle and deploy your functions.

## 📄 License

This project is licensed under the MIT License. Note that some Remotion features may require a company license for commercial use.

---
Made with ❤️ by Mohit Yadav
