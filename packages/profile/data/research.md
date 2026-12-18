---
# Research summary (long-form)。Rendered as paragraph text。researchEn は EN 表示用。
research: |
  修士研究のテーマは、解釈可能なパーソナライズド画像美的評価 (interpretable personalized image aesthetic assessment; PIAA) です。どんな写真を良いと思うかは人によって異なりますが、既存の美的評価 AI は点数を返すだけで、理由は説明しません。そこで、一人ひとりの好みに合わせて採点し、その理由を人が読める形で説明するモデルを開発しています。連写した写真やよく似た写真の中から、本人の好みに合う 1 枚を理由とともに選ぶ用途を想定しています。
  ベースにした PPA (CVPR 2026) という美的評価モデルは、論文のみを参照して一から実装し、原論文と同じ水準の精度 (SRCC 0.917) を出しました。研究で使うデータセット XPASS-Vis (美術、ファッション、風景の 3 ドメイン) の構築にも、第 2 著者として参加しています。評価を集めるためのアノテーション基盤は自作しました (Projects 参照)。
  AI コードレビューの研究も行っています。エージェントの数、並べ方、実行回数を変えると、費用も見つかる欠陥の数も変わります。組み合わせを勘に頼らず選べるように、モデルと構成を総当たりで測定し、費用と検出性能のパレート境界を求めました。その結果、安価なモデルを複数回実行するほうが、高価なモデルを 1 回実行するより多くの欠陥を検出しました。この研究は JSAI SIG-AGI 第 33 回研究会で、筆頭著者として発表しました。
researchEn: |
  My master's research is on interpretable personalized image aesthetic assessment (PIAA). People disagree about what makes a good photo, yet existing aesthetic-assessment models return a score and no reason. I am building models that score according to each person's taste and explain the score in words people can read. One use I have in mind is choosing a photo from a burst or a pile of similar shots: the model would pick the one you would like best and say why.
  My work builds on PPA (CVPR 2026), an aesthetic model that I implemented from the paper alone, matching its reported accuracy (SRCC 0.917). I was also second author on XPASS-Vis, the dataset I use, which covers art, fashion and scenery. I built the annotation platform that collected its ratings (see Projects).
  I also study AI code review. The number of agents, how they are arranged and how many times they run all change both the cost and the number of defects found. I did not want to choose a setup by guesswork, so I measured models and setups exhaustively and drew the Pareto front of cost against detection. Running a cheap model several times found more defects than running an expensive one once. I presented this as first author at the 33rd JSAI SIG-AGI meeting.
---
