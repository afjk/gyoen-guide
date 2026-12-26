# 新宿御苑 立体ガイド

[ガイドを開く](https://afjk.github.io/gyoen-guide/) ｜ [三庭園めぐり](https://afjk.github.io/gyoen-guide/?route=loop) ｜ [日本庭園さんぽ](https://afjk.github.io/gyoen-guide/?route=short) ｜ [並木と花めぐり](https://afjk.github.io/gyoen-guide/?route=south)

新宿御苑の見どころ20か所を、立体地図と音声でめぐる非公式ガイドです。[新府城跡 立体ガイド](https://github.com/afjk/shinpu-guide) の静的配信構成を引き継いでいます。音声と地図は端末内で処理します。

main への push で GitHub Actions が検索索引を再生成し、テストに合格した dist/ を GitHub Pages に自動公開します。プルリクエストでは検証だけが走ります。ローカルでは初回にリポジトリのルートで `bash tools/build-pages.sh` を実行します。続いて `python3 -m http.server 8000 --directory dist` を実行し、[localhost](http://localhost:8000/) で開いてください。

季節の初期値は端末の時刻を日本時間に換算して決定します。春は3〜5月、夏は6〜8月、秋は9〜11月、冬は12〜2月です。

## English / 日本語

[English guide](https://afjk.github.io/gyoen-guide/?lang=en) · [日本語版](https://afjk.github.io/gyoen-guide/?lang=ja) · [Greenhouse](https://afjk.github.io/gyoen-guide/?lang=en&stop=13) · [Try the GPS demo](https://afjk.github.io/gyoen-guide/?lang=en&gps=sim&pin=13&feedback=1)

Explore 20 stops at Shinjuku Gyoen. Choose a map pin or ask “How do the three gardens differ?” Tap the microphone to ask a single question, or select **Chat** to continue the conversation. If the guide misses a name, try “Tell me about number thirteen.” In the on-site guide, ask “Where am I?” Follow posted signs when walking. The tree colors on the map illustrate the seasons. They do not show current flowering or foliage conditions.

Select **Voice** to preview Vincent, Eleanor or Iris and change the reading speed. English speech recognition and narration run on your device. Your microphone audio and questions stay on your device. This independent guide uses the sources listed in Help.

ヘッダーの **English / 日本語** で言語を切り替えます。`?lang=en` または `?lang=ja`、このガイドで選んだ言語、ブラウザの言語の順で決まります。最初の2つが未指定のときは英語環境で英語、それ以外は日本語です。直接リンクは保存済みの設定を変更しません。切り替えると選択中の地点を引き継いで再読み込みし、会話と測位は終了します。地点を開くリンクでは自動再生しません。

英語版は `dist/en-cards.js` の121件を、地点番号、英語名、ローマ字、キーワード、直前の話題で検索します。日本語用の Ruri、chibi、Qwen は英語版では起動しません。読み上げは [Kitten TTS 2 Nano](dist/vincent/NOTICE.txt) で、初回は共通の実行環境を含め約33 MB、別の声を選ぶと1人あたり約0.52 MBを追加取得します。マイクを許可した後に [Moonshine Tiny](dist/en-asr/NOTICE.txt) の英語認識用データ約29 MBを取得します。各モデルは同じサイトから読み込みます。

新宿御苑版は公開ビルドで固定リビジョンの英語モデルを取得し、SHA-256 を照合します。ローカルで再利用する場合は検証済みの出力を残すか、Kitten の元ファイルを置いた `KITTEN_DIR` と、Moonshine の元ファイルを置いた `MOONSHINE_DIR` を指定してください。

日英の回帰テストは Node.js 24 で `bash tools/build-pages.sh` を実行してください。英語の会話、候補、全ルート、現地案内、発音辞書、3話者の合成、合成音からの認識を含みます。実機では上の GPS デモで **Start demo** を押し、**Chat** で “Where am I?” を試してください。**Voice** で話者と速度を変え、縦横の全画面と音声の復旧を確認します。

## 検証

音声認識モデルとWebAssemblyのうち容量の大きい3ファイルは、assets/ に分割して格納しています。公開時に自動で結合し、SHA-256 を検証して dist/ に配置します。

Node.js 24 で追加パッケージなしで実行できます。公開時の検証は `bash tools/build-pages.sh` でまとめて実行できます。points.js を編集したら検索索引を更新します。

```sh
node tools/prepare-assets.mjs
node tools/prepare-vincent.mjs
node tools/prepare-en-asr.mjs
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

URL に ?gps=sim を付けると、位置情報を使わずに現地ガイドを確認できます。ピンまたは選択中コースの観察位置から20 m、精度15 m以内、滞在5秒で案内し、会話中は話の合間に短くお知らせします。対象範囲は仮設定です。コース別の観察位置は trail-paths.js の stops にある地点番号と園路の頂点番号から決まります。通常の案内は位置情報なしでも使えます。

## 散策ルート

「三庭園めぐり」は ?route=loop、「日本庭園さんぽ」は ?route=short、「並木と花めぐり」は ?route=south（大木戸門発）または ?route=reverse（千駄ヶ谷門発）で開けます。&gps=sim を付けると現地ガイドのシミュレーションを試せます。ルート表示だけで位置情報を求めることはありません。

dist/trail-paths.js は OpenStreetMap の園路データから作成した独自の参考コースです。座標は既存地形と同じメートル単位。園路上の距離を合計し、時速3 kmで歩いた場合の時間を約5分単位で表示します。見学や休憩の時間は含みません。2026年12月21日確認時点の玉藻池南側の工事対象の橋と温室前の規制箇所を避けました。最新の通行規制は https://fng.or.jp/shinjuku/ で確認してください。国民公園協会が案内する散策コースは https://fng.or.jp/shinjuku/access/map/ を参照してください。

園路を再計算する場合のみ、上記範囲の OSM XML を保存し、Python 3 で `python3 tools/build-walk-paths.py gyoen-osm.xml` を実行します。抽出時点の園路の頂点と門の ID を参照しているため、データ更新時は指定した位置と除外区間の再確認が必要です。生成後は `node tools/check-walk.mjs` で検証します。

## 現地での会話と音声の確認

[通常版](https://afjk.github.io/gyoen-guide/)の現地ガイドで「ここは？」と聞くと、直近の測位から見どころを探します。2か所を区別しにくいときは番号と名前を聞き返します。測位中や精度が低いときは現在地を断定しません。会話中の自動案内は発話や回答の合間に一言だけ入り、元の質問候補を残します。

[フィードバック版](https://afjk.github.io/gyoen-guide/?feedback=1)では、音が聞こえなかった瞬間に「無音を記録」を押してください。記録だけでは再生やマイクを止めません。必要に応じて「復旧・再生」を押し、「ログ」からJSON保存、コピー、消去ができます。通常版でも「声を選ぶ」から「音声を復旧して再生」が使えます。

診断用の時刻、合成サンプル数と最大振幅、再生時計と出力状態、マイクの処理段階、画面の表示状態、復旧などの操作だけを記録します。時計が進んでいても実際に音が聞こえたかはわかりません。音声、質問や回答、位置や地点番号、URLは記録せず、ログの外部送信も行いません。同じタブの sessionStorage の `gyoen.feedback.v1` に直近240イベントと無音の前後を最大4件保持します。「一時記録」と表示される場合は再読み込みの前に保存してください。

### iPhone Safariでの確認手順

1. [GPSシミュレーションと記録](https://afjk.github.io/gyoen-guide/?gps=sim&pin=13&feedback=1)で「シミュレーション開始」を押します。「現在地」で拡大し、地図を回転後にもう一度押して向きが保たれることを確かめます。
2. 「方位」を許可し、端末を水平にして縦横を切り替えます。画面上端の方向と青い扇を比較し、全画面と「戻る」、一時停止と再開を試します。拒否時にも現在地と会話が使えることを確認します。
3. 「ここは？」で13番の大温室の案内と質問候補を確認します。改めてシミュレーションを開始し、日本庭園の会話中に別の未案内地点を指定します。話している間は割り込まず、短い案内の後で元の会話を続けられるか試します。
4. 読み上げ中に「無音を記録」を押し、「復旧・再生」で直前の案内が聞こえるか確かめます。「ログ」から `gyoen-audio-<時刻>.json` を保存し、同じタブの再読み込みで記録が残ることと、このガイドのログだけ消せることを確認します。
5. 現地ではフィードバック版の「現在地を使って開始」で実際の測位と方位を確認します。シミュレーションの青い点は動作試験用です。

### 自動テスト

Node.js 24 で次を実行します。GPS、方位センサー、マイクや音声出力の異常は模擬試験です。

```bash
bash tools/build-pages.sh
```

## 日本語雑談（試験版）

[共通テンプレート v1.2.0](https://github.com/afjk/guide-template/commit/7128003fa5366b3fe845bd493717e107d16e4ef3) の追加学習済み Meguru-30M を移植。日本語起動時に約32 MBをバックグラウンドで取得し端末内で推論します。英語は従来の案内です。資料質問・移動・散策案内は従来経路を優先します。低メモリ端末は `?social=0` で無効化できます。ビルド時に新府城の固定コミットからモデルを取得し、SHA-256 を照合して同一オリジンに配置します（オフラインビルド用 `SOCIAL_MODEL_DIR`）。モデルの出典・ライセンスは `dist/social-model/SOURCES.txt` と `LICENSE.txt`。展開後の重みは約150 MiBです（その他ランタイムは別途）。iOSでは音声再生時にマイクを解放し、終了後に再取得します（比較用 `?audio=legacy`）。
