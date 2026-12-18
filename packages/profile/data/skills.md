---
# Engineering-focused skill matrix。言語 / framework / infra 詳細。
# 2026-07: 全 GitHub repo (個人 + 勤務先、private 含む) の実コミット分析に基づき全面改訂。
# 載せる基準は「実プロダクト/研究での使用実績が commit で裏付けられること」。
# (Rust / Go / Optuna / TanStack Query / KV / CF Pages は証拠不足で削除)

# AI エージェントによる客観評価 (EAFC の選手レート風、0-99)。
# 2026-07 に AI エージェント 4 体が全 repo (private 含む) の本人コミットを
# 分析して導出。スコア感覚: 90+ = Expert / 80 台 = 実運用で反復した主力領域 /
# 70 台 = Proficient。将来の EAFC 風レートページでも同データを使う想定。
assessment:
  date: 2026-07
  method: Scored by four AI agents that read the commits in 60+ repositories
  methodJa: AI エージェント 4 体が、全 GitHub リポジトリ (private 含む) のコミットを読んで付けたスコア
  overall: 83
  axes:
    - key: INF
      label: Cloud / Infra
      score: 88
      note: Multi-cloud serverless IaC (CF + AWS + GCP), OIDC deploy, 4-env CI/CD — built solo
      noteJa: マルチクラウド serverless IaC (CF + AWS + GCP)、OIDC deploy、4 環境 CI/CD を単独構築
    - key: FRO
      label: Frontend
      score: 86
      note: React 19 / TanStack Start / WebGL GIS rendering, adopts latest generation on release
      noteJa: React 19 / TanStack Start / WebGL GIS 描画。最新世代をリリース直後に実戦投入
    - key: BCK
      label: Backend
      score: 84
      note: Hono + FastAPI, 5 auth stacks, systematic security hardening, idempotency design
      noteJa: Hono + FastAPI の 2 系統、認証 5 方式、セキュリティ横断対処、冪等性設計
    - key: DAT
      label: Data / DB
      score: 83
      note: PostGIS + GiST spatial indexing, engine-aware migrations (59 total)
      noteJa: PostGIS + GiST 空間インデックス、DB エンジンの制約を理解した migration 設計 (計 59 本)
    - key: PRC
      label: Practices / Quality
      score: 78
      note: Org-wide conventions authored solo; latest repo has 109 test files + k6 load testing
      noteJa: org 開発規約を単独整備。最新 repo はテスト 109 ファイル + k6 負荷試験基盤
    - key: MLR
      label: ML / Research
      score: 76
      note: PyTorch + owned CV detection/tracking pipeline; experiment tracking infra still thin
      noteJa: PyTorch + CV 検出/追跡パイプラインを所有。実験管理基盤は未整備
skills:
  - label: 言語
    labelEn: Languages
    items: [TypeScript, Python, SQL, Bash, C/C++]
  - label: フロントエンド
    labelEn: Frontend
    items: [React, TanStack Start, React Router, Next.js, Tailwind CSS]
  - label: バックエンド
    labelEn: Backend
    items: [Hono, FastAPI, Drizzle ORM, Prisma, Better Auth]
  - label: クラウド
    labelEn: Cloud
    items: [Cloudflare Workers, AWS Lambda, Aurora Serverless v2, GCP Cloud Run, SST]
  - label: データ
    labelEn: Data
    items: [PostgreSQL, PostGIS, SQLite / D1, Redis]
  - label: 品質・運用
    labelEn: Quality and operations
    items: [GitHub Actions, Docker, Vitest, k6]
---
