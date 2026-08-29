## 湯らりと – 温泉宿紹介サイト
- GitHub Pages 公開URL
https://ut-kf.github.io/yurarito/

## 概要
- 温泉宿の予約サイトです。
- ユーザーが迷わず目的の宿を探せるよう、情報構造とUIを整理して制作しました。

## 使用技術
- HTML / CSS / JavaScript
- Tailwind CSS（デザイン統一・レスポンシブ対応）
- AOS（スクロールアニメーション）
- GitHub Pages（公開）　

## ページ構成
yurarito/
　└html/
　　└index.html
　　└stay.html
　　└about.html
　　└reserve.html
　└css/
　　└input.css
　　└output.css
　└js/
　　└main.js
　└assets/
　　└images/
　　└hero.jpg
　　└plan1.jpg
　　└plan2.jpg
　　└plan3.jpg
　　└onsen.jpg
　　└benefit1.jpg
　　└benefit2.jpg
　　└benefit3.jpg
　└README.md
　└site-flow.png（遷移図）

## 制作の意図
- 余白・視線誘導・ボタン配置を統一して読みやすさを重視
- スライダーは視覚的に宿の魅力が伝わるように設計
- 宿一覧は検索・並び替えで操作性を向上
- スマホユーザーも意識したレスポンシブレイアウト

## 工夫した点
- Tailwind のユーティリティでデザインを統一
- スライダーを自作し、見やすくシンプルな動作に
- 宿データを JS で管理し、検索・並び替えを実装
- ハンバーガーメニューでスマホ時のナビ崩れを防止

## 今後の改善余地
- 宿ごとの詳細ページ追加
- 予約フォームのバリデーション強化
- 宿データを JSON 化して管理しやすくする
