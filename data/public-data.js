window.SECOND_BRAIN_PORTFOLIO_DATA = Object.freeze({
  "publicIndex": {
    "generatedAt": "2026-12-10T09:04:30.171Z",
    "policy": {
      "publicOnly": true,
      "source": "08_public/portfolio/allowlist.json",
      "allowedRoot": "08_public"
    },
    "stats": {
      "publicSearchItemCount": 43,
      "publicGraphNodeCount": 43,
      "publicGraphEdgeCount": 176,
      "excludedPrivateCount": 0
    },
    "items": [
      {
        "id": "second-brain-search",
        "title": "Second Brain Search 구조",
        "type": "tool",
        "domains": [
          "second-brain",
          "llm"
        ],
        "summary": "공개 승인된 지식 노드만 검색 대상으로 삼고, 결과에서 관련 노드와 업무 맥락을 함께 탐색하게 만드는 포트폴리오 구조다.",
        "tags": [
          "search",
          "knowledge-graph",
          "portfolio",
          "public-index"
        ],
        "relatedNodes": [
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "supports"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/second-brain-search.md",
        "lastUpdated": "2026-06-08",
        "body": "Second Brain Search 구조는 내부 자료 전체를 검색하게 만드는 기능이 아니다.\n\n이 MVP에서는 공개 승인된 노드만 별도 allowlist로 골라 검색 인덱스를 만들고, 사용자가 검색 결과에서 관련 노드로 이동할 수 있게 한다.\n\n검색 기능 자체가 공개와 비공개를 분리해 다루는 역량을 보여주는 증거가 된다.",
        "searchText": "second brain search 구조 tool second-brain llm 공개 승인된 지식 노드만 검색 대상으로 삼고, 결과에서 관련 노드와 업무 맥락을 함께 탐색하게 만드는 포트폴리오 구조다. search knowledge-graph portfolio public-index 공개/비공개 지식 분리 도메인 시나리오 매핑 고객 요구사항 분석 second brain search 구조는 내부 자료 전체를 검색하게 만드는 기능이 아니다.\n\n이 mvp에서는 공개 승인된 노드만 별도 allowlist로 골라 검색 인덱스를 만들고, 사용자가 검색 결과에서 관련 노드로 이동할 수 있게 한다.\n\n검색 기능 자체가 공개와 비공개를 분리해 다루는 역량을 보여주는 증거가 된다."
      },
      {
        "id": "public-private-knowledge-boundary",
        "title": "공개/비공개 지식 분리",
        "type": "workflow",
        "domains": [
          "second-brain",
          "llm"
        ],
        "summary": "개인 허브의 원본 지식과 포트폴리오 공개 레이어를 분리해, 검색 인덱스와 그래프에 공개 승인 자료만 포함시키는 운영 원칙이다.",
        "tags": [
          "privacy",
          "public-layer",
          "second-brain",
          "validation"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/public-private-knowledge-boundary.md",
        "lastUpdated": "2026-06-08",
        "body": "Second Brain은 개인 작업 허브이므로 모든 내부 지식이 공개 대상이 될 수 없다.\n\n공개 포트폴리오는 검토된 요약과 구조만 사용하고, 원본 업무자료나 민감한 세부 사항은 검색 인덱스와 그래프 데이터에 포함하지 않는다.\n\n이 노드는 공개 가능한 지식과 비공개 지식의 경계를 포트폴리오 기능 자체로 보여준다.",
        "searchText": "공개/비공개 지식 분리 workflow second-brain llm 개인 허브의 원본 지식과 포트폴리오 공개 레이어를 분리해, 검색 인덱스와 그래프에 공개 승인 자료만 포함시키는 운영 원칙이다. privacy public-layer second-brain validation second brain search 구조 도메인 시나리오 매핑 ai agent 품질 평가 관점 second brain은 개인 작업 허브이므로 모든 내부 지식이 공개 대상이 될 수 없다.\n\n공개 포트폴리오는 검토된 요약과 구조만 사용하고, 원본 업무자료나 민감한 세부 사항은 검색 인덱스와 그래프 데이터에 포함하지 않는다.\n\n이 노드는 공개 가능한 지식과 비공개 지식의 경계를 포트폴리오 기능 자체로 보여준다."
      },
      {
        "id": "customer-requirements-analysis",
        "title": "고객 요구사항 분석",
        "type": "skill",
        "domains": [
          "ai-agent",
          "llm"
        ],
        "summary": "고객사의 업무 표현을 입력, 판단 기준, 예외 조건, 출력 형식으로 분해해 AI 대화 구조로 전환하는 역량이다.",
        "tags": [
          "requirements",
          "scenario-design",
          "prompting",
          "workflow"
        ],
        "relatedNodes": [
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "supports"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "applies-to"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/customer-requirements-analysis.md",
        "lastUpdated": "2026-06-08",
        "body": "고객 요구사항 분석은 요청 문장을 그대로 프롬프트로 옮기는 일이 아니다.\n\n업무 담당자가 실제로 확인하는 기준, 필요한 입력값, 금지해야 할 답변, 실패했을 때의 대체 흐름을 분리해야 한다.\n\n이 노드는 현업 요구사항을 AI Agent 대화 구조와 Prompt Library 설계로 옮기는 중심 역량을 나타낸다.",
        "searchText": "고객 요구사항 분석 skill ai-agent llm 고객사의 업무 표현을 입력, 판단 기준, 예외 조건, 출력 형식으로 분해해 ai 대화 구조로 전환하는 역량이다. requirements scenario-design prompting workflow tool calling 요구사항 정의 도메인 시나리오 매핑 보험 상품 설명 ai 시나리오 고객 요구사항 분석은 요청 문장을 그대로 프롬프트로 옮기는 일이 아니다.\n\n업무 담당자가 실제로 확인하는 기준, 필요한 입력값, 금지해야 할 답변, 실패했을 때의 대체 흐름을 분리해야 한다.\n\n이 노드는 현업 요구사항을 ai agent 대화 구조와 prompt library 설계로 옮기는 중심 역량을 나타낸다."
      },
      {
        "id": "tool-calling-requirements",
        "title": "Tool Calling 요구사항 정의",
        "type": "skill",
        "domains": [
          "llm",
          "ai-agent"
        ],
        "summary": "도구 호출이 필요한 업무를 입력값, 응답값, 예외 조건, 실패 시 대체 응답으로 분해하는 설계 역량이다.",
        "tags": [
          "tool-calling",
          "requirements",
          "exceptions",
          "llm"
        ],
        "relatedNodes": [
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "extends"
          },
          {
            "id": "prompt-library-ecommerce-detail-pages",
            "title": "이커머스 상세페이지 Prompt Library",
            "type": "supports"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "requires"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/tool-calling-requirements.md",
        "lastUpdated": "2026-06-08",
        "body": "Tool Calling은 도구를 많이 연결하는 일이 아니라, 언제 어떤 값을 확인해야 하는지 명확히 정의하는 일이다.\n\n입력값, 응답값, 예외 조건, 실패 시 사용자에게 되묻는 방식이 정리되어야 AI Agent이 실제 업무 도구처럼 작동할 수 있다.",
        "searchText": "tool calling 요구사항 정의 skill llm ai-agent 도구 호출이 필요한 업무를 입력값, 응답값, 예외 조건, 실패 시 대체 응답으로 분해하는 설계 역량이다. tool-calling requirements exceptions llm 고객 요구사항 분석 이커머스 상세페이지 prompt library 보험 상품 설명 ai 시나리오 ai agent 품질 평가 관점 tool calling은 도구를 많이 연결하는 일이 아니라, 언제 어떤 값을 확인해야 하는지 명확히 정의하는 일이다.\n\n입력값, 응답값, 예외 조건, 실패 시 사용자에게 되묻는 방식이 정리되어야 ai agent이 실제 업무 도구처럼 작동할 수 있다."
      },
      {
        "id": "prompt-library-ecommerce-detail-pages",
        "title": "이커머스 상세페이지 Prompt Library",
        "type": "prompt",
        "domains": [
          "ecommerce",
          "llm"
        ],
        "summary": "상품 설명 자동화를 단발 프롬프트가 아니라 목적, 입력값, 금지 표현, 검수 기준이 있는 Prompt Library로 관리하는 방식이다.",
        "tags": [
          "prompt-library",
          "ecommerce",
          "product-description",
          "workflow"
        ],
        "relatedNodes": [
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "supports"
          },
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/prompt-library-ecommerce-detail-pages.md",
        "lastUpdated": "2026-06-08",
        "body": "이커머스 상세페이지 자동화는 한 번 잘 쓴 문구보다 재사용 가능한 생성 기준이 중요하다.\n\nPrompt Library는 입력 자료의 신뢰도, 표현 제한, 상품군별 강조점, 검수 항목을 분리해 관리하는 방식이다.\n\n이 노드는 실제 거래 세부 자료 없이 공개 가능한 구조만 설명한다.",
        "searchText": "이커머스 상세페이지 prompt library prompt ecommerce llm 상품 설명 자동화를 단발 프롬프트가 아니라 목적, 입력값, 금지 표현, 검수 기준이 있는 prompt library로 관리하는 방식이다. prompt-library ecommerce product-description workflow 고객 요구사항 분석 tool calling 요구사항 정의 도메인 시나리오 매핑 이커머스 상세페이지 자동화는 한 번 잘 쓴 문구보다 재사용 가능한 생성 기준이 중요하다.\n\nprompt library는 입력 자료의 신뢰도, 표현 제한, 상품군별 강조점, 검수 항목을 분리해 관리하는 방식이다.\n\n이 노드는 실제 거래 세부 자료 없이 공개 가능한 구조만 설명한다."
      },
      {
        "id": "insurance-product-ai-scenario",
        "title": "보험 상품 설명 AI 시나리오",
        "type": "scenario",
        "domains": [
          "insurance",
          "ai-agent"
        ],
        "summary": "금융 도메인의 복잡한 설명 요구를 사용자의 이해 수준, 확인 조건, 금지 표현, 다음 질문 흐름으로 나누는 시나리오다.",
        "tags": [
          "insurance",
          "scenario",
          "conversation",
          "domain"
        ],
        "relatedNodes": [
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "derived-from"
          },
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-product-ai-scenario.md",
        "lastUpdated": "2026-06-08",
        "body": "보험 상품 설명은 사용자의 질문에 즉흥적으로 답하는 것보다, 조건 확인과 표현 제한을 먼저 설계해야 안정적이다.\n\n이 노드는 금융 도메인의 설명형 대화를 공개 가능한 수준으로 추상화한 사례다.\n\n세부 상품 조건이나 민감한 개인 자료는 포함하지 않는다.",
        "searchText": "보험 상품 설명 ai 시나리오 scenario insurance ai-agent 금융 도메인의 복잡한 설명 요구를 사용자의 이해 수준, 확인 조건, 금지 표현, 다음 질문 흐름으로 나누는 시나리오다. insurance scenario conversation domain 고객 요구사항 분석 tool calling 요구사항 정의 도메인 시나리오 매핑 보험 상품 설명은 사용자의 질문에 즉흥적으로 답하는 것보다, 조건 확인과 표현 제한을 먼저 설계해야 안정적이다.\n\n이 노드는 금융 도메인의 설명형 대화를 공개 가능한 수준으로 추상화한 사례다.\n\n세부 상품 조건이나 민감한 개인 자료는 포함하지 않는다."
      },
      {
        "id": "branch-onboarding-workflow",
        "title": "지점 온보딩 Workflow",
        "type": "workflow",
        "domains": [
          "education",
          "insurance",
          "ai-agent"
        ],
        "summary": "새로운 사용자가 업무 기준, 학습 순서, 반복 확인 항목을 빠르게 이해하도록 돕는 온보딩 흐름을 공개 가능한 수준으로 추상화한 노드다.",
        "tags": [
          "onboarding",
          "workflow",
          "education",
          "operations"
        ],
        "relatedNodes": [
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "applies-to"
          },
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "supports"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/branch-onboarding-workflow.md",
        "lastUpdated": "2026-06-08",
        "body": "온보딩은 자료를 많이 보여주는 일이 아니라, 처음 업무를 맡은 사람이 무엇을 먼저 판단해야 하는지 정렬하는 일에 가깝다.\n\n이 노드는 지점 운영과 교육 업무에서 반복되는 기준 확인, 역할 이해, 다음 행동 안내를 AI Workflow로 바꾸는 방향을 설명한다.\n\n세부 개인 정보나 내부 운영 수치는 포함하지 않는다.",
        "searchText": "지점 온보딩 workflow workflow education insurance ai-agent 새로운 사용자가 업무 기준, 학습 순서, 반복 확인 항목을 빠르게 이해하도록 돕는 온보딩 흐름을 공개 가능한 수준으로 추상화한 노드다. onboarding workflow education operations 고객 요구사항 분석 교육 성과 분석 dashboard 도메인 시나리오 매핑 온보딩은 자료를 많이 보여주는 일이 아니라, 처음 업무를 맡은 사람이 무엇을 먼저 판단해야 하는지 정렬하는 일에 가깝다.\n\n이 노드는 지점 운영과 교육 업무에서 반복되는 기준 확인, 역할 이해, 다음 행동 안내를 ai workflow로 바꾸는 방향을 설명한다.\n\n세부 개인 정보나 내부 운영 수치는 포함하지 않는다."
      },
      {
        "id": "education-performance-dashboard",
        "title": "교육 성과 분석 Dashboard",
        "type": "case",
        "domains": [
          "education",
          "insurance",
          "ai-agent"
        ],
        "summary": "교육 운영에서 확인해야 하는 상태와 다음 행동을 대시보드형 판단 흐름으로 정리하는 공개 가능한 사례 노드다.",
        "tags": [
          "dashboard",
          "education",
          "evaluation",
          "operations"
        ],
        "relatedNodes": [
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "improves"
          },
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "supports"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-performance-dashboard.md",
        "lastUpdated": "2026-06-08",
        "body": "교육 성과 분석은 숫자를 보여주는 것만으로 끝나지 않는다.\n\n실제 운영에서는 어떤 상태를 먼저 봐야 하는지, 어떤 사람에게 어떤 안내가 필요한지, 반복되는 질문을 어떻게 줄일지까지 함께 설계해야 한다.\n\n이 노드는 상세 내부 데이터 없이 대시보드형 업무 흐름을 AI Workflow 관점으로 설명한다.",
        "searchText": "교육 성과 분석 dashboard case education insurance ai-agent 교육 운영에서 확인해야 하는 상태와 다음 행동을 대시보드형 판단 흐름으로 정리하는 공개 가능한 사례 노드다. dashboard education evaluation operations ai agent 품질 평가 관점 지점 온보딩 workflow 고객 요구사항 분석 교육 성과 분석은 숫자를 보여주는 것만으로 끝나지 않는다.\n\n실제 운영에서는 어떤 상태를 먼저 봐야 하는지, 어떤 사람에게 어떤 안내가 필요한지, 반복되는 질문을 어떻게 줄일지까지 함께 설계해야 한다.\n\n이 노드는 상세 내부 데이터 없이 대시보드형 업무 흐름을 ai workflow 관점으로 설명한다."
      },
      {
        "id": "domain-scenario-mapping",
        "title": "도메인 시나리오 매핑",
        "type": "workflow",
        "domains": [
          "llm",
          "ai-agent"
        ],
        "summary": "보험, 이커머스, 교육 운영처럼 서로 다른 업무 경험을 공통 시나리오 단위로 연결하는 구조화 방식이다.",
        "tags": [
          "domain",
          "scenario",
          "knowledge-graph",
          "second-brain"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "supports"
          },
          {
            "id": "prompt-library-ecommerce-detail-pages",
            "title": "이커머스 상세페이지 Prompt Library",
            "type": "instantiates"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "instantiates"
          },
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/domain-scenario-mapping.md",
        "lastUpdated": "2026-06-08",
        "body": "도메인 시나리오 매핑은 경력의 여러 갈래를 단순 나열하지 않고, 반복되는 업무 문제와 AI 적용 단위로 다시 묶는 방식이다.\n\n이 구조에서는 보험 상담, 상품 설명, 교육 운영, 업무 대시보드가 각각 떨어진 경험이 아니라 입력, 판단, 응답, 검증이라는 공통 패턴으로 연결된다.",
        "searchText": "도메인 시나리오 매핑 workflow llm ai-agent 보험, 이커머스, 교육 운영처럼 서로 다른 업무 경험을 공통 시나리오 단위로 연결하는 구조화 방식이다. domain scenario knowledge-graph second-brain second brain search 구조 이커머스 상세페이지 prompt library 보험 상품 설명 ai 시나리오 지점 온보딩 workflow 도메인 시나리오 매핑은 경력의 여러 갈래를 단순 나열하지 않고, 반복되는 업무 문제와 ai 적용 단위로 다시 묶는 방식이다.\n\n이 구조에서는 보험 상담, 상품 설명, 교육 운영, 업무 대시보드가 각각 떨어진 경험이 아니라 입력, 판단, 응답, 검증이라는 공통 패턴으로 연결된다."
      },
      {
        "id": "ai-agent-quality-evaluation",
        "title": "AI Agent 품질 평가 관점",
        "type": "insight",
        "domains": [
          "ai-agent",
          "llm"
        ],
        "summary": "AI Agent이 실제 업무 화면에서 유용하려면 답변 품질뿐 아니라 업무 맥락 이해, 예외 대응, 다음 행동 제안까지 함께 평가해야 한다.",
        "tags": [
          "ai-agent",
          "evaluation",
          "workflow",
          "scenario"
        ],
        "relatedNodes": [
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "improves"
          },
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "requires"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "extends"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/ai-agent-quality-evaluation.md",
        "lastUpdated": "2026-06-08",
        "body": "AI Agent 품질은 한 문장의 자연스러움만으로 판단하기 어렵다.\n\n업무형 인터페이스에서는 사용자가 어떤 맥락에서 질문했는지, 어떤 입력값이 부족한지, 어떤 예외 조건을 확인해야 하는지, 다음 행동이 무엇인지가 함께 드러나야 한다.\n\n이 노드는 공개 가능한 수준에서 AI Agent 품질 평가를 업무 흐름 중심으로 바라보는 관점을 정리한다.",
        "searchText": "ai agent 품질 평가 관점 insight ai-agent llm ai agent이 실제 업무 화면에서 유용하려면 답변 품질뿐 아니라 업무 맥락 이해, 예외 대응, 다음 행동 제안까지 함께 평가해야 한다. ai-agent evaluation workflow scenario 교육 성과 분석 dashboard tool calling 요구사항 정의 도메인 시나리오 매핑 ai agent 품질은 한 문장의 자연스러움만으로 판단하기 어렵다.\n\n업무형 인터페이스에서는 사용자가 어떤 맥락에서 질문했는지, 어떤 입력값이 부족한지, 어떤 예외 조건을 확인해야 하는지, 다음 행동이 무엇인지가 함께 드러나야 한다.\n\n이 노드는 공개 가능한 수준에서 ai agent 품질 평가를 업무 흐름 중심으로 바라보는 관점을 정리한다."
      },
      {
        "id": "work-history-trial-error-log",
        "title": "시행착오 중심 작업 히스토리",
        "type": "workflow",
        "domains": [
          "second-brain",
          "llm",
          "operations"
        ],
        "summary": "작업 기록을 단순 날짜 로그가 아니라 목표, 시행착오, 개선, 결과, 재사용 가능한 원칙으로 남기는 Second Brain 기록 방식이다.",
        "tags": [
          "work-history",
          "handoff",
          "trial-error",
          "knowledge-management"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "supports"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-03",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/work-history-trial-error-log.md",
        "lastUpdated": "2026-06-09",
        "body": "좋은 작업 기록은 무엇을 했는지보다 왜 그렇게 바뀌었는지를 남긴다.\n\n이 방식은 목표, 시행착오, 개선, 결과, 재사용 가능한 원칙을 분리해 다음 작업자가 같은 문제를 다시 풀지 않게 만든다.\n\n공개 버전에는 원본 경로, 사람 정보, 운영 세부값을 넣지 않고 구조와 판단 기준만 남긴다.",
        "searchText": "시행착오 중심 작업 히스토리 workflow second-brain llm operations 작업 기록을 단순 날짜 로그가 아니라 목표, 시행착오, 개선, 결과, 재사용 가능한 원칙으로 남기는 second brain 기록 방식이다. work-history handoff trial-error knowledge-management second brain search 구조 공개/비공개 지식 분리 ai agent 품질 평가 관점 좋은 작업 기록은 무엇을 했는지보다 왜 그렇게 바뀌었는지를 남긴다.\n\n이 방식은 목표, 시행착오, 개선, 결과, 재사용 가능한 원칙을 분리해 다음 작업자가 같은 문제를 다시 풀지 않게 만든다.\n\n공개 버전에는 원본 경로, 사람 정보, 운영 세부값을 넣지 않고 구조와 판단 기준만 남긴다."
      },
      {
        "id": "operations-dashboard-next-action",
        "title": "다음 행동 중심 운영 대시보드",
        "type": "case",
        "domains": [
          "operations",
          "dashboard",
          "ai-agent"
        ],
        "summary": "업무 대시보드를 보기 좋은 요약 화면이 아니라 상태, 다음 행동, 예외 처리를 먼저 보여주는 운영 판단 도구로 바꾸는 방식이다.",
        "tags": [
          "dashboard",
          "next-action",
          "operations",
          "workflow"
        ],
        "relatedNodes": [
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "improves"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "derived-from"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-05",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/operations-dashboard-next-action.md",
        "lastUpdated": "2026-06-09",
        "body": "운영 대시보드는 전체 현황을 예쁘게 보여주는 것만으로는 부족하다.\n\n반복 업무에서는 사용자가 지금 무엇을 먼저 확인해야 하는지, 어느 상태가 밀렸는지, 어떤 예외를 처리해야 하는지가 먼저 보여야 한다.\n\n이 노드는 민감한 업무 자료 없이 대시보드 설계 원칙만 공개 가능한 형태로 정리한다.",
        "searchText": "다음 행동 중심 운영 대시보드 case operations dashboard ai-agent 업무 대시보드를 보기 좋은 요약 화면이 아니라 상태, 다음 행동, 예외 처리를 먼저 보여주는 운영 판단 도구로 바꾸는 방식이다. dashboard next-action operations workflow 교육 성과 분석 dashboard 고객 요구사항 분석 시행착오 중심 작업 히스토리 운영 대시보드는 전체 현황을 예쁘게 보여주는 것만으로는 부족하다.\n\n반복 업무에서는 사용자가 지금 무엇을 먼저 확인해야 하는지, 어느 상태가 밀렸는지, 어떤 예외를 처리해야 하는지가 먼저 보여야 한다.\n\n이 노드는 민감한 업무 자료 없이 대시보드 설계 원칙만 공개 가능한 형태로 정리한다."
      },
      {
        "id": "education-visual-onboarding",
        "title": "초보자 교육 시각화",
        "type": "case",
        "domains": [
          "education",
          "ai-agent",
          "workflow"
        ],
        "summary": "초보자 교육 자료를 긴 설명서가 아니라 짧은 상황, 대화 예시, 시각 자료, 다음 행동으로 바꾸는 설계 방식이다.",
        "tags": [
          "education",
          "onboarding",
          "visual-guide",
          "scenario"
        ],
        "relatedNodes": [
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "supports"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "instantiates"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "requires"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-03",
          "end": "2026-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-visual-onboarding.md",
        "lastUpdated": "2026-06-09",
        "body": "초보자 교육은 많은 정보를 한 번에 전달하는 방식보다 첫 행동을 쉽게 만드는 구성이 더 효과적이다.\n\n상황 이해, 짧은 대화, 핵심 포인트, 다음 행동을 분리하면 교육 자료가 읽는 문서에서 실행을 돕는 도구로 바뀐다.\n\n이 노드는 구체적인 상품 조건이나 실제 대화 내용을 포함하지 않는다.",
        "searchText": "초보자 교육 시각화 case education ai-agent workflow 초보자 교육 자료를 긴 설명서가 아니라 짧은 상황, 대화 예시, 시각 자료, 다음 행동으로 바꾸는 설계 방식이다. education onboarding visual-guide scenario 지점 온보딩 workflow 보험 상품 설명 ai 시나리오 도메인 시나리오 매핑 초보자 교육은 많은 정보를 한 번에 전달하는 방식보다 첫 행동을 쉽게 만드는 구성이 더 효과적이다.\n\n상황 이해, 짧은 대화, 핵심 포인트, 다음 행동을 분리하면 교육 자료가 읽는 문서에서 실행을 돕는 도구로 바뀐다.\n\n이 노드는 구체적인 상품 조건이나 실제 대화 내용을 포함하지 않는다."
      },
      {
        "id": "policy-freshness-check",
        "title": "날짜성 정책 자료 검증",
        "type": "workflow",
        "domains": [
          "research",
          "operations",
          "llm"
        ],
        "summary": "지원 제도, 플랫폼 정책, 요율처럼 시간이 지나면 바뀌는 자료를 저장된 답이 아니라 재검증 출발점으로 관리하는 방식이다.",
        "tags": [
          "freshness",
          "policy",
          "research",
          "verification"
        ],
        "relatedNodes": [
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "requires"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "supports"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-04",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/policy-freshness-check.md",
        "lastUpdated": "2026-06-09",
        "body": "정책, 요율, 신청 조건, 플랫폼 기준은 저장해 두었다고 해서 현재 사실이 되지 않는다.\n\nSecond Brain에서는 이런 자료를 답변 원문이 아니라 확인 날짜와 재검증 경로가 있는 출발점으로 다룬다.\n\n이 노드는 구체적인 금액, 조건, 기관별 세부값 없이 최신성 검증 구조만 설명한다.",
        "searchText": "날짜성 정책 자료 검증 workflow research operations llm 지원 제도, 플랫폼 정책, 요율처럼 시간이 지나면 바뀌는 자료를 저장된 답이 아니라 재검증 출발점으로 관리하는 방식이다. freshness policy research verification tool calling 요구사항 정의 공개/비공개 지식 분리 시행착오 중심 작업 히스토리 정책, 요율, 신청 조건, 플랫폼 기준은 저장해 두었다고 해서 현재 사실이 되지 않는다.\n\nsecond brain에서는 이런 자료를 답변 원문이 아니라 확인 날짜와 재검증 경로가 있는 출발점으로 다룬다.\n\n이 노드는 구체적인 금액, 조건, 기관별 세부값 없이 최신성 검증 구조만 설명한다."
      },
      {
        "id": "global-commerce-regulation-margin",
        "title": "해외판매 규정과 마진 동시 검토",
        "type": "case",
        "domains": [
          "ecommerce",
          "research",
          "operations"
        ],
        "summary": "해외판매 후보를 볼 때 국가별 제한, 배송 조건, 판매 가능성, 수익성을 한 흐름에서 같이 검토하는 방식이다.",
        "tags": [
          "global-commerce",
          "regulation",
          "margin",
          "marketplace"
        ],
        "relatedNodes": [
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "prompt-library-ecommerce-detail-pages",
            "title": "이커머스 상세페이지 Prompt Library",
            "type": "supports"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-03",
          "end": "2026-04"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/global-commerce-regulation-margin.md",
        "lastUpdated": "2026-06-09",
        "body": "해외판매 검토는 상품이 좋아 보이는지보다 실제로 올릴 수 있는지와 팔아도 남는지를 함께 봐야 한다.\n\n국가별 제한, 배송 조건, 수익성 기준이 분리되어 있으면 판단이 느려지고 실수가 늘어난다.\n\n이 노드는 특정 플랫폼의 최신 규정값을 제공하지 않고 검토 구조만 공개한다.",
        "searchText": "해외판매 규정과 마진 동시 검토 case ecommerce research operations 해외판매 후보를 볼 때 국가별 제한, 배송 조건, 판매 가능성, 수익성을 한 흐름에서 같이 검토하는 방식이다. global-commerce regulation margin marketplace 날짜성 정책 자료 검증 이커머스 상세페이지 prompt library 도메인 시나리오 매핑 해외판매 검토는 상품이 좋아 보이는지보다 실제로 올릴 수 있는지와 팔아도 남는지를 함께 봐야 한다.\n\n국가별 제한, 배송 조건, 수익성 기준이 분리되어 있으면 판단이 느려지고 실수가 늘어난다.\n\n이 노드는 특정 플랫폼의 최신 규정값을 제공하지 않고 검토 구조만 공개한다."
      },
      {
        "id": "brand-channel-validation",
        "title": "브랜드 자산의 채널 검증",
        "type": "case",
        "domains": [
          "brand",
          "ecommerce",
          "workflow"
        ],
        "summary": "브랜드 자료를 감성 콘셉트로만 남기지 않고 판매 채널, 상품 설명, 이미지, 규정, 배송 조건에 맞춰 검증하는 방식이다.",
        "tags": [
          "brand",
          "channel",
          "commerce",
          "asset-workflow"
        ],
        "relatedNodes": [
          {
            "id": "global-commerce-regulation-margin",
            "title": "해외판매 규정과 마진 동시 검토",
            "type": "requires"
          },
          {
            "id": "prompt-library-ecommerce-detail-pages",
            "title": "이커머스 상세페이지 Prompt Library",
            "type": "supports"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-03",
          "end": "2026-04"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/brand-channel-validation.md",
        "lastUpdated": "2026-06-09",
        "body": "브랜드 자산은 예쁜 문구와 이미지로 끝나면 실행으로 이어지기 어렵다.\n\n판매 채널에서 필요한 설명, 이미지, 규정, 배송 조건을 함께 통과해야 실제 운영 단위가 된다.\n\n이 노드는 미공개 브랜드 전략이나 수치를 포함하지 않고 채널 검증 원칙만 설명한다.",
        "searchText": "브랜드 자산의 채널 검증 case brand ecommerce workflow 브랜드 자료를 감성 콘셉트로만 남기지 않고 판매 채널, 상품 설명, 이미지, 규정, 배송 조건에 맞춰 검증하는 방식이다. brand channel commerce asset-workflow 해외판매 규정과 마진 동시 검토 이커머스 상세페이지 prompt library 시행착오 중심 작업 히스토리 브랜드 자산은 예쁜 문구와 이미지로 끝나면 실행으로 이어지기 어렵다.\n\n판매 채널에서 필요한 설명, 이미지, 규정, 배송 조건을 함께 통과해야 실제 운영 단위가 된다.\n\n이 노드는 미공개 브랜드 전략이나 수치를 포함하지 않고 채널 검증 원칙만 설명한다."
      },
      {
        "id": "cross-device-handoff-system",
        "title": "집과 회사 작업 연속성",
        "type": "workflow",
        "domains": [
          "operations",
          "second-brain",
          "handoff"
        ],
        "summary": "여러 PC와 AI 도구 사이에서 작업을 이어가기 위해 원본, 실행 상태, 임시 산출물, 핸드오프와 중간 체크포인트를 분리하는 운영 방식이다.",
        "tags": [
          "handoff",
          "multi-device",
          "continuity",
          "workspace-routing",
          "checkpoint"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "supports"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "supports"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "transactional-knowledge-refresh",
            "title": "검증·복구 가능한 지식 갱신",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-03",
          "end": "2026-10"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/cross-device-handoff-system.md",
        "lastUpdated": "2026-10-29",
        "body": "목표는 회사와 집, 여러 AI 도구를 오가더라도 같은 대화 세션이나 한 컴퓨터의 실행 상태에 의존하지 않고 작업을 이어가는 것이었다.\n\n시행착오는 동기화 폴더에 실행 캐시와 임시 산출물까지 넣으면 충돌과 부분 동기화가 생기고, 로컬 작업본만 남기면 다른 컴퓨터에서 변경 내용과 다음 행동을 복원하기 어렵다는 점이었다. 중간 저장을 곧바로 배포나 완료로 해석하는 문제도 있었다.\n\n개선 과정에서는 지속할 원본과 핸드오프만 공유 작업공간에 두고, 실행 캐시·로그·브라우저 상태·의존성은 각 컴퓨터의 임시 영역에 둔다. 의미 있는 작업 경계에서는 변경 경로, 결정, 검증, 남은 작업을 기존 hot handoff에 갱신한다. 충돌로 공유 작업공간에 안전하게 적용할 수 없으면 필요한 비밀 제외 변경과 기준 버전만 별도 복구 지점에 남긴다. 중간 체크포인트는 저장과 인계를 의미할 뿐 commit, push, deploy를 자동 승인하지 않는다.\n\n결과는 다른 컴퓨터나 새 AI 세션에서도 현재 상태와 정확한 다음 작업을 문서에서 복원할 수 있는 연속성 구조다. 공개 노드에는 실제 로컬 경로, 계정 설정과 복구 파일을 포함하지 않는다.\n\n재사용 가능한 원칙은 멀티 디바이스 작업의 핵심이 동일한 세션을 유지하는 것이 아니라, 지속할 파일과 일시적인 실행 상태를 분리하고 검증 가능한 체크포인트를 남기는 데 있다는 점이다.",
        "searchText": "집과 회사 작업 연속성 workflow operations second-brain handoff 여러 pc와 ai 도구 사이에서 작업을 이어가기 위해 원본, 실행 상태, 임시 산출물, 핸드오프와 중간 체크포인트를 분리하는 운영 방식이다. handoff multi-device continuity workspace-routing checkpoint second brain search 구조 시행착오 중심 작업 히스토리 공개/비공개 지식 분리 검증·복구 가능한 지식 갱신 목표는 회사와 집, 여러 ai 도구를 오가더라도 같은 대화 세션이나 한 컴퓨터의 실행 상태에 의존하지 않고 작업을 이어가는 것이었다.\n\n시행착오는 동기화 폴더에 실행 캐시와 임시 산출물까지 넣으면 충돌과 부분 동기화가 생기고, 로컬 작업본만 남기면 다른 컴퓨터에서 변경 내용과 다음 행동을 복원하기 어렵다는 점이었다. 중간 저장을 곧바로 배포나 완료로 해석하는 문제도 있었다.\n\n개선 과정에서는 지속할 원본과 핸드오프만 공유 작업공간에 두고, 실행 캐시·로그·브라우저 상태·의존성은 각 컴퓨터의 임시 영역에 둔다. 의미 있는 작업 경계에서는 변경 경로, 결정, 검증, 남은 작업을 기존 hot handoff에 갱신한다. 충돌로 공유 작업공간에 안전하게 적용할 수 없으면 필요한 비밀 제외 변경과 기준 버전만 별도 복구 지점에 남긴다. 중간 체크포인트는 저장과 인계를 의미할 뿐 commit, push, deploy를 자동 승인하지 않는다.\n\n결과는 다른 컴퓨터나 새 ai 세션에서도 현재 상태와 정확한 다음 작업을 문서에서 복원할 수 있는 연속성 구조다. 공개 노드에는 실제 로컬 경로, 계정 설정과 복구 파일을 포함하지 않는다.\n\n재사용 가능한 원칙은 멀티 디바이스 작업의 핵심이 동일한 세션을 유지하는 것이 아니라, 지속할 파일과 일시적인 실행 상태를 분리하고 검증 가능한 체크포인트를 남기는 데 있다는 점이다."
      },
      {
        "id": "ai-workflow-career-positioning",
        "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
        "type": "skill",
        "domains": [
          "career",
          "llm",
          "ai-agent"
        ],
        "summary": "보험, 교육, 물류, 제조, 해외 운영, 이커머스 경험을 현업 요구사항 분석, 데이터 구조화, Agent 동작 흐름, 검증 기준으로 연결하는 공개용 커리어 축이다.",
        "tags": [
          "career",
          "ai-workflow",
          "llm",
          "scenario",
          "portfolio"
        ],
        "relatedNodes": [
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "extends"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "supports"
          },
          {
            "id": "tool-calling-requirements",
            "title": "Tool Calling 요구사항 정의",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          },
          {
            "id": "public-portfolio-link-hub",
            "title": "공개 포트폴리오 링크 허브",
            "type": "related-to"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/ai-workflow-career-positioning.md",
        "lastUpdated": "2026-06-09",
        "body": "현업 문제를 AI Agent 워크플로우로 전환하는 방식은 여러 산업 경험을 단순 경력 나열이 아니라 반복 가능한 문제 해결 구조로 다시 묶는 관점이다.\n\n핵심은 현업의 모호한 요청을 목적, 사용자, 입력 데이터, 출력 형식, 예외 상황, 검수 기준, 다음 행동으로 분해하는 것이다. 이 관점에서 보험 상담, 교육 운영, 영업 프로세스, 상품 설명 콘텐츠, 이커머스 상세페이지는 모두 Agent 동작 흐름, Tool Calling 요구사항, 운영 대시보드, 공개/비공개 지식 구조로 전환될 수 있다.\n\n이 노드는 특정 회사나 특정 직군 하나에 맞춘 설명이 아니라, 공개 포트폴리오에서 보여줄 수 있는 작업 방식, 사고 구조, 업무 전환 역량만 요약한다.",
        "searchText": "현업 문제를 ai agent 워크플로우로 전환하는 방식 skill career llm ai-agent 보험, 교육, 물류, 제조, 해외 운영, 이커머스 경험을 현업 요구사항 분석, 데이터 구조화, agent 동작 흐름, 검증 기준으로 연결하는 공개용 커리어 축이다. career ai-workflow llm scenario portfolio 도메인 시나리오 매핑 고객 요구사항 분석 tool calling 요구사항 정의 ai agent 품질 평가 관점 공개 포트폴리오 링크 허브 현업 문제를 ai agent 워크플로우로 전환하는 방식은 여러 산업 경험을 단순 경력 나열이 아니라 반복 가능한 문제 해결 구조로 다시 묶는 관점이다.\n\n핵심은 현업의 모호한 요청을 목적, 사용자, 입력 데이터, 출력 형식, 예외 상황, 검수 기준, 다음 행동으로 분해하는 것이다. 이 관점에서 보험 상담, 교육 운영, 영업 프로세스, 상품 설명 콘텐츠, 이커머스 상세페이지는 모두 agent 동작 흐름, tool calling 요구사항, 운영 대시보드, 공개/비공개 지식 구조로 전환될 수 있다.\n\n이 노드는 특정 회사나 특정 직군 하나에 맞춘 설명이 아니라, 공개 포트폴리오에서 보여줄 수 있는 작업 방식, 사고 구조, 업무 전환 역량만 요약한다."
      },
      {
        "id": "public-portfolio-link-hub",
        "title": "공개 포트폴리오 링크 허브",
        "type": "tool",
        "domains": [
          "career",
          "portfolio"
        ],
        "summary": "공개 가능한 외부 작업 흔적을 한 곳에서 연결해 Second Brain GUI의 검색 결과와 경력 맥락을 보강하는 허브다.",
        "tags": [
          "portfolio",
          "github",
          "links",
          "public"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "supports"
          },
          {
            "id": "ai-workflow-career-positioning",
            "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
            "type": "related-to"
          },
          {
            "id": "kaggle-data-analysis-projects",
            "title": "Kaggle 데이터 분석 프로젝트",
            "type": "supports"
          },
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "GitHub profile",
            "platform": "GITHUB",
            "url": "https://github.com/CreedMaestro",
            "date": "2019 Dec"
          }
        ],
        "period": {
          "start": "2022-11",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/public-portfolio-link-hub.md",
        "lastUpdated": "2026-06-09",
        "body": "공개 포트폴리오 링크 허브는 검색 가능한 경력 서사와 실제 외부 작업 흔적을 연결한다.\n\n현재 공개 링크로는 GitHub 프로필 `https://github.com/CreedMaestro`를 연결할 수 있다. Kaggle 관련 학습 프로젝트와 번역 작업은 별도 노드로 분리해, 데이터 분석 기초 역량과 현재 AI Workflow 포지셔닝 사이의 연결을 설명한다.\n\n개인 식별 정보와 공개 목적에 맞지 않는 세부 조건은 이 허브에 포함하지 않는다.",
        "searchText": "공개 포트폴리오 링크 허브 tool career portfolio 공개 가능한 외부 작업 흔적을 한 곳에서 연결해 second brain gui의 검색 결과와 경력 맥락을 보강하는 허브다. portfolio github links public second brain search 구조 현업 문제를 ai agent 워크플로우로 전환하는 방식 kaggle 데이터 분석 프로젝트 데이터 분석 교육 기반 공개 포트폴리오 링크 허브는 검색 가능한 경력 서사와 실제 외부 작업 흔적을 연결한다.\n\n현재 공개 링크로는 github 프로필 `https://github.com/creedmaestro`를 연결할 수 있다. kaggle 관련 학습 프로젝트와 번역 작업은 별도 노드로 분리해, 데이터 분석 기초 역량과 현재 ai workflow 포지셔닝 사이의 연결을 설명한다.\n\n개인 식별 정보와 공개 목적에 맞지 않는 세부 조건은 이 허브에 포함하지 않는다."
      },
      {
        "id": "kaggle-data-analysis-projects",
        "title": "Kaggle 데이터 분석 프로젝트",
        "type": "case",
        "domains": [
          "data",
          "portfolio",
          "education"
        ],
        "summary": "Kaggle 커널 번역과 주택 가격 예측 프로젝트를 통해 데이터 탐색, 분석, 시각화, 모델링의 의사결정 흐름을 학습한 공개 작업 기록이다.",
        "tags": [
          "kaggle",
          "data-analysis",
          "translation",
          "r",
          "portfolio"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "instantiates"
          },
          {
            "id": "public-portfolio-link-hub",
            "title": "공개 포트폴리오 링크 허브",
            "type": "related-to"
          },
          {
            "id": "ai-workflow-career-positioning",
            "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
            "type": "supports"
          },
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "일식당 고객 예측 커널 번역",
            "platform": "TISTORY",
            "url": "https://kaggle-kr.tistory.com/33?category=867842",
            "date": "2019-06-11"
          },
          {
            "label": "Boston 집값 예측 커널 번역",
            "platform": "TISTORY",
            "url": "https://kaggle-kr.tistory.com/27?category=867842",
            "date": "2019-05-19"
          },
          {
            "label": "Seattle 집값 예측 프로젝트",
            "platform": "PROJECT",
            "url": "http://bit.ly/KaggleHouseProject",
            "date": "2019-04-14"
          },
          {
            "label": "Kaggle House Price Prediction notebook",
            "platform": "KAGGLE",
            "url": "https://www.kaggle.com/code/maestroyi/house-price-prediction-with-r-eda-fe",
            "date": "2019-04 - 2019-05"
          }
        ],
        "period": {
          "start": "2019-04",
          "end": "2019-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/kaggle-data-analysis-projects.md",
        "lastUpdated": "2026-06-09",
        "body": "Kaggle 데이터 분석 프로젝트는 데이터 분석을 단순 도구 사용이 아니라 문제 설정, 데이터 탐색, 분석, 시각화, 피처 엔지니어링, 모델링, 설명으로 이어지는 흐름으로 익힌 기록이다.\n\n공개 작업에는 Kaggle Korea 커널 한글 번역과 Seattle 주택 가격 예측 프로젝트가 포함된다.\n\n- 일식당 고객 예측 커널 번역: `https://kaggle-kr.tistory.com/33?category=867842`\n- Boston 집값 예측 커널 번역: `https://kaggle-kr.tistory.com/27?category=867842`\n- Seattle 집값 예측 프로젝트: `http://bit.ly/KaggleHouseProject`\n- Kaggle Notebook: `https://www.kaggle.com/code/maestroyi/house-price-prediction-with-r-eda-fe`\n\n이 프로젝트에서는 R을 활용해 로그데이터 추출부터 전처리, EDA, FE, 모델링까지 데이터 분석의 전 과정을 수행했다. 이 과정에서 통계 지식, Python 학습, SQL 데이터 추출의 필요성을 확인했고, 이후 교육 프로젝트로 보완했다.\n\n이 경험은 현재 포트폴리오에서 교육 데이터, 영업 실적, 업무 지표를 분석 가능한 구조로 바꾸는 기반 역량으로 연결된다.",
        "searchText": "kaggle 데이터 분석 프로젝트 case data portfolio education kaggle 커널 번역과 주택 가격 예측 프로젝트를 통해 데이터 탐색, 분석, 시각화, 모델링의 의사결정 흐름을 학습한 공개 작업 기록이다. kaggle data-analysis translation r portfolio 데이터 분석 교육 기반 공개 포트폴리오 링크 허브 현업 문제를 ai agent 워크플로우로 전환하는 방식 교육 성과 분석 dashboard kaggle 데이터 분석 프로젝트는 데이터 분석을 단순 도구 사용이 아니라 문제 설정, 데이터 탐색, 분석, 시각화, 피처 엔지니어링, 모델링, 설명으로 이어지는 흐름으로 익힌 기록이다.\n\n공개 작업에는 kaggle korea 커널 한글 번역과 seattle 주택 가격 예측 프로젝트가 포함된다.\n\n- 일식당 고객 예측 커널 번역: `https://kaggle-kr.tistory.com/33?category=867842`\n- boston 집값 예측 커널 번역: `https://kaggle-kr.tistory.com/27?category=867842`\n- seattle 집값 예측 프로젝트: `http://bit.ly/kagglehouseproject`\n- kaggle notebook: `https://www.kaggle.com/code/maestroyi/house-price-prediction-with-r-eda-fe`\n\n이 프로젝트에서는 r을 활용해 로그데이터 추출부터 전처리, eda, fe, 모델링까지 데이터 분석의 전 과정을 수행했다. 이 과정에서 통계 지식, python 학습, sql 데이터 추출의 필요성을 확인했고, 이후 교육 프로젝트로 보완했다.\n\n이 경험은 현재 포트폴리오에서 교육 데이터, 영업 실적, 업무 지표를 분석 가능한 구조로 바꾸는 기반 역량으로 연결된다."
      },
      {
        "id": "data-education-foundation",
        "title": "데이터 분석 교육 기반",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "analysis"
        ],
        "summary": "Python, SQL, Tableau, 선형대수, CRM/Product Analysis 학습을 통해 현업 데이터를 지표와 의사결정 흐름으로 바꾸는 기반을 만든 교육 이력이다.",
        "tags": [
          "python",
          "sql",
          "tableau",
          "crm",
          "product-analysis",
          "education"
        ],
        "relatedNodes": [
          {
            "id": "kaggle-data-analysis-projects",
            "title": "Kaggle 데이터 분석 프로젝트",
            "type": "supports"
          },
          {
            "id": "education-python-data-analysis",
            "title": "Python 데이터 분석 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-sql-customer-analysis",
            "title": "SQL 고객 데이터 분석 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-tableau-dashboard",
            "title": "Tableau 대시보드 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-linear-algebra-statistics",
            "title": "수리통계와 선형대수 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-product-analysis",
            "title": "Product Analysis 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-crm-analysis",
            "title": "CRM Analysis 교육 프로젝트",
            "type": "instantiates"
          },
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2019-04",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/data-education-foundation.md",
        "lastUpdated": "2026-06-09",
        "body": "데이터 분석 교육 기반은 현업 데이터를 읽고, 분석하고, 설명 가능한 형태로 바꾸기 위해 쌓은 기초 역량이다.\n\n학습 범위는 Python 분석 문법과 pandas, numpy, matplotlib, seaborn 같은 분석 도구, SQL 데이터 추출, Tableau 시각화, 수리통계와 선형대수, Product Analysis, CRM Analysis, Kaggle 프로젝트로 이어진다.\n\n이 교육 이력은 Second Brain 포트폴리오에서 단순한 학습 기록이 아니라, 교육 성과 분석, 운영 대시보드, AI Agent 품질 평가처럼 지표와 검증이 필요한 작업을 뒷받침하는 배경 지식으로 쓰인다.",
        "searchText": "데이터 분석 교육 기반 skill data education analysis python, sql, tableau, 선형대수, crm/product analysis 학습을 통해 현업 데이터를 지표와 의사결정 흐름으로 바꾸는 기반을 만든 교육 이력이다. python sql tableau crm product-analysis education kaggle 데이터 분석 프로젝트 python 데이터 분석 교육 프로젝트 sql 고객 데이터 분석 교육 프로젝트 tableau 대시보드 교육 프로젝트 수리통계와 선형대수 교육 프로젝트 product analysis 교육 프로젝트 crm analysis 교육 프로젝트 교육 성과 분석 dashboard ai agent 품질 평가 관점 다음 행동 중심 운영 대시보드 데이터 분석 교육 기반은 현업 데이터를 읽고, 분석하고, 설명 가능한 형태로 바꾸기 위해 쌓은 기초 역량이다.\n\n학습 범위는 python 분석 문법과 pandas, numpy, matplotlib, seaborn 같은 분석 도구, sql 데이터 추출, tableau 시각화, 수리통계와 선형대수, product analysis, crm analysis, kaggle 프로젝트로 이어진다.\n\n이 교육 이력은 second brain 포트폴리오에서 단순한 학습 기록이 아니라, 교육 성과 분석, 운영 대시보드, ai agent 품질 평가처럼 지표와 검증이 필요한 작업을 뒷받침하는 배경 지식으로 쓰인다."
      },
      {
        "id": "education-python-data-analysis",
        "title": "Python 데이터 분석 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "python"
        ],
        "summary": "Python 기초 문법과 pandas, numpy, DataFrame, matplotlib, seaborn, Selenium 크롤링을 익힌 데이터 분석 교육 프로젝트다.",
        "tags": [
          "python",
          "pandas",
          "numpy",
          "matplotlib",
          "seaborn",
          "crawling"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "kaggle-data-analysis-projects",
            "title": "Kaggle 데이터 분석 프로젝트",
            "type": "supports"
          },
          {
            "id": "education-sql-customer-analysis",
            "title": "SQL 고객 데이터 분석 교육 프로젝트",
            "type": "related-to"
          },
          {
            "id": "ai-workflow-career-positioning",
            "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2022-11",
          "end": "2022-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-python-data-analysis.md",
        "lastUpdated": "2026-06-09",
        "body": "Python 데이터 분석 교육 프로젝트는 분석에 필요한 기초 문법과 패키지를 익히기 위한 개인 스터디다.\n\n성과:\n\n- 데이터 타입, 조건문, 반복문, 함수 활용법 학습\n- pandas, numpy, DataFrame, matplotlib, seaborn 기반 분석 기초 습득\n- Selenium 기반 크롤링 경험\n- 개발자와 엔지니어와 소통하기 위한 Python 기초 문법과 제반 지식 확보\n\n프로젝트 진행 기간은 2022.11 ~ 2022.11이다.",
        "searchText": "python 데이터 분석 교육 프로젝트 skill data education python python 기초 문법과 pandas, numpy, dataframe, matplotlib, seaborn, selenium 크롤링을 익힌 데이터 분석 교육 프로젝트다. python pandas numpy matplotlib seaborn crawling 데이터 분석 교육 기반 kaggle 데이터 분석 프로젝트 sql 고객 데이터 분석 교육 프로젝트 현업 문제를 ai agent 워크플로우로 전환하는 방식 python 데이터 분석 교육 프로젝트는 분석에 필요한 기초 문법과 패키지를 익히기 위한 개인 스터디다.\n\n성과:\n\n- 데이터 타입, 조건문, 반복문, 함수 활용법 학습\n- pandas, numpy, dataframe, matplotlib, seaborn 기반 분석 기초 습득\n- selenium 기반 크롤링 경험\n- 개발자와 엔지니어와 소통하기 위한 python 기초 문법과 제반 지식 확보\n\n프로젝트 진행 기간은 2022.11 ~ 2022.11이다."
      },
      {
        "id": "education-sql-customer-analysis",
        "title": "SQL 고객 데이터 분석 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "sql"
        ],
        "summary": "고객 데이터를 활용한 SQL 데이터 분석 강의를 통해 데이터 추출, 조건 필터링, 집계, 조인, 서브쿼리, 분석 함수를 학습한 프로젝트다.",
        "tags": [
          "sql",
          "customer-data",
          "database",
          "join",
          "subquery",
          "analytics"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "education-python-data-analysis",
            "title": "Python 데이터 분석 교육 프로젝트",
            "type": "related-to"
          },
          {
            "id": "education-crm-analysis",
            "title": "CRM Analysis 교육 프로젝트",
            "type": "supports"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "고객 데이터를 활용한 SQL 데이터 분석",
            "platform": "LEARNINGSPOONS",
            "url": "https://learningspoons.com/course/detail/sql/",
            "date": "2022-11"
          }
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-sql-customer-analysis.md",
        "lastUpdated": "2026-06-09",
        "body": "SQL 고객 데이터 분석 교육 프로젝트는 데이터 로딩과 추출을 SQL로 처리하는 것이 분석 리소스 측면에서 효율적이라는 판단에서 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/sql/`\n\n성과:\n\n- SELECT, FROM, WHERE, ORDER BY 기반 조회와 필터링 학습\n- GROUP BY, HAVING, 집계함수 기반 간단한 통계 처리\n- INNER JOIN, OUTER JOIN, UNION, WITH, VIEW 활용\n- 서브쿼리, 순위함수, 날짜 함수, 문자열 함수 등 분석용 SQL 문법 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.11이다.",
        "searchText": "sql 고객 데이터 분석 교육 프로젝트 skill data education sql 고객 데이터를 활용한 sql 데이터 분석 강의를 통해 데이터 추출, 조건 필터링, 집계, 조인, 서브쿼리, 분석 함수를 학습한 프로젝트다. sql customer-data database join subquery analytics 데이터 분석 교육 기반 python 데이터 분석 교육 프로젝트 crm analysis 교육 프로젝트 다음 행동 중심 운영 대시보드 sql 고객 데이터 분석 교육 프로젝트는 데이터 로딩과 추출을 sql로 처리하는 것이 분석 리소스 측면에서 효율적이라는 판단에서 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/sql/`\n\n성과:\n\n- select, from, where, order by 기반 조회와 필터링 학습\n- group by, having, 집계함수 기반 간단한 통계 처리\n- inner join, outer join, union, with, view 활용\n- 서브쿼리, 순위함수, 날짜 함수, 문자열 함수 등 분석용 sql 문법 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.11이다."
      },
      {
        "id": "education-tableau-dashboard",
        "title": "Tableau 대시보드 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "dashboard"
        ],
        "summary": "Tableau 데이터 시각화 강의를 통해 맞춤형 대시보드, 차트, 계산식, LOD, 매개변수, 동작 필터를 학습한 프로젝트다.",
        "tags": [
          "tableau",
          "dashboard",
          "visualization",
          "lod",
          "bi"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "supports"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          },
          {
            "id": "education-sql-customer-analysis",
            "title": "SQL 고객 데이터 분석 교육 프로젝트",
            "type": "related-to"
          }
        ],
        "sources": [
          {
            "label": "Tableau Lecture Third Day",
            "platform": "TABLEAU",
            "url": "https://public.tableau.com/views/TableauLectureThirdday/sheet7?:language=en-US&:display_count=n&:origin=viz_share_link",
            "date": "2022-11 - 2022-12"
          },
          {
            "label": "Tableau Lecture Sales Dashboard",
            "platform": "TABLEAU",
            "url": "https://public.tableau.com/views/TableauLectureSecondDay/SalesDashboard?:language=en-US&:display_count=n&:origin=viz_share_link",
            "date": "2022-11 - 2022-12"
          },
          {
            "label": "Tableau 데이터 시각화 강의",
            "platform": "LEARNINGSPOONS",
            "url": "https://learningspoons.com/course/detail/tableau_data/",
            "date": "2022-11 - 2022-12"
          }
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-tableau-dashboard.md",
        "lastUpdated": "2026-06-09",
        "body": "Tableau 대시보드 교육 프로젝트는 Python이나 R 시각화로는 한 페이지에 압축적으로 표현하기 어려웠던 대시보드 구성을 보완하기 위해 진행한 개인 스터디다.\n\n공개 결과물:\n\n- Tableau Lecture Third Day: `https://public.tableau.com/views/TableauLectureThirdday/sheet7?:language=en-US&:display_count=n&:origin=viz_share_link`\n- Tableau Lecture Sales Dashboard: `https://public.tableau.com/views/TableauLectureSecondDay/SalesDashboard?:language=en-US&:display_count=n&:origin=viz_share_link`\n- 강의 링크: `https://learningspoons.com/course/detail/tableau_data/`\n\n성과:\n\n- 데이터 시각화를 Tableau로 표현\n- BI 담당자와 소통하기 위한 기본 전처리와 요청 역량 확보\n- 막대차트, 라인차트, 파이차트, 도넛차트, 워드 클라우드, 지도, 버블 차트 학습\n- 계산식, DATE 계산식, LOD, 컨테이너, 매개변수, 동작 필터, 대시보드 디자인 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.12이다.",
        "searchText": "tableau 대시보드 교육 프로젝트 skill data education dashboard tableau 데이터 시각화 강의를 통해 맞춤형 대시보드, 차트, 계산식, lod, 매개변수, 동작 필터를 학습한 프로젝트다. tableau dashboard visualization lod bi 데이터 분석 교육 기반 교육 성과 분석 dashboard 다음 행동 중심 운영 대시보드 sql 고객 데이터 분석 교육 프로젝트 tableau 대시보드 교육 프로젝트는 python이나 r 시각화로는 한 페이지에 압축적으로 표현하기 어려웠던 대시보드 구성을 보완하기 위해 진행한 개인 스터디다.\n\n공개 결과물:\n\n- tableau lecture third day: `https://public.tableau.com/views/tableaulecturethirdday/sheet7?:language=en-us&:display_count=n&:origin=viz_share_link`\n- tableau lecture sales dashboard: `https://public.tableau.com/views/tableaulecturesecondday/salesdashboard?:language=en-us&:display_count=n&:origin=viz_share_link`\n- 강의 링크: `https://learningspoons.com/course/detail/tableau_data/`\n\n성과:\n\n- 데이터 시각화를 tableau로 표현\n- bi 담당자와 소통하기 위한 기본 전처리와 요청 역량 확보\n- 막대차트, 라인차트, 파이차트, 도넛차트, 워드 클라우드, 지도, 버블 차트 학습\n- 계산식, date 계산식, lod, 컨테이너, 매개변수, 동작 필터, 대시보드 디자인 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.12이다."
      },
      {
        "id": "education-linear-algebra-statistics",
        "title": "수리통계와 선형대수 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "math"
        ],
        "summary": "선형대수와 기초 통계를 통해 회귀분석, ML/DL 모델링, 행렬, 벡터공간, 고윳값, 텐서 개념을 학습한 프로젝트다.",
        "tags": [
          "linear-algebra",
          "statistics",
          "machine-learning",
          "matrix",
          "tensor"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "kaggle-data-analysis-projects",
            "title": "Kaggle 데이터 분석 프로젝트",
            "type": "supports"
          },
          {
            "id": "education-product-analysis",
            "title": "Product Analysis 교육 프로젝트",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "선형대수의 모든것",
            "platform": "LEARNINGSPOONS",
            "url": "https://learningspoons.com/course/detail/linear_algebra/",
            "date": "2022-11 - 2022-12"
          }
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-linear-algebra-statistics.md",
        "lastUpdated": "2026-06-09",
        "body": "수리통계와 선형대수 교육 프로젝트는 데이터 분석과 모델링의 효율성을 높이기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/linear_algebra/`\n\n성과:\n\n- 기초 통계 지식 습득\n- 회귀분석만으로 가능한 모델링과 ML/DL이 필요한 모델링 구분\n- ML/DL 이해에 필요한 선형대수 개념 학습\n- 스칼라, 벡터, 행렬, 행렬식, 역행렬, 벡터공간, 내적, QR분해, 고윳값, 고유벡터, 행렬분해, 텐서 개념 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.12이다.",
        "searchText": "수리통계와 선형대수 교육 프로젝트 skill data education math 선형대수와 기초 통계를 통해 회귀분석, ml/dl 모델링, 행렬, 벡터공간, 고윳값, 텐서 개념을 학습한 프로젝트다. linear-algebra statistics machine-learning matrix tensor 데이터 분석 교육 기반 kaggle 데이터 분석 프로젝트 product analysis 교육 프로젝트 ai agent 품질 평가 관점 수리통계와 선형대수 교육 프로젝트는 데이터 분석과 모델링의 효율성을 높이기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/linear_algebra/`\n\n성과:\n\n- 기초 통계 지식 습득\n- 회귀분석만으로 가능한 모델링과 ml/dl이 필요한 모델링 구분\n- ml/dl 이해에 필요한 선형대수 개념 학습\n- 스칼라, 벡터, 행렬, 행렬식, 역행렬, 벡터공간, 내적, qr분해, 고윳값, 고유벡터, 행렬분해, 텐서 개념 학습\n\n프로젝트 진행 기간은 2022.11 ~ 2022.12이다."
      },
      {
        "id": "education-product-analysis",
        "title": "Product Analysis 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "product"
        ],
        "summary": "Funnel, Cohort, LTV, A/B Test를 통해 프로덕트 데이터 분석과 비즈니스 의사결정 흐름을 학습한 프로젝트다.",
        "tags": [
          "product-analysis",
          "funnel",
          "cohort",
          "ltv",
          "ab-test"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "education-crm-analysis",
            "title": "CRM Analysis 교육 프로젝트",
            "type": "related-to"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "Product Analysis 강의",
            "platform": "LEARNINGSPOONS",
            "url": "https://learningspoons.com/course/detail/product_analysis/",
            "date": "2022-12"
          }
        ],
        "period": {
          "start": "2022-12",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-product-analysis.md",
        "lastUpdated": "2026-06-09",
        "body": "Product Analysis 교육 프로젝트는 현업에서 비즈니스 분석에 자주 쓰이는 방법론을 학습하기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/product_analysis/`\n\n성과:\n\n- Funnel 분석으로 전환율 파악\n- Cohort 분석으로 LTV 산출\n- A/B Test의 활용과 한계점 학습\n- 데이터 전처리, 결측값 보정, 중복 확인, 아웃라이어 정의와 제거 학습\n- 고객 여정, 취약 단계, 개선 방안, 성수기와 비수기 결제 회원 차이 분석 관점 습득\n\n프로젝트 진행 기간은 2022.12 ~ 2022.12이다.",
        "searchText": "product analysis 교육 프로젝트 skill data education product funnel, cohort, ltv, a/b test를 통해 프로덕트 데이터 분석과 비즈니스 의사결정 흐름을 학습한 프로젝트다. product-analysis funnel cohort ltv ab-test 데이터 분석 교육 기반 crm analysis 교육 프로젝트 다음 행동 중심 운영 대시보드 ai agent 품질 평가 관점 product analysis 교육 프로젝트는 현업에서 비즈니스 분석에 자주 쓰이는 방법론을 학습하기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/product_analysis/`\n\n성과:\n\n- funnel 분석으로 전환율 파악\n- cohort 분석으로 ltv 산출\n- a/b test의 활용과 한계점 학습\n- 데이터 전처리, 결측값 보정, 중복 확인, 아웃라이어 정의와 제거 학습\n- 고객 여정, 취약 단계, 개선 방안, 성수기와 비수기 결제 회원 차이 분석 관점 습득\n\n프로젝트 진행 기간은 2022.12 ~ 2022.12이다."
      },
      {
        "id": "education-crm-analysis",
        "title": "CRM Analysis 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "crm"
        ],
        "summary": "AARRR, RFM, 고객 세분화, 군집분석, 연관성 분석, 타겟팅, 이탈 예측을 학습한 CRM 데이터 분석 프로젝트다.",
        "tags": [
          "crm",
          "aarrr",
          "rfm",
          "segmentation",
          "clustering",
          "churn"
        ],
        "relatedNodes": [
          {
            "id": "data-education-foundation",
            "title": "데이터 분석 교육 기반",
            "type": "supports"
          },
          {
            "id": "education-product-analysis",
            "title": "Product Analysis 교육 프로젝트",
            "type": "related-to"
          },
          {
            "id": "education-sql-customer-analysis",
            "title": "SQL 고객 데이터 분석 교육 프로젝트",
            "type": "requires"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "CRM Analysis 강의",
            "platform": "LEARNINGSPOONS",
            "url": "https://learningspoons.com/course/detail/crm_analysis/",
            "date": "2022-12"
          }
        ],
        "period": {
          "start": "2022-12",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-crm-analysis.md",
        "lastUpdated": "2026-06-09",
        "body": "CRM Analysis 교육 프로젝트는 고객을 분류하고 행동 패턴을 분석해 장기적인 고객 관계와 매출 상승으로 연결하는 CRM 분석 흐름을 익히기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/crm_analysis/`\n\n성과:\n\n- 고객 분석에 활용되는 지표와 지표 사용 이유 학습\n- 마케팅 부서와 협업하기 위한 분석 지식 확보\n- AARRR, RFM, 리텐션, 고객 생애 가치, 고객 세분화 학습\n- 가치기반 세분화, 행동기반 세분화, 고객 군집분석, 연관성 분석, 순차 연관성 분석 학습\n- PUSH 응답 예측, 타겟팅, 고객 이탈 예측, score card model 개념 학습\n\n프로젝트 진행 기간은 2022.12 ~ 2022.12이다.",
        "searchText": "crm analysis 교육 프로젝트 skill data education crm aarrr, rfm, 고객 세분화, 군집분석, 연관성 분석, 타겟팅, 이탈 예측을 학습한 crm 데이터 분석 프로젝트다. crm aarrr rfm segmentation clustering churn 데이터 분석 교육 기반 product analysis 교육 프로젝트 sql 고객 데이터 분석 교육 프로젝트 ai agent 품질 평가 관점 crm analysis 교육 프로젝트는 고객을 분류하고 행동 패턴을 분석해 장기적인 고객 관계와 매출 상승으로 연결하는 crm 분석 흐름을 익히기 위해 진행한 개인 스터디다.\n\n강의 링크: `https://learningspoons.com/course/detail/crm_analysis/`\n\n성과:\n\n- 고객 분석에 활용되는 지표와 지표 사용 이유 학습\n- 마케팅 부서와 협업하기 위한 분석 지식 확보\n- aarrr, rfm, 리텐션, 고객 생애 가치, 고객 세분화 학습\n- 가치기반 세분화, 행동기반 세분화, 고객 군집분석, 연관성 분석, 순차 연관성 분석 학습\n- push 응답 예측, 타겟팅, 고객 이탈 예측, score card model 개념 학습\n\n프로젝트 진행 기간은 2022.12 ~ 2022.12이다."
      },
      {
        "id": "insurance-sales-blog-financial-camp",
        "title": "보험영업 블로그 금융 캠프",
        "type": "case",
        "domains": [
          "insurance",
          "content",
          "sales"
        ],
        "summary": "보험영업 시기에 운영한 공개 블로그를 고객 교육형 금융 콘텐츠와 직무 설명 콘텐츠의 초기 사례로 정리한 노드다.",
        "tags": [
          "insurance",
          "blog",
          "financial-planning",
          "sales-content",
          "portfolio"
        ],
        "relatedNodes": [
          {
            "id": "financial-planning-content-scenario",
            "title": "고객 교육형 금융 콘텐츠",
            "type": "supports"
          },
          {
            "id": "sfp-recruiting-education-content",
            "title": "SFP 설명과 교육 콘텐츠",
            "type": "supports"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "derived-from"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "금융 캠프 블로그",
            "platform": "NAVER BLOG",
            "url": "https://blog.naver.com/wealthagora",
            "date": "2013-04 - 2014-05"
          },
          {
            "label": "금융 캠프 RSS",
            "platform": "RSS",
            "url": "https://rss.blog.naver.com/wealthagora.xml",
            "date": "2013-04 - 2014-05"
          }
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-sales-blog-financial-camp.md",
        "lastUpdated": "2026-06-09",
        "body": "보험영업 블로그 금융 캠프는 공개 RSS 기준 2013-04-17부터 2014-05-26까지 확인되는 금융/보험 콘텐츠 기록이다.\n\n공개 RSS에는 50개 글이 확인되며, 주제는 금리비교, 재무설계, SFP 직무 설명, 보험, 세미나, 금융 기본 개념 등으로 나뉜다. 이 노드는 원문을 복사하지 않고, 포트폴리오에서 보여줄 수 있는 공개 요약만 담는다.\n\n핵심 의미는 보험영업을 단순 상품 설명으로만 다루지 않고, 고객이 이해해야 하는 금융 개념과 의사결정 기준을 먼저 풀어낸 점이다. 이후 보험 상품 설명 AI 시나리오, 고객 요구사항 분석, 업무형 AI 콘텐츠 설계로 연결되는 초기 경험으로 볼 수 있다.\n\n대표 공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- RSS: `https://rss.blog.naver.com/wealthagora.xml`",
        "searchText": "보험영업 블로그 금융 캠프 case insurance content sales 보험영업 시기에 운영한 공개 블로그를 고객 교육형 금융 콘텐츠와 직무 설명 콘텐츠의 초기 사례로 정리한 노드다. insurance blog financial-planning sales-content portfolio 고객 교육형 금융 콘텐츠 sfp 설명과 교육 콘텐츠 보험 상품 설명 ai 시나리오 고객 요구사항 분석 보험영업 블로그 금융 캠프는 공개 rss 기준 2013-04-17부터 2014-05-26까지 확인되는 금융/보험 콘텐츠 기록이다.\n\n공개 rss에는 50개 글이 확인되며, 주제는 금리비교, 재무설계, sfp 직무 설명, 보험, 세미나, 금융 기본 개념 등으로 나뉜다. 이 노드는 원문을 복사하지 않고, 포트폴리오에서 보여줄 수 있는 공개 요약만 담는다.\n\n핵심 의미는 보험영업을 단순 상품 설명으로만 다루지 않고, 고객이 이해해야 하는 금융 개념과 의사결정 기준을 먼저 풀어낸 점이다. 이후 보험 상품 설명 ai 시나리오, 고객 요구사항 분석, 업무형 ai 콘텐츠 설계로 연결되는 초기 경험으로 볼 수 있다.\n\n대표 공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- rss: `https://rss.blog.naver.com/wealthagora.xml`"
      },
      {
        "id": "financial-planning-content-scenario",
        "title": "고객 교육형 금융 콘텐츠",
        "type": "scenario",
        "domains": [
          "insurance",
          "content",
          "finance"
        ],
        "summary": "재무설계, 금리비교, 보험 설명 글을 고객의 이해 흐름에 맞춰 구성했던 공개 블로그 기반 콘텐츠 시나리오다.",
        "tags": [
          "financial-planning",
          "insurance",
          "customer-education",
          "content-strategy"
        ],
        "relatedNodes": [
          {
            "id": "insurance-sales-blog-financial-camp",
            "title": "보험영업 블로그 금융 캠프",
            "type": "derived-from"
          },
          {
            "id": "insurance-product-ai-scenario",
            "title": "보험 상품 설명 AI 시나리오",
            "type": "supports"
          },
          {
            "id": "domain-scenario-mapping",
            "title": "도메인 시나리오 매핑",
            "type": "instantiates"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "금융 캠프 블로그",
            "platform": "NAVER BLOG",
            "url": "https://blog.naver.com/wealthagora",
            "date": "2013-04 - 2014-05"
          },
          {
            "label": "금융 캠프 RSS",
            "platform": "RSS",
            "url": "https://rss.blog.naver.com/wealthagora.xml",
            "date": "2013-04 - 2014-05"
          }
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/financial-planning-content-scenario.md",
        "lastUpdated": "2026-06-09",
        "body": "고객 교육형 금융 콘텐츠는 보험영업 시기에 운영한 공개 블로그에서 확인되는 재무설계와 금융 기본 설명 흐름이다.\n\n대표 주제는 현재 재무상태 확인, 돈을 모으는 기준, 가로저축과 세로저축, 단리와 복리, 분산투자원칙, CMA와 예금자보호, 정기예금/정기적금/CMA 금리비교, 사회초년생 보험, 보험 상품 활용 방식이다.\n\n이 콘텐츠의 구조는 특정 상품을 바로 권하는 방식보다, 고객이 먼저 이해해야 하는 판단 기준을 설명하고 그 다음 상품이나 행동으로 넘어가는 방식에 가깝다. 이 관점은 현재 포트폴리오의 보험 상품 설명 AI 시나리오와도 연결된다. AI가 답변할 때도 상품명만 말하는 것이 아니라, 조건 확인, 금지 표현, 다음 질문, 비교 기준을 먼저 세워야 하기 때문이다.\n\n공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- RSS: `https://rss.blog.naver.com/wealthagora.xml`",
        "searchText": "고객 교육형 금융 콘텐츠 scenario insurance content finance 재무설계, 금리비교, 보험 설명 글을 고객의 이해 흐름에 맞춰 구성했던 공개 블로그 기반 콘텐츠 시나리오다. financial-planning insurance customer-education content-strategy 보험영업 블로그 금융 캠프 보험 상품 설명 ai 시나리오 도메인 시나리오 매핑 고객 요구사항 분석 고객 교육형 금융 콘텐츠는 보험영업 시기에 운영한 공개 블로그에서 확인되는 재무설계와 금융 기본 설명 흐름이다.\n\n대표 주제는 현재 재무상태 확인, 돈을 모으는 기준, 가로저축과 세로저축, 단리와 복리, 분산투자원칙, cma와 예금자보호, 정기예금/정기적금/cma 금리비교, 사회초년생 보험, 보험 상품 활용 방식이다.\n\n이 콘텐츠의 구조는 특정 상품을 바로 권하는 방식보다, 고객이 먼저 이해해야 하는 판단 기준을 설명하고 그 다음 상품이나 행동으로 넘어가는 방식에 가깝다. 이 관점은 현재 포트폴리오의 보험 상품 설명 ai 시나리오와도 연결된다. ai가 답변할 때도 상품명만 말하는 것이 아니라, 조건 확인, 금지 표현, 다음 질문, 비교 기준을 먼저 세워야 하기 때문이다.\n\n공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- rss: `https://rss.blog.naver.com/wealthagora.xml`"
      },
      {
        "id": "sfp-recruiting-education-content",
        "title": "SFP 설명과 교육 콘텐츠",
        "type": "case",
        "domains": [
          "insurance",
          "education",
          "content"
        ],
        "summary": "SFP 직무, 금융보험과정, 세미나 글을 통해 보험영업 직무를 설명하고 교육 참여를 설계했던 공개 콘텐츠 기록이다.",
        "tags": [
          "sfp",
          "insurance",
          "education",
          "recruiting",
          "onboarding"
        ],
        "relatedNodes": [
          {
            "id": "insurance-sales-blog-financial-camp",
            "title": "보험영업 블로그 금융 캠프",
            "type": "derived-from"
          },
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "supports"
          },
          {
            "id": "education-visual-onboarding",
            "title": "초보자 교육 시각화",
            "type": "supports"
          },
          {
            "id": "education-performance-dashboard",
            "title": "교육 성과 분석 Dashboard",
            "type": "related-to"
          }
        ],
        "sources": [
          {
            "label": "금융 캠프 블로그",
            "platform": "NAVER BLOG",
            "url": "https://blog.naver.com/wealthagora",
            "date": "2013-04 - 2014-05"
          },
          {
            "label": "금융 캠프 RSS",
            "platform": "RSS",
            "url": "https://rss.blog.naver.com/wealthagora.xml",
            "date": "2013-04 - 2014-05"
          }
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/sfp-recruiting-education-content.md",
        "lastUpdated": "2026-06-09",
        "body": "SFP 설명과 교육 콘텐츠는 공개 블로그에서 확인되는 보험영업 직무 설명, 금융보험과정, 직무설명회, 세미나 기록을 포트폴리오용으로 요약한 노드다.\n\n대표 글 흐름은 SFP란 무엇인지, 커리어 패스, 금융보험과정 모집과 일정, 직무설명회, 세미나 참여 같은 주제로 구성되어 있다. 직무를 단순 채용 공고처럼 설명하기보다, 어떤 일을 하며 어떤 역량과 관점이 필요한지 설명하는 교육형 콘텐츠에 가깝다.\n\n이 경험은 이후 지점 온보딩, 교육 자료 시각화, 교육 현황 대시보드 같은 업무형 도구와 연결된다. 같은 보험 도메인 안에서도 사람을 설득하고 교육하는 흐름을 콘텐츠, 프로세스, 대시보드로 바꾸는 방향성이 이어진다.\n\n공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- RSS: `https://rss.blog.naver.com/wealthagora.xml`",
        "searchText": "sfp 설명과 교육 콘텐츠 case insurance education content sfp 직무, 금융보험과정, 세미나 글을 통해 보험영업 직무를 설명하고 교육 참여를 설계했던 공개 콘텐츠 기록이다. sfp insurance education recruiting onboarding 보험영업 블로그 금융 캠프 지점 온보딩 workflow 초보자 교육 시각화 교육 성과 분석 dashboard sfp 설명과 교육 콘텐츠는 공개 블로그에서 확인되는 보험영업 직무 설명, 금융보험과정, 직무설명회, 세미나 기록을 포트폴리오용으로 요약한 노드다.\n\n대표 글 흐름은 sfp란 무엇인지, 커리어 패스, 금융보험과정 모집과 일정, 직무설명회, 세미나 참여 같은 주제로 구성되어 있다. 직무를 단순 채용 공고처럼 설명하기보다, 어떤 일을 하며 어떤 역량과 관점이 필요한지 설명하는 교육형 콘텐츠에 가깝다.\n\n이 경험은 이후 지점 온보딩, 교육 자료 시각화, 교육 현황 대시보드 같은 업무형 도구와 연결된다. 같은 보험 도메인 안에서도 사람을 설득하고 교육하는 흐름을 콘텐츠, 프로세스, 대시보드로 바꾸는 방향성이 이어진다.\n\n공개 출처:\n\n- 블로그 메인: `https://blog.naver.com/wealthagora`\n- rss: `https://rss.blog.naver.com/wealthagora.xml`"
      },
      {
        "id": "costco-dashboard-portfolio-demo",
        "title": "코스트코 포트폴리오 대시보드 목업",
        "type": "case",
        "domains": [
          "ecommerce",
          "dashboard",
          "automation"
        ],
        "summary": "코스트코 소싱, 매입, 매출 포트폴리오를 한 화면에서 판단하기 위해 만든 운영 대시보드를 공개 가능한 화면 구조와 더미 개인 판매 데이터로 재구성한 목업이다.",
        "tags": [
          "costco",
          "dashboard",
          "portfolio",
          "crawler",
          "google-sheets",
          "dummy-demo"
        ],
        "relatedNodes": [
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "instantiates"
          },
          {
            "id": "global-commerce-regulation-margin",
            "title": "해외판매 규정과 마진 동시 검토",
            "type": "supports"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          }
        ],
        "sources": [
          {
            "label": "더미 페이지",
            "platform": "DEMO",
            "url": "./demos/costco-dashboard/index.html",
            "date": "2026-06-10"
          }
        ],
        "period": {
          "start": "2026-04",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/costco-dashboard-portfolio-demo.md",
        "lastUpdated": "2026-06-10",
        "body": "이 목업은 실제 사용 중인 코스트코 운영 대시보드를 공개 포트폴리오에서 설명하기 위해 만든 공개 버전이다. 화면 구조, 카테고리, 칼럼명, 차트와 CSS 흐름은 실사용 페이지의 형태를 따르되, 개인 판매 상품명, 매입가, 판매가, BEP, 매출액 같은 비공개 운영 수치는 더미 데이터로 바꾸었다.\n\n목표는 상품 후보를 찾는 화면과 매입 이후 운영을 보는 화면을 분리하지 않고, 소싱 -> 가격 비교 -> 매입 이력 -> Coupang Wing/Rocket Growth 판매 상태 -> 재고와 입고 예외까지 이어지는 판단 흐름을 한 번에 보여주는 것이다.\n\n구현 방식은 대시보드 shell이 온라인 소싱, 오프라인 소싱, 매입 포트폴리오, 매출 포트폴리오 화면을 나누어 보여주는 구조다. 온라인·오프라인 크롤링 결과는 Google Sheets의 후보 탭과 비교 탭으로 정리되고, 대시보드는 생성된 데이터 스냅샷과 포트폴리오 런타임 데이터를 읽어 화면에 표시한다. 행사기간, 온라인가, 오프라인가처럼 공개 가격 비교 흐름을 설명하는 값은 공개 가능한 예시로 유지했다.\n\n연결되는 시트는 공개하지 않는다. 구조만 요약하면 온라인 할인 후보, 식품·비식품 분류, 오프라인 가격표, 통합 비교, 코스트코 매입 이력, 판매 캐시와 일별 매출 데이터가 서로 연결된다. 공개 목업에서는 시트 이동 버튼을 누르면 실제 링크로 이동하지 않고 \"클릭시 해당 시트로 이동합니다.(공개버전 제한)\" 안내만 표시한다.\n\n업데이트 흐름은 월요일과 목요일 주기적 크롤링을 기준으로 한다. 크롤링이 온라인·오프라인 후보 데이터를 갱신하고, Google Sheets 동기화와 대시보드 데이터 생성 단계를 거쳐 공개되지 않는 실사용 대시보드에 반영된다. 포트폴리오 화면은 이후 매입 이력, 판매가, BEP, 일별 매출, 입고 상태를 함께 읽어 운영 판단에 사용된다. 공개 버전에서는 이 개인 운영 구간만 더미 처리했다.\n\n더미 페이지: ./demos/costco-dashboard/index.html",
        "searchText": "코스트코 포트폴리오 대시보드 목업 case ecommerce dashboard automation 코스트코 소싱, 매입, 매출 포트폴리오를 한 화면에서 판단하기 위해 만든 운영 대시보드를 공개 가능한 화면 구조와 더미 개인 판매 데이터로 재구성한 목업이다. costco dashboard portfolio crawler google-sheets dummy-demo 다음 행동 중심 운영 대시보드 해외판매 규정과 마진 동시 검토 날짜성 정책 자료 검증 시행착오 중심 작업 히스토리 공개/비공개 지식 분리 이 목업은 실제 사용 중인 코스트코 운영 대시보드를 공개 포트폴리오에서 설명하기 위해 만든 공개 버전이다. 화면 구조, 카테고리, 칼럼명, 차트와 css 흐름은 실사용 페이지의 형태를 따르되, 개인 판매 상품명, 매입가, 판매가, bep, 매출액 같은 비공개 운영 수치는 더미 데이터로 바꾸었다.\n\n목표는 상품 후보를 찾는 화면과 매입 이후 운영을 보는 화면을 분리하지 않고, 소싱 -> 가격 비교 -> 매입 이력 -> coupang wing/rocket growth 판매 상태 -> 재고와 입고 예외까지 이어지는 판단 흐름을 한 번에 보여주는 것이다.\n\n구현 방식은 대시보드 shell이 온라인 소싱, 오프라인 소싱, 매입 포트폴리오, 매출 포트폴리오 화면을 나누어 보여주는 구조다. 온라인·오프라인 크롤링 결과는 google sheets의 후보 탭과 비교 탭으로 정리되고, 대시보드는 생성된 데이터 스냅샷과 포트폴리오 런타임 데이터를 읽어 화면에 표시한다. 행사기간, 온라인가, 오프라인가처럼 공개 가격 비교 흐름을 설명하는 값은 공개 가능한 예시로 유지했다.\n\n연결되는 시트는 공개하지 않는다. 구조만 요약하면 온라인 할인 후보, 식품·비식품 분류, 오프라인 가격표, 통합 비교, 코스트코 매입 이력, 판매 캐시와 일별 매출 데이터가 서로 연결된다. 공개 목업에서는 시트 이동 버튼을 누르면 실제 링크로 이동하지 않고 \"클릭시 해당 시트로 이동합니다.(공개버전 제한)\" 안내만 표시한다.\n\n업데이트 흐름은 월요일과 목요일 주기적 크롤링을 기준으로 한다. 크롤링이 온라인·오프라인 후보 데이터를 갱신하고, google sheets 동기화와 대시보드 데이터 생성 단계를 거쳐 공개되지 않는 실사용 대시보드에 반영된다. 포트폴리오 화면은 이후 매입 이력, 판매가, bep, 일별 매출, 입고 상태를 함께 읽어 운영 판단에 사용된다. 공개 버전에서는 이 개인 운영 구간만 더미 처리했다.\n\n더미 페이지: ./demos/costco-dashboard/index.html"
      },
      {
        "id": "meritz-dashboard-portfolio-demo",
        "title": "메리츠 지점장 관리 대시보드 목업",
        "type": "case",
        "domains": [
          "insurance",
          "dashboard",
          "workflow",
          "portfolio"
        ],
        "summary": "후보자, 지점원, 계약/서류 후속 관리를 한 화면에서 판단하기 위해 만든 업무형 대시보드의 공개용 목업이다. 디자인 구조는 유지하고 개인 식별 값과 저장 동작은 공개 제한 처리했다.",
        "tags": [
          "meritz",
          "dashboard",
          "insurance",
          "workflow",
          "public-demo"
        ],
        "relatedNodes": [
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "instantiates"
          },
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "related-to"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "supports"
          },
          {
            "id": "customer-requirements-analysis",
            "title": "고객 요구사항 분석",
            "type": "derived-from"
          },
          {
            "id": "ai-workflow-career-positioning",
            "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
            "type": "supports"
          }
        ],
        "sources": [
          {
            "label": "더미 페이지",
            "url": "./demos/meritz-dashboard/index.html",
            "date": "2026-06-11",
            "type": "demo"
          }
        ],
        "period": {
          "start": "2026-05",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/meritz-dashboard-portfolio-demo.md",
        "lastUpdated": "2026-06-11",
        "body": "메리츠 지점장 관리 대시보드 목업은 후보자 관리, 지점원 관리, 계약/서류 후속 확인, 문구 자동화를 한 화면에서 처리하기 위해 만든 업무형 운영 도구를 공개 가능한 형태로 재구성한 것이다.\n\n원본 업무 도구의 디자인과 화면 흐름은 유지했다. 다만 공개 버전에서는 후보자명, 지점원명, 고객 이름, 배양코드, 위촉코드, 연락처, 상담 내용, 수기 메모, 상품/내용을 모두 더미 값으로 바꾸었다. 진행, 합격, 위촉, 희망시험, 경과, 구분, 차월, 상태, 전략구분, 진행단계, 최신수정일처럼 업무 흐름을 설명하는 값은 화면 구조 이해를 위해 유지했다.\n\n구현 방식은 원본 VM이나 원본 업무 자료에 연결하지 않는 정적 목업이다. 공개 페이지의 API 요청은 브라우저 안의 더미 데이터 라우터가 응답하며, 자료 새로 읽기, 메모 저장, 지점원 정보 수정, 재터치 처리, 문서 열기 같은 동작은 실제 저장이나 파일 접근 없이 공개 제한 메시지만 보여준다.\n\n이 목업의 목적은 보험 업무 데이터를 공개하는 것이 아니라, 실제 운영자가 후보자 상태, 지점원 상태, 후속 확인 대상을 빠르게 판단하도록 대시보드를 설계한 방식과 공개/비공개 분리 기준을 보여주는 것이다.",
        "searchText": "메리츠 지점장 관리 대시보드 목업 case insurance dashboard workflow portfolio 후보자, 지점원, 계약/서류 후속 관리를 한 화면에서 판단하기 위해 만든 업무형 대시보드의 공개용 목업이다. 디자인 구조는 유지하고 개인 식별 값과 저장 동작은 공개 제한 처리했다. meritz dashboard insurance workflow public-demo 다음 행동 중심 운영 대시보드 지점 온보딩 workflow 공개/비공개 지식 분리 고객 요구사항 분석 현업 문제를 ai agent 워크플로우로 전환하는 방식 메리츠 지점장 관리 대시보드 목업은 후보자 관리, 지점원 관리, 계약/서류 후속 확인, 문구 자동화를 한 화면에서 처리하기 위해 만든 업무형 운영 도구를 공개 가능한 형태로 재구성한 것이다.\n\n원본 업무 도구의 디자인과 화면 흐름은 유지했다. 다만 공개 버전에서는 후보자명, 지점원명, 고객 이름, 배양코드, 위촉코드, 연락처, 상담 내용, 수기 메모, 상품/내용을 모두 더미 값으로 바꾸었다. 진행, 합격, 위촉, 희망시험, 경과, 구분, 차월, 상태, 전략구분, 진행단계, 최신수정일처럼 업무 흐름을 설명하는 값은 화면 구조 이해를 위해 유지했다.\n\n구현 방식은 원본 vm이나 원본 업무 자료에 연결하지 않는 정적 목업이다. 공개 페이지의 api 요청은 브라우저 안의 더미 데이터 라우터가 응답하며, 자료 새로 읽기, 메모 저장, 지점원 정보 수정, 재터치 처리, 문서 열기 같은 동작은 실제 저장이나 파일 접근 없이 공개 제한 메시지만 보여준다.\n\n이 목업의 목적은 보험 업무 데이터를 공개하는 것이 아니라, 실제 운영자가 후보자 상태, 지점원 상태, 후속 확인 대상을 빠르게 판단하도록 대시보드를 설계한 방식과 공개/비공개 분리 기준을 보여주는 것이다."
      },
      {
        "id": "okf-compatible-knowledge-layer",
        "title": "OKF 호환 지식 운영 계층",
        "type": "tool",
        "domains": [
          "second-brain",
          "knowledge-management",
          "ai-agent"
        ],
        "summary": "기존 LLM Wiki와 프로젝트별 원본 체계를 유지하면서, 여러 AI Agent가 같은 지식을 읽을 수 있도록 메타데이터·내보내기·검증 계층을 추가한 구조다.",
        "tags": [
          "okf",
          "knowledge-graph",
          "metadata",
          "interoperability",
          "agent-readable"
        ],
        "relatedNodes": [
          {
            "id": "second-brain-search",
            "title": "Second Brain Search 구조",
            "type": "extends"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "cross-device-handoff-system",
            "title": "집과 회사 작업 연속성",
            "type": "supports"
          },
          {
            "id": "transactional-knowledge-refresh",
            "title": "검증·복구 가능한 지식 갱신",
            "type": "requires"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [
          {
            "label": "Open Knowledge Format 소개",
            "platform": "GOOGLE CLOUD",
            "url": "https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing"
          },
          {
            "label": "OKF 공개 규격",
            "platform": "GITHUB",
            "url": "https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md"
          }
        ],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/okf-compatible-knowledge-layer.md",
        "lastUpdated": "2026-07-13",
        "body": "목표는 기존 Second Brain을 새로운 규격으로 전면 교체하는 것이 아니라, 프로젝트별 원본 문서와 LLM Wiki 구조를 유지하면서 여러 AI Agent가 같은 지식을 안정적으로 읽게 만드는 것이었다.\n\n처음 구조는 사람이 문서를 찾아 읽는 데에는 충분했지만, 문서 유형, 최신성, 공개 범위, 원본과 생성 사본의 관계를 기계적으로 판별하기 어려웠다. 같은 내용을 원본과 내보내기 사본이 함께 담으면 그래프에서 중복 노드가 생기는 문제도 있었다.\n\n이를 개선하기 위해 문서 유형, 상태, 공개 범위, 작업 영역, 검증일을 공통 메타데이터로 정의하고, 원본과 생성 사본을 같은 지식으로 묶는 canonical identity를 도입했다. private 지식과 public 지식은 별도 내보내기 계층으로 분리하고, 공개 자료는 승인 목록과 검증을 모두 통과해야 생성되도록 구성했다.\n\n결과적으로 프로젝트 원본은 실행 기준으로 남고, Second Brain은 라우터와 요약 계층, OKF 호환 번들은 AI Agent가 읽는 공통 형식, GUI는 이를 탐색하는 소비자 역할로 분리됐다. 새로운 도구를 추가하더라도 원본을 복사하거나 전체 저장소를 다시 설계하지 않고 연결할 수 있다.\n\n재사용 가능한 원칙은 지식 시스템의 핵심이 문서 수가 아니라 권한 순서, 지식의 고유 식별자, 공개 경계, 검증 가능한 생성 과정이라는 점이다.",
        "searchText": "okf 호환 지식 운영 계층 tool second-brain knowledge-management ai-agent 기존 llm wiki와 프로젝트별 원본 체계를 유지하면서, 여러 ai agent가 같은 지식을 읽을 수 있도록 메타데이터·내보내기·검증 계층을 추가한 구조다. okf knowledge-graph metadata interoperability agent-readable second brain search 구조 공개/비공개 지식 분리 집과 회사 작업 연속성 검증·복구 가능한 지식 갱신 시행착오 중심 작업 히스토리 목표는 기존 second brain을 새로운 규격으로 전면 교체하는 것이 아니라, 프로젝트별 원본 문서와 llm wiki 구조를 유지하면서 여러 ai agent가 같은 지식을 안정적으로 읽게 만드는 것이었다.\n\n처음 구조는 사람이 문서를 찾아 읽는 데에는 충분했지만, 문서 유형, 최신성, 공개 범위, 원본과 생성 사본의 관계를 기계적으로 판별하기 어려웠다. 같은 내용을 원본과 내보내기 사본이 함께 담으면 그래프에서 중복 노드가 생기는 문제도 있었다.\n\n이를 개선하기 위해 문서 유형, 상태, 공개 범위, 작업 영역, 검증일을 공통 메타데이터로 정의하고, 원본과 생성 사본을 같은 지식으로 묶는 canonical identity를 도입했다. private 지식과 public 지식은 별도 내보내기 계층으로 분리하고, 공개 자료는 승인 목록과 검증을 모두 통과해야 생성되도록 구성했다.\n\n결과적으로 프로젝트 원본은 실행 기준으로 남고, second brain은 라우터와 요약 계층, okf 호환 번들은 ai agent가 읽는 공통 형식, gui는 이를 탐색하는 소비자 역할로 분리됐다. 새로운 도구를 추가하더라도 원본을 복사하거나 전체 저장소를 다시 설계하지 않고 연결할 수 있다.\n\n재사용 가능한 원칙은 지식 시스템의 핵심이 문서 수가 아니라 권한 순서, 지식의 고유 식별자, 공개 경계, 검증 가능한 생성 과정이라는 점이다."
      },
      {
        "id": "transactional-knowledge-refresh",
        "title": "검증·복구 가능한 지식 갱신",
        "type": "workflow",
        "domains": [
          "second-brain",
          "automation",
          "reliability"
        ],
        "summary": "지식 번들을 바로 덮어쓰지 않고 임시 생성, 검증, 정확한 파일 비교, 교체, 백업과 복구를 한 흐름으로 묶은 갱신 방식이다.",
        "tags": [
          "validation",
          "rollback",
          "reproducibility",
          "cross-device",
          "knowledge-refresh"
        ],
        "relatedNodes": [
          {
            "id": "okf-compatible-knowledge-layer",
            "title": "OKF 호환 지식 운영 계층",
            "type": "supports"
          },
          {
            "id": "cross-device-handoff-system",
            "title": "집과 회사 작업 연속성",
            "type": "improves"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "instantiates"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/transactional-knowledge-refresh.md",
        "lastUpdated": "2026-07-13",
        "body": "목표는 집과 회사처럼 서로 다른 환경에서도 생성된 지식 번들을 안전하게 갱신하고, 중간 실패가 발생해도 이전 정상 상태로 돌아갈 수 있게 만드는 것이었다.\n\n직접 덮어쓰기 방식은 생성 도중 일부 파일만 바뀌거나, 동기화 폴더가 부분 상태를 전파하거나, 오래된 잠금과 비정상 링크가 갱신 경계를 벗어나는 문제가 생길 수 있었다. 단순히 스크립트가 끝났다는 사실만으로는 결과가 동일한지도 증명하기 어려웠다.\n\n개선 과정에서는 동기화 폴더 밖에서 새 번들을 만들고, 계약 검사, 공개 범위 검사, 링크·메타데이터 검사와 상태 보고를 먼저 통과시켰다. 이후 파일 목록과 해시가 정확히 일치하는 준비본을 만든 뒤 한 번에 교체하고, 직전 상태는 별도 백업과 교체 직전 사본으로 이중 보호했다. 중단, 충돌, 오래된 잠금, 잘못된 링크를 의도적으로 주입하는 실패 테스트도 추가했다.\n\n결과는 특정 컴퓨터의 과거 대화에 의존하지 않고도 새 세션에서 상태를 복원하고, 동일한 지식 그래프를 다시 생성·검증할 수 있는 운영 흐름이다. 생성 시각만 달라지는 재실행에서는 실제 지식 문서가 불필요하게 변경되지 않도록 재현성도 확인했다.\n\n재사용 가능한 원칙은 자동화에서 성공 경로만 만드는 것으로는 부족하며, 검증 전 교체 금지, 원자적 교체, 복구 지점, 실패 주입, 재현성 확인까지 한 계약으로 묶어야 한다는 점이다.",
        "searchText": "검증·복구 가능한 지식 갱신 workflow second-brain automation reliability 지식 번들을 바로 덮어쓰지 않고 임시 생성, 검증, 정확한 파일 비교, 교체, 백업과 복구를 한 흐름으로 묶은 갱신 방식이다. validation rollback reproducibility cross-device knowledge-refresh okf 호환 지식 운영 계층 집과 회사 작업 연속성 공개/비공개 지식 분리 ai agent 품질 평가 관점 목표는 집과 회사처럼 서로 다른 환경에서도 생성된 지식 번들을 안전하게 갱신하고, 중간 실패가 발생해도 이전 정상 상태로 돌아갈 수 있게 만드는 것이었다.\n\n직접 덮어쓰기 방식은 생성 도중 일부 파일만 바뀌거나, 동기화 폴더가 부분 상태를 전파하거나, 오래된 잠금과 비정상 링크가 갱신 경계를 벗어나는 문제가 생길 수 있었다. 단순히 스크립트가 끝났다는 사실만으로는 결과가 동일한지도 증명하기 어려웠다.\n\n개선 과정에서는 동기화 폴더 밖에서 새 번들을 만들고, 계약 검사, 공개 범위 검사, 링크·메타데이터 검사와 상태 보고를 먼저 통과시켰다. 이후 파일 목록과 해시가 정확히 일치하는 준비본을 만든 뒤 한 번에 교체하고, 직전 상태는 별도 백업과 교체 직전 사본으로 이중 보호했다. 중단, 충돌, 오래된 잠금, 잘못된 링크를 의도적으로 주입하는 실패 테스트도 추가했다.\n\n결과는 특정 컴퓨터의 과거 대화에 의존하지 않고도 새 세션에서 상태를 복원하고, 동일한 지식 그래프를 다시 생성·검증할 수 있는 운영 흐름이다. 생성 시각만 달라지는 재실행에서는 실제 지식 문서가 불필요하게 변경되지 않도록 재현성도 확인했다.\n\n재사용 가능한 원칙은 자동화에서 성공 경로만 만드는 것으로는 부족하며, 검증 전 교체 금지, 원자적 교체, 복구 지점, 실패 주입, 재현성 확인까지 한 계약으로 묶어야 한다는 점이다."
      },
      {
        "id": "integrated-commerce-profit-settlement-dashboard",
        "title": "통합 커머스 손익·정산 대시보드",
        "type": "case",
        "domains": [
          "ecommerce",
          "dashboard",
          "data-modeling",
          "operations"
        ],
        "summary": "판매, 매입원가, 채널 비용, 영업이익과 실제 정산 흐름을 한 화면에서 보되 서로 다른 회계 관점을 섞지 않도록 설계한 운영 대시보드다.",
        "tags": [
          "commerce",
          "profitability",
          "settlement",
          "data-quality",
          "dashboard"
        ],
        "relatedNodes": [
          {
            "id": "costco-dashboard-portfolio-demo",
            "title": "코스트코 포트폴리오 대시보드 목업",
            "type": "extends"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "instantiates"
          },
          {
            "id": "fifo-inventory-cost-ledger-design",
            "title": "FIFO 재고·원가 원장 설계",
            "type": "requires"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-07",
          "end": "2026-08"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/integrated-commerce-profit-settlement-dashboard.md",
        "lastUpdated": "2026-08-25",
        "body": "목표는 판매량과 매출만 보여주는 화면을 넘어, 매입원가, 매출총이익, 채널 비용, 영업이익, 실제 정산 흐름을 한 화면에서 판단할 수 있는 운영 도구를 만드는 것이었다.\n\n시행착오는 판매 채널과 배송 방식이 하나의 차원처럼 섞이고, 원가가 연결되지 않은 판매까지 손익에 포함되며, 판매 원본과 정산 원본의 기간이 다른 상태에서 숫자가 하나로 합쳐지는 문제였다. 주문상품별 손익과 실제 현금 지급 흐름도 같은 지표로 보면 중복이나 오해가 생겼다.\n\n개선 과정에서 판매 채널과 이행 방식을 분리하고, 원가·수수료가 연결되지 않은 판매는 추정값으로 메우지 않고 예외로 표시했다. 서로 다른 원본은 공통 집계일까지 계산하며, 주문상품 손익과 현금 정산 원장을 별도 관점으로 제공했다. 동일 정산 자료는 내용 기반으로 중복을 막고, 같은 기간에 다른 내용이 들어오면 덮어쓰지 않고 중단하도록 설계했다. 취소는 삭제가 아니라 음수 이벤트로 남긴다.\n\n결과는 단순 조회 화면이 아니라, 숫자의 완전성과 기준 기간을 함께 보여주고 다음 확인 대상을 드러내는 운영 판단 도구로 확장됐다. 공개 포트폴리오에는 실제 상품, 주문, 정산 금액 없이 데이터 계약과 판단 구조만 담는다.\n\n재사용 가능한 원칙은 업무 대시보드가 모든 숫자를 하나로 합치는 화면이 아니라, 서로 다른 관점과 불완전한 연결 상태를 명시적으로 분리해 잘못된 결론을 막는 도구여야 한다는 점이다.",
        "searchText": "통합 커머스 손익·정산 대시보드 case ecommerce dashboard data-modeling operations 판매, 매입원가, 채널 비용, 영업이익과 실제 정산 흐름을 한 화면에서 보되 서로 다른 회계 관점을 섞지 않도록 설계한 운영 대시보드다. commerce profitability settlement data-quality dashboard 코스트코 포트폴리오 대시보드 목업 다음 행동 중심 운영 대시보드 fifo 재고·원가 원장 설계 날짜성 정책 자료 검증 공개/비공개 지식 분리 시행착오 중심 작업 히스토리 목표는 판매량과 매출만 보여주는 화면을 넘어, 매입원가, 매출총이익, 채널 비용, 영업이익, 실제 정산 흐름을 한 화면에서 판단할 수 있는 운영 도구를 만드는 것이었다.\n\n시행착오는 판매 채널과 배송 방식이 하나의 차원처럼 섞이고, 원가가 연결되지 않은 판매까지 손익에 포함되며, 판매 원본과 정산 원본의 기간이 다른 상태에서 숫자가 하나로 합쳐지는 문제였다. 주문상품별 손익과 실제 현금 지급 흐름도 같은 지표로 보면 중복이나 오해가 생겼다.\n\n개선 과정에서 판매 채널과 이행 방식을 분리하고, 원가·수수료가 연결되지 않은 판매는 추정값으로 메우지 않고 예외로 표시했다. 서로 다른 원본은 공통 집계일까지 계산하며, 주문상품 손익과 현금 정산 원장을 별도 관점으로 제공했다. 동일 정산 자료는 내용 기반으로 중복을 막고, 같은 기간에 다른 내용이 들어오면 덮어쓰지 않고 중단하도록 설계했다. 취소는 삭제가 아니라 음수 이벤트로 남긴다.\n\n결과는 단순 조회 화면이 아니라, 숫자의 완전성과 기준 기간을 함께 보여주고 다음 확인 대상을 드러내는 운영 판단 도구로 확장됐다. 공개 포트폴리오에는 실제 상품, 주문, 정산 금액 없이 데이터 계약과 판단 구조만 담는다.\n\n재사용 가능한 원칙은 업무 대시보드가 모든 숫자를 하나로 합치는 화면이 아니라, 서로 다른 관점과 불완전한 연결 상태를 명시적으로 분리해 잘못된 결론을 막는 도구여야 한다는 점이다."
      },
      {
        "id": "fifo-inventory-cost-ledger-design",
        "title": "FIFO 재고·원가 원장 설계",
        "type": "scenario",
        "domains": [
          "ecommerce",
          "data-modeling",
          "accounting",
          "operations"
        ],
        "summary": "여러 판매 채널이 공유하는 재고의 원가를 한 번씩 배분하고, 재결제·묶음 매입·반품을 추적하는 FIFO 원장 설계와 적용 사례다.",
        "tags": [
          "fifo",
          "inventory",
          "cost-ledger",
          "exceptions",
          "event-identity",
          "unit-conversion"
        ],
        "relatedNodes": [
          {
            "id": "integrated-commerce-profit-settlement-dashboard",
            "title": "통합 커머스 손익·정산 대시보드",
            "type": "supports"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "improves"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-08",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/fifo-inventory-cost-ledger-design.md",
        "lastUpdated": "2026-12-10",
        "body": "목표는 여러 판매 채널이 같은 실물 재고를 공유하는 환경에서 매입 lot을 한 번만 배분하고, 판매와 반품의 원가 흐름을 추적 가능한 원장으로 설계하는 것이었다.\n\n시행착오 가능성은 채널마다 별도 원가 pool을 만들면 같은 재고가 중복 배분되고, 이미 소진된 lot의 매입 반품이 발생했을 때 과거 판매 원가를 다시 쓰면 마감된 기간의 손익이 바뀐다는 점이었다. 잠정 판매와 확정 판매, 서로 다른 원본에 나타난 같은 사건도 식별자가 없으면 이중 반영될 수 있다.\n\n개선 설계는 하나의 공유 FIFO 원장을 중심으로 확정·잠정 판매 상태와 사건 식별자를 유지한다. 소진된 lot의 반품 차이는 과거 판매를 수정하는 대신 반품이 발생한 기간의 조정으로 남긴다. lot, 상품 연결, 중복 사건, 고객 반품이 불명확하면 임의 추정하지 않고 예외 목록으로 보낸다.\n\n후속 작업에서는 취소 후 재결제를 원매입일에 연결하고, 품목 할인과 주문 할인을 구분해 실결제액과 대사했다. 묶음 매입은 확인된 판매 옵션 단위로 환산했다. 확인된 FIFO 원가는 일부 현금 정산 손익 산정에 반영됐으며, 새로 추가된 판매 채널까지 포함하는 전체 손익 통합은 진행 중이다.\n\n재사용 가능한 원칙은 원가 원장이 평균값을 채우는 계산기가 아니라, 사건의 순서와 정체성을 보존하고 설명할 수 없는 항목을 예외로 남기는 감사 가능한 기록이어야 한다는 점이다.",
        "searchText": "fifo 재고·원가 원장 설계 scenario ecommerce data-modeling accounting operations 여러 판매 채널이 공유하는 재고의 원가를 한 번씩 배분하고, 재결제·묶음 매입·반품을 추적하는 fifo 원장 설계와 적용 사례다. fifo inventory cost-ledger exceptions event-identity unit-conversion 통합 커머스 손익·정산 대시보드 다음 행동 중심 운영 대시보드 시행착오 중심 작업 히스토리 공개/비공개 지식 분리 목표는 여러 판매 채널이 같은 실물 재고를 공유하는 환경에서 매입 lot을 한 번만 배분하고, 판매와 반품의 원가 흐름을 추적 가능한 원장으로 설계하는 것이었다.\n\n시행착오 가능성은 채널마다 별도 원가 pool을 만들면 같은 재고가 중복 배분되고, 이미 소진된 lot의 매입 반품이 발생했을 때 과거 판매 원가를 다시 쓰면 마감된 기간의 손익이 바뀐다는 점이었다. 잠정 판매와 확정 판매, 서로 다른 원본에 나타난 같은 사건도 식별자가 없으면 이중 반영될 수 있다.\n\n개선 설계는 하나의 공유 fifo 원장을 중심으로 확정·잠정 판매 상태와 사건 식별자를 유지한다. 소진된 lot의 반품 차이는 과거 판매를 수정하는 대신 반품이 발생한 기간의 조정으로 남긴다. lot, 상품 연결, 중복 사건, 고객 반품이 불명확하면 임의 추정하지 않고 예외 목록으로 보낸다.\n\n후속 작업에서는 취소 후 재결제를 원매입일에 연결하고, 품목 할인과 주문 할인을 구분해 실결제액과 대사했다. 묶음 매입은 확인된 판매 옵션 단위로 환산했다. 확인된 fifo 원가는 일부 현금 정산 손익 산정에 반영됐으며, 새로 추가된 판매 채널까지 포함하는 전체 손익 통합은 진행 중이다.\n\n재사용 가능한 원칙은 원가 원장이 평균값을 채우는 계산기가 아니라, 사건의 순서와 정체성을 보존하고 설명할 수 없는 항목을 예외로 남기는 감사 가능한 기록이어야 한다는 점이다."
      },
      {
        "id": "insurance-partner-education-portal",
        "title": "보험 파트너 교육 포털",
        "type": "case",
        "domains": [
          "insurance",
          "education",
          "mobile",
          "workflow"
        ],
        "summary": "관리자용 운영 화면과 분리해, 시험 이후 온보딩·필수교육·상황 중심 상품 학습을 모바일에서 이어가도록 만든 교육 포털이다.",
        "tags": [
          "insurance",
          "onboarding",
          "education",
          "mobile-portal",
          "content-design"
        ],
        "relatedNodes": [
          {
            "id": "meritz-dashboard-portfolio-demo",
            "title": "메리츠 지점장 관리 대시보드 목업",
            "type": "extends"
          },
          {
            "id": "branch-onboarding-workflow",
            "title": "지점 온보딩 Workflow",
            "type": "instantiates"
          },
          {
            "id": "education-visual-onboarding",
            "title": "초보자 교육 시각화",
            "type": "improves"
          },
          {
            "id": "mobile-cardnews-production-workflow",
            "title": "모바일 카드뉴스 제작 워크플로우",
            "type": "requires"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-06",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-partner-education-portal.md",
        "lastUpdated": "2026-07-03",
        "body": "목표는 시험 합격 이후의 온보딩과 필수교육을 모바일에서 이어가되, 관리자용 후보자·계약 관리 화면과 교육 대상자의 화면을 분리하는 것이었다.\n\n처음에는 기존 관리 화면 안에 교육 정보를 함께 넣을 수 있었지만, 운영 데이터와 교육 콘텐츠의 목적이 다르고 공개 범위도 달랐다. 상품 목록을 외우게 하는 방식 역시 실제 상담 상황에서 무엇을 먼저 확인해야 하는지 연결하기 어려웠다.\n\n개선 과정에서 교육 포털을 별도 모바일 영역으로 분리하고, 시험 이후 진행 절차와 필수교육을 단계별 카드로 구성했다. 상품명보다 고객 상황에서 출발해 관련 상품군과 보장 빈칸으로 연결하는 학습 구조를 적용했으며, 신입과 경력 기준은 해당자에게 필요한 흐름만 보이도록 분기했다. 약관, 한도, 제도처럼 바뀌는 내용은 화면에 고정하지 않고 최신 원본을 확인한 뒤 반영하도록 경계를 뒀다.\n\n결과는 관리자용 운영 도구를 건드리지 않으면서 파트너 교육 흐름을 확장한 모바일 포털이다. 원본 작업 기록 기준으로 화면 스크립트와 서버 검증, 모바일 폭에서의 가로 넘침 확인을 통과했다. 공개 노드에는 개인별 진행 상태, 내부 교육자료, 보상 체계와 영업 실데이터를 포함하지 않는다.\n\n재사용 가능한 원칙은 교육형 업무 도구가 정보를 많이 보여주는 화면이 아니라, 사용자의 현재 단계와 실제 상황을 기준으로 다음 학습 행동을 줄여주는 구조여야 한다는 점이다.",
        "searchText": "보험 파트너 교육 포털 case insurance education mobile workflow 관리자용 운영 화면과 분리해, 시험 이후 온보딩·필수교육·상황 중심 상품 학습을 모바일에서 이어가도록 만든 교육 포털이다. insurance onboarding education mobile-portal content-design 메리츠 지점장 관리 대시보드 목업 지점 온보딩 workflow 초보자 교육 시각화 모바일 카드뉴스 제작 워크플로우 날짜성 정책 자료 검증 공개/비공개 지식 분리 목표는 시험 합격 이후의 온보딩과 필수교육을 모바일에서 이어가되, 관리자용 후보자·계약 관리 화면과 교육 대상자의 화면을 분리하는 것이었다.\n\n처음에는 기존 관리 화면 안에 교육 정보를 함께 넣을 수 있었지만, 운영 데이터와 교육 콘텐츠의 목적이 다르고 공개 범위도 달랐다. 상품 목록을 외우게 하는 방식 역시 실제 상담 상황에서 무엇을 먼저 확인해야 하는지 연결하기 어려웠다.\n\n개선 과정에서 교육 포털을 별도 모바일 영역으로 분리하고, 시험 이후 진행 절차와 필수교육을 단계별 카드로 구성했다. 상품명보다 고객 상황에서 출발해 관련 상품군과 보장 빈칸으로 연결하는 학습 구조를 적용했으며, 신입과 경력 기준은 해당자에게 필요한 흐름만 보이도록 분기했다. 약관, 한도, 제도처럼 바뀌는 내용은 화면에 고정하지 않고 최신 원본을 확인한 뒤 반영하도록 경계를 뒀다.\n\n결과는 관리자용 운영 도구를 건드리지 않으면서 파트너 교육 흐름을 확장한 모바일 포털이다. 원본 작업 기록 기준으로 화면 스크립트와 서버 검증, 모바일 폭에서의 가로 넘침 확인을 통과했다. 공개 노드에는 개인별 진행 상태, 내부 교육자료, 보상 체계와 영업 실데이터를 포함하지 않는다.\n\n재사용 가능한 원칙은 교육형 업무 도구가 정보를 많이 보여주는 화면이 아니라, 사용자의 현재 단계와 실제 상황을 기준으로 다음 학습 행동을 줄여주는 구조여야 한다는 점이다."
      },
      {
        "id": "mobile-cardnews-production-workflow",
        "title": "모바일 카드뉴스 제작 워크플로우",
        "type": "workflow",
        "domains": [
          "education",
          "content",
          "automation",
          "mobile"
        ],
        "summary": "검토 가능한 원고 데이터를 기준으로 카드별 HTML과 이미지를 재생성하고, 모바일 가독성과 최신성 경계를 확인하는 콘텐츠 제작 흐름이다.",
        "tags": [
          "cardnews",
          "json",
          "html",
          "rendering",
          "mobile-qa"
        ],
        "relatedNodes": [
          {
            "id": "insurance-partner-education-portal",
            "title": "보험 파트너 교육 포털",
            "type": "supports"
          },
          {
            "id": "education-visual-onboarding",
            "title": "초보자 교육 시각화",
            "type": "instantiates"
          },
          {
            "id": "prompt-library-ecommerce-detail-pages",
            "title": "이커머스 상세페이지 Prompt Library",
            "type": "related-to"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "ai-agent-quality-evaluation",
            "title": "AI Agent 품질 평가 관점",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/mobile-cardnews-production-workflow.md",
        "lastUpdated": "2026-07-03",
        "body": "목표는 교육 내용을 매번 수작업으로 배치하지 않고, 사람이 검토할 수 있는 원고 데이터를 기준으로 모바일 카드뉴스를 반복 생성하는 것이었다.\n\n시행착오는 긴 설명을 이미지 안에 넣으면 작은 화면에서 읽기 어렵고, 약관·금액·상품 조건처럼 바뀌는 내용을 이미지에 고정하면 수정과 검증이 어려워진다는 점이었다. 무인 자동 생성은 보험·금융 교육 문구의 검수 책임과도 맞지 않았다.\n\n개선 과정에서는 원고를 카드 단위의 구조화된 데이터로 작성하고, 문구를 먼저 검토한 뒤 필요한 이미지를 연결해 HTML 또는 PNG로 렌더하도록 분리했다. 한 묶음은 짧은 카드 흐름으로 제한하고, 이미지는 가로형 프레임과 contain 기준을 사용한다. 긴 설명과 시간에 따라 바뀌는 정보는 이미지가 아니라 포털의 텍스트 계층에 둔다. 마지막에는 모바일 화면에서 글자 잘림, 이미지 겹침, 과밀도를 확인한다.\n\n결과는 원고, 이미지 자산, 렌더 결과를 분리해 수정과 재생성이 가능한 제작 도구다. 확정된 산출물만 교육 포털에 연결하며, 내부 시책·수수료·개인별 운영 정보는 카드 문구와 이미지에서 제외한다.\n\n재사용 가능한 원칙은 생성 자동화보다 검토 가능한 입력, 재생성 가능한 출력, 최신성에 따른 표현 계층 분리, 실제 사용 화면에서의 품질 확인이 먼저라는 점이다.",
        "searchText": "모바일 카드뉴스 제작 워크플로우 workflow education content automation mobile 검토 가능한 원고 데이터를 기준으로 카드별 html과 이미지를 재생성하고, 모바일 가독성과 최신성 경계를 확인하는 콘텐츠 제작 흐름이다. cardnews json html rendering mobile-qa 보험 파트너 교육 포털 초보자 교육 시각화 이커머스 상세페이지 prompt library 날짜성 정책 자료 검증 ai agent 품질 평가 관점 목표는 교육 내용을 매번 수작업으로 배치하지 않고, 사람이 검토할 수 있는 원고 데이터를 기준으로 모바일 카드뉴스를 반복 생성하는 것이었다.\n\n시행착오는 긴 설명을 이미지 안에 넣으면 작은 화면에서 읽기 어렵고, 약관·금액·상품 조건처럼 바뀌는 내용을 이미지에 고정하면 수정과 검증이 어려워진다는 점이었다. 무인 자동 생성은 보험·금융 교육 문구의 검수 책임과도 맞지 않았다.\n\n개선 과정에서는 원고를 카드 단위의 구조화된 데이터로 작성하고, 문구를 먼저 검토한 뒤 필요한 이미지를 연결해 html 또는 png로 렌더하도록 분리했다. 한 묶음은 짧은 카드 흐름으로 제한하고, 이미지는 가로형 프레임과 contain 기준을 사용한다. 긴 설명과 시간에 따라 바뀌는 정보는 이미지가 아니라 포털의 텍스트 계층에 둔다. 마지막에는 모바일 화면에서 글자 잘림, 이미지 겹침, 과밀도를 확인한다.\n\n결과는 원고, 이미지 자산, 렌더 결과를 분리해 수정과 재생성이 가능한 제작 도구다. 확정된 산출물만 교육 포털에 연결하며, 내부 시책·수수료·개인별 운영 정보는 카드 문구와 이미지에서 제외한다.\n\n재사용 가능한 원칙은 생성 자동화보다 검토 가능한 입력, 재생성 가능한 출력, 최신성에 따른 표현 계층 분리, 실제 사용 화면에서의 품질 확인이 먼저라는 점이다."
      },
      {
        "id": "evidence-based-marketplace-sourcing",
        "title": "근거 기반 멀티마켓 소싱",
        "type": "case",
        "domains": [
          "ecommerce",
          "sourcing",
          "data-quality",
          "operations"
        ],
        "summary": "국내 구매 후보와 여러 재판매 마켓을 비교할 때 상품 정체성, 실행 상태, 구매 판정, 근거 최신성을 분리해 판단하는 소싱 방식이다.",
        "tags": [
          "sourcing",
          "product-identity",
          "evidence",
          "marketplace",
          "exceptions"
        ],
        "relatedNodes": [
          {
            "id": "global-commerce-regulation-margin",
            "title": "해외판매 규정과 마진 동시 검토",
            "type": "extends"
          },
          {
            "id": "brand-channel-validation",
            "title": "브랜드 자산의 채널 검증",
            "type": "requires"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "instantiates"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-10",
          "end": "2026-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/evidence-based-marketplace-sourcing.md",
        "lastUpdated": "2026-11-12",
        "body": "목표는 국내 구매 후보와 여러 재판매 마켓의 수요·가격·정산 조건을 비교하면서, 같은 상품과 옵션을 보고 있는지 먼저 증명하는 소싱 도구를 만드는 것이었다.\n\n시행착오는 상품명과 색상명만 비교하면 다른 지역판이나 세트 구성이 섞이고, 예상 수요를 실제 판매처럼 해석하거나 조회 실패를 품절로 처리하면 잘못된 구매 판단이 만들어진다는 점이었다. 과거에 저장한 판정과 현재 가격의 유효성도 하나의 상태로 표현하기 어려웠다.\n\n개선 과정에서는 공식 제조사 전체 품번과 원본 옵션을 상품 연결의 출발점으로 삼았다. 브랜드, 지역, 구성, 사이즈는 별도로 확인한다. 실행 성공, 명시적 미발견, 접근 제한, 시간 초과를 구분하고, 구매 판정과 근거가 확인된 시점도 독립 상태로 관리한다. 실제 판매 근거와 예상 수요, 확정 품절과 미확인, 현재 가격과 만료된 가격을 같은 값으로 합치지 않는다.\n\n결과는 단순한 최저가 검색이 아니라, 어떤 근거로 비교했고 무엇이 아직 불확실한지 설명하는 소싱 판정 흐름으로 확장됐다. 공개 노드에는 실제 상품, 가격, 계정, 구매 내역과 운영 설정을 포함하지 않는다.\n\n재사용 가능한 원칙은 자동 소싱에서 추천 결과보다 먼저 상품 정체성, 실행 결과, 판정, 근거 최신성을 분리해야 잘못된 자동 구매 신호를 막을 수 있다는 점이다.",
        "searchText": "근거 기반 멀티마켓 소싱 case ecommerce sourcing data-quality operations 국내 구매 후보와 여러 재판매 마켓을 비교할 때 상품 정체성, 실행 상태, 구매 판정, 근거 최신성을 분리해 판단하는 소싱 방식이다. sourcing product-identity evidence marketplace exceptions 해외판매 규정과 마진 동시 검토 브랜드 자산의 채널 검증 날짜성 정책 자료 검증 다음 행동 중심 운영 대시보드 시행착오 중심 작업 히스토리 목표는 국내 구매 후보와 여러 재판매 마켓의 수요·가격·정산 조건을 비교하면서, 같은 상품과 옵션을 보고 있는지 먼저 증명하는 소싱 도구를 만드는 것이었다.\n\n시행착오는 상품명과 색상명만 비교하면 다른 지역판이나 세트 구성이 섞이고, 예상 수요를 실제 판매처럼 해석하거나 조회 실패를 품절로 처리하면 잘못된 구매 판단이 만들어진다는 점이었다. 과거에 저장한 판정과 현재 가격의 유효성도 하나의 상태로 표현하기 어려웠다.\n\n개선 과정에서는 공식 제조사 전체 품번과 원본 옵션을 상품 연결의 출발점으로 삼았다. 브랜드, 지역, 구성, 사이즈는 별도로 확인한다. 실행 성공, 명시적 미발견, 접근 제한, 시간 초과를 구분하고, 구매 판정과 근거가 확인된 시점도 독립 상태로 관리한다. 실제 판매 근거와 예상 수요, 확정 품절과 미확인, 현재 가격과 만료된 가격을 같은 값으로 합치지 않는다.\n\n결과는 단순한 최저가 검색이 아니라, 어떤 근거로 비교했고 무엇이 아직 불확실한지 설명하는 소싱 판정 흐름으로 확장됐다. 공개 노드에는 실제 상품, 가격, 계정, 구매 내역과 운영 설정을 포함하지 않는다.\n\n재사용 가능한 원칙은 자동 소싱에서 추천 결과보다 먼저 상품 정체성, 실행 결과, 판정, 근거 최신성을 분리해야 잘못된 자동 구매 신호를 막을 수 있다는 점이다."
      },
      {
        "id": "settlement-source-precedence",
        "title": "정산 원본 우선순위와 잠정 상태",
        "type": "workflow",
        "domains": [
          "ecommerce",
          "accounting",
          "data-quality",
          "dashboard"
        ],
        "summary": "확정 리포트가 책임지는 범위만 대체하고, 정산과 원가가 확인된 손익을 잠정 판매 및 계산 불가 금액과 구분하는 기준이다.",
        "tags": [
          "settlement",
          "source-precedence",
          "provisional",
          "recognition-date",
          "reconciliation",
          "subtotal",
          "missing-fees"
        ],
        "relatedNodes": [
          {
            "id": "integrated-commerce-profit-settlement-dashboard",
            "title": "통합 커머스 손익·정산 대시보드",
            "type": "improves"
          },
          {
            "id": "fifo-inventory-cost-ledger-design",
            "title": "FIFO 재고·원가 원장 설계",
            "type": "requires"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-08",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/settlement-source-precedence.md",
        "lastUpdated": "2026-12-10",
        "body": "목표는 판매 API와 실제 정산 리포트가 서로 다른 시점과 범위를 보여줄 때, 확정값과 잠정값을 섞지 않고 손익과 현금 흐름을 이어가는 것이었다.\n\n시행착오는 최신 정산 파일이 들어왔다는 이유로 전체 판매 데이터를 대체하면 다른 판매 방식의 정상 행까지 사라지고, 아직 정산 범위에 포함되지 않은 판매가 누락되는 문제였다. 발생일과 매출 인식일을 하나로 취급하면 취소와 지급 흐름의 기간도 왜곡됐다.\n\n개선 과정에서는 확정 리포트가 실제로 포함하는 판매 방식과 인식일 구간만 대체한다. 범위 밖의 판매는 삭제하지 않고 잠정 상태로 유지하며, 주문상품 손익과 현금 지급 원장은 서로 다른 관점으로 계산한다. 중복 자료와 같은 기간의 상충 자료는 조용히 덮어쓰지 않고 중단하거나 예외로 보낸다.\n\n현금 정산의 확정 손익 소계에는 정산이 확정되고 FIFO 원가와 필요한 비용을 확인해 계산할 수 있는 건만 합산한다. 명시적으로 0인 수수료는 0으로 보존하고 값이 빠진 수수료는 미확인으로 남긴다. 잠정 판매가 포함된 집계 기간은 확정 소계에서 제외하고, 미확정 범위의 규모는 순매출로 따로 표시한다.\n\n결과는 숫자를 하나로 맞추는 화면이 아니라, 어떤 원본이 어느 범위를 확정했고 무엇이 아직 잠정인지 설명할 수 있는 정산 데이터 계약이 됐다. 공개 노드에는 실제 주문 행, 정산 금액과 원본 파일을 포함하지 않는다.\n\n재사용 가능한 원칙은 더 신뢰할 수 있는 원본이 들어와도 전체 데이터를 일괄 대체하지 말고, 그 원본이 책임지는 범위만 바꾸며 나머지 불확실성을 상태로 보존해야 한다는 점이다.",
        "searchText": "정산 원본 우선순위와 잠정 상태 workflow ecommerce accounting data-quality dashboard 확정 리포트가 책임지는 범위만 대체하고, 정산과 원가가 확인된 손익을 잠정 판매 및 계산 불가 금액과 구분하는 기준이다. settlement source-precedence provisional recognition-date reconciliation subtotal missing-fees 통합 커머스 손익·정산 대시보드 fifo 재고·원가 원장 설계 다음 행동 중심 운영 대시보드 공개/비공개 지식 분리 시행착오 중심 작업 히스토리 목표는 판매 api와 실제 정산 리포트가 서로 다른 시점과 범위를 보여줄 때, 확정값과 잠정값을 섞지 않고 손익과 현금 흐름을 이어가는 것이었다.\n\n시행착오는 최신 정산 파일이 들어왔다는 이유로 전체 판매 데이터를 대체하면 다른 판매 방식의 정상 행까지 사라지고, 아직 정산 범위에 포함되지 않은 판매가 누락되는 문제였다. 발생일과 매출 인식일을 하나로 취급하면 취소와 지급 흐름의 기간도 왜곡됐다.\n\n개선 과정에서는 확정 리포트가 실제로 포함하는 판매 방식과 인식일 구간만 대체한다. 범위 밖의 판매는 삭제하지 않고 잠정 상태로 유지하며, 주문상품 손익과 현금 지급 원장은 서로 다른 관점으로 계산한다. 중복 자료와 같은 기간의 상충 자료는 조용히 덮어쓰지 않고 중단하거나 예외로 보낸다.\n\n현금 정산의 확정 손익 소계에는 정산이 확정되고 fifo 원가와 필요한 비용을 확인해 계산할 수 있는 건만 합산한다. 명시적으로 0인 수수료는 0으로 보존하고 값이 빠진 수수료는 미확인으로 남긴다. 잠정 판매가 포함된 집계 기간은 확정 소계에서 제외하고, 미확정 범위의 규모는 순매출로 따로 표시한다.\n\n결과는 숫자를 하나로 맞추는 화면이 아니라, 어떤 원본이 어느 범위를 확정했고 무엇이 아직 잠정인지 설명할 수 있는 정산 데이터 계약이 됐다. 공개 노드에는 실제 주문 행, 정산 금액과 원본 파일을 포함하지 않는다.\n\n재사용 가능한 원칙은 더 신뢰할 수 있는 원본이 들어와도 전체 데이터를 일괄 대체하지 말고, 그 원본이 책임지는 범위만 바꾸며 나머지 불확실성을 상태로 보존해야 한다는 점이다."
      },
      {
        "id": "return-resale-event-identity",
        "title": "반품·재판매 사건 정체성 검증",
        "type": "insight",
        "domains": [
          "ecommerce",
          "inventory",
          "accounting",
          "audit"
        ],
        "summary": "반품된 재고가 실제로 다시 판매됐는지 별도 증거로 연결하고, 취소나 추정 상태를 재판매 사실로 간주하지 않는 감사 원칙이다.",
        "tags": [
          "returns",
          "resale",
          "event-identity",
          "inventory",
          "auditability"
        ],
        "relatedNodes": [
          {
            "id": "fifo-inventory-cost-ledger-design",
            "title": "FIFO 재고·원가 원장 설계",
            "type": "improves"
          },
          {
            "id": "settlement-source-precedence",
            "title": "정산 원본 우선순위와 잠정 상태",
            "type": "requires"
          },
          {
            "id": "integrated-commerce-profit-settlement-dashboard",
            "title": "통합 커머스 손익·정산 대시보드",
            "type": "supports"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "instantiates"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "applies-to"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-09",
          "end": "2026-10"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/return-resale-event-identity.md",
        "lastUpdated": "2026-10-16",
        "body": "목표는 판매 취소, 반품 입고, 재고 상태, 이후 재판매가 서로 다른 원본에 기록되는 환경에서 같은 사건을 중복 또는 추정으로 연결하지 않는 것이었다.\n\n시행착오는 원판매가 취소됐다는 사실만으로 해당 상품이 다시 판매됐다고 간주하거나, 생성된 재고 상태가 실제 확인 내용과 다를 때 자동 상태를 우선하면 원가와 재고가 함께 틀어지는 문제였다.\n\n개선 과정에서는 반품 입고와 이후 재판매를 각각 독립 사건으로 보존하고, 실제 재판매 원본과 일대일로 연결되는 경우에만 재판매로 확정한다. 회수됐지만 판매되지 않은 상태와 아직 회수되지 않은 상태를 구분하며, 사람이 확인한 재고 처분 상태가 상충하는 생성 결과보다 우선하도록 했다. 연결되지 않은 항목은 추정값 대신 예외 목록에 남긴다.\n\n결과는 반품을 단순한 음수 매출로 처리하지 않고 재고와 원가 흐름까지 추적할 수 있는 감사 가능한 구조가 됐다. 공개 노드에는 상품별 반품 내역, 판매 행과 금액을 포함하지 않는다.\n\n재사용 가능한 원칙은 한 사건의 취소가 다른 사건의 발생을 증명하지 않으며, 재고 이동과 재판매는 각각의 근거와 식별자로 연결해야 한다는 점이다.",
        "searchText": "반품·재판매 사건 정체성 검증 insight ecommerce inventory accounting audit 반품된 재고가 실제로 다시 판매됐는지 별도 증거로 연결하고, 취소나 추정 상태를 재판매 사실로 간주하지 않는 감사 원칙이다. returns resale event-identity inventory auditability fifo 재고·원가 원장 설계 정산 원본 우선순위와 잠정 상태 통합 커머스 손익·정산 대시보드 다음 행동 중심 운영 대시보드 공개/비공개 지식 분리 목표는 판매 취소, 반품 입고, 재고 상태, 이후 재판매가 서로 다른 원본에 기록되는 환경에서 같은 사건을 중복 또는 추정으로 연결하지 않는 것이었다.\n\n시행착오는 원판매가 취소됐다는 사실만으로 해당 상품이 다시 판매됐다고 간주하거나, 생성된 재고 상태가 실제 확인 내용과 다를 때 자동 상태를 우선하면 원가와 재고가 함께 틀어지는 문제였다.\n\n개선 과정에서는 반품 입고와 이후 재판매를 각각 독립 사건으로 보존하고, 실제 재판매 원본과 일대일로 연결되는 경우에만 재판매로 확정한다. 회수됐지만 판매되지 않은 상태와 아직 회수되지 않은 상태를 구분하며, 사람이 확인한 재고 처분 상태가 상충하는 생성 결과보다 우선하도록 했다. 연결되지 않은 항목은 추정값 대신 예외 목록에 남긴다.\n\n결과는 반품을 단순한 음수 매출로 처리하지 않고 재고와 원가 흐름까지 추적할 수 있는 감사 가능한 구조가 됐다. 공개 노드에는 상품별 반품 내역, 판매 행과 금액을 포함하지 않는다.\n\n재사용 가능한 원칙은 한 사건의 취소가 다른 사건의 발생을 증명하지 않으며, 재고 이동과 재판매는 각각의 근거와 식별자로 연결해야 한다는 점이다."
      },
      {
        "id": "promotion-history-event-deduplication",
        "title": "할인 이력에서 반복 행사 구분",
        "type": "case",
        "domains": [
          "ecommerce",
          "sourcing",
          "data-quality"
        ],
        "summary": "할인 관측을 행사 단위로 정리하고 수집 날짜나 행사 기간이 불명확한 기록을 표시해, 할인 주기의 근거를 남긴 사례다.",
        "tags": [
          "promotion",
          "discount-history",
          "deduplication",
          "event-identity"
        ],
        "relatedNodes": [
          {
            "id": "evidence-based-marketplace-sourcing",
            "title": "근거 기반 멀티마켓 소싱",
            "type": "supports"
          },
          {
            "id": "integrated-commerce-profit-settlement-dashboard",
            "title": "통합 커머스 손익·정산 대시보드",
            "type": "extends"
          },
          {
            "id": "policy-freshness-check",
            "title": "날짜성 정책 자료 검증",
            "type": "requires"
          },
          {
            "id": "work-history-trial-error-log",
            "title": "시행착오 중심 작업 히스토리",
            "type": "derived-from"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-11",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/promotion-history-event-deduplication.md",
        "lastUpdated": "2026-12-10",
        "body": "목표는 누적 할인 이력에서 같은 상품의 행사가 얼마나 자주 돌아오는지 확인하는 것이었다.\n\n하나의 행사를 여러 날 수집하면 행사 횟수가 부풀고, 현재 할인 목록만 보면 종료된 행사가 빠진다. 수집일과 행사 기간은 각각 관측 시점과 행사의 지속 기간을 뜻하므로 따로 기록해야 한다.\n\n누적 이력에서 상품 식별자, 판매 채널, 행사 기간이 같은 관측을 한 행사로 묶었다. 수집 날짜나 행사 기간이 불명확한 건은 누락 여부를 표시해 주기 추정 전에 확인할 수 있게 했다.\n\n이 방식은 행사 건수와 관측 횟수를 구분하고 주기 추정에 사용한 근거를 점검할 수 있게 한다. 행사가 반복된다는 관측은 다음 행사 일정의 확정을 의미하지 않는다.",
        "searchText": "할인 이력에서 반복 행사 구분 case ecommerce sourcing data-quality 할인 관측을 행사 단위로 정리하고 수집 날짜나 행사 기간이 불명확한 기록을 표시해, 할인 주기의 근거를 남긴 사례다. promotion discount-history deduplication event-identity 근거 기반 멀티마켓 소싱 통합 커머스 손익·정산 대시보드 날짜성 정책 자료 검증 시행착오 중심 작업 히스토리 목표는 누적 할인 이력에서 같은 상품의 행사가 얼마나 자주 돌아오는지 확인하는 것이었다.\n\n하나의 행사를 여러 날 수집하면 행사 횟수가 부풀고, 현재 할인 목록만 보면 종료된 행사가 빠진다. 수집일과 행사 기간은 각각 관측 시점과 행사의 지속 기간을 뜻하므로 따로 기록해야 한다.\n\n누적 이력에서 상품 식별자, 판매 채널, 행사 기간이 같은 관측을 한 행사로 묶었다. 수집 날짜나 행사 기간이 불명확한 건은 누락 여부를 표시해 주기 추정 전에 확인할 수 있게 했다.\n\n이 방식은 행사 건수와 관측 횟수를 구분하고 주기 추정에 사용한 근거를 점검할 수 있게 한다. 행사가 반복된다는 관측은 다음 행사 일정의 확정을 의미하지 않는다."
      },
      {
        "id": "cloud-to-local-code-handoff",
        "title": "클라우드 개발에서 로컬 운영으로 코드 인계",
        "type": "workflow",
        "domains": [
          "operations",
          "automation",
          "handoff"
        ],
        "summary": "클라우드에서 코드와 합성 테스트를 검토하고 승인된 변경을 운영 PC에서 점검해 반영하는 인계 방식이다.",
        "tags": [
          "cloud-development",
          "code-review",
          "handoff",
          "synthetic-tests"
        ],
        "relatedNodes": [
          {
            "id": "cross-device-handoff-system",
            "title": "집과 회사 작업 연속성",
            "type": "extends"
          },
          {
            "id": "public-private-knowledge-boundary",
            "title": "공개/비공개 지식 분리",
            "type": "requires"
          },
          {
            "id": "transactional-knowledge-refresh",
            "title": "검증·복구 가능한 지식 갱신",
            "type": "related-to"
          },
          {
            "id": "operations-dashboard-next-action",
            "title": "다음 행동 중심 운영 대시보드",
            "type": "supports"
          }
        ],
        "sources": [],
        "period": {
          "start": "2026-12",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/cloud-to-local-code-handoff.md",
        "lastUpdated": "2026-12-10",
        "body": "목표는 클라우드에서 대시보드 개발을 이어가면서 실제 운영 데이터와 실행 환경을 운영 PC에 두는 것이었다.\n\n클라우드에서 코드 검토까지 마쳐도 운영 PC에는 기존 작업과 별도의 실행 조건이 남아 있다. 이 상태에서 코드를 반영하려면 변경 범위와 검증 근거를 함께 전달해야 한다.\n\n클라우드 작업은 코드와 합성 테스트로 검증할 수 있는 범위로 잡고, 검토 요청에 변경 내용과 검증 결과를 남기는 흐름을 마련했다. 운영 PC에서는 승인된 변경과 현지 작업 상태를 대조한 뒤 반영과 재검증을 진행하도록 했다.\n\n인계 도구의 확인 범위는 합성 저장소다. 실제 클라우드 변경의 운영 반영과 그 환경에서의 실행 검증은 후속 단계로 남아 있다.",
        "searchText": "클라우드 개발에서 로컬 운영으로 코드 인계 workflow operations automation handoff 클라우드에서 코드와 합성 테스트를 검토하고 승인된 변경을 운영 pc에서 점검해 반영하는 인계 방식이다. cloud-development code-review handoff synthetic-tests 집과 회사 작업 연속성 공개/비공개 지식 분리 검증·복구 가능한 지식 갱신 다음 행동 중심 운영 대시보드 목표는 클라우드에서 대시보드 개발을 이어가면서 실제 운영 데이터와 실행 환경을 운영 pc에 두는 것이었다.\n\n클라우드에서 코드 검토까지 마쳐도 운영 pc에는 기존 작업과 별도의 실행 조건이 남아 있다. 이 상태에서 코드를 반영하려면 변경 범위와 검증 근거를 함께 전달해야 한다.\n\n클라우드 작업은 코드와 합성 테스트로 검증할 수 있는 범위로 잡고, 검토 요청에 변경 내용과 검증 결과를 남기는 흐름을 마련했다. 운영 pc에서는 승인된 변경과 현지 작업 상태를 대조한 뒤 반영과 재검증을 진행하도록 했다.\n\n인계 도구의 확인 범위는 합성 저장소다. 실제 클라우드 변경의 운영 반영과 그 환경에서의 실행 검증은 후속 단계로 남아 있다."
      }
    ]
  },
  "graphData": {
    "generatedAt": "2026-12-10T09:04:30.171Z",
    "policy": {
      "publicOnly": true,
      "source": "08_public/portfolio/allowlist.json",
      "allowedRoot": "08_public"
    },
    "stats": {
      "publicNodeCount": 43,
      "publicEdgeCount": 176,
      "excludedPrivateCount": 0
    },
    "nodes": [
      {
        "id": "second-brain-search",
        "title": "Second Brain Search 구조",
        "type": "tool",
        "domains": [
          "second-brain",
          "llm"
        ],
        "summary": "공개 승인된 지식 노드만 검색 대상으로 삼고, 결과에서 관련 노드와 업무 맥락을 함께 탐색하게 만드는 포트폴리오 구조다.",
        "tags": [
          "search",
          "knowledge-graph",
          "portfolio",
          "public-index"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/second-brain-search.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "public-private-knowledge-boundary",
        "title": "공개/비공개 지식 분리",
        "type": "workflow",
        "domains": [
          "second-brain",
          "llm"
        ],
        "summary": "개인 허브의 원본 지식과 포트폴리오 공개 레이어를 분리해, 검색 인덱스와 그래프에 공개 승인 자료만 포함시키는 운영 원칙이다.",
        "tags": [
          "privacy",
          "public-layer",
          "second-brain",
          "validation"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/public-private-knowledge-boundary.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "customer-requirements-analysis",
        "title": "고객 요구사항 분석",
        "type": "skill",
        "domains": [
          "ai-agent",
          "llm"
        ],
        "summary": "고객사의 업무 표현을 입력, 판단 기준, 예외 조건, 출력 형식으로 분해해 AI 대화 구조로 전환하는 역량이다.",
        "tags": [
          "requirements",
          "scenario-design",
          "prompting",
          "workflow"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/customer-requirements-analysis.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "tool-calling-requirements",
        "title": "Tool Calling 요구사항 정의",
        "type": "skill",
        "domains": [
          "llm",
          "ai-agent"
        ],
        "summary": "도구 호출이 필요한 업무를 입력값, 응답값, 예외 조건, 실패 시 대체 응답으로 분해하는 설계 역량이다.",
        "tags": [
          "tool-calling",
          "requirements",
          "exceptions",
          "llm"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/tool-calling-requirements.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "prompt-library-ecommerce-detail-pages",
        "title": "이커머스 상세페이지 Prompt Library",
        "type": "prompt",
        "domains": [
          "ecommerce",
          "llm"
        ],
        "summary": "상품 설명 자동화를 단발 프롬프트가 아니라 목적, 입력값, 금지 표현, 검수 기준이 있는 Prompt Library로 관리하는 방식이다.",
        "tags": [
          "prompt-library",
          "ecommerce",
          "product-description",
          "workflow"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/prompt-library-ecommerce-detail-pages.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "insurance-product-ai-scenario",
        "title": "보험 상품 설명 AI 시나리오",
        "type": "scenario",
        "domains": [
          "insurance",
          "ai-agent"
        ],
        "summary": "금융 도메인의 복잡한 설명 요구를 사용자의 이해 수준, 확인 조건, 금지 표현, 다음 질문 흐름으로 나누는 시나리오다.",
        "tags": [
          "insurance",
          "scenario",
          "conversation",
          "domain"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-product-ai-scenario.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "branch-onboarding-workflow",
        "title": "지점 온보딩 Workflow",
        "type": "workflow",
        "domains": [
          "education",
          "insurance",
          "ai-agent"
        ],
        "summary": "새로운 사용자가 업무 기준, 학습 순서, 반복 확인 항목을 빠르게 이해하도록 돕는 온보딩 흐름을 공개 가능한 수준으로 추상화한 노드다.",
        "tags": [
          "onboarding",
          "workflow",
          "education",
          "operations"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/branch-onboarding-workflow.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "education-performance-dashboard",
        "title": "교육 성과 분석 Dashboard",
        "type": "case",
        "domains": [
          "education",
          "insurance",
          "ai-agent"
        ],
        "summary": "교육 운영에서 확인해야 하는 상태와 다음 행동을 대시보드형 판단 흐름으로 정리하는 공개 가능한 사례 노드다.",
        "tags": [
          "dashboard",
          "education",
          "evaluation",
          "operations"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-performance-dashboard.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "domain-scenario-mapping",
        "title": "도메인 시나리오 매핑",
        "type": "workflow",
        "domains": [
          "llm",
          "ai-agent"
        ],
        "summary": "보험, 이커머스, 교육 운영처럼 서로 다른 업무 경험을 공통 시나리오 단위로 연결하는 구조화 방식이다.",
        "tags": [
          "domain",
          "scenario",
          "knowledge-graph",
          "second-brain"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/domain-scenario-mapping.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "ai-agent-quality-evaluation",
        "title": "AI Agent 품질 평가 관점",
        "type": "insight",
        "domains": [
          "ai-agent",
          "llm"
        ],
        "summary": "AI Agent이 실제 업무 화면에서 유용하려면 답변 품질뿐 아니라 업무 맥락 이해, 예외 대응, 다음 행동 제안까지 함께 평가해야 한다.",
        "tags": [
          "ai-agent",
          "evaluation",
          "workflow",
          "scenario"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/ai-agent-quality-evaluation.md",
        "lastUpdated": "2026-06-08"
      },
      {
        "id": "work-history-trial-error-log",
        "title": "시행착오 중심 작업 히스토리",
        "type": "workflow",
        "domains": [
          "second-brain",
          "llm",
          "operations"
        ],
        "summary": "작업 기록을 단순 날짜 로그가 아니라 목표, 시행착오, 개선, 결과, 재사용 가능한 원칙으로 남기는 Second Brain 기록 방식이다.",
        "tags": [
          "work-history",
          "handoff",
          "trial-error",
          "knowledge-management"
        ],
        "period": {
          "start": "2026-03",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/work-history-trial-error-log.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "operations-dashboard-next-action",
        "title": "다음 행동 중심 운영 대시보드",
        "type": "case",
        "domains": [
          "operations",
          "dashboard",
          "ai-agent"
        ],
        "summary": "업무 대시보드를 보기 좋은 요약 화면이 아니라 상태, 다음 행동, 예외 처리를 먼저 보여주는 운영 판단 도구로 바꾸는 방식이다.",
        "tags": [
          "dashboard",
          "next-action",
          "operations",
          "workflow"
        ],
        "period": {
          "start": "2026-05",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/operations-dashboard-next-action.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-visual-onboarding",
        "title": "초보자 교육 시각화",
        "type": "case",
        "domains": [
          "education",
          "ai-agent",
          "workflow"
        ],
        "summary": "초보자 교육 자료를 긴 설명서가 아니라 짧은 상황, 대화 예시, 시각 자료, 다음 행동으로 바꾸는 설계 방식이다.",
        "tags": [
          "education",
          "onboarding",
          "visual-guide",
          "scenario"
        ],
        "period": {
          "start": "2026-03",
          "end": "2026-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-visual-onboarding.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "policy-freshness-check",
        "title": "날짜성 정책 자료 검증",
        "type": "workflow",
        "domains": [
          "research",
          "operations",
          "llm"
        ],
        "summary": "지원 제도, 플랫폼 정책, 요율처럼 시간이 지나면 바뀌는 자료를 저장된 답이 아니라 재검증 출발점으로 관리하는 방식이다.",
        "tags": [
          "freshness",
          "policy",
          "research",
          "verification"
        ],
        "period": {
          "start": "2026-04",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/policy-freshness-check.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "global-commerce-regulation-margin",
        "title": "해외판매 규정과 마진 동시 검토",
        "type": "case",
        "domains": [
          "ecommerce",
          "research",
          "operations"
        ],
        "summary": "해외판매 후보를 볼 때 국가별 제한, 배송 조건, 판매 가능성, 수익성을 한 흐름에서 같이 검토하는 방식이다.",
        "tags": [
          "global-commerce",
          "regulation",
          "margin",
          "marketplace"
        ],
        "period": {
          "start": "2026-03",
          "end": "2026-04"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/global-commerce-regulation-margin.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "brand-channel-validation",
        "title": "브랜드 자산의 채널 검증",
        "type": "case",
        "domains": [
          "brand",
          "ecommerce",
          "workflow"
        ],
        "summary": "브랜드 자료를 감성 콘셉트로만 남기지 않고 판매 채널, 상품 설명, 이미지, 규정, 배송 조건에 맞춰 검증하는 방식이다.",
        "tags": [
          "brand",
          "channel",
          "commerce",
          "asset-workflow"
        ],
        "period": {
          "start": "2026-03",
          "end": "2026-04"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/brand-channel-validation.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "cross-device-handoff-system",
        "title": "집과 회사 작업 연속성",
        "type": "workflow",
        "domains": [
          "operations",
          "second-brain",
          "handoff"
        ],
        "summary": "여러 PC와 AI 도구 사이에서 작업을 이어가기 위해 원본, 실행 상태, 임시 산출물, 핸드오프와 중간 체크포인트를 분리하는 운영 방식이다.",
        "tags": [
          "handoff",
          "multi-device",
          "continuity",
          "workspace-routing",
          "checkpoint"
        ],
        "period": {
          "start": "2026-03",
          "end": "2026-10"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/cross-device-handoff-system.md",
        "lastUpdated": "2026-10-29"
      },
      {
        "id": "ai-workflow-career-positioning",
        "title": "현업 문제를 AI Agent 워크플로우로 전환하는 방식",
        "type": "skill",
        "domains": [
          "career",
          "llm",
          "ai-agent"
        ],
        "summary": "보험, 교육, 물류, 제조, 해외 운영, 이커머스 경험을 현업 요구사항 분석, 데이터 구조화, Agent 동작 흐름, 검증 기준으로 연결하는 공개용 커리어 축이다.",
        "tags": [
          "career",
          "ai-workflow",
          "llm",
          "scenario",
          "portfolio"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/ai-workflow-career-positioning.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "public-portfolio-link-hub",
        "title": "공개 포트폴리오 링크 허브",
        "type": "tool",
        "domains": [
          "career",
          "portfolio"
        ],
        "summary": "공개 가능한 외부 작업 흔적을 한 곳에서 연결해 Second Brain GUI의 검색 결과와 경력 맥락을 보강하는 허브다.",
        "tags": [
          "portfolio",
          "github",
          "links",
          "public"
        ],
        "period": {
          "start": "2022-11",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/public-portfolio-link-hub.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "kaggle-data-analysis-projects",
        "title": "Kaggle 데이터 분석 프로젝트",
        "type": "case",
        "domains": [
          "data",
          "portfolio",
          "education"
        ],
        "summary": "Kaggle 커널 번역과 주택 가격 예측 프로젝트를 통해 데이터 탐색, 분석, 시각화, 모델링의 의사결정 흐름을 학습한 공개 작업 기록이다.",
        "tags": [
          "kaggle",
          "data-analysis",
          "translation",
          "r",
          "portfolio"
        ],
        "period": {
          "start": "2019-04",
          "end": "2019-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/kaggle-data-analysis-projects.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "data-education-foundation",
        "title": "데이터 분석 교육 기반",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "analysis"
        ],
        "summary": "Python, SQL, Tableau, 선형대수, CRM/Product Analysis 학습을 통해 현업 데이터를 지표와 의사결정 흐름으로 바꾸는 기반을 만든 교육 이력이다.",
        "tags": [
          "python",
          "sql",
          "tableau",
          "crm",
          "product-analysis",
          "education"
        ],
        "period": {
          "start": "2019-04",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/data-education-foundation.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-python-data-analysis",
        "title": "Python 데이터 분석 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "python"
        ],
        "summary": "Python 기초 문법과 pandas, numpy, DataFrame, matplotlib, seaborn, Selenium 크롤링을 익힌 데이터 분석 교육 프로젝트다.",
        "tags": [
          "python",
          "pandas",
          "numpy",
          "matplotlib",
          "seaborn",
          "crawling"
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-python-data-analysis.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-sql-customer-analysis",
        "title": "SQL 고객 데이터 분석 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "sql"
        ],
        "summary": "고객 데이터를 활용한 SQL 데이터 분석 강의를 통해 데이터 추출, 조건 필터링, 집계, 조인, 서브쿼리, 분석 함수를 학습한 프로젝트다.",
        "tags": [
          "sql",
          "customer-data",
          "database",
          "join",
          "subquery",
          "analytics"
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-sql-customer-analysis.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-tableau-dashboard",
        "title": "Tableau 대시보드 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "dashboard"
        ],
        "summary": "Tableau 데이터 시각화 강의를 통해 맞춤형 대시보드, 차트, 계산식, LOD, 매개변수, 동작 필터를 학습한 프로젝트다.",
        "tags": [
          "tableau",
          "dashboard",
          "visualization",
          "lod",
          "bi"
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-tableau-dashboard.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-linear-algebra-statistics",
        "title": "수리통계와 선형대수 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "math"
        ],
        "summary": "선형대수와 기초 통계를 통해 회귀분석, ML/DL 모델링, 행렬, 벡터공간, 고윳값, 텐서 개념을 학습한 프로젝트다.",
        "tags": [
          "linear-algebra",
          "statistics",
          "machine-learning",
          "matrix",
          "tensor"
        ],
        "period": {
          "start": "2022-11",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-linear-algebra-statistics.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-product-analysis",
        "title": "Product Analysis 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "product"
        ],
        "summary": "Funnel, Cohort, LTV, A/B Test를 통해 프로덕트 데이터 분석과 비즈니스 의사결정 흐름을 학습한 프로젝트다.",
        "tags": [
          "product-analysis",
          "funnel",
          "cohort",
          "ltv",
          "ab-test"
        ],
        "period": {
          "start": "2022-12",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-product-analysis.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "education-crm-analysis",
        "title": "CRM Analysis 교육 프로젝트",
        "type": "skill",
        "domains": [
          "data",
          "education",
          "crm"
        ],
        "summary": "AARRR, RFM, 고객 세분화, 군집분석, 연관성 분석, 타겟팅, 이탈 예측을 학습한 CRM 데이터 분석 프로젝트다.",
        "tags": [
          "crm",
          "aarrr",
          "rfm",
          "segmentation",
          "clustering",
          "churn"
        ],
        "period": {
          "start": "2022-12",
          "end": "2022-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/education-crm-analysis.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "insurance-sales-blog-financial-camp",
        "title": "보험영업 블로그 금융 캠프",
        "type": "case",
        "domains": [
          "insurance",
          "content",
          "sales"
        ],
        "summary": "보험영업 시기에 운영한 공개 블로그를 고객 교육형 금융 콘텐츠와 직무 설명 콘텐츠의 초기 사례로 정리한 노드다.",
        "tags": [
          "insurance",
          "blog",
          "financial-planning",
          "sales-content",
          "portfolio"
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-sales-blog-financial-camp.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "financial-planning-content-scenario",
        "title": "고객 교육형 금융 콘텐츠",
        "type": "scenario",
        "domains": [
          "insurance",
          "content",
          "finance"
        ],
        "summary": "재무설계, 금리비교, 보험 설명 글을 고객의 이해 흐름에 맞춰 구성했던 공개 블로그 기반 콘텐츠 시나리오다.",
        "tags": [
          "financial-planning",
          "insurance",
          "customer-education",
          "content-strategy"
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/financial-planning-content-scenario.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "sfp-recruiting-education-content",
        "title": "SFP 설명과 교육 콘텐츠",
        "type": "case",
        "domains": [
          "insurance",
          "education",
          "content"
        ],
        "summary": "SFP 직무, 금융보험과정, 세미나 글을 통해 보험영업 직무를 설명하고 교육 참여를 설계했던 공개 콘텐츠 기록이다.",
        "tags": [
          "sfp",
          "insurance",
          "education",
          "recruiting",
          "onboarding"
        ],
        "period": {
          "start": "2013-04",
          "end": "2014-05"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/sfp-recruiting-education-content.md",
        "lastUpdated": "2026-06-09"
      },
      {
        "id": "costco-dashboard-portfolio-demo",
        "title": "코스트코 포트폴리오 대시보드 목업",
        "type": "case",
        "domains": [
          "ecommerce",
          "dashboard",
          "automation"
        ],
        "summary": "코스트코 소싱, 매입, 매출 포트폴리오를 한 화면에서 판단하기 위해 만든 운영 대시보드를 공개 가능한 화면 구조와 더미 개인 판매 데이터로 재구성한 목업이다.",
        "tags": [
          "costco",
          "dashboard",
          "portfolio",
          "crawler",
          "google-sheets",
          "dummy-demo"
        ],
        "period": {
          "start": "2026-04",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/costco-dashboard-portfolio-demo.md",
        "lastUpdated": "2026-06-10"
      },
      {
        "id": "meritz-dashboard-portfolio-demo",
        "title": "메리츠 지점장 관리 대시보드 목업",
        "type": "case",
        "domains": [
          "insurance",
          "dashboard",
          "workflow",
          "portfolio"
        ],
        "summary": "후보자, 지점원, 계약/서류 후속 관리를 한 화면에서 판단하기 위해 만든 업무형 대시보드의 공개용 목업이다. 디자인 구조는 유지하고 개인 식별 값과 저장 동작은 공개 제한 처리했다.",
        "tags": [
          "meritz",
          "dashboard",
          "insurance",
          "workflow",
          "public-demo"
        ],
        "period": {
          "start": "2026-05",
          "end": "2026-06"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/meritz-dashboard-portfolio-demo.md",
        "lastUpdated": "2026-06-11"
      },
      {
        "id": "okf-compatible-knowledge-layer",
        "title": "OKF 호환 지식 운영 계층",
        "type": "tool",
        "domains": [
          "second-brain",
          "knowledge-management",
          "ai-agent"
        ],
        "summary": "기존 LLM Wiki와 프로젝트별 원본 체계를 유지하면서, 여러 AI Agent가 같은 지식을 읽을 수 있도록 메타데이터·내보내기·검증 계층을 추가한 구조다.",
        "tags": [
          "okf",
          "knowledge-graph",
          "metadata",
          "interoperability",
          "agent-readable"
        ],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/okf-compatible-knowledge-layer.md",
        "lastUpdated": "2026-07-13"
      },
      {
        "id": "transactional-knowledge-refresh",
        "title": "검증·복구 가능한 지식 갱신",
        "type": "workflow",
        "domains": [
          "second-brain",
          "automation",
          "reliability"
        ],
        "summary": "지식 번들을 바로 덮어쓰지 않고 임시 생성, 검증, 정확한 파일 비교, 교체, 백업과 복구를 한 흐름으로 묶은 갱신 방식이다.",
        "tags": [
          "validation",
          "rollback",
          "reproducibility",
          "cross-device",
          "knowledge-refresh"
        ],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/transactional-knowledge-refresh.md",
        "lastUpdated": "2026-07-13"
      },
      {
        "id": "integrated-commerce-profit-settlement-dashboard",
        "title": "통합 커머스 손익·정산 대시보드",
        "type": "case",
        "domains": [
          "ecommerce",
          "dashboard",
          "data-modeling",
          "operations"
        ],
        "summary": "판매, 매입원가, 채널 비용, 영업이익과 실제 정산 흐름을 한 화면에서 보되 서로 다른 회계 관점을 섞지 않도록 설계한 운영 대시보드다.",
        "tags": [
          "commerce",
          "profitability",
          "settlement",
          "data-quality",
          "dashboard"
        ],
        "period": {
          "start": "2026-07",
          "end": "2026-08"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/integrated-commerce-profit-settlement-dashboard.md",
        "lastUpdated": "2026-08-25"
      },
      {
        "id": "fifo-inventory-cost-ledger-design",
        "title": "FIFO 재고·원가 원장 설계",
        "type": "scenario",
        "domains": [
          "ecommerce",
          "data-modeling",
          "accounting",
          "operations"
        ],
        "summary": "여러 판매 채널이 공유하는 재고의 원가를 한 번씩 배분하고, 재결제·묶음 매입·반품을 추적하는 FIFO 원장 설계와 적용 사례다.",
        "tags": [
          "fifo",
          "inventory",
          "cost-ledger",
          "exceptions",
          "event-identity",
          "unit-conversion"
        ],
        "period": {
          "start": "2026-08",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/fifo-inventory-cost-ledger-design.md",
        "lastUpdated": "2026-12-10"
      },
      {
        "id": "insurance-partner-education-portal",
        "title": "보험 파트너 교육 포털",
        "type": "case",
        "domains": [
          "insurance",
          "education",
          "mobile",
          "workflow"
        ],
        "summary": "관리자용 운영 화면과 분리해, 시험 이후 온보딩·필수교육·상황 중심 상품 학습을 모바일에서 이어가도록 만든 교육 포털이다.",
        "tags": [
          "insurance",
          "onboarding",
          "education",
          "mobile-portal",
          "content-design"
        ],
        "period": {
          "start": "2026-06",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/insurance-partner-education-portal.md",
        "lastUpdated": "2026-07-03"
      },
      {
        "id": "mobile-cardnews-production-workflow",
        "title": "모바일 카드뉴스 제작 워크플로우",
        "type": "workflow",
        "domains": [
          "education",
          "content",
          "automation",
          "mobile"
        ],
        "summary": "검토 가능한 원고 데이터를 기준으로 카드별 HTML과 이미지를 재생성하고, 모바일 가독성과 최신성 경계를 확인하는 콘텐츠 제작 흐름이다.",
        "tags": [
          "cardnews",
          "json",
          "html",
          "rendering",
          "mobile-qa"
        ],
        "period": {
          "start": "2026-07",
          "end": "2026-07"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/mobile-cardnews-production-workflow.md",
        "lastUpdated": "2026-07-03"
      },
      {
        "id": "evidence-based-marketplace-sourcing",
        "title": "근거 기반 멀티마켓 소싱",
        "type": "case",
        "domains": [
          "ecommerce",
          "sourcing",
          "data-quality",
          "operations"
        ],
        "summary": "국내 구매 후보와 여러 재판매 마켓을 비교할 때 상품 정체성, 실행 상태, 구매 판정, 근거 최신성을 분리해 판단하는 소싱 방식이다.",
        "tags": [
          "sourcing",
          "product-identity",
          "evidence",
          "marketplace",
          "exceptions"
        ],
        "period": {
          "start": "2026-10",
          "end": "2026-11"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/evidence-based-marketplace-sourcing.md",
        "lastUpdated": "2026-11-12"
      },
      {
        "id": "settlement-source-precedence",
        "title": "정산 원본 우선순위와 잠정 상태",
        "type": "workflow",
        "domains": [
          "ecommerce",
          "accounting",
          "data-quality",
          "dashboard"
        ],
        "summary": "확정 리포트가 책임지는 범위만 대체하고, 정산과 원가가 확인된 손익을 잠정 판매 및 계산 불가 금액과 구분하는 기준이다.",
        "tags": [
          "settlement",
          "source-precedence",
          "provisional",
          "recognition-date",
          "reconciliation",
          "subtotal",
          "missing-fees"
        ],
        "period": {
          "start": "2026-08",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/settlement-source-precedence.md",
        "lastUpdated": "2026-12-10"
      },
      {
        "id": "return-resale-event-identity",
        "title": "반품·재판매 사건 정체성 검증",
        "type": "insight",
        "domains": [
          "ecommerce",
          "inventory",
          "accounting",
          "audit"
        ],
        "summary": "반품된 재고가 실제로 다시 판매됐는지 별도 증거로 연결하고, 취소나 추정 상태를 재판매 사실로 간주하지 않는 감사 원칙이다.",
        "tags": [
          "returns",
          "resale",
          "event-identity",
          "inventory",
          "auditability"
        ],
        "period": {
          "start": "2026-09",
          "end": "2026-10"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/return-resale-event-identity.md",
        "lastUpdated": "2026-10-16"
      },
      {
        "id": "promotion-history-event-deduplication",
        "title": "할인 이력에서 반복 행사 구분",
        "type": "case",
        "domains": [
          "ecommerce",
          "sourcing",
          "data-quality"
        ],
        "summary": "할인 관측을 행사 단위로 정리하고 수집 날짜나 행사 기간이 불명확한 기록을 표시해, 할인 주기의 근거를 남긴 사례다.",
        "tags": [
          "promotion",
          "discount-history",
          "deduplication",
          "event-identity"
        ],
        "period": {
          "start": "2026-11",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/promotion-history-event-deduplication.md",
        "lastUpdated": "2026-12-10"
      },
      {
        "id": "cloud-to-local-code-handoff",
        "title": "클라우드 개발에서 로컬 운영으로 코드 인계",
        "type": "workflow",
        "domains": [
          "operations",
          "automation",
          "handoff"
        ],
        "summary": "클라우드에서 코드와 합성 테스트를 검토하고 승인된 변경을 운영 PC에서 점검해 반영하는 인계 방식이다.",
        "tags": [
          "cloud-development",
          "code-review",
          "handoff",
          "synthetic-tests"
        ],
        "period": {
          "start": "2026-12",
          "end": "2026-12"
        },
        "visibility": "public",
        "publicOnly": true,
        "sourcePath": "08_public/portfolio/nodes/cloud-to-local-code-handoff.md",
        "lastUpdated": "2026-12-10"
      }
    ],
    "edges": [
      {
        "source": "second-brain-search",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "second-brain-search",
        "target": "domain-scenario-mapping",
        "type": "supports"
      },
      {
        "source": "second-brain-search",
        "target": "customer-requirements-analysis",
        "type": "supports"
      },
      {
        "source": "public-private-knowledge-boundary",
        "target": "second-brain-search",
        "type": "requires"
      },
      {
        "source": "public-private-knowledge-boundary",
        "target": "domain-scenario-mapping",
        "type": "supports"
      },
      {
        "source": "public-private-knowledge-boundary",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "customer-requirements-analysis",
        "target": "tool-calling-requirements",
        "type": "requires"
      },
      {
        "source": "customer-requirements-analysis",
        "target": "domain-scenario-mapping",
        "type": "supports"
      },
      {
        "source": "customer-requirements-analysis",
        "target": "insurance-product-ai-scenario",
        "type": "applies-to"
      },
      {
        "source": "tool-calling-requirements",
        "target": "customer-requirements-analysis",
        "type": "extends"
      },
      {
        "source": "tool-calling-requirements",
        "target": "prompt-library-ecommerce-detail-pages",
        "type": "supports"
      },
      {
        "source": "tool-calling-requirements",
        "target": "insurance-product-ai-scenario",
        "type": "supports"
      },
      {
        "source": "tool-calling-requirements",
        "target": "ai-agent-quality-evaluation",
        "type": "requires"
      },
      {
        "source": "prompt-library-ecommerce-detail-pages",
        "target": "customer-requirements-analysis",
        "type": "supports"
      },
      {
        "source": "prompt-library-ecommerce-detail-pages",
        "target": "tool-calling-requirements",
        "type": "requires"
      },
      {
        "source": "prompt-library-ecommerce-detail-pages",
        "target": "domain-scenario-mapping",
        "type": "instantiates"
      },
      {
        "source": "insurance-product-ai-scenario",
        "target": "customer-requirements-analysis",
        "type": "derived-from"
      },
      {
        "source": "insurance-product-ai-scenario",
        "target": "tool-calling-requirements",
        "type": "requires"
      },
      {
        "source": "insurance-product-ai-scenario",
        "target": "domain-scenario-mapping",
        "type": "instantiates"
      },
      {
        "source": "branch-onboarding-workflow",
        "target": "customer-requirements-analysis",
        "type": "applies-to"
      },
      {
        "source": "branch-onboarding-workflow",
        "target": "education-performance-dashboard",
        "type": "supports"
      },
      {
        "source": "branch-onboarding-workflow",
        "target": "domain-scenario-mapping",
        "type": "instantiates"
      },
      {
        "source": "education-performance-dashboard",
        "target": "ai-agent-quality-evaluation",
        "type": "improves"
      },
      {
        "source": "education-performance-dashboard",
        "target": "branch-onboarding-workflow",
        "type": "supports"
      },
      {
        "source": "education-performance-dashboard",
        "target": "customer-requirements-analysis",
        "type": "derived-from"
      },
      {
        "source": "domain-scenario-mapping",
        "target": "second-brain-search",
        "type": "supports"
      },
      {
        "source": "domain-scenario-mapping",
        "target": "prompt-library-ecommerce-detail-pages",
        "type": "instantiates"
      },
      {
        "source": "domain-scenario-mapping",
        "target": "insurance-product-ai-scenario",
        "type": "instantiates"
      },
      {
        "source": "domain-scenario-mapping",
        "target": "branch-onboarding-workflow",
        "type": "instantiates"
      },
      {
        "source": "ai-agent-quality-evaluation",
        "target": "education-performance-dashboard",
        "type": "improves"
      },
      {
        "source": "ai-agent-quality-evaluation",
        "target": "tool-calling-requirements",
        "type": "requires"
      },
      {
        "source": "ai-agent-quality-evaluation",
        "target": "domain-scenario-mapping",
        "type": "extends"
      },
      {
        "source": "work-history-trial-error-log",
        "target": "second-brain-search",
        "type": "supports"
      },
      {
        "source": "work-history-trial-error-log",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "work-history-trial-error-log",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "operations-dashboard-next-action",
        "target": "education-performance-dashboard",
        "type": "improves"
      },
      {
        "source": "operations-dashboard-next-action",
        "target": "customer-requirements-analysis",
        "type": "derived-from"
      },
      {
        "source": "operations-dashboard-next-action",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "education-visual-onboarding",
        "target": "branch-onboarding-workflow",
        "type": "supports"
      },
      {
        "source": "education-visual-onboarding",
        "target": "insurance-product-ai-scenario",
        "type": "instantiates"
      },
      {
        "source": "education-visual-onboarding",
        "target": "domain-scenario-mapping",
        "type": "requires"
      },
      {
        "source": "policy-freshness-check",
        "target": "tool-calling-requirements",
        "type": "requires"
      },
      {
        "source": "policy-freshness-check",
        "target": "public-private-knowledge-boundary",
        "type": "supports"
      },
      {
        "source": "policy-freshness-check",
        "target": "work-history-trial-error-log",
        "type": "supports"
      },
      {
        "source": "global-commerce-regulation-margin",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "global-commerce-regulation-margin",
        "target": "prompt-library-ecommerce-detail-pages",
        "type": "supports"
      },
      {
        "source": "global-commerce-regulation-margin",
        "target": "domain-scenario-mapping",
        "type": "instantiates"
      },
      {
        "source": "brand-channel-validation",
        "target": "global-commerce-regulation-margin",
        "type": "requires"
      },
      {
        "source": "brand-channel-validation",
        "target": "prompt-library-ecommerce-detail-pages",
        "type": "supports"
      },
      {
        "source": "brand-channel-validation",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "cross-device-handoff-system",
        "target": "second-brain-search",
        "type": "supports"
      },
      {
        "source": "cross-device-handoff-system",
        "target": "work-history-trial-error-log",
        "type": "supports"
      },
      {
        "source": "cross-device-handoff-system",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "cross-device-handoff-system",
        "target": "transactional-knowledge-refresh",
        "type": "supports"
      },
      {
        "source": "ai-workflow-career-positioning",
        "target": "domain-scenario-mapping",
        "type": "extends"
      },
      {
        "source": "ai-workflow-career-positioning",
        "target": "customer-requirements-analysis",
        "type": "supports"
      },
      {
        "source": "ai-workflow-career-positioning",
        "target": "tool-calling-requirements",
        "type": "supports"
      },
      {
        "source": "ai-workflow-career-positioning",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "ai-workflow-career-positioning",
        "target": "public-portfolio-link-hub",
        "type": "related-to"
      },
      {
        "source": "public-portfolio-link-hub",
        "target": "second-brain-search",
        "type": "supports"
      },
      {
        "source": "public-portfolio-link-hub",
        "target": "ai-workflow-career-positioning",
        "type": "related-to"
      },
      {
        "source": "public-portfolio-link-hub",
        "target": "kaggle-data-analysis-projects",
        "type": "supports"
      },
      {
        "source": "public-portfolio-link-hub",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "kaggle-data-analysis-projects",
        "target": "data-education-foundation",
        "type": "instantiates"
      },
      {
        "source": "kaggle-data-analysis-projects",
        "target": "public-portfolio-link-hub",
        "type": "related-to"
      },
      {
        "source": "kaggle-data-analysis-projects",
        "target": "ai-workflow-career-positioning",
        "type": "supports"
      },
      {
        "source": "kaggle-data-analysis-projects",
        "target": "education-performance-dashboard",
        "type": "supports"
      },
      {
        "source": "data-education-foundation",
        "target": "kaggle-data-analysis-projects",
        "type": "supports"
      },
      {
        "source": "data-education-foundation",
        "target": "education-python-data-analysis",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-sql-customer-analysis",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-tableau-dashboard",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-linear-algebra-statistics",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-product-analysis",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-crm-analysis",
        "type": "instantiates"
      },
      {
        "source": "data-education-foundation",
        "target": "education-performance-dashboard",
        "type": "supports"
      },
      {
        "source": "data-education-foundation",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "data-education-foundation",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      },
      {
        "source": "education-python-data-analysis",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-python-data-analysis",
        "target": "kaggle-data-analysis-projects",
        "type": "supports"
      },
      {
        "source": "education-python-data-analysis",
        "target": "education-sql-customer-analysis",
        "type": "related-to"
      },
      {
        "source": "education-python-data-analysis",
        "target": "ai-workflow-career-positioning",
        "type": "supports"
      },
      {
        "source": "education-sql-customer-analysis",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-sql-customer-analysis",
        "target": "education-python-data-analysis",
        "type": "related-to"
      },
      {
        "source": "education-sql-customer-analysis",
        "target": "education-crm-analysis",
        "type": "supports"
      },
      {
        "source": "education-sql-customer-analysis",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      },
      {
        "source": "education-tableau-dashboard",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-tableau-dashboard",
        "target": "education-performance-dashboard",
        "type": "supports"
      },
      {
        "source": "education-tableau-dashboard",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      },
      {
        "source": "education-tableau-dashboard",
        "target": "education-sql-customer-analysis",
        "type": "related-to"
      },
      {
        "source": "education-linear-algebra-statistics",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-linear-algebra-statistics",
        "target": "kaggle-data-analysis-projects",
        "type": "supports"
      },
      {
        "source": "education-linear-algebra-statistics",
        "target": "education-product-analysis",
        "type": "supports"
      },
      {
        "source": "education-linear-algebra-statistics",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "education-product-analysis",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-product-analysis",
        "target": "education-crm-analysis",
        "type": "related-to"
      },
      {
        "source": "education-product-analysis",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      },
      {
        "source": "education-product-analysis",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "education-crm-analysis",
        "target": "data-education-foundation",
        "type": "supports"
      },
      {
        "source": "education-crm-analysis",
        "target": "education-product-analysis",
        "type": "related-to"
      },
      {
        "source": "education-crm-analysis",
        "target": "education-sql-customer-analysis",
        "type": "requires"
      },
      {
        "source": "education-crm-analysis",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "insurance-sales-blog-financial-camp",
        "target": "financial-planning-content-scenario",
        "type": "supports"
      },
      {
        "source": "insurance-sales-blog-financial-camp",
        "target": "sfp-recruiting-education-content",
        "type": "supports"
      },
      {
        "source": "insurance-sales-blog-financial-camp",
        "target": "insurance-product-ai-scenario",
        "type": "derived-from"
      },
      {
        "source": "insurance-sales-blog-financial-camp",
        "target": "customer-requirements-analysis",
        "type": "supports"
      },
      {
        "source": "financial-planning-content-scenario",
        "target": "insurance-sales-blog-financial-camp",
        "type": "derived-from"
      },
      {
        "source": "financial-planning-content-scenario",
        "target": "insurance-product-ai-scenario",
        "type": "supports"
      },
      {
        "source": "financial-planning-content-scenario",
        "target": "domain-scenario-mapping",
        "type": "instantiates"
      },
      {
        "source": "financial-planning-content-scenario",
        "target": "customer-requirements-analysis",
        "type": "supports"
      },
      {
        "source": "sfp-recruiting-education-content",
        "target": "insurance-sales-blog-financial-camp",
        "type": "derived-from"
      },
      {
        "source": "sfp-recruiting-education-content",
        "target": "branch-onboarding-workflow",
        "type": "supports"
      },
      {
        "source": "sfp-recruiting-education-content",
        "target": "education-visual-onboarding",
        "type": "supports"
      },
      {
        "source": "sfp-recruiting-education-content",
        "target": "education-performance-dashboard",
        "type": "related-to"
      },
      {
        "source": "costco-dashboard-portfolio-demo",
        "target": "operations-dashboard-next-action",
        "type": "instantiates"
      },
      {
        "source": "costco-dashboard-portfolio-demo",
        "target": "global-commerce-regulation-margin",
        "type": "supports"
      },
      {
        "source": "costco-dashboard-portfolio-demo",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "costco-dashboard-portfolio-demo",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "costco-dashboard-portfolio-demo",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "meritz-dashboard-portfolio-demo",
        "target": "operations-dashboard-next-action",
        "type": "instantiates"
      },
      {
        "source": "meritz-dashboard-portfolio-demo",
        "target": "branch-onboarding-workflow",
        "type": "related-to"
      },
      {
        "source": "meritz-dashboard-portfolio-demo",
        "target": "public-private-knowledge-boundary",
        "type": "supports"
      },
      {
        "source": "meritz-dashboard-portfolio-demo",
        "target": "customer-requirements-analysis",
        "type": "derived-from"
      },
      {
        "source": "meritz-dashboard-portfolio-demo",
        "target": "ai-workflow-career-positioning",
        "type": "supports"
      },
      {
        "source": "okf-compatible-knowledge-layer",
        "target": "second-brain-search",
        "type": "extends"
      },
      {
        "source": "okf-compatible-knowledge-layer",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "okf-compatible-knowledge-layer",
        "target": "cross-device-handoff-system",
        "type": "supports"
      },
      {
        "source": "okf-compatible-knowledge-layer",
        "target": "transactional-knowledge-refresh",
        "type": "requires"
      },
      {
        "source": "okf-compatible-knowledge-layer",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "transactional-knowledge-refresh",
        "target": "okf-compatible-knowledge-layer",
        "type": "supports"
      },
      {
        "source": "transactional-knowledge-refresh",
        "target": "cross-device-handoff-system",
        "type": "improves"
      },
      {
        "source": "transactional-knowledge-refresh",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "transactional-knowledge-refresh",
        "target": "ai-agent-quality-evaluation",
        "type": "instantiates"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "costco-dashboard-portfolio-demo",
        "type": "extends"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "operations-dashboard-next-action",
        "type": "instantiates"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "fifo-inventory-cost-ledger-design",
        "type": "requires"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "integrated-commerce-profit-settlement-dashboard",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "fifo-inventory-cost-ledger-design",
        "target": "integrated-commerce-profit-settlement-dashboard",
        "type": "supports"
      },
      {
        "source": "fifo-inventory-cost-ledger-design",
        "target": "operations-dashboard-next-action",
        "type": "improves"
      },
      {
        "source": "fifo-inventory-cost-ledger-design",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "fifo-inventory-cost-ledger-design",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "meritz-dashboard-portfolio-demo",
        "type": "extends"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "branch-onboarding-workflow",
        "type": "instantiates"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "education-visual-onboarding",
        "type": "improves"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "mobile-cardnews-production-workflow",
        "type": "requires"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "insurance-partner-education-portal",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "mobile-cardnews-production-workflow",
        "target": "insurance-partner-education-portal",
        "type": "supports"
      },
      {
        "source": "mobile-cardnews-production-workflow",
        "target": "education-visual-onboarding",
        "type": "instantiates"
      },
      {
        "source": "mobile-cardnews-production-workflow",
        "target": "prompt-library-ecommerce-detail-pages",
        "type": "related-to"
      },
      {
        "source": "mobile-cardnews-production-workflow",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "mobile-cardnews-production-workflow",
        "target": "ai-agent-quality-evaluation",
        "type": "supports"
      },
      {
        "source": "evidence-based-marketplace-sourcing",
        "target": "global-commerce-regulation-margin",
        "type": "extends"
      },
      {
        "source": "evidence-based-marketplace-sourcing",
        "target": "brand-channel-validation",
        "type": "requires"
      },
      {
        "source": "evidence-based-marketplace-sourcing",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "evidence-based-marketplace-sourcing",
        "target": "operations-dashboard-next-action",
        "type": "instantiates"
      },
      {
        "source": "evidence-based-marketplace-sourcing",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "settlement-source-precedence",
        "target": "integrated-commerce-profit-settlement-dashboard",
        "type": "improves"
      },
      {
        "source": "settlement-source-precedence",
        "target": "fifo-inventory-cost-ledger-design",
        "type": "requires"
      },
      {
        "source": "settlement-source-precedence",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      },
      {
        "source": "settlement-source-precedence",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "settlement-source-precedence",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "return-resale-event-identity",
        "target": "fifo-inventory-cost-ledger-design",
        "type": "improves"
      },
      {
        "source": "return-resale-event-identity",
        "target": "settlement-source-precedence",
        "type": "requires"
      },
      {
        "source": "return-resale-event-identity",
        "target": "integrated-commerce-profit-settlement-dashboard",
        "type": "supports"
      },
      {
        "source": "return-resale-event-identity",
        "target": "operations-dashboard-next-action",
        "type": "instantiates"
      },
      {
        "source": "return-resale-event-identity",
        "target": "public-private-knowledge-boundary",
        "type": "applies-to"
      },
      {
        "source": "promotion-history-event-deduplication",
        "target": "evidence-based-marketplace-sourcing",
        "type": "supports"
      },
      {
        "source": "promotion-history-event-deduplication",
        "target": "integrated-commerce-profit-settlement-dashboard",
        "type": "extends"
      },
      {
        "source": "promotion-history-event-deduplication",
        "target": "policy-freshness-check",
        "type": "requires"
      },
      {
        "source": "promotion-history-event-deduplication",
        "target": "work-history-trial-error-log",
        "type": "derived-from"
      },
      {
        "source": "cloud-to-local-code-handoff",
        "target": "cross-device-handoff-system",
        "type": "extends"
      },
      {
        "source": "cloud-to-local-code-handoff",
        "target": "public-private-knowledge-boundary",
        "type": "requires"
      },
      {
        "source": "cloud-to-local-code-handoff",
        "target": "transactional-knowledge-refresh",
        "type": "related-to"
      },
      {
        "source": "cloud-to-local-code-handoff",
        "target": "operations-dashboard-next-action",
        "type": "supports"
      }
    ]
  }
});
