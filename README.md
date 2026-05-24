# のりもの ○×クイズ

幼稚園児向けの、のりもの当てクイズ（○×）です。HTML / CSS / JavaScript のみで動きます。

## 遊び方

1. 「はじめる」をタップ
2. 大きなのりものの絵（または画像）を見て、「これは ○○？」に ⭕ はい / ❌ いいえ で答える
3. 10問終わると正解数が表示される
4. 「もういちど」で再プレイ

## ローカルで試す

```bash
# このフォルダで簡易サーバーを起動（任意）
python3 -m http.server 8080
```

ブラウザで `http://localhost:8080` を開くか、`index.html` を直接開いても動作します。

## GitHub Pages で公開する

1. GitHub にリポジトリを作成して、このフォルダの中身を push
2. リポジトリの **Settings** → **Pages**
3. **Source** で `Deploy from a branch` を選択
4. **Branch** を `main`（または `master`）、フォルダを **`/ (root)`** に設定
5. Save 後、数分で `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

ビルド不要です。ルートの `index.html` がそのままトップページになります。

## ファイル構成

```
index.html   … 画面の骨組み
style.css    … 見た目（iPhone向け）
script.js    … クイズのロジック
images/      … のりもの画像（差し替え用・README 参照）
README.md    … この説明
```

## 画像の差し替え

`images/` フォルダに PNG を置くと、リアルな写真・イラストが表示されます。  
ファイル名は `shinkansen.png`、`bus.png` のように、のりもの ID と同じ名前にしてください。

画像がないものは、自動的に**絵文字**が表示されます。詳しくは [images/README.md](images/README.md) を見てください。

## 出題されるのりもの

クイズは **10問**。のりものは17種類からランダムに出題（ずかんでは全種類を見られます）
