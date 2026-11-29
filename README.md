**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 확률해석 교실 — 불확실한 세상의 미적분

중학생도 따라올 수 있게 만든 확률해석(확률미적분) 연구실 해설 시리즈예요. 인포그래픽 10장(Stochastic Analysis — Calculus under uncertainty)에 담긴 아홉 주제 — 확률과정, 필트레이션, 브라운 운동, 마팅게일, 이토 적분, 이토 공식, 확률미분방정식, 포커-플랑크 방정식, 정지시간 — 를 13장으로 나누고, 장마다 다른 수업 형식(1:1 토론, 역할극, 조별 과제, 계산배틀, 찬반 토론, 발표수업, 조별 토론, 쪽지시험)으로 풀었어요. 행렬·벡터는 한 번도 나오지 않아요.

- 선생님: 박사 · 조교: 초파리 연구원, 주판봇 · 수강생: 인턴 시아, 인턴 모아, 조수 하루, 미공개 X1·X2·X3
- 1조 「동전조」 시아·하루·X1 / 2조 「주사위조」 모아·X2·X3

**바로 보기:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages를 켜면 열려요)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## 목차

| 장 | 제목 | 수업 형식 | 과정 | 핵심 질문 |
|---|---|---|---|---|
| 00 | [오리엔테이션](index.html) | 오리엔테이션 | — | 매 순간 우연히 흔들리는 값도 미적분으로 다룰 수 있을까? |
| 01 | [확률변수와 퍼짐 — 주사위 하나에서 시작](01_random_variables.html) | 첫 강의 + 쪽지시험 | 기본 | 던질 때마다 결과가 다른 주사위를, 어떻게 숫자 몇 개로 설명할 수 있을까? |
| 02 | [확률과정 — 시간 위에 늘어선 확률변수](02_stochastic_process.html) | 1:1 토론 | 기본 | 경로 수십 줄이 엉킨 그림을, 어느 방향으로 읽어야 할까? |
| 03 | [필트레이션 — 정보는 시간과 함께 쌓인다](03_filtration.html) | 역할극 수업 | 기본 | 「지금 시점에 아는 것」을 수학으로 어떻게 적고, 왜 그게 중요할까? |
| 04 | [브라운 운동 — 동전 걸음을 끝없이 잘게](04_brownian_motion.html) | 조별 과제 | 기본 | 물 위 꽃가루의 떨림 같은 「연속적인 우연」을 어떻게 만들 수 있을까? |
| 05 | [√t 법칙과 이차변동 — 브라운 운동의 두 계산](05_sqrt_t_quadratic_variation.html) | 계산배틀 | 기본 | 시간이 4배가 되면 브라운 운동은 몇 배 퍼질까? 그리고 「조각 제곱의 합」은 왜 시간과 같을까? |
| 06 | [마팅게일 — 공정한 게임의 수학](06_martingale.html) | 찬반 토론 | 기본 | 어떤 게임이 「공정하다」는 것을 수학으로 어떻게 말할 수 있을까? |
| 07 | [이토 적분 — 왼쪽 끝으로만 더하는 규칙](07_ito_integral.html) | 발표수업 (1조) | 심화 | 매 순간 흔들리는 브라운 운동에 대해 「H × dW를 더한다」는 것은 무슨 뜻이고, 왜 왼쪽 끝이어야 할까? |
| 08 | [이토 공식 — 연쇄법칙에 붙는 덤](08_ito_formula.html) | 1:1 토론 | 심화 | W가 조금 변할 때 f(W)는 얼마나 변할까? 보통 미분 공식대로 될까? |
| 09 | [확률미분방정식 — 표류와 확산이 함께 미는 세계](09_sde.html) | 조별 과제 | 기본 | 바람(규칙적인 힘)과 떨림(무작위 힘)을 함께 받는 움직임은 어떤 식으로 쓰고, 어떻게 계산할까? |
| 10 | [포커-플랑크 방정식 — 확률 구름은 이렇게 움직인다](10_fokker_planck.html) | 발표수업 (2조) | 기본 | 경로 하나하나를 따라가지 않고, 「확률이 어디에 얼마나 있나」 전체가 시간에 따라 어떻게 바뀌는지 알 수 있을까? |
| 11 | [정지시간 — 지금까지의 정보로 멈추기](11_stopping_times.html) | 조별 토론 | 기본 | 「주가가 목표에 닿으면 판다」와 「이번 주 최고가에 판다」는 무엇이 다를까? |
| 12 | [선택적 정지 — 공정한 게임은 멈춰도 공정할까](12_optional_stopping.html) | 계산배틀 | 심화 | 공정한 게임에서 「이길 때 멈추고 질 땐 계속」하면 평균적으로 이득을 볼 수 있을까? |
| 13 | [종합 — 기말 쪽지시험과 졸업 발표](13_final_review.html) | 쪽지시험 + 졸업 발표 | 기본 | 확률해석의 아홉 주제는 어떻게 한 줄로 이어질까? |
| 마지막 장 | [실전 연습장](practice/index.html) | 시뮬레이터 | — | 동전 게임장·주식 거래소·잉크 공장·정수기 관리소를 운영하면? |

## 구성

- `index.html`, `NN_*.html`, `practice/index.html` — 페이지 (외부 라이브러리 없음, 글꼴만 외부 요청, 브라우저 저장소 사용 안 함)
- `assets/` — 공용 스타일(`lab.css`), 캐릭터·용어·퀴즈·대결(`lab.js`), 그림 실험(`widgets.js` ← `assets/src/w1~w3.js`), 실전 연습장(`practice.js`), 캐릭터 그림(`sprites.js`), 지식 색인·꾸러미(`js/kgx.js`)
- `content/` — 장별 내용 데이터, `tools/build.py` — 조립 스크립트 (`python3 tools/build.py`), `tools/check_numbers.py` — 예시 숫자 검산
- `img/source/` — 원자료 인포그래픽 10장(사용자 제공), `img/og/` — 공유 미리보기
- `docs/IMG_specs.md` — 표지 15장·장면 26장 픽셀아트 지시문(16비트 RPG), `docs/WORK_NOTES.md` — 사실 카드·원자료 바로잡기·검산·교수법 채점 기록, `docs/PERSONA_REVIEW.md` — 페르소나 검사
- `cover_manifest.json` — 표지·온톨로지 현황판 연결 파일

## 원자료와 다른 곳

원자료 인포그래픽에서 바로잡은 곳(±√t 띠의 뜻, 마팅게일의 적합 조건, 이토 등거리의 조건, 표류 기호 μ·b, 첫 도달 시간 τ = ∞)은 각 단계의 「원자료 인포그래픽 보기」 상자와 `docs/WORK_NOTES.md`에 「원자료의 A를 이 페이지에서는 B로 바꿉니다」 형식으로 적었어요.

---

글 · 안상선 ([소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · (주)M-Robo 대표
캐릭터 그림은 연구실 캐릭터 팩(adminmrobo/fruitfly-lab-expressions)을 쓰며 허락 없이 다시 쓸 수 없습니다.

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.

---

<a id="en"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A lab-commentary series on stochastic analysis (stochastic calculus) built so even middle schoolers can follow. It takes the nine topics in the 10-page infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtration, Brownian motion, martingales, Itô integral, Itô's formula, stochastic differential equations, Fokker–Planck equation, stopping times — divides them into 13 chapters, and teaches each with a different class format (1:1 debate, role-play, team project, calculation battle, pro–con debate, presentation class, team discussion, pop quiz). Matrices and vectors never appear.

- Teacher: the Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View it here:** https://adminmrobo.github.io/stochastic_labs/ (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is a supported one, it moves you to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (and so on) to the end of the address to open that language directly.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [Orientation](index.en.html) | Orientation | — | Can calculus handle a value that wobbles by chance at every moment? |
| 01 | [Random variables and spread — starting from a single die](01_random_variables.en.html) | First lecture + pop quiz | Basics | Each roll gives a different result. How can we describe the die with a few numbers? |
| 02 | [Stochastic processes — random variables laid out along time](02_stochastic_process.en.html) | 1:1 debate | Basics | With dozens of tangled paths on the picture, which direction should we read it? |
| 03 | [Filtration — information piles up over time](03_filtration.en.html) | Role-play class | Basics | How do we write "what we know at the present moment" in mathematics, and why does it matter? |
| 04 | [Brownian motion — refining coin steps endlessly](04_brownian_motion.en.html) | Group project | Basics | How can we build "continuous randomness" like the jitter of pollen grains on water? |
| 05 | [The √t law and quadratic variation — two calculations for Brownian motion](05_sqrt_t_quadratic_variation.en.html) | Calculation battle | Basics | If time becomes 4 times longer, how many times wider does Brownian motion spread? And why does the "sum of squared increments" equal time? |
| 06 | [Martingales — the mathematics of a fair game](06_martingale.en.html) | Pro/con debate | Basics | How can we state mathematically what it means for a game to be "fair"? |
| 07 | [Itô integral — the rule of summing from the left endpoint only](07_ito_integral.en.html) | Presentation class (Group 1) | Advanced | What does "add H × dW" mean for Brownian motion, which jitters at every moment, and why must it be the left endpoint? |
| 08 | [Itô's formula — the bonus attached to the chain rule](08_ito_formula.en.html) | 1:1 debate | Advanced | When W changes a little, how much does f(W) change? Does the usual differentiation rule apply? |
| 09 | [Stochastic differential equations — a world pushed by drift and diffusion together](09_sde.en.html) | Group project | Basics | How do we write and compute motion that is subject to both steady wind (a regular force) and tremors (a random force)? |
| 10 | [Fokker–Planck equation — how a cloud of probability moves](10_fokker_planck.en.html) | Presentation class (Group 2) | Basics | Without following each path one by one, can we see how the whole picture of "where the probability is and how much" changes over time? |
| 11 | [Stopping times — stopping based on information so far](11_stopping_times.en.html) | Group discussion | Basics | How is 'sell when the stock hits the target' different from 'sell at this week's highest price'? |
| 12 | [Optional stopping — is a fair game still fair if you stop?](12_optional_stopping.en.html) | Calculation battle | Advanced | In a fair game, if you stop when you win and keep going when you lose, can you gain on average? |
| 13 | [Summary — final pop quiz and graduation presentation](13_final_review.en.html) | Pop quiz + graduation presentation | Basics | How do the nine themes of probabilistic interpretation connect in one line? |
| Last chapter | [Practice room](practice/index.en.html) | Simulators | — | What if you ran a coin game hall, a stock exchange, an ink factory, and a water-purifier station? |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are fetched externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters, terms, quizzes, battles (`lab.js`), figure experiments (`widgets.js` ← `assets/src/w1~w3.js`), practice room (`practice.js`), character art (`sprites.js`), knowledge index and bundle (`js/kgx.js`)
- `content/` — per-chapter content data; `tools/build.py` — assembly script (`python3 tools/build.py`); `tools/check_numbers.py` — checks the example numbers
- `img/source/` — 10 source infographics (provided by the user); `img/og/` — share previews
- `docs/IMG_specs.md` — pixel-art specs for 15 covers and 26 scenes (16-bit RPG); `docs/WORK_NOTES.md` — fact cards, source corrections, checks, and teaching-method scoring records; `docs/PERSONA_REVIEW.md` — persona review
- `cover_manifest.json` — link file for the covers and ontology status board

## Where this differs from the source

Corrections made to the source infographics (the meaning of the ±√t band, the conditions for a martingale, the conditions for Itô isometry, the drift symbols μ and b, and the first hitting time τ = ∞) are noted in each step's "source infographic" box and in `docs/WORK_NOTES.md` in the form "Where the source says A, this page uses B."

---

Text · Ahn Sangsun ([About](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Character art uses the lab character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# Stochastic Analysis Classroom — Calculus Under Uncertainty

A lab-style stochastic analysis (stochastic calculus) lecture series that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, Itô integral, Itô formula, stochastic differential equations, Fokker–Planck equation, stopping times — into 13 chapters, and each chapter uses a different class format (1:1 discussion, role-play, team project, calculation battle, pro/con debate, presentation class, team discussion, quiz). Matrices and vectors never appear.

- Teacher: Dr. Park · Teaching assistants: Grasshopper Researcher, Abacus Bot · Students: Intern Sia, Intern Moa, Assistant Haru, Unnamed X1·X2·X3
- Team 1 "Coin Team" Sia·Haru·X1 / Team 2 "Dice Team" Moa·X2·X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open once GitHub Pages is enabled)

## Language

This series is available in the original Korean and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is a supported one, it moves you to that language version. If you come in via a translated URL, it opens as is.
- Add `?lang=en` (and so on) to the end of the URL to open that language directly.
- Translated file names follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Ch. | Title | Class format | Track | Core question |
|---|---|---|---|---|
| 00 | [导览](index.zh.html) | 导览 | — | 每一刻都随机晃动的数值，也能用微积分来处理吗？ |
| 01 | [随机变量与离散程度——从一颗骰子开始](01_random_variables.zh.html) | First lecture + quiz | 基础 | 每次投掷结果都不同的骰子，怎样用几个数字来描述？ |
| 02 | [随机过程——沿时间排列的随机变量](02_stochastic_process.zh.html) | 1:1 discussion | 基础 | 几十条路径缠在一起的图，该从哪个方向去读？ |
| 03 | [滤子（Filtration）——信息随时间累积](03_filtration.zh.html) | Role-play class | 基础 | “截至当前时刻所知道的东西”如何用数学表达？为什么它很重要？ |
| 04 | [布朗运动——把硬币的步伐无限细分](04_brownian_motion.zh.html) | Team project | 基础 | 像水面花粉的颤动那样的“连续的偶然”，该如何构造？ |
| 05 | [√t 定律与二次变差——布朗运动的两个计算](05_sqrt_t_quadratic_variation.zh.html) | Calculation battle | 基础 | 时间变为4倍时，布朗运动扩散多少倍？而“小段平方和”为什么恰好等于时间？ |
| 06 | [鞅——公平游戏的数学](06_martingale.zh.html) | Pro/con debate | 基础 | 一个游戏“公平”，能用数学怎样表达？ |
| 07 | [伊藤积分——只从左端点求和的规则](07_ito_integral.zh.html) | 展示课（第1组） | 进阶 | 对于每时每刻都在晃动的布朗运动，「求和 H × dW」是什么意思？为什么必须取左端点？ |
| 08 | [伊藤公式——链式法则附带的修正项](08_ito_formula.zh.html) | 1:1 discussion | 进阶 | 当W稍微变化时，f(W)会变化多少？会按普通求导公式来算吗？ |
| 09 | [随机微分方程——漂移与扩散共同推动的世界](09_sde.zh.html) | Team project | 基础 | 同时受到风（规则的力）与抖动（随机的力）影响的运动，如何写成式子，又该怎样计算？ |
| 10 | [福克–普朗克方程——概率云就这样移动](10_fokker_planck.zh.html) | 展示课（第2组） | 基础 | Without following each path, can we know how the whole “where and how much probability is” changes over time? |
| 11 | [停时——只凭当前信息决定何时停止](11_stopping_times.zh.html) | Team discussion | 基础 | 「股价碰到目标就卖出」和「在本周最高价卖出」有什么不同？ |
| 12 | [可选停止——公平游戏停下后仍公平吗？](12_optional_stopping.zh.html) | Calculation battle | 进阶 | 在公平游戏中，「赢了就停、输了就继续」，平均来说能获利吗？ |
| 13 | [综合——期末小测验与毕业展示](13_final_review.zh.html) | Quiz + graduation presentation | 基础 | How do the nine topics of stochastic analysis link together in one line? |
| 最后一章 | [实战练习场](practice/index.zh.html) | 模拟器 | — | 若经营硬币游戏厅、股票交易所、墨水工厂与净水站管理处，会怎样？ |

## 结构

- `index.html`、`NN_*.html`、`practice/index.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 公共样式（`lab.css`）、角色·术语·测验·对决（`lab.js`）、图示实验（`widgets.js` ← `assets/src/w1~w3.js`）、实战练习场（`practice.js`）、角色图像（`sprites.js`）、知识索引·数据包（`js/kgx.js`）
- `content/` — 各章内容数据，`tools/build.py` — 组装脚本（`python3 tools/build.py`），`tools/check_numbers.py` — 示例数字校验
- `img/source/` — 原始信息图 10 张（用户提供），`img/og/` — 分享预览图
- `docs/IMG_specs.md` — 封面 15 张、场景 26 张像素艺术说明（16 位 RPG 风格），`docs/WORK_NOTES.md` — 事实卡、原始资料更正、校验与教学评分记录，`docs/PERSONA_REVIEW.md` — 角色检查
- `cover_manifest.json` — 封面与本体现况看板的连接文件

## 与原始资料不同之处

在原始信息图中已更正的部分（±√t 带的含义、鞅的适用条件、伊藤等距的条件、漂移符号 μ·b、首次到达时间 τ = ∞），在各步骤的「查看原始信息图」框及 `docs/WORK_NOTES.md` 中以「原始资料中的 A，本页改为 B」的形式记录。

---

作者 安相善（[简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)）· (株)M-Robo 代表
角色图像使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# Probability Analysis Classroom — Calculus of an Uncertain World

A research-lab commentary series on stochastic analysis (stochastic calculus) that even middle schoolers can follow. It splits the nine topics from the 10-panel infographic (Stochastic Analysis — Calculus under uncertainty) — stochastic processes, filtrations, Brownian motion, martingales, the Itô integral, Itô's formula, stochastic differential equations, the Fokker-Planck equation, and stopping times — into 13 chapters, with a different class format in each chapter (1:1 debate, role-play, group project, calculation battle, pro-con debate, presentation class, group discussion, pop quiz). Matrices and vectors never appear.

- Teacher: Professor Park · Teaching assistants: Ahn Sangsun, Ahn Sangsun's aide, Haru · Students: Intern Sia, Intern Moa, Assistant Haru, unannounced X1·X2·X3
- Group 1 "Coin Group": Sia, Haru, X1 / Group 2 "Dice Group": Moa, X2, X3

**View directly:** https://adminmrobo.github.io/stochastic_labs/ (open after enabling GitHub Pages)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top of the menu, or from the 🌐 banner in the lower right. Your chosen language is remembered in the browser.
- Auto-switch: when you first visit the Korean page, if your browser language is a supported one, it switches to that language edition. If you enter through a translation URL, it opens as is.
- Add something like `?lang=en` to the end of the URL to open that language directly.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Title | Class format | Course | Core question |
|---|---|---|---|---|
| 00 | [オリエンテーション](index.ja.html) | オリエンテーション | — | 毎瞬ランダムに揺れる値も、微積分で扱えるのだろうか？ |
| 01 | [確率変数と広がり — サイコロ一つから始める](01_random_variables.ja.html) | First lecture + pop quiz | 基本 | 振るたびに結果が変わるサイコロを、いくつかの数字でどう説明できるだろうか？ |
| 02 | [確率過程 — 時間の上に並ぶ確率変数](02_stochastic_process.ja.html) | 1:1 debate | 基本 | 経路が数十本も絡み合った図を、どの方向に読めばいいのだろうか？ |
| 03 | [フィルトレーション — 情報は時間とともに積み重なる](03_filtration.ja.html) | Role-play class | 基本 | 「今の時点でわかっていること」を数学でどう書くのか、そしてなぜそれが大切なのか？ |
| 04 | [ブラウン運動 — コイントスの歩みを限りなく細かく](04_brownian_motion.ja.html) | Group project | 基本 | 水面の花粉の震えのような「連続的な偶然」を、どうやって作れるのだろう？ |
| 05 | [√t の法則と二次変動 — ブラウン運動の二つの計算](05_sqrt_t_quadratic_variation.ja.html) | Calculation battle | 基本 | 時間が4倍になるとブラウン運動は何倍広がる? そして「区間の二乗和」はなぜ時間と同じになるの? |
| 06 | [マルチンゲール — 公正なゲームの数学](06_martingale.ja.html) | Pro-con debate | 基本 | あるゲームが「公正だ」ということを、数学でどう言えるのでしょうか？ |
| 07 | [伊藤積分 — 左端だけで足していくルール](07_ito_integral.ja.html) | 発表授業（1班） | 発展 | 絶えず揺れるブラウン運動に対して「H × dWを足す」とはどういう意味で、なぜ左端でなければならないのでしょうか？ |
| 08 | [伊藤の公式 — 連鎖律に付いてくるおまけ](08_ito_formula.ja.html) | 1:1 debate | 発展 | W がわずかに変わるとき、f(W) はどれくらい変わるか？ 普通の微分の公式通りになるか？ |
| 09 | [確率微分方程式 — ドリフトと拡散が一緒に押す世界](09_sde.ja.html) | Group project | 基本 | 風（規則的な力）と震え（ランダムな力）を同時に受ける動きは、どう書いてどう計算するのか？ |
| 10 | [フォッカー・プランク方程式 — 確率の雲はこう動く](10_fokker_planck.ja.html) | 発表授業（2班） | 基本 | 経路を一本ずつ追わなくても、「確率がどこにどれだけあるか」全体が時間とともにどう変わるかわかるだろうか？ |
| 11 | [停止時刻 — ここまでの情報で止める](11_stopping_times.ja.html) | Group discussion | 基本 | 「株価が目標に届いたら売る」と「今週の最高値で売る」は何が違うのだろうか？ |
| 12 | [任意停止 — 公正なゲームは止めても公正のままか](12_optional_stopping.ja.html) | Calculation battle | 発展 | 公正なゲームで「勝ったら止め、負けたら続ける」とすれば、平均して得をできるだろうか？ |
| 13 | [総合 — 期末小テストと卒業発表](13_final_review.ja.html) | Pop quiz + graduation presentation | 基本 | How do the nine topics of stochastic analysis connect in one line? |
| 最後の章 | [実戦練習場](practice/index.ja.html) | シミュレーター | — | コイン賭博場・株式取引所・インク工場・浄水管理所を運営するとしたら？ |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部リクエスト、ブラウザ保存領域は未使用）
- `assets/` — 共通スタイル（`lab.css`）、キャラクター・用語・クイズ・対決（`lab.js`）、図の実験（`widgets.js` ← `assets/src/w1~w3.js`）、実戦練習場（`practice.js`）、キャラクターの絵（`sprites.js`）、知識索引・パッケージ（`js/kgx.js`）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立てスクリプト（`python3 tools/build.py`）、`tools/check_numbers.py` — 例題の数値の検算
- `img/source/` — 原資料のインフォグラフィック10枚（ユーザー提供）、`img/og/` — 共有プレビュー
- `docs/IMG_specs.md` — 表紙15枚・場面26枚のピクセルアート指示文（16ビットRPG）、`docs/WORK_NOTES.md` — 事実カード・原資料の訂正・検算・教授法の採点記録、`docs/PERSONA_REVIEW.md` — ペルソナ検査
- `cover_manifest.json` — 表紙・オントロジー現況板の連携ファイル

## 原資料と異なる箇所

原資料のインフォグラフィックから訂正した箇所（±√t 帯の意味、マルチンゲールの適合条件、伊藤等距離の条件、ドリフト記号 μ・b、初到達時間 τ = ∞）は、各ステップの「原資料インフォグラフィックを見る」ボックスと `docs/WORK_NOTES.md` に「原資料の A を、このページでは B に置き換えます」の形式で記しています。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · 株式会社M-Robo 代表
キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Ehtimollik tahlili sinfi — noaniq dunyoning matematikasi

O'rta maktab o'quvchisi ham tushunadigan qilib yozilgan ehtimollik tahlili (stoxastik hisob) ilmiy seminar seriyasi. Infografikaning 10 varag'idagi (Stochastic Analysis — Calculus under uncertainty) to'qqiz mavzu — stoxastik jarayon, filtratsiya, Braun harakati, martingal, Itô integrali, Itô formulasi, stoxastik differensial tenglama, Fokker-Plank tenglamasi, to'xtash vaqti — 13 bobga bo'lingan. Har bob boshqa dars shaklida (1:1 muhokama, rolli o'yin, guruh loyihasi, hisoblash bellashuvi, ijobiy-salbiy muhokama, taqdimot darsi, guruh muhokamasi, tezkor test). Matritsa va vektor bu yerda bir marta ham uchramaydi.

- Doktor: doktor · Yordamchilar: Haru, AbaBot · Tinglovchilar: Stajyor Sia, Stajyor Moa, yordamchi Haru, sirli X1·X2·X3
- 1-guruh «Tanga guruhi» Sia·Haru·X1 / 2-guruh «Zar guruhi» Moa·X2·X3

**To'g'ridan-to'g'ri ochish:** https://adminmrobo.github.io/stochastic_labs/ (GitHub Pages yoqilgan bo'lsa ochiladi)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nusxada ko'rish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro'yxatidan yoki o'ng pastki 🌐 belgidan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganingizda, brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nusxaga o'tiladi. Tarjima manzili bilan kirsangiz, o'sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda darhol ochiladi.
- Til fayllari `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To'g'ridan-to'g'ri ochish |
|---|---|---|
| 한국어 | `index.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [To'g'ridan-to'g'ri ochish](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Sarlavha | Dars shakli | Kurs | Asosiy savol |
|---|---|---|---|---|
| 00 | [Kirish](index.uz.html) | Kirish | — | Har bir daqiqada tasodifiy tebranadigan qiymatni ham matematik tahlil bilan ko'rib chiqsa bo'ladimi? |
| 01 | [Tasodifiy miqdorlar va tarqalish — bitta zar bilan boshlash](01_random_variables.uz.html) | Birinchi dars + qisqa test | Asosiy | Har tashlaganda natija boshqacha bo'lgan zarni qanday qilib bir necha son bilan tushuntirish mumkin? |
| 02 | [Stoxastik jarayon — vaqt bo'ylab tizilgan tasodifiy miqdorlar](02_stochastic_process.uz.html) | 1:1 munozara | Asosiy | O'nlab yo'llar chigallashgan rasmni qaysi yo'nalishda o'qish kerak? |
| 03 | [Filtratsiya — axborot vaqt bilan to'planadi](03_filtration.uz.html) | Rol o'yini darsi | Asosiy | «Hozirgi paytda ma'lum bo'lgan narsa»ni matematikada qanday yozamiz va nega bu muhim? |
| 04 | [Braun harakati — tangalar yurishini cheksiz mayda qilish](04_brownian_motion.uz.html) | Guruhiy topshiriq | Asosiy | Suvdagi gul changining titrashi kabi «uzluksiz tasodif»ni qanday yaratish mumkin? |
| 05 | [√t qonuni va kvadratik variatsiya — Braun harakatining ikki hisobi](05_sqrt_t_quadratic_variation.uz.html) | Hisoblash jangi | Asosiy | Vaqt 4 baravar bo‘lsa, Brown harakati necha baravar yoyiladi? Va «bo‘laklar kvadratlari yig‘indisi» nega vaqtga teng? |
| 06 | [Martingeyl — adolatli o'yin matematikasi](06_martingale.uz.html) | Ijobiy-salbiy munozara | Asosiy | Biror o‘yin «adolatli» ekanini matematika bilan qanday ayta olamiz? |
| 07 | [Ito integrali — faqat chap uchdan qo'shish qoidasi](07_ito_integral.uz.html) | Taqdimot darsi (1-guruh) | Chuqurlashtirilgan | Har bir lahzada tebranayotgan Braun harakatiga nisbatan «H × dW ni qo‘shamiz» nimani anglatadi va nega aynan chap uchi bo‘lishi kerak? |
| 08 | [Ito formulasi — zanjir qoidasiga qo'shilgan qo'shimcha](08_ito_formula.uz.html) | 1:1 munozara | Chuqurlashtirilgan | W biroz o‘zgarganda f(W) qancha o‘zgaradi? Odatdagi differensial formula bilan chiqadimi? |
| 09 | [Stoxastik differensial tenglama — siljish va diffuziya birga itargan olam](09_sde.uz.html) | Guruhiy topshiriq | Asosiy | Muntazam kuch (shamol) va tasodifiy tebranish (silkinish) birga ta'sir qilgan harakat qanday yoziladi va qanday hisoblanadi? |
| 10 | [Fokker-Plank tenglamasi — ehtimollik bulutining harakati](10_fokker_planck.uz.html) | Taqdimot darsi (2-guruh) | Asosiy | Har bir yo'lni kuzatmasdan, «ehtimollik qayerda va qancha» degan butun manzara vaqt bilan qanday o'zgarishini bilsa bo'ladimi? |
| 11 | [To'xtash vaqtlari — hozirgacha axborot bilan to'xtash](11_stopping_times.uz.html) | Guruhiy munozara | Asosiy | «Narx maqsadga yetganda sotaman» va «shu haftaning eng yuqori narxida sotaman» orasida qanday farq bor? |
| 12 | [Tanlangan to'xtash — adolatli o'yin to'xtatilganda ham adolatli bo'ladimi](12_optional_stopping.uz.html) | Hisoblash jangi | Chuqurlashtirilgan | Adolatli o'yinda «yutganda to'xta, yutqazganda davom et» qoidasi o'rtacha foyda keltiradimi? |
| 13 | [Yakuniy takrorlash — yakuniy test va bitiruv taqdimoti](13_final_review.uz.html) | Qisqa test + bitiruv taqdimoti | Asosiy | Ehtimollik talqinining to'qqiz mavzusi qanday qilib bir chiziqqa ulanadi? |
| So'nggi bob | [Amaliy mashqxona](practice/index.uz.html) | Simulyator | — | Tangalar o'yin maydoni, aksiyalar birjasi, siyoh fabrikasi va filtr xonasini boshqarsangiz nima bo'ladi? |

## Tarkib

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yo'q, faqat shrift tashqaridan so'raladi, brauzer xotirasi ishlatilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar, atamalar, test va bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w1~w3.js`), amaliy mashqxona (`practice.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi va to'plam (`js/kgx.js`)
- `content/` — boblar bo'yicha ma'lumotlar, `tools/build.py` — yig'uvchi skript (`python3 tools/build.py`), `tools/check_numbers.py` — misol sonlarini tekshirish
- `img/source/` — manba infografikalar 10 ta (foydalanuvchi taqdim etgan), `img/og/` — ulashish oldindan ko'rinishi
- `docs/IMG_specs.md` — muqova 15 ta va sahna 26 ta piksel-art ko'rsatmasi (16-bit RPG), `docs/WORK_NOTES.md` — fakt kartalari, manba tuzatishlari, tekshiruv va o'qitish baholash yozuvlari, `docs/PERSONA_REVIEW.md` — persona tekshiruvi
- `cover_manifest.json` — muqova va ontologiya holat jadvali uchun ulanish fayli

## Manbadan farq qiladigan joylar

Manba infografikasida tuzatilgan joylar (±√t zonasining ma'nosi, martingeyl mos shartlari, Ito izometriyasining sharti, siljish belgisi μ·b, birinchi yetish vaqti τ = ∞) har bosqichdagi «manba infografikasini ko'rish» qutisida va `docs/WORK_NOTES.md` da «manbadagi A bu sahifada B deb o'zgartiriladi» shaklida yozilgan.

---

Muallif · Ahn Sangsun ([tanishuv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatib bo'lmaydi.

---

<a id="ru"></a>

# Класс вероятностного анализа — исчисление неопределённого мира

Лабораторная серия по стохастическому анализу (стохастическому исчислению), понятная даже школьникам. Инфографика 10 глав (Stochastic Analysis — Calculus under uncertainty) охватывает девять тем — стохастический процесс, фильтрацию, броуновское движение, мартингалы, интеграл Ито, формулу Ито, стохастические дифференциальные уравнения, уравнение Фоккера–Планка и моменты остановки — которые разложены по 13 главам; в каждой главе свой формат занятий (дебаты 1 на 1, ролевая игра, групповой проект, баттл вычислений, дебаты за и против, презентация, групповая дискуссия, контрольная). Матрицы и векторы здесь не используются.

- Доктор — ведущий · Ассистенты: Исследователь-дрозофила, АбаБот · Слушатели: стажёрка Сия, стажёрка Моа, ассистент Хару, Секрет X1·X2·X3
- Группа 1 «Монетная» — Сия·Хару·X1 / Группа 2 «Кубиковая» — Моа·X2·X3

**Открыть:** https://adminmrobo.github.io/stochastic_labs/ (работает после включения GitHub Pages)

## Язык

Этот курс доступен на корейском оригинале и шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется версия на этом языке. Если вы зашли по адресу перевода, страница откроется как есть.
- Добавьте `?lang=en` (или другой код) в конец адреса, чтобы открыть нужный язык сразу.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Содержание

| Глава | Название | Формат занятия | Маршрут | Главный вопрос |
|---|---|---|---|---|
| 00 | [Ориентация](index.ru.html) | Ориентация | — | Можно ли описать дифференциальным и интегральным исчислением величину, которая каждое мгновение случайно колеблется? |
| 01 | [Случайные величины и разброс — начиная с одного кубика](01_random_variables.ru.html) | Вступительная лекция + мини-контрольная | Основы | Как описать несколькими числами кубик, результат которого каждый раз другой? |
| 02 | [Случайный процесс — случайные величины, выстроенные во времени](02_stochastic_process.ru.html) | Дебаты 1 на 1 | Основы | Как читать рисунок из десятков переплетённых траекторий — в каком направлении? |
| 03 | [Фильтрация — информация копится со временем](03_filtration.ru.html) | Ролевая игра | Основы | Как записать на языке математики «то, что известно на текущий момент», и почему это важно? |
| 04 | [Броуновское движение — бесконечно мелкие шаги монетки](04_brownian_motion.ru.html) | Групповой проект | Основы | Как построить «непрерывную случайность», например дрожание пыльцы на воде? |
| 05 | [Закон √t и квадратичная вариация — два расчёта броуновского движения](05_sqrt_t_quadratic_variation.ru.html) | Баттл вычислений | Основы | Во сколько раз расплывётся броуновское движение, если время вырастет в 4 раза? И почему «сумма квадратов приращений» равна времени? |
| 06 | [Мартингал — математика честной игры](06_martingale.ru.html) | Дебаты за и против | Основы | Как математически сказать, что игра «честная»? |
| 07 | [Интеграл Ито — правило суммирования только от левого конца](07_ito_integral.ru.html) | Презентации (группа 1) | Углублённый курс | Что значит «складывать H × dW» на каждом мгновенном колебании броуновского движения и почему это должен быть левый конец? |
| 08 | [Формула Ито — бонус к правилу цепочки](08_ito_formula.ru.html) | Дебаты 1 на 1 | Углублённый курс | Когда W немного меняется, насколько меняется f(W)? Получится ли по обычной формуле дифференцирования? |
| 09 | [Стохастическое дифференциальное уравнение — мир, где снос и диффузия толкают вместе](09_sde.ru.html) | Групповой проект | Основы | Как записать и посчитать движение, на которое одновременно действуют ветер (регулярная сила) и дрожь (случайная сила)? |
| 10 | [Уравнение Фоккера–Планка — так движется облако вероятности](10_fokker_planck.ru.html) | Презентации (группа 2) | Основы | Можно ли, не следя за каждым путём, узнать, где и с какой вероятностью находится всё «облако», и как оно меняется со временем? |
| 11 | [Моменты остановки — остановиться по информации до текущего момента](11_stopping_times.ru.html) | Групповая дискуссия | Основы | Чем отличаются «продать, когда цена достигнет цели» и «продать по максимуму за эту неделю»? |
| 12 | [Оптимальная остановка — останется ли честная игра честной, если остановиться](12_optional_stopping.ru.html) | Баттл вычислений | Углублённый курс | Если в честной игре «выходить, когда выиграл, и продолжать, когда проиграл», то можно ли в среднем выиграть? |
| 13 | [Итоги — финальный тест и выпускная презентация](13_final_review.ru.html) | Контрольная + выпускная презентация | Основы | Как девять тем стохастического анализа связываются в одну линию? |
| Последняя глава | [Тренировочная площадка](practice/index.ru.html) | Симулятор | — | Что будет, если управлять игровой площадкой с монетками, биржей, фабрикой чернил и управлением фильтрами воды? |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек; внешний запрос только для шрифтов; хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины и поединки (`lab.js`), экспериментальные виджеты (`widgets.js` ← `assets/src/w1~w3.js`), тренировочная площадка (`practice.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакеты (`js/kgx.js`)
- `content/` — данные содержания по главам, `tools/build.py` — скрипт сборки (`python3 tools/build.py`), `tools/check_numbers.py` — проверка числовых примеров
- `img/source/` — 10 исходных инфографик (предоставлены пользователем), `img/og/` — превью для шаринга
- `docs/IMG_specs.md` — описания пиксель-арта 15 обложек и 26 сцен (16-битный RPG), `docs/WORK_NOTES.md` — карточки фактов, исправления исходных материалов, проверки и записи оценки методики, `docs/PERSONA_REVIEW.md` — проверка персонажей
- `cover_manifest.json` — связующий файл для обложек и панели онтологии

## Отличия от исходных материалов

В исходных инфографиках исправлено следующее (смысл полосы ±√t, условие мартингала, условие изометрии Ито, обозначения сноса μ·b, время первого достижения τ = ∞): на каждом шаге в блоке «Смотреть исходную инфографику» и в `docs/WORK_NOTES.md` записано в формате «А в исходнике заменяется на Б на этой странице».

---

Текст · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Изображения персонажей взяты из набора лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học xác suất giải tích — Phép tính trong thế giới không chắc chắn

Chuỗi giải thích phòng nghiên cứu về xác suất giải tích (phép tính xác suất) được làm để học sinh cấp hai cũng theo kịp. Chín chủ đề trong 10 infographic (Stochastic Analysis — Calculus under uncertainty): quá trình ngẫu nhiên, lọc, chuyển động Brown, martingale, tích phân Itô, công thức Itô, phương trình vi phân ngẫu nhiên, phương trình Fokker-Planck, thời điểm dừng — được chia thành 13 chương, mỗi chương có hình thức lớp khác nhau (tranh luận 1:1, nhập vai, bài tập nhóm, đấu tính toán, tranh luận thuận–chống, thuyết trình, thảo luận nhóm, kiểm tra nhanh). Không có ma trận hay vectơ nào.

- Giáo viên: Tiến sĩ · Trợ giảng: Chuyên gia nghiên cứu ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, bí mật X1·X2·X3
- Nhóm 1 "nhóm đồng xu" Sia·Haru·X1 / Nhóm 2 "nhóm xúc xắc" Moa·X2·X3

**Xem ngay:** https://adminmrobo.github.io/stochastic_labs/ (bật GitHub Pages để mở)

## Ngôn ngữ

Chuỗi này có bản gốc tiếng Hàn và 6 bản dịch ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở thẳng.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/Stochastic_labs/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Tiêu đề | Hình thức lớp | Lộ trình | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | [Định hướng](index.vi.html) | Định hướng | — | Liệu các giá trị luôn dao động ngẫu nhiên từng khoảnh khắc có thể được xử lý bằng vi tích phân không? |
| 01 | [Biến ngẫu nhiên và độ phân tán — bắt đầu từ một con xúc xắc](01_random_variables.vi.html) | Bài giảng đầu + kiểm tra nhanh | Cơ bản | Mỗi lần gieo, kết quả khác nhau — làm sao mô tả nó bằng vài con số? |
| 02 | [Quá trình ngẫu nhiên — chuỗi biến ngẫu nhiên trải dọc theo thời gian](02_stochastic_process.vi.html) | Tranh luận 1:1 | Cơ bản | Với hình vẽ hàng chục đường đi chằng chịt, nên đọc theo hướng nào? |
| 03 | [Filtration — thông tin tích lũy theo thời gian](03_filtration.vi.html) | Lớp nhập vai | Cơ bản | Làm sao viết "những gì biết tại thời điểm này" bằng toán, và vì sao điều đó quan trọng? |
| 04 | [Chuyển động Brown — chia nhỏ bước đi của đồng xu đến vô hạn](04_brownian_motion.vi.html) | Bài tập nhóm | Cơ bản | Làm sao tạo ra "sự ngẫu nhiên liên tục" như chuyển động run rẩy của phấn hoa trên mặt nước? |
| 05 | [Quy luật √t và biến phân bậc hai — hai phép tính của chuyển động Brown](05_sqrt_t_quadratic_variation.vi.html) | Đấu tính toán | Cơ bản | Thời gian gấp 4 lần thì chuyển động Brown lan rộng gấp mấy lần? Và vì sao “tổng bình phương các mảnh” bằng đúng thời gian? |
| 06 | [Martingale — toán học của trò chơi công bằng](06_martingale.vi.html) | Tranh luận thuận–chống | Cơ bản | Làm sao có thể dùng toán học để nói một trò chơi là "công bằng"? |
| 07 | [Tích phân Itô — quy tắc chỉ cộng dồn theo điểm đầu bên trái](07_ito_integral.vi.html) | Thuyết trình (nhóm 1) | Nâng cao | "Cộng H × dW" trên chuyển động Brown rung lắc từng khoảnh khắc có nghĩa là gì, và vì sao phải lấy đầu khoảng? |
| 08 | [Công thức Itô — phần thêm vào quy tắc chuỗi](08_ito_formula.vi.html) | Tranh luận 1:1 | Nâng cao | Khi W thay đổi một chút, f(W) thay đổi bao nhiêu? Có đúng như công thức vi phân thông thường không? |
| 09 | [Phương trình vi phân ngẫu nhiên — thế giới bị đẩy bởi trôi dạt và khuếch tán cùng lúc](09_sde.vi.html) | Bài tập nhóm | Cơ bản | Chuyển động chịu cả lực đều đặn (gió) lẫn lực ngẫu nhiên (run rẩy) được viết và tính như thế nào? |
| 10 | [Phương trình Fokker–Planck — đám mây xác suất di chuyển như thế này](10_fokker_planck.vi.html) | Thuyết trình (nhóm 2) | Cơ bản | Không cần theo dõi từng đường đi, có thể biết toàn bộ “xác suất nằm ở đâu, bao nhiêu” thay đổi theo thời gian ra sao không? |
| 11 | [Thời điểm dừng — dừng lại dựa trên thông tin đến hiện tại](11_stopping_times.vi.html) | Thảo luận nhóm | Cơ bản | “Bán khi giá chạm mục tiêu” và “bán ở đỉnh tuần này” khác nhau ở điểm nào? |
| 12 | [Dừng tùy chọn — trò chơi công bằng vẫn công bằng khi dừng sớm chứ?](12_optional_stopping.vi.html) | Đấu tính toán | Nâng cao | Trong trò chơi công bằng, nếu “thắng thì dừng, thua thì chơi tiếp” thì trung bình có lời không? |
| 13 | [Tổng kết — kiểm tra cuối kỳ và thuyết trình tốt nghiệp](13_final_review.vi.html) | Kiểm tra nhanh + thuyết trình tốt nghiệp | Cơ bản | Chín chủ đề của xác suất giải tích được nối lại thành một dòng như thế nào? |
| Chương cuối | [Phòng luyện tập thực chiến](practice/index.vi.html) | Mô phỏng | — | Nếu vận hành trò chơi đồng xu, sàn giao dịch cổ phiếu, xưởng mực và trạm lọc nước thì sao? |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu chung (`lab.css`), nhân vật·thuật ngữ·trắc nghiệm·đối đầu (`lab.js`), thí nghiệm hình vẽ (`widgets.js` ← `assets/src/w1~w3.js`), phòng luyện tập thực chiến (`practice.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói dữ liệu (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — script ghép trang (`python3 tools/build.py`), `tools/check_numbers.py` — kiểm tra lại các con số ví dụ
- `img/source/` — 10 infographic dữ liệu gốc (do người dùng cung cấp), `img/og/` — ảnh xem trước khi chia sẻ
- `docs/IMG_specs.md` — chỉ dẫn pixel art 15 ảnh bìa·26 cảnh (RPG 16-bit), `docs/WORK_NOTES.md` — thẻ sự kiện·chỉnh sửa dữ liệu gốc·ghi chép kiểm tra và chấm điểm sư phạm, `docs/PERSONA_REVIEW.md` — kiểm tra nhân vật
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·bản thể luận

## Chỗ khác so với dữ liệu gốc

Các chỗ đã sửa so với infographic dữ liệu gốc (ý nghĩa dải ±√t, điều kiện thích hợp của martingale, điều kiện đẳng cự Itô, ký hiệu trôi dạt μ·b, thời gian đạt đầu tiên τ = ∞) được ghi trong hộp “Xem infographic dữ liệu gốc” ở từng bước và trong `docs/WORK_NOTES.md` theo dạng “A trong dữ liệu gốc được đổi thành B trên trang này”.

---

Văn bản · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Hình nhân vật sử dụng bộ nhân vật phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions) và không được vẽ lại khi chưa có sự cho phép.
