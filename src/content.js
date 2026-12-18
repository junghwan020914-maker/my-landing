const content = {
  brand: '여행가자',
  theme: {
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  navigation: {
    label: '주요 섹션',
    links: [
      { label: '불편함', href: '#problem' },
      { label: '이용 방법', href: '#how-it-works' },
      { label: '도움 기능', href: '#features' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '여행 시작하기', href: '#waitlist' },
    ],
  },
  hero: {
    eyebrow: '가고 싶은 곳에서 시작하는 여행',
    title: '가고 싶은 곳 하나로,\n여행 준비를 시작해보세요(히어로수정)',
    description:
      '꼭 가고 싶은 장소를 알려주시면 AI가 주변 코스부터 숙소와 교통편까지 함께 계획해드려요.',
    action: '대기자 등록하기',
    note: '복잡한 준비는 가볍게, 여행의 설렘은 그대로.',
    visualLabel: '여행 경로를 살펴보는 모습',
    destination: '다음 여행지',
    destinationName: '어디든 좋아요',
    routeLabel: '여행의 시작',
  },
  problem: {
    eyebrow: '여행 준비의 불편',
    title: '가고 싶은 곳은 정했는데,\n준비할 게 너무 많다면',
    description:
      '여행 계획과 예약, 낯선 현지 정보까지 하나씩 챙기는 번거로움을 덜어드려요.',
    items: [
      {
        icon: '🧭',
        title: '어디부터 계획할지 막막해요',
        description:
          '가고 싶은 곳은 있지만 주변에 무엇을 더 볼지 정하기 어려워요.',
      },
      {
        icon: '🎟️',
        title: '숙소와 교통편 예약이 번거로워요',
        description:
          '일정에 맞춰 이동 방법과 예약을 하나씩 알아봐야 해요.',
      },
      {
        icon: '☀️',
        title: '낯선 곳의 정보가 걱정돼요',
        description:
          '현지 적정 가격이나 여행지에 필요한 준비물을 알고 싶어요.',
      },
    ],
  },
  howItWorks: {
    eyebrow: '이용 방법',
    title: '가고 싶은 장소 하나에서 출발해요',
    steps: [
      {
        icon: '📍',
        title: '장소를 입력해요',
        description: '이번 여행에서 꼭 가고 싶은 곳을 알려주세요.',
      },
      {
        icon: '🗺️',
        title: '여행 계획을 받아요',
        description:
          'AI가 주변 코스와 숙소, 환승을 고려한 교통편을 계획해요.',
      },
      {
        icon: '🌦️',
        title: '상황에 맞게 조정해요',
        description: '날씨나 현지 상황에 따라 코스를 수정할 수 있어요.',
      },
    ],
  },
  features: {
    eyebrow: 'AI가 도와주는 것',
    title: '여행 준비를 필요한 만큼 함께해요',
    items: [
      {
        icon: '🧳',
        title: '전체 여행 코스',
        description: '꼭 가고 싶은 장소와 주변에 들를 곳을 함께 계획해요.',
      },
      {
        icon: '🛏️',
        title: '숙소 예약',
        description: '여행 계획에 맞춰 숙소 예약을 도와요.',
      },
      {
        icon: '🚆',
        title: '교통편 예매',
        description:
          '환승까지 고려해 이동 방법과 교통편 예매를 도와요.',
      },
      {
        icon: '🌤️',
        title: '현지 상황과 준비물 안내',
        description:
          '날씨나 돌발 상황을 반영해 코스를 조정하고, 여행지별 준비물을 안내해요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요',
    items: [
      {
        question: '무엇부터 입력하면 되나요?',
        answer: '이번 여행에서 꼭 가고 싶은 장소 하나를 입력하면 돼요.',
      },
      {
        question: '여행 계획에서 어떤 부분을 도와주나요?',
        answer:
          '주변 코스, 숙소, 환승을 고려한 교통편, 여행지별 준비물 계획을 도와요.',
      },
      {
        question: '날씨나 현지 상황이 바뀌면 어떻게 하나요?',
        answer:
          '날씨나 현지 돌발 상황을 알려주면 그에 맞춰 코스를 수정해요.',
      },
    ],
  },
  waitlist: {
    eyebrow: '여행가자 미리 만나보기',
    title: '다음 여행을 더 가볍게 준비해요',
    description: '이메일을 등록하고 여행가자의 새로운 소식을 가장 먼저 받아보세요.',
    emailLabel: '이메일 주소',
    placeholder: '이메일 주소를 입력하세요',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해주세요.',
    done: '대기자 명단에 등록되었어요!',
    duplicate: '이미 등록된 이메일 주소예요.',
    storageError: '등록 정보를 읽거나 저장하지 못했어요. 브라우저 저장 공간을 확인해주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  closing: {
    eyebrow: '다음 여행을 준비하는 가장 쉬운 방법',
    title: '다음 여행,\n더 가볍게 준비해보세요',
    description: '여행가자의 소식을 이메일로 받아보세요.',
    action: '대기자 등록하기',
  },
  footer: {
    note: '여행의 시작을 함께하는 똑똑한 여행 친구',
    copyright: '여행가자. All rights reserved.',
  },
}

export default content
