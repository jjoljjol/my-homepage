/* AIorSI — Special Column reading lens (Issue #40 only)
   Built from downloads/on-demand-render-proto/ (fact.json, renderings.json,
   cartridges.json, Fact-Lock core). The fact layer is locked; the style
   cartridges only swap the expression layer. No external requests, no keys.
   Only opens for the Special Column post (#40); every other post is untouched. */

(function (global) {
  'use strict';

  /* ---------- locked fact layer — fact.json (Issue #40, 2026-12-28) ---------- */
  var FACT = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://github.com/jjoljjol/my-homepage/issues/40#fact-layer",
  "headline": "Special Column · Dec 28, 2026 — Build the Tunnel First",
  "headline_ko": "터널을 먼저 지어라",
  "description": "Ryzen AI Max+ Pro 395 노트북에서 RNA-seq 정렬의 GPU 평균 사용률은 11.03%. 분석 전용 터널 설계 후 ODE 커널 2.04×, 배치 처리량 5.41 → 297.6 trajectory-beats/s(약 55×), 열 가드 실행 92.5°C 피크 완주, 정렬 대조군 199,980 / 200,000 reads 매핑.",
  "inLanguage": "en",
  "datePublished": "2026-12-28",
  "author": {
    "@type": "Person",
    "name": "Scientific Translator · AIorSI"
  },
  "publisher": {
    "@type": "Organization",
    "name": "AIorSI",
    "url": "https://jjoljjol.github.io/"
  },
  "url": "https://github.com/jjoljjol/my-homepage/issues/40",
  "isPartOf": {
    "@type": "CreativeWorkSeries",
    "name": "AIorSI Special Column"
  },
  "keywords": [
    "GPU utilisation",
    "RNA-seq alignment",
    "thermal guard",
    "analysis tunnel",
    "Ryzen AI Max+ Pro 395"
  ],
  "tldr": "I bought the hardware, installed Linux, and expected serious analysis to become light. Instead I got heat, shutdowns, and a GPU that averaged 11.03% utilisation on an RNA-seq alignment run. The machine was not weak. The work was arriving in the wrong shape: small GPU kernels and CPU segments taking turns, each waiting for the other. So we stopped asking a general-purpose operating system to choreograph heavy analysis, and started building a dedicated tunnel for it — a thin base layer that batches work, guards temperature, fixes precision policy, and keeps a ledger, with domain kernels plugged into that channel. First measurements: the ODE kernel runs 2.04× faster on GPU, batch throughput rises from 5.41 to 297.6 trajectory-beats per second (about 55×), a thermal-guarded run finishes with a peak of 92.5°C instead of dying, and an alignment control maps 199,980 of 200,000 reads. The lesson is not \"buy a bigger GPU.\" It is: build the tunnel first, then the optimisation has somewhere to go.",
  "fact_layer": {
    "version": "1.0.0",
    "locked": true,
    "extracted_at": "2026-12-29",
    "source_ref": "gh issue view 40 -R jjoljjol/my-homepage",
    "rule": "숫자·단위·조건·불확실성 표시는 이 파일에 있는 값만 쓴다. 스타일 카트리지는 표현만 바꾸며 여기 값을 바꿀 수 없다.",
    "lock_summary": {
      "numeric_claims": 6,
      "numeric_tokens": 11,
      "condition_groups": 6,
      "uncertainty_groups": 4
    },
    "whitelist_numbers": [
      3,
      12,
      28,
      40,
      2026
    ]
  },
  "claims": [
    {
      "id": "C1",
      "short": "11.03% · RNA-seq",
      "type": "measurement",
      "status": "measured",
      "status_ko": "측정",
      "lock": "numeric",
      "statement": "RNA-seq 정렬 실행에서 노트북 GPU의 평균 사용률은 11.03%였다.",
      "statement_en": "a GPU that averaged 11.03% utilisation on an RNA-seq alignment run",
      "numbers": [
        {
          "token": "11.03%",
          "value": "11.03",
          "unit": "%",
          "aliases": []
        }
      ],
      "conditions": [
        "RNA-seq alignment run",
        "자사 노트북(Ryzen AI Max+ Pro 395, 112 GB GPU-accessible memory)"
      ],
      "keywords": [
        {
          "label": "RNA-seq 맥락",
          "kind": "condition",
          "any": [
            "RNA-seq",
            "RNAseq",
            "RNA 정렬"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "I bought the hardware, installed Linux, and expected serious analysis to become light. Instead I got heat, shutdowns, and a GPU that averaged 11.03% utilisation on an RNA-seq alignment run.",
      "source_section": "TL;DR"
    },
    {
      "id": "C2",
      "short": "Ryzen AI Max+ Pro 395 · 112 GB",
      "type": "spec",
      "status": "spec",
      "status_ko": "사양",
      "lock": "numeric",
      "statement": "테스트 노트북은 Ryzen AI Max+ Pro 395, GPU에서 접근 가능한 메모리 112 GB 사양이다.",
      "statement_en": "a Ryzen AI Max+ Pro 395 with 112 GB of GPU-accessible memory",
      "numbers": [
        {
          "token": "112 GB",
          "value": "112",
          "unit": "GB",
          "aliases": [
            "112GB"
          ]
        },
        {
          "token": "Ryzen AI Max+ Pro 395",
          "value": null,
          "unit": null,
          "aliases": [
            "Ryzen AI Max+ Pro395"
          ]
        }
      ],
      "conditions": [
        "테스트 노트북 사양"
      ],
      "keywords": [
        {
          "label": "노트북 맥락",
          "kind": "condition",
          "any": [
            "노트북",
            "notebook"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "Our notebook is not modest — a Ryzen AI Max+ Pro 395 with 112 GB of GPU-accessible memory.",
      "source_section": "The one-click story ends at the thermal limit"
    },
    {
      "id": "C3",
      "short": "2.04× · ODE 커널",
      "type": "measurement",
      "status": "measured",
      "status_ko": "측정",
      "lock": "numeric",
      "statement": "ODE 커널은 GPU에서 CPU 경로보다 2.04× 빠르다.",
      "statement_en": "ODE kernel: 2.04× faster on GPU than the CPU path.",
      "numbers": [
        {
          "token": "2.04×",
          "value": "2.04",
          "unit": "×",
          "aliases": [
            "2.04x",
            "2.04배"
          ]
        }
      ],
      "conditions": [
        "자사 노트북",
        "공개/대조 워크로드"
      ],
      "keywords": [
        {
          "label": "ODE 커널",
          "kind": "condition",
          "any": [
            "ODE"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "ODE kernel: 2.04× faster on GPU than the CPU path.",
      "source_section": "What the first numbers say"
    },
    {
      "id": "C4",
      "short": "5.41 → 297.6 · 55× · trajectory-beats/s",
      "type": "measurement",
      "status": "measured",
      "status_ko": "측정",
      "lock": "numeric",
      "statement": "배치 처리량은 5.41 → 297.6 trajectory-beats/s로, 약 55× 늘었다. 같은 수학을 배치로 넣은 효과이며 실리콘 성능 향상이 아니다.",
      "statement_en": "Batch throughput: 5.41 → 297.6 trajectory-beats/s, roughly 55× — this is the tunnel effect, not raw silicon: same mathematics, fed in batches instead of sips.",
      "numbers": [
        {
          "token": "5.41",
          "value": "5.41",
          "unit": "trajectory-beats/s",
          "aliases": []
        },
        {
          "token": "297.6",
          "value": "297.6",
          "unit": "trajectory-beats/s",
          "aliases": []
        },
        {
          "token": "55×",
          "value": "55",
          "unit": "×",
          "aliases": [
            "55x",
            "55배"
          ]
        },
        {
          "token": "trajectory-beats/s",
          "value": null,
          "unit": "trajectory-beats/s",
          "aliases": [
            "trajectory-beats"
          ]
        }
      ],
      "conditions": [
        "자사 노트북",
        "공개/대조 워크로드",
        "같은 수학 · 배치 투입"
      ],
      "keywords": [
        {
          "label": "배치 처리",
          "kind": "condition",
          "any": [
            "배치",
            "batch"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "Batch throughput: 5.41 → 297.6 trajectory-beats/s, roughly 55× — this is the tunnel effect, not raw silicon: same mathematics, fed in batches instead of sips.",
      "source_section": "What the first numbers say"
    },
    {
      "id": "C5",
      "short": "92.5°C · 열 가드",
      "type": "measurement",
      "status": "measured",
      "status_ko": "측정",
      "lock": "numeric",
      "statement": "열 가드를 건 전체 실행은 피크 92.5°C로 완주했다. 가드가 없던 실행은 기기가 셧다운됐다.",
      "statement_en": "Thermal guard: a full run completed with a 92.5°C peak, where unguarded runs had shut the machine down.",
      "numbers": [
        {
          "token": "92.5°C",
          "value": "92.5",
          "unit": "°C",
          "aliases": [
            "92.5℃"
          ]
        }
      ],
      "conditions": [
        "열 가드를 켠 전체 실행",
        "가드 없는 실행은 셧다운"
      ],
      "keywords": [
        {
          "label": "열 가드",
          "kind": "condition",
          "any": [
            "열 가드",
            "thermal guard",
            "가드",
            "guard"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "Thermal guard: a full run completed with a 92.5°C peak, where unguarded runs had shut the machine down.",
      "source_section": "What the first numbers say"
    },
    {
      "id": "C6",
      "short": "199,980 / 200,000 reads",
      "type": "measurement",
      "status": "measured",
      "status_ko": "측정",
      "lock": "numeric",
      "statement": "새 경로를 통과한 정렬 대조군은 200,000 reads 중 199,980 reads가 매핑됐다. 속도를 얻으려고 데이터를 버리지 않았다.",
      "statement_en": "Alignment control: 199,980 / 200,000 reads mapped through the new path, so the speed is not bought by dropping data.",
      "numbers": [
        {
          "token": "199,980",
          "value": "199980",
          "unit": "reads",
          "aliases": [
            "199980"
          ]
        },
        {
          "token": "200,000",
          "value": "200000",
          "unit": "reads",
          "aliases": [
            "200000"
          ]
        }
      ],
      "conditions": [
        "새 경로를 통과한 정렬 대조군"
      ],
      "keywords": [
        {
          "label": "정렬 · read 맥락",
          "kind": "condition",
          "any": [
            "정렬",
            "alignment",
            "리드",
            "reads"
          ]
        }
      ],
      "uncertainty": null,
      "caveat": null,
      "quote": "Alignment control: 199,980 / 200,000 reads mapped through the new path, so the speed is not bought by dropping data.",
      "source_section": "What the first numbers say"
    },
    {
      "id": "C7",
      "short": "가설 · 구간별 측정 전",
      "type": "hypothesis",
      "status": "hypothesis",
      "status_ko": "가설",
      "lock": "uncertainty",
      "statement": "옛 교대 구조(짧은 GPU 커널과 CPU 구간이 번갈아 도는 것)가 발열원이라는 설명은 아직 가설이며, 구간별 측정 전이다.",
      "statement_en": "that alternation is a plausible heat source in its own right ... We have not yet proven that segment by segment",
      "numbers": [],
      "conditions": [
        "구간별 측정 전"
      ],
      "keywords": [
        {
          "label": "발열 주제",
          "kind": "topic",
          "any": [
            "열원",
            "발열",
            "열의 원인",
            "heat source"
          ]
        },
        {
          "label": "불확실성 표지",
          "kind": "uncertainty",
          "any": [
            "가설",
            "입증되지 않",
            "입증 전",
            "측정 전",
            "측정이 남",
            "미검증",
            "hypothesis"
          ]
        }
      ],
      "uncertainty": {
        "label": "가설 · 구간별 측정 전",
        "markers": [
          "가설",
          "입증되지 않",
          "입증 전",
          "측정 전",
          "측정이 남",
          "미검증",
          "hypothesis"
        ]
      },
      "caveat": "We have not yet proven that segment by segment, and the column should not pretend otherwise.",
      "quote": "Worse, that alternation is a plausible heat source in its own right — short, intense CPU bursts, polling waits, and thermal cycling between two hot parts of the same chip. We have not yet proven that segment by segment, and the column should not pretend otherwise.",
      "source_section": "A general-purpose OS hands the hard part back to you"
    },
    {
      "id": "C8",
      "short": "자사 워크로드·기기 · 구조만 전이",
      "type": "caveat",
      "status": "caveat",
      "status_ko": "한계",
      "lock": "uncertainty",
      "statement": "수치는 자사 워크로드·자사 기기에서의 로컬 측정이다. 전이 가능한 주장은 해법의 구조이지 정확한 배수가 아니다.",
      "statement_en": "these are our workloads on our machine; the transferable claim is the shape of the solution, not the exact multipliers",
      "numbers": [],
      "conditions": [
        "자사 워크로드",
        "자사 기기"
      ],
      "keywords": [
        {
          "label": "측정 범위",
          "kind": "scope",
          "any": [
            "자사",
            "우리 워크로드",
            "우리 기기",
            "이 기기",
            "이 노트북",
            "로컬 측정",
            "own machine",
            "our machine"
          ]
        },
        {
          "label": "전이 한계",
          "kind": "scope",
          "any": [
            "구조이지",
            "전이",
            "일반화",
            "배수가 아니",
            "재현"
          ]
        }
      ],
      "uncertainty": {
        "label": "로컬 측정 · 구조만 전이 가능",
        "markers": [
          "자사",
          "로컬 측정",
          "구조이지",
          "일반화"
        ]
      },
      "caveat": "First, the heat-source explanation for the old alternating structure is still a hypothesis awaiting per-segment measurement. Second, these are our workloads on our machine; the transferable claim is the shape of the solution, not the exact multipliers.",
      "quote": "Two honest caveats. First, the heat-source explanation for the old alternating structure is still a hypothesis awaiting per-segment measurement. Second, these are our workloads on our machine; the transferable claim is the shape of the solution, not the exact multipliers.",
      "source_section": "What the first numbers say"
    },
    {
      "id": "C9",
      "short": "설계 — 분석 전용 터널",
      "type": "design",
      "status": "design",
      "status_ko": "설계",
      "lock": null,
      "statement": "분석 전용 터널은 얇은 기반층(scheduling, streaming I/O, 고정 난수 정책, 정밀도 정책, gate, provenance, thermal guard)과 여기에 등록되는 도메인 커널(alignment, ODE integration, peptide scoring)로 나뉜다. 커널은 사용할 기반 버전을 선언하고, 기반을 수정하거나 채널을 우회할 수 없다. 같은 연산 패턴은 같은 커널을 공유하고, 새 커널은 새 패턴에만 쓴다.",
      "statement_en": "a thin base layer — scheduling, streaming I/O, a fixed random-number policy, a precision policy, a gate, provenance, and a thermal guard — and domain kernels (alignment, ODE integration, peptide scoring) registered into that channel.",
      "numbers": [],
      "conditions": [
        "OS 커널은 그대로 둔다",
        "분석 전용 고속 채널"
      ],
      "keywords": [],
      "uncertainty": null,
      "caveat": null,
      "quote": "A domain kernel declares which base version it uses. It may not modify the base. It may not bypass the channel. Work that shares a compute pattern shares a kernel; a new kernel is written only for a new pattern.",
      "source_section": "The tunnel: one thin channel, kernels plugged in"
    },
    {
      "id": "C10",
      "short": "주장 — 터널을 먼저 지어라",
      "type": "thesis",
      "status": "thesis",
      "status_ko": "주장",
      "lock": null,
      "statement": "교훈은 '더 큰 GPU를 사라'가 아니라 '터널을 먼저 지어라'다. 채널이 먼저 있어야 최적화가 갈 곳이 생긴다. 강한 노트북과 Linux는 그 자체로 분석 기기가 아니며, 트래픽을 소유하는 얇고 엄격하며 우회 불가능한 층이 있어야 분석 기기가 된다.",
      "statement_en": "The lesson is not \"buy a bigger GPU.\" It is: build the tunnel first, then the optimisation has somewhere to go.",
      "numbers": [],
      "conditions": [],
      "keywords": [],
      "uncertainty": null,
      "caveat": null,
      "quote": "The lesson is not \"buy a bigger GPU.\" It is: build the tunnel first, then the optimisation has somewhere to go. ... A powerful laptop plus Linux is not yet an analysis machine. It becomes one when something owns the traffic: batching, temperature, precision, provenance. That something does not need to be large. It needs to be thin, strict, and impossible to bypass.",
      "source_section": "Build the tunnel first"
    }
  ]
};

  /* ---------- style cartridges — cartridges.json (3 lenses) ---------- */
  var CARTRIDGES = [
  {
    "id": "researcher",
    "name": "연구원 · 개발자",
    "emoji": "🔬",
    "tagline": "드라이 브리핑 — 근거·수치·한계, 군더더기 제로",
    "audience": "논문·기술 문서를 빠르게 훑는 연구자·개발자",
    "rules": {
      "ending": "단문 '~다' 문어체. '~습니다'·감탄·수사 금지",
      "rhythm": "1문장 1주장. 수치 뒤에 조건을 바로 붙인다. 문단 2~3문장",
      "structure": "요약 1문단 → 진단 → 설계 → 측정표 → 한계",
      "format": "소제목·불릿·표. 형용사·부사 최소화",
      "banned": [
        "혁신",
        "압도적",
        "시너지",
        "결론적으로",
        "놀라운",
        "게임 체인저",
        "매우",
        "정말"
      ],
      "examples": [
        "GPU 평균 사용률 11.03%. 병목은 연산량이 아니라 스케줄이다.",
        "배치 처리량 5.41 → 297.6 trajectory-beats/s(약 55×). 같은 수학, 투입 방식만 변경.",
        "발열원 설명은 가설. 구간별 측정 전."
      ]
    }
  },
  {
    "id": "worker",
    "name": "바쁜 직장인",
    "emoji": "💼",
    "tagline": "결론 3줄 + 지금 할 액션",
    "audience": "회의 사이 2분이면 요지와 할 일만 챙기고 싶은 직장인",
    "rules": {
      "ending": "'~합니다' 평서. 결론은 짧게 끊고 행동은 '~하세요'",
      "rhythm": "한 줄 30자 안팎. 제목만 읽어도 요지가 통해야 한다",
      "structure": "결론 3줄(번호) → 지금 할 일(체크박스) → 주의 1줄",
      "format": "번호 목록·체크리스트. 전문용어·수식어 최소",
      "banned": [
        "어쩌면",
        "다양한",
        "함께해요",
        "꼭 기억하세요",
        "시너지",
        "혁신",
        "매우"
      ],
      "examples": [
        "장비가 약한 게 아니라, 일이 잘못된 순서로 들어오고 있었습니다.",
        "빨라진 대가로 데이터를 버린 게 아닙니다. 199,980 / 200,000 reads.",
        "지금 돌리는 작업이 'GPU → CPU → 대기'를 반복하는지 먼저 보세요."
      ]
    }
  },
  {
    "id": "friendly",
    "name": "일반인 · 쉬운 해설",
    "emoji": "🙂",
    "tagline": "비유와 구어체로 읽는 3분 해설",
    "audience": "전공 지식 없이 관심만 있는 독자",
    "rules": {
      "ending": "'~해요' 구어체. '~거든요/~죠'를 가끔 섞되 반복 금지",
      "rhythm": "한 문장에 생각 하나. 비유는 생활 사물에서만, 과장 없이",
      "structure": "장면 하나로 시작 → 무슨 일이 있었나 → 비유 → 결과 → 스스로 선 긋기",
      "format": "친근한 문단. 이모지·유행어·영어 남발 금지",
      "banned": [
        "한마디로",
        "결론적으로",
        "시너지",
        "혁신",
        "게임 체인저",
        "요즘 대세",
        "무조건",
        "다양한",
        "매우",
        "정말"
      ],
      "examples": [
        "여덟 차선 도로를 뚫어 놓고 한 차선만 쓰고 있었던 거예요.",
        "열 번에 아홉 번은 놀고 있었다는 뜻이죠.",
        "같은 수학을 조금씩 마시게 했는지, 한 번에 들이붓게 했는지의 차이예요."
      ]
    }
  }
];

  /* ---------- lens renderings — renderings.json (markdown-lite) ---------- */
  var RENDERINGS = {
  "researcher": "# Build the Tunnel First — 노트북 GPU 활용률 11.03%를 55× 처리량으로 바꾼 분석 전용 터널\n\n**한 줄 요약** — Ryzen AI Max+ Pro 395 · GPU 접근 메모리 112 GB 노트북에서 RNA-seq 정렬의 GPU 평균 사용률은 11.03%였다. 병목은 하드웨어가 아니라 작업 스케줄이었다. 분석 전용 얇은 기반층 위에 도메인 커널을 올린 결과 ODE 커널 2.04×, 배치 처리량 5.41 → 297.6 trajectory-beats/s(약 55×), 열 가드 피크 92.5°C, 정렬 대조군 199,980 / 200,000 reads 매핑을 기록했다.\n\n## 진단\n\n- 측정 대상: 노트북(Ryzen AI Max+ Pro 395, 112 GB GPU-accessible memory), RNA-seq alignment.\n- GPU 평균 사용률 11.03%. 저활용의 원인은 연산량이 아니라 스케줄: 짧은 GPU 커널 → CPU 구간 → 동기화 대기 → 다시 짧은 커널로 이어지는 핸드오프가 런타임 대부분을 차지한다.\n- 발열원으로 유력한 설명(가설): 짧은 CPU 버스트·폴링 대기·두 핫스팟 사이의 열 사이클. 구간별 측정으로 입증되지 않았다.\n\n## 설계 — the tunnel\n\n- OS 커널은 그대로 둔다. 그 옆에 분석 전용 고속 채널을 따로 세운다.\n- 기반층(thin base layer): scheduling, streaming I/O, 고정 난수 정책, 정밀도 정책, gate, provenance, thermal guard.\n- 도메인 커널(alignment, ODE integration, peptide scoring)은 채널에 등록한다. 규칙: 사용하는 기반 버전 선언, 기반 수정 금지, 채널 우회 금지, 같은 연산 패턴은 같은 커널을 공유하고 새 커널은 새 패턴에만 쓴다.\n- thermal guard는 상한 직전에서 일시정지·복귀한다. 목표는 최대 속도가 아니라 지속 가능한 속도다.\n\n## 측정값 — 자사 노트북, 공개/대조 워크로드\n\n| 항목 | 측정값 |\n|---|---|\n| ODE 커널 (GPU vs CPU 경로) | 2.04× |\n| 배치 처리량 | 5.41 → 297.6 trajectory-beats/s (약 55×) — 같은 수학, 투입 방식만 배치로 변경 |\n| Thermal guard | 전체 실행 완주, 피크 92.5°C (비가드 실행은 셧다운) |\n| 정렬 대조군 | 199,980 / 200,000 reads 매핑 |\n\n## 한계\n\n- 발열원 설명은 가설이다. 구간별 측정 전.\n- 자사 워크로드·자사 기기에서의 로컬 측정이다. 전이 가능한 주장은 해법의 구조이지 정확한 배수가 아니다.\n\n## 결론\n\n최적화 전에 터널을 먼저 지어라. 강한 노트북과 Linux는 그 자체로 분석 기기가 아니다. 트래픽을 소유하는 얇고, 엄격하고, 우회 불가능한 층이 있어야 비로소 분석 기기가 된다.",
  "worker": "# 장비 탓이 아니었습니다 — GPU 11.03%로 놀던 노트북이 55× 빨라진 이유\n\n## 결론 3줄\n\n1. Ryzen AI Max+ Pro 395에 GPU 메모리 112 GB가 붙은 노트북도, RNA-seq 정렬에서는 GPU가 평균 11.03%만 돌았습니다. 기계가 약한 게 아니라 일이 잘못된 순서로 들어오고 있었습니다.\n2. 짧은 GPU 작업과 CPU 작업이 번갈아 멈추는 대신, 일을 배치로 몰아 넣는 전용 통로를 깔았더니 배치 처리량이 5.41 → 297.6 trajectory-beats/s(약 55×)가 됐고, ODE 커널은 2.04× 빨라졌습니다.\n3. 열 가드를 켠 실행은 92.5°C 피크로 완주했고(가드 없으면 셧다운), 정렬 대조군은 200,000 reads 중 199,980 reads가 매핑됐습니다. 빨라진 대가로 데이터를 버린 게 아닙니다.\n\n## 지금 할 일\n\n- [ ] 지금 돌리는 작업이 '짧은 GPU → CPU → 대기'를 반복하는지 먼저 보세요. 그렇다면 병목은 GPU가 아니라 스케줄입니다.\n- [ ] 작업을 한 번에 크게 배치로 던지고, 온도 상한에서 잠깐 멈췄다 이어서 돌리는 가드를 별도 계층에 두세요.\n- [ ] “GPU를 더 큰 걸 사면 된다”는 결론은 보류하세요. 같은 수학을 어떻게 넣느냐가 55×를 만든 쪽입니다.\n\n> 주의: '번갈아 도는 구조가 발열의 원인'은 아직 가설이고 구간별 측정 전입니다. 수치도 자사 워크로드·자사 기기에서의 로컬 측정이라, 가져갈 것은 구조이지 배수가 아닙니다.",
  "friendly": "# 여덟 차선 도로를 뚫어 놓고 한 차선만 썼다면 — “터널을 먼저 지어라”\n\n노트북으로 큰 계산을 돌리다 보면, 좋은 장비를 샀는데도 결과가 안 나와서 허탈할 때가 있죠. 12월 28일 AIorSI가 올린 특집 칼럼에 딱 그런 이야기가 나옵니다.\n\nRyzen AI Max+ Pro 395에 GPU가 쓸 수 있는 메모리만 112 GB가 붙은 노트북으로, RNA-seq 정렬이라는 무거운 계산을 돌렸대요. 그런데 GPU는 평균 11.03%만 일하고 있었습니다. 거의 열 번에 아홉 번꼴로 놀고 있었던 셈이죠.\n\n처음엔 장비가 약한 줄 알았습니다. 그런데 칼럼은 이렇게 말합니다. “기계가 약한 게 아니라, 일이 잘못된 모양으로 도착하고 있었다.” 비유하자면 고속도로 여덟 차선을 뚫어 놓고, 차를 한 차선으로만 조금씩 내보내고 있었던 거예요. 짧은 GPU 작업을 한 번 돌리고, CPU가 잠깐 일하고, 서로 끝나기를 기다렸다가, 다시 짧은 작업. 이 핸드오프가 수천 번 반복되는 게 사실상 전부였다고 합니다.\n\n그래서 이번 주에 한 일은 “GPU를 더 세게”가 아니라, 계산이 지나갈 전용 통로를 먼저 만든 것이었어요. 길 위의 도로(OS)는 그대로 두고, 그 옆에 분석 전용 터널을 하나 뚫는 겁니다. 그 안에서는 일을 한 번에 크게 실어 보내고(배치), 너무 뜨거워지면 잠깐 멈췄다가 다시 출발합니다(열 가드). 계산의 정밀도와 이력도 한 곳에서 관리하죠. 정렬, ODE 적분, 펩타이드 점수 같은 실제 계산 모듈은 이 통로에 플러그처럼 꽂아요.\n\n결과는 어땠을까요. ODE 커널은 CPU 경로보다 2.04× 빨라졌고, 한 번에 실어 보내는 양은 5.41 → 297.6 trajectory-beats/s, 대략 55×가 됐습니다. 같은 수학을 조금씩 마시게 했는지, 한 번에 들이붓게 했는지의 차이예요. 열 가드를 켜고 돌린 실행은 92.5°C를 정상 최고점으로 삼아 끝까지 완주했습니다. 가드 없이 돌리던 때는 컴퓨터가 꺼져 버렸다고 하니, 지치지 않고 끝까지 가는 쪽이 결국 더 빠른 셈이죠. 정렬 대조군에서는 200,000개 리드 가운데 199,980개가 제자리에 매핑됐습니다. 빨라진 대가로 데이터를 버린 게 아니라는 뜻이에요.\n\n물론 칼럼은 과장하지 않습니다. “짧은 작업이 번갈아 도는 게 열의 원인”이라는 설명은 아직 가설이고, 구간별 측정은 남아 있다고 적어 두었어요. 게다가 여기 나온 숫자는 자사 워크로드를 자사 기기에서 돌린 로컬 측정이라, 다른 곳에서도 그대로 55×가 나온다고 말하지 않습니다. 가져갈 수 있는 건 정확한 배수가 아니라 해법의 구조예요.\n\n그래서 칼럼 제목이 “Build the Tunnel First — 터널을 먼저 지어라”입니다. 좋은 노트북에 Linux를 깔았다고 저절로 분석 기계가 되지는 않아요. 길을 지어 놓고, 배치로 몰아 보내고, 열을 관리하고, 우회할 수 없게 만드는 얇은 규칙 한 겹이 있어야 계산이 끝까지 갑니다."
};

  /* ---------- Fact-Lock core — reused from the render prototype ---------- */
  /* Fact-Lock core — fact.json의 숫자·단위·조건·불확실성 태그가 렌더링 문장에 1:1로 살아 있는지 검사한다. */
  (function (global) {
    'use strict';
  
    var RX_ESC = /[.*+?^${}()|[\]\\]/g;
  
    function escRx(s) { return String(s).replace(RX_ESC, '\\$&'); }
  
    /* 비교용 정규화: 소문자, 공백·하이픈 제거, ×/℃ 통일 */
    function normPlain(s) {
      return String(s).toLowerCase()
        .replace(/[×✕✖]/g, 'x')
        .replace(/℃/g, '°c')
        .replace(/[–—~〜]/g, '-')
        .replace(/[\s\-_]/g, '');
    }
  
    /* fact.json 토큰 하나 → 관대한 정규식 (공백 유연, ×↔x, °C↔℃) */
    function tokenRegex(alt) {
      var rx = escRx(alt).split(/\s+/).join('\\s*');
      rx = rx.replace(/×/g, '[×xX]');
      rx = rx.replace(/°C/g, '\u0001').replace(/℃/g, '\u0001').replace(/°/g, '\u0001');
      rx = rx.replace(/\u0001/g, '\\s?[°℃]C?');
      if (/^\d/.test(alt)) rx = '(?<![\\d.,])' + rx + '(?![\\d])';
      return rx;
    }
  
    /* 렌더링 문장 안에서 fact.json 토큰이 실제로 발견된 위치들 */
    function findFactSpans(text, fact) {
      var spans = [];
      var claims = (fact && fact.claims) || [];
      for (var i = 0; i < claims.length; i++) {
        var c = claims[i];
        var nums = c.numbers || [];
        for (var j = 0; j < nums.length; j++) {
          var n = nums[j];
          var alts = [n.token].concat(n.aliases || []);
          for (var k = 0; k < alts.length; k++) {
            var re = new RegExp(tokenRegex(alts[k]), 'gi');
            var m;
            while ((m = re.exec(text))) {
              if (m[0].length === 0) { re.lastIndex++; continue; }
              spans.push({ start: m.index, end: m.index + m[0].length, claim: c.id, token: n.token });
            }
          }
        }
      }
      spans.sort(function (a, b) { return a.start - b.start || (b.end - b.start) - (a.end - a.start); });
      var out = [];
      for (var s = 0; s < spans.length; s++) {
        var hit = false;
        for (var o = 0; o < out.length; o++) {
          if (spans[s].start < out[o].end && spans[s].end > out[o].start) { hit = true; break; }
        }
        if (!hit) out.push(spans[s]);
      }
      out.sort(function (a, b) { return a.start - b.start; });
      return out;
    }
  
    /* 팩트 잠금에 없는(미출처) 숫자 찾기 */
    function findUnregistered(text, spans, fact) {
      var allowed = {};
      var claims = (fact && fact.claims) || [];
      for (var i = 0; i < claims.length; i++) {
        var nums = claims[i].numbers || [];
        for (var j = 0; j < nums.length; j++) {
          var v = nums[j].value;
          if (v !== null && v !== undefined) allowed[String(v)] = 1;
        }
      }
      var wl = (fact && fact.fact_layer && fact.fact_layer.whitelist_numbers) || [];
      for (var w = 0; w < wl.length; w++) allowed[String(wl[w])] = 1;
  
      var out = [];
      var seen = {};
      var patterns = [
        /\d[\d,]*\.\d+/g,
        /\d[\d,]*\s?(?:%|×|배|℃|°C|GB|TB|MB|ms|reads|리드|개|건|번|명|초)/gi
      ];
      for (var p = 0; p < patterns.length; p++) {
        var re = patterns[p];
        var m;
        while ((m = re.exec(text))) {
          var start = m.index, end = m.index + m[0].length;
          var inside = false;
          for (var s = 0; s < spans.length; s++) {
            if (start >= spans[s].start && start < spans[s].end) { inside = true; break; }
          }
          if (inside) continue;
          var rawNum = (m[0].match(/^\d[\d,]*(?:\.\d+)?/) || [''])[0].replace(/,/g, '');
          if (allowed[rawNum]) continue;
          var key = start + '|' + m[0];
          if (seen[key]) continue;
          seen[key] = 1;
          out.push({ text: m[0].trim(), start: start, end: end, value: rawNum });
        }
      }
      return out;
    }
  
    /* 현재 카트리지의 금지어(AI 티) 스캔 */
    function findBanned(text, cart) {
      var out = [];
      var low = text.toLowerCase();
      var banned = (cart && cart.rules && cart.rules.banned) || [];
      for (var i = 0; i < banned.length; i++) {
        var w = banned[i];
        if (!w) continue;
        var lw = w.toLowerCase();
        var idx = low.indexOf(lw);
        while (idx !== -1) {
          out.push({ word: w, start: idx, end: idx + w.length });
          idx = low.indexOf(lw, idx + lw.length);
        }
      }
      return out;
    }
  
    function analyze(text, cart, fact) {
      text = String(text || '');
      var spans = findFactSpans(text, fact);
      var np = normPlain(text);
  
      var claims = [];
      var numericTotal = 0, numericPassed = 0;
      var tokenTotal = 0, tokenPassed = 0;
      var condTotal = 0, condPassed = 0;
      var uncTotal = 0, uncPassed = 0;
      var uncClaimsTotal = 0, uncClaimsPassed = 0;
  
      var all = (fact && fact.claims) || [];
      for (var i = 0; i < all.length; i++) {
        var c = all[i];
        if (!c.lock) continue;
        var missingTokens = [];
        var missingGroups = [];
        var nums = c.numbers || [];
        for (var j = 0; j < nums.length; j++) {
          tokenTotal += 1;
          var found = false;
          for (var s = 0; s < spans.length; s++) {
            if (spans[s].claim === c.id && spans[s].token === nums[j].token) { found = true; break; }
          }
          if (found) tokenPassed += 1; else missingTokens.push(nums[j].token);
        }
        var kws = c.keywords || [];
        for (var g = 0; g < kws.length; g++) {
          var grp = kws[g];
          var isUnc = (grp.kind === 'uncertainty' || grp.kind === 'scope' || grp.kind === 'topic');
          if (isUnc) uncTotal += 1; else condTotal += 1;
          var any = grp.any || [];
          var ok = false;
          for (var a = 0; a < any.length; a++) {
            if (np.indexOf(normPlain(any[a])) !== -1) { ok = true; break; }
          }
          if (ok) { if (isUnc) uncPassed += 1; else condPassed += 1; }
          else missingGroups.push(grp.label || (any[0] || '?'));
        }
        var passed = missingTokens.length === 0 && missingGroups.length === 0;
        if (c.lock === 'numeric') { numericTotal += 1; if (passed) numericPassed += 1; }
        else { uncClaimsTotal += 1; if (passed) uncClaimsPassed += 1; }
        claims.push({ id: c.id, claim: c, passed: passed, missingTokens: missingTokens, missingGroups: missingGroups });
      }
  
      var unregistered = findUnregistered(text, spans, fact);
      var banned = findBanned(text, cart);
  
      var factOk = numericPassed === numericTotal && tokenPassed === tokenTotal &&
                   condPassed === condTotal && uncPassed === uncTotal && unregistered.length === 0;
      var styleOk = banned.length === 0;
      var status = factOk ? (styleOk ? 'ok' : 'warn') : 'bad';
  
      return {
        spans: spans,
        claims: claims,
        numericTotal: numericTotal, numericPassed: numericPassed,
        tokenTotal: tokenTotal, tokenPassed: tokenPassed,
        condTotal: condTotal, condPassed: condPassed,
        uncTotal: uncTotal, uncPassed: uncPassed,
        uncClaimsTotal: uncClaimsTotal, uncClaimsPassed: uncClaimsPassed,
        unregistered: unregistered,
        banned: banned,
        factOk: factOk,
        styleOk: styleOk,
        status: status,
        missingClaimCount: numericTotal - numericPassed,
        missingTokenCount: tokenTotal - tokenPassed
      };
    }
  
    var api = {
      normPlain: normPlain,
      tokenRegex: tokenRegex,
      findFactSpans: findFactSpans,
      findUnregistered: findUnregistered,
      findBanned: findBanned,
      analyze: analyze
    };
    global.FactLock = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
  })(global);

  /* ===================================================================
     Reading-lens bar — Special Column (Issue #40) only.
     The bar is hidden for every other post; nothing below touches the
     post HTML unless the opened issue is the Special Column.
     =================================================================== */

  var FL = global.FactLock;

  var COLUMN_NUMBER = 40;
  var COLUMN_TITLE_PREFIX = 'Special Column · Dec 28, 2026 — Build the Tunnel First';
  var LENS_IDS = ['researcher', 'worker', 'friendly'];

  var bar = document.getElementById('column-lens');
  var badge = document.getElementById('column-lens-badge');
  var tabs = bar ? Array.prototype.slice.call(bar.querySelectorAll('.column-lens-tab')) : [];

  var state = {
    lens: 'original',
    body: null,
    originalHtml: ''
  };

  function escapeHtml(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Inline Markdown on already-escaped text. */
  function inline(text) {
    var out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    return out;
  }

  function splitRow(line) {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|')
      .map(function (cell) { return cell.trim(); });
  }

  function isTableRule(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line);
  }

  function isBlockStart(line, next) {
    var t = line.trim();
    if (!t) return true;
    if (/^#{1,6}\s/.test(t)) return true;
    if (/^[-*+]\s+/.test(t)) return true;
    if (/^\d+[.)]\s+/.test(t)) return true;
    if (t.charAt(0) === '>') return true;
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(t)) return true;
    if (t.charAt(0) === '|' && next && isTableRule(next)) return true;
    return false;
  }

  /* A small, fully-escaping Markdown renderer for the lens manuscripts:
     headings, paragraphs, lists (incl. checklists), blockquotes, tables. */
  function renderLensMarkdown(source) {
    var lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
    var out = [];
    var i = 0;
    var n = lines.length;

    while (i < n) {
      var trimmed = lines[i].trim();
      if (!trimmed) { i++; continue; }

      var heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (heading) {
        var tag = heading[1].length <= 2 ? 'h3' : 'h4';
        out.push('<' + tag + '>' + inline(heading[2].replace(/\s+#+\s*$/, '')) + '</' + tag + '>');
        i++;
        continue;
      }

      if (trimmed.charAt(0) === '|' && i + 1 < n && isTableRule(lines[i + 1])) {
        var head = splitRow(trimmed);
        var rows = [];
        i += 2;
        while (i < n && lines[i].trim().charAt(0) === '|') {
          rows.push(splitRow(lines[i]));
          i++;
        }
        var html = '<div class="column-lens-tablewrap"><table class="column-lens-table"><thead><tr>';
        head.forEach(function (cell) { html += '<th>' + inline(cell) + '</th>'; });
        html += '</tr></thead><tbody>';
        rows.forEach(function (row) {
          html += '<tr>';
          row.forEach(function (cell) { html += '<td>' + inline(cell) + '</td>'; });
          html += '</tr>';
        });
        html += '</tbody></table></div>';
        out.push(html);
        continue;
      }

      if (trimmed.charAt(0) === '>') {
        var quote = [];
        while (i < n && lines[i].trim().charAt(0) === '>') {
          quote.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        out.push('<blockquote><p>' + inline(quote.join(' ')) + '</p></blockquote>');
        continue;
      }

      if (/^[-*+]\s+/.test(trimmed)) {
        var items = [];
        while (i < n && /^\s*[-*+]\s+/.test(lines[i])) {
          items.push(lines[i].trim().replace(/^\s*[-*+]\s+/, ''));
          i++;
        }
        out.push('<ul>' + items.map(function (item) {
          var task = item.match(/^\[( |x|X)\]\s*(.*)$/);
          if (task) {
            var done = task[1].toLowerCase() === 'x';
            return '<li class="column-lens-task"><span class="column-lens-check' +
              (done ? ' is-done' : '') + '" aria-hidden="true">' + (done ? '✓' : '') +
              '</span><span>' + inline(task[2]) + '</span></li>';
          }
          return '<li>' + inline(item) + '</li>';
        }).join('') + '</ul>');
        continue;
      }

      if (/^\d+[.)]\s+/.test(trimmed)) {
        var ordered = [];
        while (i < n && /^\s*\d+[.)]\s+/.test(lines[i])) {
          ordered.push(lines[i].trim().replace(/^\s*\d+[.)]\s+/, ''));
          i++;
        }
        out.push('<ol>' + ordered.map(function (item) {
          return '<li>' + inline(item) + '</li>';
        }).join('') + '</ol>');
        continue;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        out.push('<hr>');
        i++;
        continue;
      }

      var para = [];
      while (i < n && !isBlockStart(lines[i], i + 1 < n ? lines[i + 1] : '')) {
        para.push(lines[i].trim());
        i++;
      }
      if (para.length) out.push('<p>' + inline(para.join(' ')) + '</p>');
      else i++;
    }

    return out.join('\n');
  }

  function lockedClaimCount() {
    var total = 0;
    (FACT.claims || []).forEach(function (c) { if (c.lock === 'numeric') total += 1; });
    return total;
  }

  function setBadge(kind, text, detail) {
    if (!badge) return;
    badge.hidden = false;
    badge.className = 'column-lens-badge is-' + kind;
    badge.textContent = text;
    if (detail) {
      badge.title = detail;
      badge.setAttribute('aria-label', text + ' — ' + detail);
    } else {
      badge.removeAttribute('title');
      badge.removeAttribute('aria-label');
    }
  }

  function badgeDetail(a) {
    var parts = [
      '팩트 ' + a.numericPassed + '/' + a.numericTotal + ' 일치',
      '숫자·단위 ' + a.tokenPassed + '/' + a.tokenTotal,
      '조건 ' + a.condPassed + '/' + a.condTotal,
      '불확실성 ' + a.uncPassed + '/' + a.uncTotal
    ];
    if (a.unregistered.length) parts.push('미출처 숫자 ' + a.unregistered.length);
    if (a.banned.length) parts.push('금지어 ' + a.banned.length);
    return parts.join(' · ');
  }

  function cartridgeById(id) {
    for (var i = 0; i < CARTRIDGES.length; i++) {
      if (CARTRIDGES[i].id === id) return CARTRIDGES[i];
    }
    return null;
  }

  function analyzeLens(id) {
    if (LENS_IDS.indexOf(id) === -1) return null;
    return FL.analyze(RENDERINGS[id] || '', cartridgeById(id), FACT);
  }

  function applyLens(id) {
    if (!state.body) return;
    if (LENS_IDS.indexOf(id) === -1) id = 'original';
    state.lens = id;

    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-lens') === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (id === 'original') {
      state.body.innerHTML = state.originalHtml;
      var locked = lockedClaimCount();
      setBadge('base', 'Fact-Lock ' + locked + '/' + locked,
        '원문에서 잠근 숫자 팩트 ' + locked + '건 · 렌즈를 고르면 렌더링 원고를 이 팩트와 자동 대조합니다');
    } else {
      var text = RENDERINGS[id] || '';
      state.body.innerHTML = renderLensMarkdown(text);
      var a = analyzeLens(id);
      var label = 'Fact-Lock ' + a.numericPassed + '/' + a.numericTotal;
      if (a.status === 'ok') setBadge('ok', label, '통과 — ' + badgeDetail(a));
      else if (a.status === 'warn') setBadge('warn', label + ' ⚠', badgeDetail(a));
      else setBadge('bad', label, badgeDetail(a));
    }

    state.body.scrollTop = 0;
  }

  function open(post, bodyEl, originalHtml) {
    if (!bar || !badge) return;
    var isColumn = !!post && post.number === COLUMN_NUMBER &&
      String(post.title || '').trim().indexOf(COLUMN_TITLE_PREFIX) === 0;
    if (!isColumn) {
      close();
      return;
    }
    state.body = bodyEl;
    state.originalHtml = originalHtml;
    bar.hidden = false;
    applyLens('original');
  }

  function close() {
    state.body = null;
    state.originalHtml = '';
    state.lens = 'original';
    if (bar) bar.hidden = true;
  }

  if (bar) {
    bar.addEventListener('click', function (event) {
      var tab = event.target.closest ? event.target.closest('.column-lens-tab') : null;
      if (!tab || !bar.contains(tab)) return;
      applyLens(tab.getAttribute('data-lens'));
    });
  }

  global.ColumnLens = {
    open: open,
    close: close,
    applyLens: applyLens,
    analyzeLens: analyzeLens,
    renderLensMarkdown: renderLensMarkdown
  };

})(window);
