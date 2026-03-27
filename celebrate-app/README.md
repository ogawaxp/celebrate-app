# 🎉 celebrate-app

> **部署のメンバーを称えるための、ラグジュアリーな表彰状ジェネレーター**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)

---

## ✨ 特徴

- **AIトーン分析** — メッセージ内容を自動分析し、6つのトーン（熱血・冷静・感謝・創造・団結・英雄）を検出
- **二つ名（称号）生成** — トーンに応じた称号を自動生成（例：不屈の守護神、至高のクリエイター）
- **ラグジュアリーデザイン** — エルメスインスパイアのカラーパレット（オレンジ・エトゥープ・ゴールド）
- **テーマカラー自動変更** — トーンに合わせてヘッダー・シール・紙吹雪の色が変化
- **メガコンフェッティ＋絵文字レイン** — 表彰ボタンを押すと画面全体にお祝い演出
- **画像ダウンロード** — 生成した表彰状を PNG として保存（2× Retina 品質）

## 🖼️ スクリーンショット

| メインフォーム | 表彰状（熱血トーン） | 表彰状（団結トーン） |
|:---:|:---:|:---:|
| ゴールドタイポグラフィ | クリムゾンレッドテーマ | エメラルドグリーンテーマ |

## 🚀 セットアップ

```bash
cd celebrate-app
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

### ワンクリック起動（macOS）

プロジェクトルートの `Celebrate.command` をダブルクリックするだけで起動します。

> 初回のみ：Finder で右クリック → 「開く」を選択

## 🛠️ 技術スタック

| カテゴリ | 技術 |
|--------|------|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript 5 |
| スタイリング | Tailwind CSS + Vanilla CSS |
| フォント | Playfair Display, Cormorant Garamond, EB Garamond |
| アニメーション | canvas-confetti |
| 画像出力 | html2canvas |

## 📁 ディレクトリ構成

```
celebrate-app/
├── src/
│   ├── app/
│   │   ├── page.tsx          # メインフォームページ
│   │   ├── layout.tsx        # フォント読み込み
│   │   └── globals.css       # デザインシステム
│   ├── components/
│   │   ├── CertificateModal.tsx   # 表彰状モーダル
│   │   ├── EmojiRain.tsx          # 絵文字レインエフェクト
│   │   └── BackgroundParticles.tsx
│   └── lib/
│       └── analyzeMessage.ts # トーン分析エンジン
└── Celebrate.command         # macOS ワンクリック起動スクリプト
```

## 📄 ライセンス

MIT
