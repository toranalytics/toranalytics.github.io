export default {
  /**
   * basic Information
   */
  title: `toranalytics`,
  description: `기획, 소재 제작, 세팅, 분석을 혼자 하고 운영 시스템까지 자동화하는 마케팅 엔지니어 toranalytics가 Claude Code, Codex로 시스템을 구현하며 확인한 것을 기록하는 블로그`,
  language: `ko`,
  siteUrl: `https://toranalytics.github.io/`,
  ogImage: `/og-image.png`, // Path to your in the 'static' folder

  /**
   * analytics (empty string = off). GA4 measurement id looks like G-XXXXXXXXXX; GoatCounter code is the subdomain.
   */
  analytics: {
    gaMeasurementId: `G-W84F9W29GN`,
    goatcounterCode: ``,
  },

  /**
   * comments setting
   */
  comments: {
    utterances: {
      repo: `toranalytics/toranalytics.github.io`, // utterances app is installed on this repo only (issues = comments)
    },
  },

  /**
   * introduce yourself
   */
  author: {
    name: `toranalytics`,
    nickname: `토라`,
    stack: ['광고 운영', '구매 측정', 'Claude Code', 'Codex'],
    bio: {
      email: `toranalytics.seo@gmail.com`,
      residence: 'Seoul, South Korea',
      bachelorDegree: 'Kwangwoon Univ. IT CONVERGENCE & Korean literature (2016.03-2023.08)',
    },
    social: {
      github: `https://github.com/toranalytics`,
      linkedIn: ``,
      resume: ``,
    },
    dropdown: {
      tistory: '',
      velog: '',
    },
  },

  /**
   * metadata for About Page
   */
  timestamps: [
    {
      category: 'Career',
      date: '2026.07 - NOW',
      en: 'Move',
      kr: '무브 (오르비)',
      info: '마케팅. 2026.10부터 팀장. 광고 기획, 소재 제작, 매체 운영, 성과 분석을 맡고 사내 광고 시스템 all_in_1을 설계',
      link: '',
    },
    {
      category: 'Career',
      date: '2025.04 - 2026.06',
      en: 'Whynot Ad Company',
      kr: '와이낫애드컴퍼니',
      info: '그로스 마케터. 15개 이상 브랜드 광고 운영, 고객사 PT 20건 이상 발표, 성과 리포트 자동화',
      link: '',
    },
    {
      category: 'Career',
      date: '2024.05 - 2025.03',
      en: 'iON Communications',
      kr: '아이온커뮤니케이션즈',
      info: '웹 PM. 보험사 사이트 개편 요구사항과 화면 명세 작성',
      link: '',
    },
    {
      category: 'Career',
      date: '2023.03 - 2023.04',
      en: 'Piero Company',
      kr: '피에로컴퍼니',
      info: '마케팅 인턴. GA4와 GTM으로 휴대폰 렌탈 페이지 이탈 구간 분석',
      link: '',
    },
    {
      category: 'Career',
      date: '2023.01 - 2024.01',
      en: 'MASSEMBLE',
      kr: '마셈블',
      info: '프리랜서. 마케팅 솔루션 기획서 작성',
      link: '',
    },
    {
      category: 'Projects',
      date: '2026.11 - NOW',
      en: 'Dipdesk',
      kr: 'Dipdesk',
      info: '맥 키보드와 마우스 하나로 윈도우 PC까지 쓰는 앱 (Microsoft Store, 이전 이름 Seamdesk). 기획과 동작 설계, AI 코딩 도구로 구현',
      link: 'https://apps.microsoft.com/detail/9NG2LHHN6R28',
    },
    {
      category: 'Projects',
      date: '2026.10 - NOW',
      en: 'Dude Toldya',
      kr: 'Dude Toldya',
      info: 'Claude Code · Codex 플러그인 (오픈소스)',
      link: 'https://github.com/toranalytics/dude-toldya',
    },
    {
      category: 'Projects',
      date: '2026.07 - NOW',
      en: 'all_in_1',
      kr: 'all_in_1',
      info: '소재 제작, 세팅, 성과 분석을 한 화면에 모아 자동으로 돌리는 사내 광고 시스템. 혼자 설계하고 Claude Code · Codex로 구현',
      link: '',
    },
    {
      category: 'Projects',
      date: '2025.12 - NOW',
      en: 'Pado',
      kr: 'Pado',
      info: '정해 둔 시간 동안 바다를 헤엄치는 집중 타이머 앱 (iPhone · Android). 기획과 화면 설계, AI 코딩 도구로 구현',
      link: 'https://apps.apple.com/app/id6761519194',
    },
  ],

  /**
   * metadata for Playground Page
   */
  projects: [
    {
      title: 'Pado',
      description: '할 일을 고르면 정해 둔 시간 동안 바다를 헤엄치는 집중 타이머입니다.',
      techStack: ['iPhone', 'Android'],
      thumbnailUrl: '/img/pado-02/og.jpg',
      links: {
        appStore: 'https://apps.apple.com/app/id6761519194',
        googlePlay: 'https://play.google.com/store/apps/details?id=com.toranalytics.pado',
        post: '/pado-focus-timer-buoy/',
      },
    },
    {
      title: 'Dipdesk',
      description: '맥의 키보드와 마우스로 옆에 있는 윈도우 PC까지 쓰는 앱입니다.',
      techStack: ['macOS', 'Windows'],
      thumbnailUrl: '/img/dipdesk/cover.jpg',
      links: {
        microsoftStore: 'https://apps.microsoft.com/detail/9NG2LHHN6R28',
        post: '/dipdesk/',
        naming: '/dipdesk-pool/',
      },
    },
    {
      title: 'Dude Toldya',
      description: '과거 정정 원문을 새 요청 앞에 인용하는 Claude Code · Codex 플러그인',
      techStack: ['Node.js', 'Claude Code', 'Codex'],
      thumbnailUrl: 'off-the-wall.png', // Path to your in the 'assets' folder
      links: {
        post: '/otw-what-it-does/',
        experiment: '/off-the-wall/',
        github: 'https://github.com/toranalytics/dude-toldya',
        demo: '/otw-recall-lab.html',
        googlePlay: '',
        appStore: '',
      },
    },
  ],
};
