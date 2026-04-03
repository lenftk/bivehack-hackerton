export const mockHackathons =[
  { slug: "aimers-8-model-lite", title: "Aimers 8기 : 모델 경량화 온라인 해커톤", status: "ended", tags: ["LLM", "Compression", "vLLM"], thumbnailUrl: "https://example.com/public/img/aimers8.png", period: { timezone: "Asia/Seoul", submissionDeadlineAt: "2026-02-25T10:00:00+09:00", endAt: "2026-02-26T10:00:00+09:00" }, links: { detail: "/hackathons/aimers-8-model-lite" } },
  { slug: "monthly-vibe-coding-2026-02", title: "월간 해커톤 : 바이브 코딩 개선 AI 아이디어 공모전", status: "ongoing", tags: ["Idea", "GenAI", "Workflow"], thumbnailUrl: "https://example.com/public/img/vibe202602.png", period: { timezone: "Asia/Seoul", submissionDeadlineAt: "2026-03-03T10:00:00+09:00", endAt: "2026-03-09T10:00:00+09:00" }, links: { detail: "/hackathons/monthly-vibe-coding-2026-02" } },
  { slug: "daker-handover-2026-03", title: "긴급 인수인계 해커톤: 명세서만 보고 구현하라", status: "upcoming", tags:["VibeCoding", "Web", "Vercel", "Handover"], thumbnailUrl: "https://example.com/public/img/daker-handover-202603.png", period: { timezone: "Asia/Seoul", submissionDeadlineAt: "2026-03-30T10:00:00+09:00", endAt: "2026-04-27T10:00:00+09:00" }, links: { detail: "/hackathons/daker-handover-2026-03" } }
];

// src/data/mock.ts 내 mockDetails 변수 교체

export const mockDetails =[
  { slug: "aimers-8-model-lite", title: "Aimers 8기 : 모델 경량화 온라인 해커톤", sections: { overview: { summary: "제한된 평가 환경에서 모델의 성능과 추론 속도를 함께 최적화합니다.", teamPolicy: { allowSolo: true, maxTeamSize: 5 } }, info: { notice:["제출 마감 이후 추가 제출은 불가합니다."], links: { rules: "#", faq: "#" } }, eval: { metricName: "FinalScore", description: "성능과 속도를 종합한 점수" }, schedule: { milestones:[{ name: "리더보드 제출 마감", at: "2026-02-25T10:00:00+09:00" }] }, prize: { items:[{ place: "1st", amountKRW: 3000000 }] }, teams: { campEnabled: true }, submit: { allowedArtifactTypes: ["zip"] }, leaderboard: { publicLeaderboardUrl: "#" } } },
  { slug: "daker-handover-2026-03", title: "긴급 인수인계 해커톤: 명세서만 보고 구현하라", sections: { overview: { summary: "기능 명세서만 남기고 사라진 개발자의 문서를 기반으로 바이브 코딩을 통해 웹서비스를 구현·배포하는 해커톤입니다.", teamPolicy: { allowSolo: true, maxTeamSize: 5 } }, info: { notice:["예시 자료 외 데이터는 제공되지 않습니다.", "더미 데이터/로컬 저장소(localStorage 등)를 활용해 구현하세요."], links: { rules: "#" } }, eval: { metricName: "FinalScore", description: "참가팀/심사위원 투표 점수를 가중치로 합산한 최종 점수" }, schedule: { milestones:[{ name: "최종 웹링크 제출 마감", at: "2026-04-06T10:00:00+09:00" }] }, prize: { items:[{ place: "1st", amountKRW: 500000 }, { place: "2nd", amountKRW: 300000 }, { place: "3rd", amountKRW: 200000 }] }, teams: { campEnabled: true }, submit: { allowedArtifactTypes: ["text", "url", "pdf"] }, leaderboard: { publicLeaderboardUrl: "#" } } },
  
  // 👉 아래 영역이 새로 추가된 '월간 해커톤' 상세 데이터입니다!
  { 
    slug: "monthly-vibe-coding-2026-02", 
    title: "월간 해커톤 : 바이브 코딩 개선 AI 아이디어 공모전", 
    sections: { 
      overview: { summary: "바이브 코딩의 효율을 높일 수 있는 생성형 AI 기반의 창의적인 아이디어와 워크플로우 개선안을 제안합니다.", teamPolicy: { allowSolo: true, maxTeamSize: 3 } }, 
      info: { notice:["코드 구현보다는 아이디어의 실현 가능성과 기획력에 높은 점수가 부여됩니다."], links: { rules: "#" } }, 
      eval: { metricName: "IdeaScore", description: "창의성(40) + 실현가능성(40) + 문서완성도(20)를 합산하여 평가합니다." }, 
      schedule: { milestones:[{ name: "제출 마감 및 1차 평가", at: "2026-03-03T10:00:00+09:00" }, { name: "최종 결과 발표", at: "2026-03-09T10:00:00+09:00" }] }, 
      prize: { items:[{ place: "1st", amountKRW: 1000000 }, { place: "2nd", amountKRW: 500000 }] }, 
      teams: { campEnabled: true }, 
      submit: { allowedArtifactTypes: ["pdf", "url"], guide:["제안서(PDF) 또는 시연 영상 링크(URL)를 제출해주세요."] }, 
      leaderboard: { publicLeaderboardUrl: "#", note: "아이디어 해커톤은 제출 마감 후 심사위원 평가가 끝나면 랭킹이 노출됩니다." } 
    } 
  }
];

export const mockLeaderboards =[
  { hackathonSlug: "aimers-8-model-lite", updatedAt: "2026-02-26T10:00:00+09:00", entries:[{ rank: 1, teamName: "Team Alpha", score: 0.7421 }, { rank: 2, teamName: "Team Gamma", score: 0.7013 }] },
  { hackathonSlug: "daker-handover-2026-03", updatedAt: "2026-04-17T10:00:00+09:00", entries:[{ rank: 1, teamName: "404found", score: 87.5 }, { rank: 2, teamName: "LGTM", score: 84.2 }] }
];

export const mockTeams =[
  { teamCode: "T-HANDOVER-01", hackathonSlug: "daker-handover-2026-03", name: "404found", isOpen: true, memberCount: 3, lookingFor: ["Frontend", "Designer"], intro: "명세서 기반으로 기본 기능을 빠르게 완성하고 UX 확장을 노립니다.", contact: { type: "link", url: "https://open.kakao.com/o/example3" }, createdAt: "2026-03-04T11:00:00+09:00" },
  { teamCode: "T-HANDOVER-02", hackathonSlug: "daker-handover-2026-03", name: "LGTM", isOpen: false, memberCount: 5, lookingFor:[], intro: "기획서-구현-문서화를 깔끔하게 맞추는 방향으로 진행합니다.", contact: { type: "link", url: "https://forms.gle/example4" }, createdAt: "2026-03-05T09:20:00+09:00" }
];