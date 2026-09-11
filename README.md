# jp.go.meti.enecho

`enecho.meti.go.jp`（資源エネルギー庁）が公表する日本のエネルギー統計について、原典、抽出した時系列、算式と分析結論を一緒に保全する DataLad dataset です。リポジトリ名は出典ドメインの reverse-domain 表記です。

## Layout

- `raw/enecho/` — 資源エネルギー庁の取得時点の原典 PDF。バイナリは git-annex/B2 special remote `b2` に置き、Git には annex key のみを残す。
- `raw/source-catalog.edn` — URL、発行日、取得日、SHA-256、改訂時の扱い。
- `derived/enecho-energy-timeseries.edn` — 原典表から転記した小さな再利用用系列。
- `analysis/2024-fy-review.edn` — 導出式、統計値、解釈、データ品質上の注意。

## Reproduce

`datalad get raw/enecho/` で原典を取得し、`kbb -e '(clojure.edn/read-string (slurp "analysis/2024-fy-review.edn"))'` で EDN の構文を検証できます。

2024年度の総合エネルギー統計は確報（2026-04-14 公表）を使用する。月次の電力調査統計は訂正され得るため、分析の基準年はこの確報に固定し、月次 PDF は補助証拠として別に保持する。原典更新時は既存値を上書きせず、新しい `:release` を追加して改訂差を明示する。
