export const siteTitle = 'Slowlane';
export const siteUrl = 'https://pyoungoh.github.io';
export const supportEmail = 'slowlane.dev@gmail.com';

export const headerLinks = [
  { href: '/', label: 'Home' },
  { href: '/pacelab/', label: 'Pace Lab' },
  { href: '/dosebutler/', label: 'DoseButler' },
  { href: '/catcafespider/', label: 'Cat Cafe Spider' },
];

export const paceLabStoreLinks = {
  ko: [
    { href: 'https://apps.apple.com/kr/app/pace-lab-running-calculator/id6759136568', label: 'App Store' },
    { href: 'https://play.google.com/store/apps/details?id=com.kr.slowlane.pacelab', label: 'Google Play' },
  ],
  en: [
    { href: 'https://apps.apple.com/us/app/pace-lab-running-calculator/id6759136568', label: 'App Store' },
    { href: 'https://play.google.com/store/apps/details?id=com.kr.slowlane.pacelab', label: 'Google Play' },
  ],
  ja: [
    { href: 'https://apps.apple.com/jp/app/pace-lab-running-calculator/id6759136568', label: 'App Store' },
    { href: 'https://play.google.com/store/apps/details?id=com.kr.slowlane.pacelab', label: 'Google Play' },
  ],
} as const;

export const paceLabDownloadCta = {
  ko: {
    landing: {
      title: '앱 다운로드',
      description: '아이폰과 안드로이드에서 Pace Lab을 무료로 사용할 수 있습니다.',
      links: paceLabStoreLinks.ko,
    },
    detail: {
      title: '앱 다운로드',
      description: 'Pace Lab 앱에서는 통과 시간표, 대회 기록 예측, 심박존, 보급 전략 같은 더 많은 기능을 함께 사용할 수 있습니다.',
      links: paceLabStoreLinks.ko,
    },
  },
  en: {
    landing: {
      title: 'Get the app',
      description: 'Available free on iPhone and Android.',
      links: paceLabStoreLinks.en,
    },
    detail: {
      title: 'Get the app',
      description: 'Use the full Pace Lab app for more features like split charts, race prediction, heart rate zones, and fueling planning.',
      links: paceLabStoreLinks.en,
    },
  },
  ja: {
    landing: {
      title: 'Get the app',
      description: 'Pace Labをダウンロード:',
      links: paceLabStoreLinks.ja,
    },
    detail: {
      title: 'アプリをダウンロード',
      description: 'Pace Labアプリでは、通過タイム表、レース予想タイム、心拍ゾーン、補給戦略など、さらに多くの機能を利用できます。',
      links: paceLabStoreLinks.ja,
    },
  },
} as const;

export const paceLabFeatures = {
  ko: [
    { href: '/pacelab/pace-calculator/', title: '속도 계산기', description: '거리와 시간을 기준으로 러닝 페이스 및 시속을 계산합니다.' },
    { href: '/pacelab/race-pace-calculator/', title: '목표 페이스 계산기', description: '목표 기록과 거리를 기준으로 목표 페이스를 계산하고, 자세한 통과 시간표를 확인합니다.' },
    { href: '/pacelab/pace-speed-converter/', title: '페이스-속도 변환', description: '도로 러닝, 러닝머신, 트랙 훈련에서 페이스 및 시속을 서로 변환합니다.' },
    { href: '/pacelab/400m-lap-calculator/', title: '400m 랩 계산기', description: '트랙 훈련을 위해 페이스를 400m 랩 기록으로, 또는 400m 랩 기록을 페이스로 변환합니다.' },
    { href: '/pacelab/training-pace-calculator/', title: '훈련 페이스 계산기', description: 'Easy Run, Marathon Pace, Tempo (LT), Interval (VO2)에 대한 권장 훈련 페이스를 확인합니다.' },
    { href: '/pacelab/heart-rate-zone-calculator/', title: '심박존 계산기', description: '나이, 최대 심박수, 안정 시 심박수, 역치 심박수를 기준으로 심박존을 계산합니다.' },
    { href: '/pacelab/race-time-predictor/', title: '대회 기록 예측', description: '최근 기록을 바탕으로 기록 기반 예측과 VDOT 기반 예측으로 대회 기록을 추정합니다.' },
    { href: '/pacelab/energy-gel-calculator/', title: '에너지젤 보급 계산기', description: '대회 거리, 페이스, 목표 기록을 바탕으로 권장 에너지젤 개수와 섭취 시점을 계획합니다.' },
  ],
  en: [
    { href: '/pacelab/en/pace-calculator/', title: 'Pace calculator', description: 'Calculate running pace and speed from your distance and time.' },
    { href: '/pacelab/en/race-pace-calculator/', title: 'Race pace calculator', description: 'Calculate the target pace for your goal time and distance, then view detailed race splits.' },
    { href: '/pacelab/en/pace-speed-converter/', title: 'Pace-speed converter', description: 'Convert between running pace and speed for road, treadmill, and track sessions.' },
    { href: '/pacelab/en/400m-lap-calculator/', title: '400m lap calculator', description: 'Convert pace to 400m lap time, or lap time to pace, for track workouts.' },
    { href: '/pacelab/en/training-pace-calculator/', title: 'Training pace calculator', description: 'Get recommended training paces for easy runs, marathon pace, threshold, and intervals.' },
    { href: '/pacelab/en/heart-rate-zone-calculator/', title: 'Heart rate zone calculator', description: 'Calculate heart rate zones using age, max HR, resting HR, or lactate threshold HR.' },
    { href: '/pacelab/en/race-time-predictor/', title: 'Race time predictor', description: 'Predict race times from a recent result with record-based and VDOT-based estimates.' },
    { href: '/pacelab/en/energy-gel-calculator/', title: 'Energy gel calculator', description: 'Plan gel count and intake timing based on your race distance, pace, and goal time.' },
  ],
  ja: [
    { href: '/pacelab/ja/pace-calculator/', title: 'ペース計算機', description: '距離と時間から、ランニングのペースと速度を計算します。' },
    { href: '/pacelab/ja/race-pace-calculator/', title: 'レースペース計算', description: '目標タイムと距離から目標ペースを計算し、詳細な通過タイム表を確認できます。' },
    { href: '/pacelab/ja/pace-speed-converter/', title: 'ペース・速度変換', description: 'ロード、トレッドミル、トラック練習向けに、ペースと速度を相互に変換します。' },
    { href: '/pacelab/ja/400m-lap-calculator/', title: '400mラップ計算', description: 'トラック練習向けに、ペースを400mラップタイムへ、またはラップタイムをペースへ変換します。' },
    { href: '/pacelab/ja/training-pace-calculator/', title: 'トレーニングペース計算', description: 'イージーラン、マラソンペース、閾値走、インターバルの推奨トレーニングペースを確認できます。' },
    { href: '/pacelab/ja/heart-rate-zone-calculator/', title: '心拍ゾーン', description: '年齢、最大心拍数、安静時心拍数、乳酸閾値心拍数をもとに心拍ゾーンを計算します。' },
    { href: '/pacelab/ja/race-time-predictor/', title: 'レース予想タイム', description: '最近の記録から、記録ベースの予測とVDOT予測でレースタイムを予測します。' },
    { href: '/pacelab/ja/energy-gel-calculator/', title: 'エナジージェル計算', description: 'レース距離、ペース、目標タイムをもとに、推奨ジェル本数と補給タイミングを計画します。' },
  ],
} as const;

export const paceLabRelatedTools = {
  ko: {
    title: '관련 도구',
    tools: paceLabFeatures.ko,
  },
  en: {
    title: 'Related tools',
    tools: paceLabFeatures.en,
  },
  ja: {
    title: '関連ツール',
    tools: paceLabFeatures.ja,
  },
} as const;

export function getPaceLabRelatedTools(lang: keyof typeof paceLabRelatedTools, currentSlug: string) {
  const tools = paceLabRelatedTools[lang].tools.filter((tool) => !tool.href.endsWith(`/${currentSlug}/`));
  return {
    title: paceLabRelatedTools[lang].title,
    tools,
  };
}

// DoseButler (약당번)
// iOS App Store 출시 완료. Android(Google Play)는 출시 후 링크를 추가한다.
export const doseButlerStoreLinks = {
  ko: [{ href: 'https://apps.apple.com/kr/app/%EA%B3%A0%EC%96%91%EC%9D%B4%EC%B9%B4%ED%8E%98-%EC%8A%A4%ED%8C%8C%EC%9D%B4%EB%8D%94/id6844893310', label: 'App Store' }],
  en: [{ href: 'https://apps.apple.com/us/app/cat-cafe-spider/id6844893310', label: 'App Store' }],
  ja: [{ href: 'https://apps.apple.com/jp/app/%E7%8C%AB%E3%82%AB%E3%83%95%E3%82%A7-%E3%82%B9%E3%83%91%E3%82%A4%E3%83%80%E3%83%BC/id6844893310', label: 'App Store' }],
} as const satisfies Record<'ko' | 'en' | 'ja', ReadonlyArray<{ href: string; label: string }>>;

export const doseButlerDownloadCta = {
  ko: {
    landing: {
      title: '앱 다운로드',
      description: '약당번은 iOS 앱으로 곧 출시됩니다.',
      links: doseButlerStoreLinks.ko,
    },
    detail: {
      title: '앱 다운로드',
      description: '약당번 앱은 곧 출시됩니다. 복약 알림, 오늘 복약 체크, 복약 기록을 한 앱에서 사용할 수 있습니다.',
      links: doseButlerStoreLinks.ko,
    },
  },
  en: {
    landing: {
      title: 'Get the app',
      description: 'DoseButler is coming soon to iOS.',
      links: doseButlerStoreLinks.en,
    },
    detail: {
      title: 'Get the app',
      description: 'DoseButler is coming soon. Medication reminders, a daily checklist, and dose history, all in one app.',
      links: doseButlerStoreLinks.en,
    },
  },
  ja: {
    landing: {
      title: 'アプリをダウンロード',
      description: 'おくすり番はiOSで近日公開予定です。',
      links: doseButlerStoreLinks.ja,
    },
    detail: {
      title: 'アプリをダウンロード',
      description: 'おくすり番は近日公開予定です。服薬リマインダー、今日の服薬チェック、服薬記録をひとつのアプリで使えます。',
      links: doseButlerStoreLinks.ja,
    },
  },
} as const;

export const doseButlerFeatures = {
  ko: [
    { href: '/dosebutler/medication-reminder/', title: '복약 알림', description: '정해진 시간에 알림을 받고, 알림에서 복용 완료·다시 알림·건너뛰기를 선택합니다.' },
    { href: '/dosebutler/daily-medication-checklist/', title: '오늘 복약 체크', description: '오늘 먹을 약을 시간순으로 확인하고 탭 한 번으로 복용을 체크합니다.' },
    { href: '/dosebutler/medication-schedule/', title: '복약 일정 등록', description: '매일, 요일 반복, N일 간격으로 하루 여러 번의 복용 시간을 등록합니다.' },
    { href: '/dosebutler/medication-history/', title: '복약 기록과 복용률', description: '최근 30일과 이번 주의 복용률을 확인하고, 전체 또는 개별 약의 기록을 달력에서 살펴봅니다.' },
    { href: '/dosebutler/pill-organizer/', title: '약장 관리', description: '약의 이름, 복용량, 모양과 색상을 정리하고, 잠시 쉬는 약은 기록을 보존한 채 비활성화합니다.' },
  ],
  en: [
    { href: '/dosebutler/en/medication-reminder/', title: 'Medication reminders', description: 'Get reminders on time and mark a dose as taken, snooze it, or skip it right from the notification.' },
    { href: '/dosebutler/en/daily-medication-checklist/', title: 'Daily medication checklist', description: "See today's doses in time order and check each one off with a tap." },
    { href: '/dosebutler/en/medication-schedule/', title: 'Medication schedule', description: 'Set up daily, weekday, or every-N-days schedules with multiple dose times per day.' },
    { href: '/dosebutler/en/medication-history/', title: 'Dose history and adherence', description: 'Review the last 30 days or this week on a calendar, for all medications or one at a time.' },
    { href: '/dosebutler/en/pill-organizer/', title: 'Pill organizer', description: 'Keep each medication organized by name, dose, shape, and color, and pause one without losing its history.' },
  ],
  ja: [
    { href: '/dosebutler/ja/medication-reminder/', title: '服薬リマインダー', description: '決まった時間に通知。通知から「服用済み」「再通知」「スキップ」を選べます。' },
    { href: '/dosebutler/ja/daily-medication-checklist/', title: '今日の服薬チェック', description: '今日飲むお薬を時間順に確認し、ワンタップで服用をチェックできます。' },
    { href: '/dosebutler/ja/medication-schedule/', title: '服薬スケジュール', description: '毎日、曜日指定、N日おきのスケジュールを、1日に複数回の服用時間で登録できます。' },
    { href: '/dosebutler/ja/medication-history/', title: '服薬記録と服用率', description: '最近30日間・今週の服用率と、すべてのお薬や個別のお薬の記録を確認できます。' },
    { href: '/dosebutler/ja/pill-organizer/', title: 'お薬の管理', description: 'お薬の名前、服用量、形、色を整理。お休み中のお薬は記録を残したまま無効にできます。' },
  ],
} as const;

export const doseButlerRelatedTools = {
  ko: { title: '관련 기능', tools: doseButlerFeatures.ko },
  en: { title: 'Related features', tools: doseButlerFeatures.en },
  ja: { title: '関連機能', tools: doseButlerFeatures.ja },
} as const;

export function getDoseButlerRelatedTools(lang: keyof typeof doseButlerRelatedTools, currentSlug: string) {
  const tools = doseButlerRelatedTools[lang].tools.filter((tool) => !tool.href.endsWith(`/${currentSlug}/`));
  return {
    title: doseButlerRelatedTools[lang].title,
    tools,
  };
}

// Cat Cafe Spider (고양이카페 - 스파이더)
// iOS App Store 출시 완료. Android(Google Play)는 출시 후 링크를 추가한다.
export const catCafeSpiderStoreLinks = {
  ko: [{ href: 'https://apps.apple.com/kr/app/%EA%B3%A0%EC%96%91%EC%9D%B4%EC%B9%B4%ED%8E%98-%EC%8A%A4%ED%8C%8C%EC%9D%B4%EB%8D%94/id6844893310', label: 'App Store' }],
  en: [{ href: 'https://apps.apple.com/us/app/cat-cafe-spider/id6844893310', label: 'App Store' }],
  ja: [{ href: 'https://apps.apple.com/jp/app/%E7%8C%AB%E3%82%AB%E3%83%95%E3%82%A7-%E3%82%B9%E3%83%91%E3%82%A4%E3%83%80%E3%83%BC/id6844893310', label: 'App Store' }],
} as const satisfies Record<'ko' | 'en' | 'ja', ReadonlyArray<{ href: string; label: string }>>;

export const catCafeSpiderDownloadCta = {
  ko: {
    landing: {
      title: '앱 다운로드',
      description: '고양이카페 - 스파이더는 iOS에서 만나볼 수 있습니다. Android는 준비 중입니다.',
      links: catCafeSpiderStoreLinks.ko,
    },
    detail: {
      title: '앱 다운로드',
      description: '고양이카페 - 스파이더는 iOS에서 만나볼 수 있습니다. 무료 힌트와 되돌리기, 고양이 친구들과 함께 스파이더 솔리테어를 즐겨 보세요.',
      links: catCafeSpiderStoreLinks.ko,
    },
  },
  en: {
    landing: {
      title: 'Get the app',
      description: 'Cat Cafe Spider is available on iOS. Android is coming soon.',
      links: catCafeSpiderStoreLinks.en,
    },
    detail: {
      title: 'Get the app',
      description: 'Cat Cafe Spider is available on iOS. Enjoy Spider Solitaire with free hints, free undo, and cafe cats by your side.',
      links: catCafeSpiderStoreLinks.en,
    },
  },
  ja: {
    landing: {
      title: 'アプリをダウンロード',
      description: 'Cat Cafe SpiderはiOSで配信中です。Android版は準備中です。',
      links: catCafeSpiderStoreLinks.ja,
    },
    detail: {
      title: 'アプリをダウンロード',
      description: 'Cat Cafe SpiderはiOSで配信中です。無料のヒントと元に戻す機能、猫たちと一緒にスパイダーソリティアを楽しめます。',
      links: catCafeSpiderStoreLinks.ja,
    },
  },
} as const;

export const catCafeSpiderFeatures = {
  ko: [
    { href: '/catcafespider/spider-solitaire/', title: '스파이더 솔리테어', description: '104장·10열의 전통 규칙 그대로, 1슈트·2슈트·4슈트 난이도로 즐깁니다.' },
    { href: '/catcafespider/hints-and-undo/', title: '무료 힌트와 되돌리기', description: '힌트와 되돌리기를 횟수 제한이나 광고 시청 없이 원하는 만큼 사용합니다.' },
    { href: '/catcafespider/cafe-cats/', title: '카페 고양이', description: '카드를 든 치즈냥이가 카드를 따라 보고, 세트 완성과 클리어를 함께 축하합니다.' },
    { href: '/catcafespider/card-themes/', title: '카드 테마', description: '클리어 코인으로 카드 앞면, 카드 뒷면, 배경을 모으고 바꿉니다.' },
    { href: '/catcafespider/game-statistics/', title: '게임 통계', description: '난이도별 승률, 연승, 최고 점수, 최단 시간과 최소 이동 횟수를 확인합니다.' },
  ],
  en: [
    { href: '/catcafespider/en/spider-solitaire/', title: 'Spider Solitaire', description: 'Classic 104-card, 10-column rules with 1-suit, 2-suit, and 4-suit difficulties.' },
    { href: '/catcafespider/en/hints-and-undo/', title: 'Free hints and undo', description: 'Use hints and undo as often as you like, with no limits and no ads to watch.' },
    { href: '/catcafespider/en/cafe-cats/', title: 'Cafe cats', description: 'A ginger cat holding cards follows your moves and celebrates each set and every win.' },
    { href: '/catcafespider/en/card-themes/', title: 'Card themes', description: 'Earn coins by clearing games and collect card fronts, card backs, and backgrounds.' },
    { href: '/catcafespider/en/game-statistics/', title: 'Game statistics', description: 'Track win rate, streaks, best score, fastest time, and fewest moves for each difficulty.' },
  ],
  ja: [
    { href: '/catcafespider/ja/spider-solitaire/', title: 'スパイダーソリティア', description: '104枚・10列の伝統ルールそのままに、1種・2種・4種の難易度で遊べます。' },
    { href: '/catcafespider/ja/hints-and-undo/', title: '無料のヒントと元に戻す', description: 'ヒントと元に戻すは、回数制限も広告視聴もなく何度でも使えます。' },
    { href: '/catcafespider/ja/cafe-cats/', title: 'カフェの猫たち', description: 'カードを持った茶トラ猫がカードを目で追い、セット完成やクリアを一緒に喜びます。' },
    { href: '/catcafespider/ja/card-themes/', title: 'カードテーマ', description: 'クリアで集めたコインで、カードの表面・裏面・背景を集めて着せ替えできます。' },
    { href: '/catcafespider/ja/game-statistics/', title: 'ゲーム統計', description: '難易度ごとに勝率、連勝、最高スコア、最短時間、最少手数を確認できます。' },
  ],
} as const;

export const catCafeSpiderRelatedTools = {
  ko: { title: '관련 기능', tools: catCafeSpiderFeatures.ko },
  en: { title: 'Related features', tools: catCafeSpiderFeatures.en },
  ja: { title: '関連機能', tools: catCafeSpiderFeatures.ja },
} as const;

export function getCatCafeSpiderRelatedTools(lang: keyof typeof catCafeSpiderRelatedTools, currentSlug: string) {
  const tools = catCafeSpiderRelatedTools[lang].tools.filter((tool) => !tool.href.endsWith(`/${currentSlug}/`));
  return {
    title: catCafeSpiderRelatedTools[lang].title,
    tools,
  };
}
