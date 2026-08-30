## 湯らりと – 温泉宿予約サイト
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
　└index.html
　└stay.html
　└about.html
　└reserve.html
　└complete.html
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

## 制作の意図
- 余白・視線誘導・ボタン配置を統一し、読みやすさと操作性を重視
- スライダーを自作し、宿の魅力が直感的に伝わるUIを構築
- 宿の検索・並び替えを実装し、目的の宿に最短で辿り着ける導線を設計
- スマホユーザーの利用シーンを想定したレイアウトを設計

## 工夫した点
- Tailwindのユーティリティでデザインを統一
- スライダーは視覚的に宿の魅力が伝わるように設計
- 宿データをJavaScriptで管理し、検索・並び替えを実装
- ハンバーガーメニューでスマホ時のナビ崩れを防止

## 今後の改善余地
- 宿の魅力がより伝わるよう、宿ごとの詳細ページを追加
- 検索条件のUIを拡張し、宿の探しやすさを強化
- レスポンシブ時の文章レイアウトを再設計し、読みやすさを改善