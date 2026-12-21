# 新宿御苑 立体ガイド

[ガイドを開く](https://afjk.github.io/gyoen-guide/) ｜ [三庭園めぐり](https://afjk.github.io/gyoen-guide/?route=loop) ｜ [日本庭園さんぽ](https://afjk.github.io/gyoen-guide/?route=short) ｜ [並木と花めぐり](https://afjk.github.io/gyoen-guide/?route=south)

新宿御苑の見どころ20か所を、立体地図と音声でめぐる非公式ガイドです。[新府城跡 立体ガイド](https://github.com/afjk/shinpu-guide) の静的配信構成を引き継いでいます。音声と地図は端末内で処理します。

main への push で GitHub Actions が検索索引を再生成し、テストに合格した dist/ を GitHub Pages に自動公開します。プルリクエストでは検証だけが走ります。ローカルでは初回にリポジトリのルートで `node tools/prepare-assets.mjs` を実行します。続いて `python3 -m http.server 8000 --directory dist` を実行し、[localhost](http://localhost:8000/) で開いてください。

季節の初期値は端末の時刻を日本時間に換算して決定します。春は3〜5月、夏は6〜8月、秋は9〜11月、冬は12〜2月です。

## 検証

音声認識モデルとWebAssemblyのうち容量の大きい3ファイルは、assets/ に分割して格納しています。公開時に自動で結合し、SHA-256 を検証して dist/ に配置します。

Node.js 24 で追加パッケージなしで実行できます。公開時の検証は `bash tools/build-pages.sh` でまとめて実行できます。points.js を編集したら検索索引を更新します。

```sh
node tools/prepare-assets.mjs
node tools/search-index.mjs
node tools/check-garden.mjs
node tools/check-walk.mjs
node tools/check-tts.mjs
node tools/check-continuous.mjs
node tools/check-playback.mjs
node tools/check-speech.mjs mio
node tools/check-speech.mjs yamato
```

check-speech は端末内で合成した音声を認識器に渡す回帰テストです。屋外での認識率や実機のマイク許可は評価できません。短い固有名詞は聞き間違えることがあるため、「3番を教えて」のように質問することもできます。

## 資料

- 環境省「新宿御苑」と国民公園協会の資料から、20地点各5件と全体21件を作成。各項目の出典は dist/points.js の source を参照してください。園内の通行、開花、施設の公開状況は現地と公式の案内を優先してください。
- 写真提供「新宿御苑管理事務所」。ガイド用に縮小、一部トリミングして表示しています。出典は dist/photos/credits.json と使い方画面に収録。
- 国土地理院の地理院タイルを加工（https://maps.gsi.go.jp/development/ichiran.html ）。全国最新写真 z18 と DEM1A・DEM5A を使用。水面の一部は補間。1,400 m × 1,100 m の中心は緯度35.68525、経度139.7101。surface1.bin と surface2.bin はそれぞれ 1m と 2m 間隔、南西端から東方向へ並べた後、北へ進む float32 LE。
- 園の輪郭、園路、池、施設、地点の参考位置は © OpenStreetMap contributors（https://www.openstreetmap.org/copyright 、ODbL 1.0）。地図に使用したデータは https://api.openstreetmap.org/api/0.6/map?bbox=139.703,35.681,139.717,35.690 の範囲を抽出。樹木、花、建物の立ち上がりは表現上のイメージ。樹種や本数は現況を示しません。
- 詳細なモデルの出典、ライセンス、実行環境は dist/asr、tts、search、qwen の各 SOURCES.txt とライセンスファイルを参照してください。

## 現地ガイド

URL に ?gps=sim を付けると、位置情報を使わずに現地ガイドを確認できます。ピンまたは選択中コースの観察位置から20 m、精度15 m以内、滞在5秒で案内し、会話中は割り込みません。対象範囲は仮設定です。コース別の観察位置は trail-paths.js の stops にある地点番号と園路の頂点番号から決まります。通常の案内は位置情報なしでも使えます。

## 散策ルート

「三庭園めぐり」は ?route=loop、「日本庭園さんぽ」は ?route=short、「並木と花めぐり」は ?route=south（大木戸門発）または ?route=reverse（千駄ヶ谷門発）で開けます。&gps=sim を付けると現地ガイドのシミュレーションを試せます。ルート表示だけで位置情報を求めることはありません。

dist/trail-paths.js は OpenStreetMap の園路データから作成した独自の参考コースです。座標は既存地形と同じメートル単位。園路上の距離を合計し、時速3 kmで歩いた場合の時間を約5分単位で表示します。見学や休憩の時間は含みません。2026年12月21日確認時点の玉藻池南側の工事対象の橋と温室前の規制箇所を避けました。最新の通行規制は https://fng.or.jp/shinjuku/ で確認してください。国民公園協会が案内する散策コースは https://fng.or.jp/shinjuku/access/map/ を参照してください。

園路を再計算する場合のみ、上記範囲の OSM XML を保存し、Python 3 で `python3 tools/build-walk-paths.py gyoen-osm.xml` を実行します。抽出時点の園路の頂点と門の ID を参照しているため、データ更新時は指定した位置と除外区間の再確認が必要です。生成後は `node tools/check-walk.mjs` で検証します。
