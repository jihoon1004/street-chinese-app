export const CHAPTERS_ADVANCED = [
  {
    id: 'health-emergency',
    number: 17,
    level: 'advanced',
    levelLabel: '고급',
    title: '병원·약국 & 정밀 진료·응급',
    subtitle: '진료 접수(挂号), 증상 설명, 검사·처방, 알레르기, 응급',
    category: '금융·의료',
    emoji: '🏥',
    frequency: '필수 대비 · 의료·안전',
    difficulty: '고급',
    phrases: [
      {
        id: 'he1',
        hanzi: '我有点儿发烧，嗓子疼。',
        pinyin: 'Wǒ yǒudiǎnr fāshāo, sǎngzi téng.',
        koPron: '워 요우뎔 파샤오, 쌍즈 텅',
        meaning: '열이 좀 나고 목이 아파요.',
        literal: '나 조금 열이 나고 목구멍이 아파요.',
        textbook: '我觉得身体不舒服，喉咙痛。',
        streetTip: '통증 표현: 头疼(두통) · 肚子疼(복통) · 嗓子疼(목 아픔) · 胃疼(위통).',
        tokens: [
          { h: '有点儿', p: 'yǒudiǎnr', t: [3, 3, 0], m: '조금, 약간' },
          { h: '发烧', p: 'fāshāo', t: [1, 1], m: '열이 나다' },
          { h: '嗓子疼', p: 'sǎngzi téng', t: [3, 0, 2], m: '목이 아프다' }
        ]
      },
      {
        id: 'he2',
        hanzi: '您好，我第一次来，请问内科在哪儿挂号？',
        pinyin: 'Nínhǎo, wǒ dì yī cì lái, qǐngwèn nèikē zài nǎr guàhào?',
        koPron: '닌하오, 워 띠 이 츠 라이, 칭원 네이커 짜이 날 꽈하오',
        meaning: '안녕하세요, 처음 왔는데 내과 진료 접수는 어디서 하나요?',
        literal: '처음 왔어요, 내과 어디서 번호표 접수하나요?',
        textbook: '请问怎么预约内科门诊？',
        streetTip: '중국 병원 진료 접수는 무조건 "挂号(꽈하오)"! 내과 内科, 외과 外科, 치과 口腔科, 응급실 急诊(지전)!',
        tokens: [
          { h: '内科', p: 'nèikē', t: [4, 1], m: '내과' },
          { h: '挂号', p: 'guàhào', t: [4, 4], m: '병원 진료 접수하다' }
        ]
      },
      {
        id: 'he3',
        hanzi: '有没有治感冒的药？',
        pinyin: 'Yǒu méiyǒu zhì gǎnmào de yào?',
        koPron: '요우 메이요우 즈 간마오 더 야오',
        meaning: '감기약 있나요?',
        literal: '감기를 치료하는 약이 있나요?',
        textbook: '请给我拿一盒感冒药。',
        streetTip: '약국(药店)에서 止痛药(진통제), 消炎药(소염제), 退烧药(해열제)로 응용하세요.',
        tokens: [
          { h: '治感冒', p: 'zhì gǎnmào', t: [4, 3, 4], m: '감기를 치료하다' },
          { h: '药', p: 'yào', t: [4], m: '약' }
        ]
      },
      {
        id: 'he4',
        hanzi: '我对花生和青霉素过敏。',
        pinyin: 'Wǒ duì huāshēng hé qīngméisù guòmǐn.',
        koPron: '워 뛔이 화셩 허 칭메이쑤 궈민',
        meaning: '저는 땅콩과 페니실린 알레르기가 있어요.',
        literal: '나는 땅콩과 페니실린에 과민반응이 있어요.',
        textbook: '我有花生和青霉素过敏史。',
        streetTip: '병원 처방 전 반드시 알려야 할 생명을 지키는 표현! 青霉素(페니실린), 头孢(세파계 항생제).',
        tokens: [
          { h: '花生', p: 'huāshēng', t: [1, 1], m: '땅콩' },
          { h: '青霉素', p: 'qīngméisù', t: [1, 2, 4], m: '페니실린' },
          { h: '过敏', p: 'guòmǐn', t: [4, 3], m: '알레르기가 있다' }
        ]
      },
      {
        id: 'he5',
        hanzi: '从昨天晚上开始拉肚子，还觉得有点儿恶心。',
        pinyin: 'Cóng zuótiān wǎnshang kāishǐ lādùzi, hái juéde yǒudiǎnr ěxin.',
        koPron: '총 주어티엔 완샹 카이스 라뚜즈, 하이 쥐에더 요우뎔 어신',
        meaning: '어젯밤부터 설사를 하고 속이 좀 메스꺼워요.',
        literal: '어젯밤부터 배가 흐르기 시작했고, 아직 조금 구역질이 나요.',
        textbook: '我昨晚开始腹泻并伴有恶心症状。',
        streetTip: '구어에서 설사는 拉肚子(라뚜즈), 변비는 便秘(비엔미), 어지럼증은 头晕(토우윈), 기침은 咳嗽(커쏘우)!',
        tokens: [
          { h: '拉肚子', p: 'lādùzi', t: [1, 4, 0], m: '설사하다' },
          { h: '恶心', p: 'ěxin', t: [3, 0], m: '메스껍다, 속이 울렁거리다' }
        ]
      },
      {
        id: 'he6',
        hanzi: '医生，这药是一天吃几次？饭前吃还是饭后吃？',
        pinyin: 'Yīshēng, zhè yào shì yì tiān chī jǐ cì? Fànqián chī háishi fànhòu chī?',
        koPron: '이셩, 저 야오 스 이 티엔 츠 지 츠? 판치엔 츠 하이스 판호우 츠',
        meaning: '의사 선생님, 이 약은 하루에 몇 번 먹나요? 식전인가요 식후인가요?',
        literal: '의사님, 이 약 하루에 몇 번 먹어요? 밥 전인가요 밥 후인가요?',
        textbook: '请问这个药的服用方法是什么？',
        streetTip: '복용법 확인 필수 질문! "饭后半小时吃(식후 30분 복용)", "温水送服(미지근한 물과 함께 복용)".',
        tokens: [
          { h: '一天吃几次', p: 'yì tiān chī jǐ cì', t: [4, 1, 1, 3, 4], m: '하루에 몇 번 먹나요' },
          { h: '饭前', p: 'fànqián', t: [4, 2], m: '식전' },
          { h: '饭后', p: 'fànhòu', t: [4, 4], m: '식후' }
        ]
      },
      {
        id: 'he7',
        hanzi: '需要抽血化验或者拍片子吗？结果多久出来？',
        pinyin: 'Xūyào chōuxuè huàyàn huòzhě pāi piānzi ma? Jiéguǒ duōjiǔ chūlái?',
        koPron: '쉬야오 초우쉐 화옌 후어저 파이 피엔즈 마? 졔궈 뚜어쥬 추라이',
        meaning: '피검사나 엑스레이(촬영)가 필요한가요? 결과는 얼마나 걸려 나와요?',
        literal: '혈액 채취 검사 혹은 필름 찍어야 하나요? 결과 얼마나 걸려 나오나요?',
        textbook: '请问需要做血液检查或影像检查吗？',
        streetTip: '피검사는 抽血化验(초우쉐 화옌), 엑스레이·CT 찍기는 구어로 "拍片子(파이 피엔즈)"라고 합니다.',
        tokens: [
          { h: '抽血化验', p: 'chōuxuè huàyàn', t: [1, 4, 4, 4], m: '채혈 검사(피검사)' },
          { h: '拍片子', p: 'pāi piānzi', t: [1, 1, 0], m: '엑스레이/CT 찍다' }
        ]
      },
      {
        id: 'he8',
        hanzi: '麻烦帮我开一份诊断证明和详细发票，我要报销保险。',
        pinyin: 'Máfan bāng wǒ kāi yí fèn zhěnduàn zhèngmíng hé xiángxì fāpiào, wǒ yào bàoxiāo bǎoxiǎn.',
        koPron: '마판 방 워 카이 이 펀 전돤 정밍 허 샹시 파피아오, 워 야오 바오샤오 바오시엔',
        meaning: '여행자 보험 청구해야 해서 진단서와 상세 영수증 발급 부탁드려요.',
        literal: '진단 증명서 한 부와 상세 영수증 끊어 주세요, 보험 청구하려고요.',
        textbook: '请开具医疗诊断书和费用清单。',
        streetTip: '해외 여행자 보험 청구 필수 서류: 诊断证明(진단서) + 费用清单(진료비 세부내역서) + 发票(영수증)!',
        tokens: [
          { h: '诊断证明', p: 'zhěnduàn zhèngmíng', t: [3, 4, 4, 2], m: '진단서' },
          { h: '报销保险', p: 'bàoxiāo bǎoxiǎn', t: [4, 1, 3, 3], m: '보험금을 청구하다' }
        ]
      },
      {
        id: 'he9',
        hanzi: '不好意思，我的手机丢了！最近的派出所在哪儿？',
        pinyin: 'Bù hǎoyìsi, wǒ de shǒujī diū le! Zuìjìn de pàichūsuǒ zài nǎr?',
        koPron: '부 하오이스, 워 더 쇼우지 뜌 러! 줴이진 더 파이추수어 짜이 날',
        meaning: '죄송한데 제 휴대폰을 잃어버렸어요! 가장 가까운 파출소가 어디인가요?',
        literal: '내 휴대폰 잃어버렸어요! 제일 가까운 파출소 어디 있나요?',
        textbook: '我的手机遗失了，需要报警。',
        streetTip: '중국 경찰 신고는 110, 구급차는 120, 파출소는 派出所(파이추수어)!',
        tokens: [
          { h: '丢了', p: 'diū le', t: [1, 0], m: '잃어버렸다' },
          { h: '派出所', p: 'pàichūsuǒ', t: [4, 1, 3], m: '파출소(경찰서)' }
        ]
      },
      {
        id: 'he10',
        hanzi: '请帮我叫一下救护车！这里有人突然晕倒了！',
        pinyin: 'Qǐng bāng wǒ jiào yíxià jiùhùchē! Zhèlǐ yǒu rén tūrán yūndǎo le!',
        koPron: '칭 방 워 쟈오 이샤 쥬후처! 저리 요우 런 투란 윈다오 러',
        meaning: '구급차 좀 불러 주세요! 여기 사람이 갑자기 쓰러졌어요!',
        literal: '구급차 좀 불러 주세요! 여기 누군가 갑자기 기절해 쓰러졌어요!',
        textbook: '请立刻拨打120急救电话！',
        streetTip: '응급 상황엔 "帮我打120！(120 좀 불러주세요!)"를 함께 외치세요.',
        tokens: [
          { h: '救护车', p: 'jiùhùchē', t: [4, 4, 1], m: '구급차' },
          { h: '突然晕倒', p: 'tūrán yūndǎo', t: [1, 2, 1, 3], m: '갑자기 쓰러지다' }
        ]
      },
      {
        id: 'he11',
        hanzi: '你好，我想买点儿止痛药和创可贴，还有退烧贴吗？',
        pinyin: 'Nǐhǎo, wǒ xiǎng mǎi diǎnr zhǐtòngyào hé chuāngkětiē, hái yǒu tuìshāotiē ma?',
        koPron: '니하오, 워 샹 마이 뎔 즈통야오 허 촹커톄, 하이 요우 투이샤오톄 마',
        meaning: '안녕하세요, 진통제랑 반창고 좀 사고 싶은데 해열 패치도 있나요?',
        literal: '안녕, 나 진통약과 반창고 좀 사고 싶어요, 해열 패치도 있나요?',
        textbook: '请问这里有止痛药、创可贴和退热贴卖吗？',
        streetTip: '약국에서 가장 자주 찾는 3대 상비약: 진통제(止痛药), 반창고(创可贴), 해열 패치(退烧贴)!',
        tokens: [
          { h: '止痛药', p: 'zhǐtòngyào', t: [3, 4, 4], m: '진통제' },
          { h: '创可贴', p: 'chuāngkětiē', t: [1, 3, 1], m: '반창고(밴드)' },
          { h: '退烧贴', p: 'tuìshāotiē', t: [4, 1, 1], m: '해열 패치' }
        ]
      },
      {
        id: 'he12',
        hanzi: '医生，吃这个药期间需要注意什么？忌口吗？',
        pinyin: 'Yīshēng, chī zhège yào qījiān xūyào zhùyì shénme? Jìkǒu ma?',
        koPron: '이셩, 츠 저거 야오 치젠 쉬야오 주이 션머? 지코우 마',
        meaning: '선생님, 이 약 먹는 동안 주의할 점이 있나요? 가려 먹어야 하는 음식 있나요?',
        literal: '의사님, 이 약 먹는 기간 뭐 주의해야 해요? 입 가려야 해요?',
        textbook: '请问服药期间有哪些饮食禁忌？',
        streetTip: '"忌口(지코우 — 음식 가려 먹기)"는 중국 병원에서 의사와 환자가 꼭 주고받는 생활 필수 의학 단어입니다!',
        tokens: [
          { h: '期间', p: 'qījiān', t: [1, 1], m: '기간, ~하는 동안' },
          { h: '忌口', p: 'jìkǒu', t: [4, 3], m: '음식을 가려 먹다' }
        ]
      },
      {
        id: 'he13',
        hanzi: '不好意思，我胃不太舒服，一直反酸胀气。',
        pinyin: 'Bù hǎoyìsi, wǒ wèi bú tài shūfu, yìzhí fǎnsuān zhàngqì.',
        koPron: '부 하오이스, 워 웨이 부 타이 슈푸, 이즈 판쏸 장치',
        meaning: '선생님, 위가 좀 안 좋아요, 계속 속이 쓰리고 더부룩해요.',
        literal: '미안해요, 내 위 별로 편하지 않아요, 계속 위산 올라오고 가스 차요.',
        textbook: '我觉得胃部不适，有反酸和胃胀的症状。',
        streetTip: '기름진 중국 음식 먹고 체했을 때 약국·병원에서 증상을 정확히 설명할 수 있는 실전 표현입니다.',
        tokens: [
          { h: '反酸', p: 'fǎnsuān', t: [3, 1], m: '속이 쓰리다(위산 역류)' },
          { h: '胀气', p: 'zhàngqì', t: [4, 4], m: '더부룩하다(배에 가스 차다)' }
        ]
      },
      {
        id: 'he14',
        hanzi: '请问，交完费以后去哪个窗口取药？',
        pinyin: 'Qǐngwèn, jiāo wán fèi yǐhòu qù nǎge chuāngkǒu qǔyào?',
        koPron: '칭원, 쟈오 완 페이 이호우 취 나거 촹코우 취야오',
        meaning: '실례지만 진료비 수납하고 나서 몇 번 창구로 가서 약 받나요?',
        literal: '여쭤볼게요, 비용 다 낸 후 어느 창구 가서 약 찾나요?',
        textbook: '请问缴费后在哪里领取药品？',
        streetTip: '중국 병원은 병원 내 약국 창구(药房窗口)에서 바로 약을 받습니다. 수납 영수증에 창구 번호가 찍혀 나와요.',
        tokens: [
          { h: '交完费', p: 'jiāo wán fèi', t: [1, 2, 4], m: '수납을 마치다' },
          { h: '窗口', p: 'chuāngkǒu', t: [1, 3], m: '창구' },
          { h: '取药', p: 'qǔyào', t: [3, 4], m: '약을 받다(수령하다)' }
        ]
      },
      {
        id: 'he15',
        hanzi: '不好意思，我有点儿头晕，能先让我坐一下吗？',
        pinyin: 'Bù hǎoyìsi, wǒ yǒudiǎnr tóuyūn, néng xiān ràng wǒ zuò yíxià ma?',
        koPron: '부 하오이스, 워 요우뎔 토우윈, 넝 시엔 랑 워 쭤 이샤 마',
        meaning: '죄송한데 제가 좀 어지러워요, 잠깐만 먼저 앉을 수 있을까요?',
        literal: '미안해요, 나 조금 머리 어지러워요, 먼저 나 잠깐 앉게 해 줄 수 있나요?',
        textbook: '我觉得头很晕，请问可以借个座位休息一下吗？',
        streetTip: '지하철이나 인파 속에서 갑자기 어지러울 때 즉시 주변에 도움을 청하는 생존 표현입니다.',
        tokens: [
          { h: '头晕', p: 'tóuyūn', t: [2, 1], m: '어지럽다, 현기증이 나다' },
          { h: '坐一下', p: 'zuò yíxià', t: [4, 2, 4], m: '잠깐 앉다' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 종합병원 내과 진료 & 보험 서류 요청',
      setting: '고열과 장염 증상으로 병원에서 진찰받고 진단서를 요청하는 상황',
      turns: [
        { speaker: 'local', role: '의사', hanzi: '您好，哪里不舒服？什么时候开始的？', pinyin: 'Nínhǎo, nǎli bù shūfu? Shénme shíhou kāishǐ de?', meaning: '안녕하세요, 어디가 불편하세요? 언제부터 시작됐나요?' },
        { speaker: 'me', role: '나', hanzi: '我从昨天晚上开始拉肚子，还有点儿发烧，嗓子疼。', pinyin: 'Wǒ cóng zuótiān wǎnshang kāishǐ lādùzi, hái yǒudiǎnr fāshāo, sǎngzi téng.', meaning: '어젯밤부터 설사를 하고 열도 좀 나고 목이 아파요.' },
        { speaker: 'local', role: '의사', hanzi: '先去抽个血化验一下，有药物过敏吗？', pinyin: 'Xiān qù chōu ge xuè huàyàn yíxià, yǒu yàowù guòmǐn ma?', meaning: '먼저 피검사부터 해 봅시다, 약물 알레르기 있으세요?' },
        { speaker: 'me', role: '나', hanzi: '我对青霉素过敏。另外麻烦开一份诊断证明，我要报销保险。', pinyin: 'Wǒ duì qīngméisù guòmǐn. Lìngwài máfan kāi yí fèn zhěnduàn zhèngmíng, wǒ yào bàoxiāo bǎoxiǎn.', meaning: '페니실린 알레르기가 있어요. 그리고 보험 청구용 진단서 한 부 부탁드려요.' }
      ]
    }
  },
  {
    id: 'stocks-finance',
    number: 18,
    level: 'advanced',
    levelLabel: '고급',
    title: '주식·재테크 & 경제 시황',
    subtitle: 'A주·홍콩주·미주, 상한가/손절/저점매수, 실적·금리·ETF',
    category: '금융·의료',
    emoji: '📈',
    frequency: '투자·경제 핵심',
    difficulty: '고급',
    phrases: [
      {
        id: 'st1',
        hanzi: '今天大盘行情怎么样？是高开还是低开？',
        pinyin: 'Jīntiān dàpán hángqíng zěnmeyàng? Shì gāokāi háishi dīkāi?',
        koPron: '진티엔 따판 항칭 전머양? 스 까오카이 하이스 띠카이',
        meaning: '오늘 증시(코스피/상해지수) 시황 어때요? 상승 출발인가요 하락 출발인가요?',
        literal: '오늘 전체 장세 어때요? 높게 열렸나요 낮게 열렸나요?',
        textbook: '请问今天股市大盘的表现如何？',
        streetTip: '주의! 중국·한국 주식 차트는 **빨간색이 상승(涨), 초록색/파란색이 하락(跌)**! 大盘(따판)은 종합 주가지수입니다.',
        tokens: [
          { h: '大盘', p: 'dàpán', t: [4, 2], m: '종합 주가지수(장 전체)' },
          { h: '行情', p: 'hángqíng', t: [2, 2], m: '시황, 장세' },
          { h: '高开', p: 'gāokāi', t: [1, 1], m: '상승 출발(갭상승)' },
          { h: '低开', p: 'dīkāi', t: [1, 1], m: '하락 출발(갭하락)' }
        ]
      },
      {
        id: 'st2',
        hanzi: '这只科技股今天直接涨停了，成交量放大了不少。',
        pinyin: 'Zhè zhī kējìgǔ jīntiān zhíjiē zhǎngtíng le, chéngjiāoliàng fàngdà le bùshǎo.',
        koPron: '저 즈 커지구 진티엔 즈졔 장팅 러, 청쟈오량 팡따 러 부샤오',
        meaning: '이 테크주 오늘 바로 상한가 찍었네, 거래량도 꽤 터졌어.',
        literal: '이 한 종목 과학기술주 오늘 곧장 상승 정지(상한가) 됐고, 거래량이 적지 않게 커졌어요.',
        textbook: '这支科技股票今天达到了涨停板。',
        streetTip: '상한가는 涨停(장팅), 하한가는 跌停(뎨팅)! 중국 A주 메인보드 제한폭은 ±10%, 과창판/창업판은 ±20%입니다.',
        tokens: [
          { h: '科技股', p: 'kējìgǔ', t: [1, 4, 3], m: '테크주(기술주)' },
          { h: '涨停', p: 'zhǎngtíng', t: [3, 2], m: '상한가' },
          { h: '成交量', p: 'chéngjiāoliàng', t: [2, 1, 4], m: '거래량' }
        ]
      },
      {
        id: 'st3',
        hanzi: '跌了这么多，你觉得现在适合抄底，还是先观望？',
        pinyin: 'Diē le zhème duō, nǐ juéde xiànzài shìhé chāodǐ, háishi xiān guānwàng?',
        koPron: '뎨 러 저머 뚜어, 니 쥐에더 시엔짜이 스허 차오띠, 하이스 셴 관왕',
        meaning: '이렇게 많이 빠졌는데, 지금 저점 매수(물타기) 타이밍 같아, 아니면 일단 관망할까?',
        literal: '이렇게 많이 떨어졌는데, 지금 바닥 줍기에 적합할지 아니면 먼저 관망할지 어때요?',
        textbook: '股价下跌较多，现在适合买入吗？',
        streetTip: '주식 투자자 찐 구어: 抄底(저점 매수), 追高(추격 매수), 观望(관망), 被套牢(물리다)!',
        tokens: [
          { h: '抄底', p: 'chāodǐ', t: [1, 3], m: '저점 매수하다' },
          { h: '观望', p: 'guānwàng', t: [1, 4], m: '관망하다' }
        ]
      },
      {
        id: 'st4',
        hanzi: '我设了止损线，跌破支撑位就果断清仓。',
        pinyin: 'Wǒ shè le zhǐsǔnxiàn, diēpò zhīchēngwèi jiù guǒduàn qīngcāng.',
        koPron: '워 셔 러 즈쑨시엔, 뎨포 즈청웨이 쥬 궈돤 칭창',
        meaning: '손절 라인을 걸어 뒀어, 지지선 깨지면 과감하게 전량 매도할 거야.',
        literal: '손실 정지선을 설정했고, 지지 위치를 깨뜨리면 과감히 창고를 비워요.',
        textbook: '我设置了止损价格，跌破后会全部卖出。',
        streetTip: '손절은 止损(즈쑨), 익절은 止盈(즈잉), 전량 매도는 清仓(칭창), 분할 매수는 建仓/加仓!',
        tokens: [
          { h: '止损线', p: 'zhǐsǔnxiàn', t: [3, 3, 4], m: '손절 라인' },
          { h: '支撑位', p: 'zhīchēngwèi', t: [1, 1, 4], m: '지지선' },
          { h: '清仓', p: 'qīngcāng', t: [1, 1], m: '전량 매도하다' }
        ]
      },
      {
        id: 'st5',
        hanzi: '这家公司刚发的财报超预期，净利润同比大增。',
        pinyin: 'Zhè jiā gōngsī gāng fā de cáibào chāo yùqī, jìnglìrùn tóngbǐ dàzēng.',
        koPron: '저 쟈 공쓰 깡 파 더 차이바오 차오 위치, 징리룬 통비 따정',
        meaning: '이 회사 방금 나온 실적이 어닝 서프라이즈네, 순이익이 전년 대비 급증했어.',
        literal: '이 회사가 막 발표한 재무보고가 예상을 초과했고, 순이윤이 전년동기대비 크게 늘었어요.',
        textbook: '该企业最新财报表现超出市场预期。',
        streetTip: '실적 발표는 财报(차이바오), 매출 营收(잉쇼우), 순이익 净利润(징리룬), 전년동기비 同比(통비), 전분기비 环比(환비)!',
        tokens: [
          { h: '财报', p: 'cáibào', t: [2, 4], m: '실적 보고서(재무제표)' },
          { h: '超预期', p: 'chāo yùqī', t: [1, 4, 1], m: '예상치를 상회하다(서프라이즈)' },
          { h: '净利润', p: 'jìnglìrùn', t: [4, 4, 4], m: '순이익' }
        ]
      },
      {
        id: 'st6',
        hanzi: '别把鸡蛋放一个篮子里，还是定投指数ETF稳妥。',
        pinyin: 'Bié bǎ jīdàn fàng yí gè lánzi lǐ, háishi dìngtóu zhǐshù ETF wěntuǒ.',
        koPron: '볘 바 지단 팡 이 거 란즈 리, 하이스 딩토우 즈슈 ETF 원투어',
        meaning: '계란을 한 바구니에 담지 마, 역시 지수 ETF 적립식 투자가 안전해.',
        literal: '달걀을 한 바구니에 두지 마요, 역시 정액투입 지수 ETF가 안정적이에요.',
        textbook: '应该分散投资风险，定期投资指数基金。',
        streetTip: '적립식 투자는 定投(딩토우), 분산 투자는 分散风险, 지수 추종 ETF는 宽基ETF(광범위 지수 ETF)!',
        tokens: [
          { h: '定投', p: 'dìngtóu', t: [4, 2], m: '적립식 투자' },
          { h: '指数', p: 'zhǐshù', t: [3, 4], m: '지수(인덱스)' },
          { h: '稳妥', p: 'wěntuǒ', t: [3, 3], m: '안정적이다, 안전하다' }
        ]
      },
      {
        id: 'st7',
        hanzi: '美联储如果降息，对港股和新兴市场都是利好。',
        pinyin: 'Měiliánchǔ rúguǒ jiàngxī, duì Gǎnggǔ hé xīnxīng shìchǎng dōu shì lìhǎo.',
        koPron: '메이리엔추 루궈 쟝시, 뛔이 깡구 허 신싱 스창 또우 스 리하오',
        meaning: '연준(Fed)이 금리를 인하하면 홍콩 증시랑 신흥국 시장에 다 호재야.',
        literal: '미국 연준이 만약 금리를 내리면 홍콩주와 신흥시장 모두에게 호재입니다.',
        textbook: '如果美国降息，将有利于香港股市。',
        streetTip: '경제 뉴스 핵심어: 美联储(연준), 加息(금리 인상), 降息(금리 인하), 利好(호재), 利空(악재)!',
        tokens: [
          { h: '美联储', p: 'Měiliánchǔ', t: [3, 2, 3], m: '미국 연준(Fed)' },
          { h: '降息', p: 'jiàngxī', t: [4, 1], m: '금리 인하' },
          { h: '利好', p: 'lìhǎo', t: [4, 3], m: '호재' }
        ]
      },
      {
        id: 'st8',
        hanzi: '这只蓝筹股估值很低，而且每年分红很稳定。',
        pinyin: 'Zhè zhī lánchóugǔ gūzhí hěn dī, érqiě měinián fēnhóng hěn wěndìng.',
        koPron: '저 즈 란초우구 구즈 헌 띠, 얼치에 메이니엔 펀홍 헌 원딩',
        meaning: '이 우량주 밸류에이션(저평가)이 아주 낮고 매년 배당도 꾸준히 나와.',
        literal: '이 블루칩 주식 가치평가가 매우 낮고, 게다가 매년 배당이 매우 안정적이에요.',
        textbook: '这支大盘股的市盈率低且分红率高。',
        streetTip: '우량주 蓝筹股(블루칩), PER 市盈率(스잉뤼), 배당 分红(펀홍), 배당수익률 股息率(구시뤼)!',
        tokens: [
          { h: '蓝筹股', p: 'lánchóugǔ', t: [2, 2, 3], m: '우량주(블루칩)' },
          { h: '估值', p: 'gūzhí', t: [1, 2], m: '밸류에이션(기업가치평가)' },
          { h: '分红', p: 'fēnhóng', t: [1, 2], m: '배당금' }
        ]
      },
      {
        id: 'st9',
        hanzi: '最近波动太大，千万别盲目加杠杆，控制好仓位。',
        pinyin: 'Zuìjìn bōdòng tài dà, qiānwàn bié mángmù jiā gànggǎn, kòngzhì hǎo cāngwèi.',
        koPron: '줴이진 보똥 타이 따, 치엔완 볘 망무 쟈 깡깐, 콩즈 하오 창웨이',
        meaning: '요즘 변동성이 너무 커서 절대 무턱대고 레버리지 쓰지 말고 비중 조절 잘해야 해.',
        literal: '최근 파동이 너무 커요, 절대 맹목적으로 레버리지 추가하지 말고 포지션을 잘 통제하세요.',
        textbook: '近期市场波动剧烈，应避免高杠杆操作。',
        streetTip: '변동성 波动(보똥), 레버리지 杠杆(깡깐), 투자 비중/포지션 仓位(창웨이)!',
        tokens: [
          { h: '波动', p: 'bōdòng', t: [1, 4], m: '변동성' },
          { h: '加杠杆', p: 'jiā gànggǎn', t: [1, 4, 3], m: '레버리지를 쓰다' },
          { h: '仓位', p: 'cāngwèi', t: [1, 4], m: '보유 비중(포지션)' }
        ]
      },
      {
        id: 'st10',
        hanzi: '你平时主要看A股、港股，还是美股？',
        pinyin: 'Nǐ píngshí zhǔyào kàn A gǔ, Gǎnggǔ, háishi Měigǔ?',
        koPron: '니 핑스 주야오 칸 A구, 깡구, 하이스 메이구',
        meaning: '평소에 주로 중국 A주, 홍콩주, 미국 주식 중에 어디를 봐요?',
        literal: '평소 주로 A주, 홍콩주 아니면 미국주 보나요?',
        textbook: '请问您主要投资哪个股票市场？',
        streetTip: '중국 직장인·금융인과 5초 만에 깊게 친해지는 투자 스몰토크 오프너입니다!',
        tokens: [
          { h: 'A股', p: 'A gǔ', t: [1, 3], m: '중국 본토 A주' },
          { h: '港股', p: 'Gǎnggǔ', t: [3, 3], m: '홍콩 주식' },
          { h: '美股', p: 'Měigǔ', t: [3, 3], m: '미국 주식' }
        ]
      },
      {
        id: 'st11',
        hanzi: '今天市场情绪不错，资金主要往科技板块流。',
        pinyin: 'Jīntiān shìchǎng qíngxù búcuò, zījīn zhǔyào wǎng kējì bǎnkuài liú.',
        koPron: '진티엔 스창 칭쉬 부추어, 쯔진 주야오 왕 커지 반콰이 류',
        meaning: '오늘 시장 분위기 괜찮네, 자금이 주로 테크 섹터로 몰리고 있어.',
        literal: '오늘 시장 정서 괜찮아, 자금 주로 과학기술 섹터 쪽으로 흘러.',
        textbook: '今日市场情绪向好，资金重点流入科技板块。',
        streetTip: '주식 업종·섹터를 중국어로 "板块(반콰이)"라고 합니다. 예: 消费板块(소비 섹터), 半导体板块(반도체 섹터).',
        tokens: [
          { h: '市场情绪', p: 'shìchǎng qíngxù', t: [4, 3, 2, 4], m: '시장 심리(분위기)' },
          { h: '板块', p: 'bǎnkuài', t: [3, 4], m: '주식 섹터, 업종' }
        ]
      },
      {
        id: 'st12',
        hanzi: '最近人民币汇率波动挺大的，换汇得看准时机。',
        pinyin: 'Zuìjìn Rénmínbì huìlǜ bōdòng tǐng dà de, huànhuì děi kànzhǔn shíjī.',
        koPron: '쭈이진 런민비 훼이뤼 보똥 팅 따 더, 환훼이 데이 칸준 스지',
        meaning: '요즘 위안화 환율 변동이 꽤 크네, 환전할 때 타이밍을 잘 봐야 해.',
        literal: '최근 인민폐 환율 변동 꽤 커요, 환전은 시기를 정확히 봐야 해요.',
        textbook: '近期人民币汇率起伏较大，兑换外汇要把握好时机。',
        streetTip: '중국 생활·비즈니스에서 환율(汇率)과 환전(换汇)은 매달 부딪히는 실전 금융 주제입니다.',
        tokens: [
          { h: '汇率', p: 'huìlǜ', t: [4, 4], m: '환율' },
          { h: '换汇', p: 'huànhuì', t: [4, 4], m: '환전하다' },
          { h: '时机', p: 'shíjī', t: [2, 1], m: '타이밍, 시기' }
        ]
      },
      {
        id: 'st13',
        hanzi: '这波涨得太急了，先落袋为安，减一点儿仓位。',
        pinyin: 'Zhè bō zhǎng de tài jí le, xiān luòdàiwéi’ān, jiǎn yìdiǎnr cāngwèi.',
        koPron: '저 보 장 더 타이 지 러, 시엔 루어따이웨이안, 젠 이뎔 창웨이',
        meaning: '이번에 너무 급하게 올랐어, 일단 수익 실현하고 비중 좀 줄이자.',
        literal: '이 파도 너무 급히 올랐어, 먼저 주머니에 넣어 안심하고, 포지션 좀 줄여.',
        textbook: '短期涨幅过大，建议先部分止盈并降低仓位。',
        streetTip: '"落袋为安(주머니에 챙겨야 내 돈 = 수익 실현)"은 중국 투자자들이 입에 달고 사는 4자 성어입니다!',
        tokens: [
          { h: '落袋为安', p: 'luòdàiwéi’ān', t: [4, 4, 2, 1], m: '수익을 확정 짓다(익절)' },
          { h: '仓位', p: 'cāngwèi', t: [1, 4], m: '투자 비중, 포지션' }
        ]
      },
      {
        id: 'st14',
        hanzi: '长远来看还是得看基本面，别光听小道消息。',
        pinyin: 'Chángyuǎn lái kàn háishi děi kàn jīběnmiàn, bié guāng tīng xiǎodào xiāoxi.',
        koPron: '창위엔 라이 칸 하이스 데이 칸 지번미엔, 비에 꽝 팅 샤오따오 샤오시',
        meaning: '장기적으로는 결국 펀더멘털을 봐야지, 찌라시(카더라)만 듣지 마.',
        literal: '길게 보면 역시 기본면을 봐야 해, 작은 길 소식만 듣지 마.',
        textbook: '长期投资应当关注公司基本面，切忌轻信传言。',
        streetTip: '펀더멘털은 "基本面(지번미엔)", 찌라시·루머는 "小道消息(샤오따오 샤오시)"! 경제·주식 대화에 딱 어울립니다.',
        tokens: [
          { h: '基本面', p: 'jīběnmiàn', t: [1, 3, 4], m: '펀더멘털(기초 체력)' },
          { h: '小道消息', p: 'xiǎodào xiāoxi', t: [3, 4, 1, 0], m: '찌라시, 카더라 소문' }
        ]
      }
    ],
    dialogue: {
      title: '점심 커피 타임에 동료와 주식·시황 이야기 나누기',
      setting: '테크주 실적 발표와 연준 금리 전망을 두고 투자 전략을 토론하는 상황',
      turns: [
        { speaker: 'local', role: '동료', hanzi: '你看今天大盘了吗？那只AI科技股刚发完财报，直接涨停了！', pinyin: 'Nǐ kàn jīntiān dàpán le ma? Nà zhī AI kējìgǔ gāng fā wán cáibào, zhíjiē zhǎngtíng le!', meaning: '오늘 증시 봤어? 그 AI 테크주 방금 실적 발표하고 바로 상한가 갔어!' },
        { speaker: 'me', role: '나', hanzi: '看到了，净利润超预期不少！不过涨太快了我不敢追高，先观望吧。', pinyin: 'Kàndào le, jìnglìrùn chāo yùqī bùshǎo! Búguò zhǎng tài kuài le wǒ bù gǎn zhuīgāo, xiān guānwàng ba.', meaning: '봤어, 순이익이 예상치를 훨씬 넘었더라! 그래도 너무 급등해서 추격 매수는 못 하겠고 일단 관망하려고.' },
        { speaker: 'local', role: '동료', hanzi: '有道理，最近波动大，控制好仓位最重要。', pinyin: 'Yǒu dàolǐ, zuìjìn bōdòng dà, kòngzhì hǎo cāngwèi zuì zhòngyào.', meaning: '맞는 말이야, 요즘 변동성이 커서 비중 조절이 제일 중요해.' },
        { speaker: 'me', role: '나', hanzi: '嗯，我还是定投指数ETF和低估值高分红的蓝筹股更稳妥。', pinyin: 'Ng, wǒ háishi dìngtóu zhǐshù ETF hé dī gūzhí gāo fēnhóng de lánchóugǔ gèng wěntuǒ.', meaning: '응, 난 역시 지수 ETF 적립식이랑 저평가 고배당 우량주가 더 마음 편하더라.' }
      ]
    }
  },
  {
    id: 'office-meeting',
    number: 19,
    level: 'advanced',
    levelLabel: '고급',
    title: '사내 회의 & 브레인스토밍',
    subtitle: '안건 공유, 의견 제시, 데이터 근거, 일정(排期), 회의록',
    category: '학교·직장',
    emoji: '📊',
    frequency: '직장·오피스 핵심',
    difficulty: '고급',
    phrases: [
      {
        id: 'om1',
        hanzi: '人齐了，咱们先快速过一下今天的会议议程。',
        pinyin: 'Rén qí le, zánmen xiān kuàisù guò yíxià jīntiān de huìyì yìchéng.',
        koPron: '런 치 러, 잔먼 셴 콰이쑤 궈 이샤 진티엔 더 훼이이 이청',
        meaning: '다 모이셨네요, 오늘 회의 안건부터 빠르게 훑어보겠습니다.',
        literal: '사람 다 모였어요, 우리 먼저 빠르게 오늘 회의 의정을 한 번 지나갑시다.',
        textbook: '现在开始开会，请看会议议程。',
        streetTip: '중국 IT·대기업 회의 1초 오프너! "过一下(궈 이샤)"는 자료나 안건을 함께 훑어본다는 초고빈도 직장 동사입니다.',
        tokens: [
          { h: '人齐了', p: 'rén qí le', t: [2, 2, 0], m: '다 모였다' },
          { h: '过一下', p: 'guò yíxià', t: [4, 2, 4], m: '함께 훑어보다(리뷰하다)' },
          { h: '会议议程', p: 'huìyì yìchéng', t: [4, 4, 4, 2], m: '회의 안건(아젠다)' }
        ]
      },
      {
        id: 'om2',
        hanzi: '关于这个需求，我补充两点想法。',
        pinyin: 'Guānyú zhège xūqiú, wǒ bǔchōng liǎng diǎn xiǎngfǎ.',
        koPron: '관위 저거 쉬치우, 워 부총 량 뎬 샹파',
        meaning: '이 요구사항과 관련해서 두 가지 의견을 보태겠습니다.',
        literal: '이 요구사항에 관해 내가 두 가지 생각을 보충할게요.',
        textbook: '对于这个问题，我有两个意见。',
        streetTip: '회의에서 발언권을 자연스럽게 가져오는 프로페셔널한 연결 멘트! "需求(요구사항/스펙)"는 중국 회사 단골 단어.',
        tokens: [
          { h: '需求', p: 'xūqiú', t: [1, 2], m: '요구사항, 니즈' },
          { h: '补充', p: 'bǔchōng', t: [3, 1], m: '보충하다, 덧붙이다' }
        ]
      },
      {
        id: 'om3',
        hanzi: '我投屏一下，大家看这组转化率数据。',
        pinyin: 'Wǒ tóupíng yíxià, dàjiā kàn zhè zǔ zhuǎnhuàlǜ shùjù.',
        koPron: '워 토우핑 이샤, 따쟈 칸 저 주 주안화뤼 슈쥐',
        meaning: '화면 공유할게요, 이 전환율 데이터 한 번 봐 주세요.',
        literal: '내가 화면 투사 좀 할게요, 여러분 이 세트 전환율 데이터를 보세요.',
        textbook: '请看大屏幕上的数据图表。',
        streetTip: '회의실 모니터 연결·줌 화면 공유는 무조건 "投屏(토우핑)" 또는 "共享屏幕(공샹 핑무)"!',
        tokens: [
          { h: '投屏', p: 'tóupíng', t: [2, 2], m: '화면 공유/미러링하다' },
          { h: '转化率', p: 'zhuǎnhuàlǜ', t: [3, 4, 4], m: '전환율' },
          { h: '数据', p: 'shùjù', t: [4, 4], m: '데이터' }
        ]
      },
      {
        id: 'om4',
        hanzi: '这个方向挺好，但执行落地的成本会不会太高？',
        pinyin: 'Zhège fāngxiàng tǐng hǎo, dàn zhíxíng luòdì de chéngběn huì bu huì tài gāo?',
        koPron: '저거 팡샹 팅 하오, 단 즈싱 루어띠 더 청번 훼이 부 훼이 타이 까오',
        meaning: '방향은 아주 좋은데, 실제 실행(도입) 비용이 너무 높지 않을까요?',
        literal: '이 방향 꽤 좋지만, 실행 착지 비용이 너무 높진 않을까요?',
        textbook: '这个方案不错，但是成本可能较高。',
        streetTip: '"落地(루어띠 — 기획이 실제로 실행·구현되다)"는 중국 직장 회의에서 하루에 10번은 나오는 핵심 키워드입니다!',
        tokens: [
          { h: '执行落地', p: 'zhíxíng luòdì', t: [2, 2, 4, 4], m: '실행·현실화하다' },
          { h: '成本', p: 'chéngběn', t: [2, 3], m: '비용, 코스트' }
        ]
      },
      {
        id: 'om5',
        hanzi: '目前的瓶颈在哪儿？需要哪个部门配合？',
        pinyin: 'Mùqián de píngjǐng zài nǎr? Xūyào nǎge bùmén pèihé?',
        koPron: '무치엔 더 핑징 짜이 날? 쉬야오 나거 부먼 페이허',
        meaning: '현재 병목(막힌 지점)이 어디인가요? 어느 부서의 협조가 필요한가요?',
        literal: '현재의 병목이 어디에 있나요? 어느 부서가 맞춰 주어야 하나요?',
        textbook: '现在遇到什么困难？需要谁协助？',
        streetTip: '유관 부서와 싱크 맞출 때 "对齐(뛔이치 — 얼라인하다)"와 "配合(협조하다)"가 정말 자주 쓰입니다.',
        tokens: [
          { h: '瓶颈', p: 'píngjǐng', t: [2, 3], m: '병목 현상, 난관' },
          { h: '部门', p: 'bùmén', t: [4, 2], m: '부서' },
          { h: '配合', p: 'pèihé', t: [4, 2], m: '협조하다, 보조를 맞추다' }
        ]
      },
      {
        id: 'om6',
        hanzi: '咱们对齐一下项目排期，周五前能出初版吗？',
        pinyin: 'Zánmen duìqí yíxià xiàngmù páiqī, Zhōuwǔ qián néng chū chūbǎn ma?',
        koPron: '잔먼 뛔이치 이샤 샹무 파이치, 조우우 치엔 넝 추 추반 마',
        meaning: '프로젝트 일정 한 번 맞춰 보죠, 금요일 전까지 초안 나올 수 있을까요?',
        literal: '우리 프로젝트 스케줄 정렬해 봅시다, 금요일 전 초판 나올 수 있나요?',
        textbook: '请确认一下项目时间表。',
        streetTip: '일정표/스케줄은 排期(파이치), 의견·정보 싱크 맞추기는 对齐(뛔이치)!',
        tokens: [
          { h: '对齐', p: 'duìqí', t: [4, 2], m: '싱크를 맞추다(얼라인)' },
          { h: '项目排期', p: 'xiàngmù páiqī', t: [4, 4, 2, 1], m: '프로젝트 일정' },
          { h: '初版', p: 'chūbǎn', t: [1, 3], m: '초안, 1차 버전' }
        ]
      },
      {
        id: 'om7',
        hanzi: '抱歉打断一下，咱们先聚焦今天的核心目标。',
        pinyin: 'Bàoqiàn dǎduàn yíxià, zánmen xiān jùjiāo jīntiān de héxīn mùbiāo.',
        koPron: '바오치엔 다돤 이샤, 잔먼 셴 쥐쟈오 진티엔 더 허신 무비아오',
        meaning: '잠시 말씀 끊어 죄송하지만, 오늘 핵심 목표에 먼저 집중하죠.',
        literal: '죄송하지만 잠깐 끊을게요, 오늘의 핵심 목표에 초점을 모읍시다.',
        textbook: '对不起打扰一下，请回到主题。',
        streetTip: '회의가 삼천포로 빠질 때 기분 나쁘지 않게 논점을 되돌리는 스마트한 진행 멘트입니다.',
        tokens: [
          { h: '打断一下', p: 'dǎduàn yíxià', t: [3, 4, 2, 4], m: '잠시 말을 끊다' },
          { h: '聚焦', p: 'jùjiāo', t: [4, 1], m: '집중하다(포커스)' },
          { h: '核心目标', p: 'héxīn mùbiāo', t: [2, 1, 4, 1], m: '핵심 목표' }
        ]
      },
      {
        id: 'om8',
        hanzi: '细节部分咱们会后拉个小群再聊，不耽误大家时间。',
        pinyin: 'Xìjié bùfen zánmen huìhòu lā ge xiǎoqún zài liáo, bù dānwu dàjiā shíjiān.',
        koPron: '시졔 부펀 잔먼 훼이호우 라 거 샤오췬 짜이 리아오, 부 단우 따쟈 스젠',
        meaning: '세부 내용은 회의 끝나고 별도 단톡방 파서 논의하죠, 다른 분들 시간 뺏지 않게.',
        literal: '디테일 부분은 회의 후 작은 그룹방 끌어다 다시 얘기해요.',
        textbook: '具体细节会后再单独讨论。',
        streetTip: '"拉个群(라 거 췬 — 위챗/딩톡/페이슈 단톡방 파다)"은 중국 오피스 문화 그 자체입니다!',
        tokens: [
          { h: '会后', p: 'huìhòu', t: [4, 4], m: '회의 후' },
          { h: '拉个小群', p: 'lā ge xiǎoqún', t: [1, 0, 3, 2], m: '소규모 단톡방을 만들다' },
          { h: '不耽误', p: 'bù dānwu', t: [4, 1, 0], m: '지체시키지 않다' }
        ]
      },
      {
        id: 'om9',
        hanzi: '那先明确一下各自的负责人和时间节点。',
        pinyin: 'Nà xiān míngquè yíxià gèzì de fùzérén hé shíjiān jiédiǎn.',
        koPron: '나 셴 밍췌 이샤 거즈 더 푸저런 허 스젠 졔뎬',
        meaning: '그럼 각 업무별 담당자(Owner)랑 마일스톤 마감부터 명확히 정하죠.',
        literal: '그럼 먼저 각자의 책임자와 시간 결절점을 명확히 합시다.',
        textbook: '请确定负责人和完成时间。',
        streetTip: '담당자는 负责人(푸저런), 마일스톤/일정 포인트는 时间节点(스젠 졔뎬)!',
        tokens: [
          { h: '明确一下', p: 'míngquè yíxià', t: [2, 4, 2, 4], m: '명확히 하다' },
          { h: '负责人', p: 'fùzérén', t: [4, 2, 2], m: '담당자(오너)' },
          { h: '时间节点', p: 'shíjiān jiédiǎn', t: [2, 1, 2, 3], m: '마일스톤(일정 기한)' }
        ]
      },
      {
        id: 'om10',
        hanzi: '我一会儿整理好会议纪要，发到大群里同步给大家。',
        pinyin: 'Wǒ yíhuìr zhěnglǐ hǎo huìyì jìyào, fā dào dàqún lǐ tóngbù gěi dàjiā.',
        koPron: '워 이훨 정리 하오 훼이이 지야오, 파 따오 따췬 리 통부 게이 따쟈',
        meaning: '이따 회의록 깔끔히 정리해서 전체 단톡방에 공유드리겠습니다.',
        literal: '잠시 뒤 회의 기요 정리해서 큰 그룹방에 보내 모두에게 동기화할게요.',
        textbook: '我稍后把会议记录发给大家。',
        streetTip: '회의록은 会议纪要(훼이이 지야오), 공유/싱크는 同步(통부)! 회의 마무리 끝판왕 표현입니다.',
        tokens: [
          { h: '会议纪要', p: 'huìyì jìyào', t: [4, 4, 4, 4], m: '회의록' },
          { h: '同步', p: 'tóngbù', t: [2, 4], m: '공유하다, 싱크하다' }
        ]
      },
      {
        id: 'om11',
        hanzi: '不好意思，刚才网络卡了一下，能麻烦您重复一下最后那句吗？',
        pinyin: 'Bù hǎoyìsi, gāngcái wǎngluò kǎ le yíxià, néng máfan nín chóngfù yíxià zuìhòu nà jù ma?',
        koPron: '부 하오이스, 깡차이 왕루어 카 러 이샤, 넝 마판 닌 총푸 이샤 쭈이호우 나 쥐 마',
        meaning: '죄송한데 방금 인터넷이 잠깐 끊겼어요, 마지막 말씀 한 번만 다시 해 주실래요?',
        literal: '미안해요, 방금 네트워크 잠깐 멈췄어요, 마지막 그 문장 반복해 줄 수 있나요?',
        textbook: '抱歉，刚刚网络延迟没听清，请再说一遍。',
        streetTip: '화상 회의(腾讯会议·飞书·Zoom)에서 오디오 끊길 때 "卡了一下(잠깐 끊겼어요)"라고 바로 말하면 매끄럽습니다.',
        tokens: [
          { h: '网络', p: 'wǎngluò', t: [3, 4], m: '인터넷, 네트워크' },
          { h: '重复一下', p: 'chóngfù yíxià', t: [2, 4, 2, 4], m: '한 번 반복하다' }
        ]
      },
      {
        id: 'om12',
        hanzi: '这个问题我先记下来，查完数据后下午答复您。',
        pinyin: 'Zhège wèntí wǒ xiān jì xiàlái, chá wán shùjù hòu xiàwǔ dáfù nín.',
        koPron: '저거 원티 워 시엔 지 샤라이, 차 완 슈쥐 호우 샤우 다푸 닌',
        meaning: '이 이슈는 제가 먼저 메모해 두고, 데이터 확인해서 오후에 답변드릴게요.',
        literal: '이 문제 내가 먼저 적어 두고, 데이터 다 조회한 후 오후에 답할게요.',
        textbook: '我先记录这个问题，核实数据后今天下午回复您。',
        streetTip: '회의에서 즉답하기 어려운 질문이 나올 때 당황하지 않고 프로답게 넘기는 필수 멘트입니다.',
        tokens: [
          { h: '记下来', p: 'jì xiàlái', t: [4, 4, 2], m: '메모해 두다, 적어 두다' },
          { h: '答复', p: 'dáfù', t: [2, 4], m: '답변하다' }
        ]
      },
      {
        id: 'om13',
        hanzi: '这个方案的风险点我们最好提前做个预案。',
        pinyin: 'Zhège fāng’àn de fēngxiǎndiǎn wǒmen zuìhǎo tíqián zuò ge yù’àn.',
        koPron: '저거 팡안 더 펑시엔뎬 워먼 쭈이하오 티치엔 쭤 거 위안',
        meaning: '이 기획안의 리스크 포인트는 미리 대비책(플랜 B)을 세워 두는 게 좋겠습니다.',
        literal: '이 방안의 위험 요소 우리 미리 예비안을 하나 만드는 게 제일 좋아요.',
        textbook: '我们需要针对潜在风险提前准备应对方案。',
        streetTip: '대비책·비상계획을 중국 직장에서 "预案(위안)"이라고 부릅니다. 리스크 관리 감각을 보여주는 멋진 표현!',
        tokens: [
          { h: '风险点', p: 'fēngxiǎndiǎn', t: [1, 3, 3], m: '리스크 포인트' },
          { h: '预案', p: 'yù’àn', t: [4, 4], m: '대비책, 플랜 B' }
        ]
      },
      {
        id: 'om14',
        hanzi: '我原则上同意，不过上线时间是不是太赶了？',
        pinyin: 'Wǒ yuánzéshàng tóngyì, búguò shàngxiàn shíjiān shì bu shì tài gǎn le?',
        koPron: '워 위엔저샹 통이, 부궈 샹시엔 스젠 스 부 스 타이 깐 러',
        meaning: '원칙적으로는 동의하지만, 런칭 일정이 좀 너무 촉박하지 않을까요?',
        literal: '나 원칙상 동의해요, 다만 출시 시간이 너무 빠듯하지 않나요?',
        textbook: '我基本同意这个方向，但上线周期可能过于紧张。',
        streetTip: '상대 의견을 먼저 인정("原则上同意")한 뒤 부드럽게 반론을 얹는 중국 직장 화법의 정석입니다.',
        tokens: [
          { h: '原则上', p: 'yuánzéshàng', t: [2, 2, 4], m: '원칙적으로' },
          { h: '上线', p: 'shàngxiàn', t: [4, 4], m: '런칭하다, 서비스 오픈' }
        ]
      },
      {
        id: 'om15',
        hanzi: '大家还有没有要补充的？没有的话今天先散会。',
        pinyin: 'Dàjiā hái yǒu méiyǒu yào bǔchōng de? Méiyǒu de huà jīntiān xiān sànhuì.',
        koPron: '따쟈 하이 요우 메이요우 야오 부총 더? 메이요우 더 화 진티엔 시엔 산훼이',
        meaning: '다들 추가로 보태실 의견 있으신가요? 없으시면 오늘은 여기서 회의 마치겠습니다.',
        literal: '모두 아직 보충할 거 있나요 없나요? 없다면 오늘 먼저 회의를 흩어요.',
        textbook: '如果大家没有其他意见，今天的会议就到此结束。',
        streetTip: '"散会(산훼이 — 회의 종료/해산)"는 중국 사내 회의에서 가장 깔끔한 마무리 한 마디입니다.',
        tokens: [
          { h: '补充', p: 'bǔchōng', t: [3, 1], m: '보충하다, 추가하다' },
          { h: '散会', p: 'sànhuì', t: [4, 4], m: '회의를 마치다' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 본사 주간 프로젝트 회의',
      setting: '팀원들과 신기능 런칭 일정(排期)과 병목 이슈를 조율하는 상황',
      turns: [
        { speaker: 'local', role: '팀장', hanzi: '人齐了，咱们先快速过一下今天的新版本排期。', pinyin: 'Rén qí le, zánmen xiān kuàisù guò yíxià jīntiān de xīnbǎnběn páiqī.', meaning: '다 모였네요, 오늘 새 버전 일정부터 빠르게 훑어보죠.' },
        { speaker: 'me', role: '나', hanzi: '我投屏一下。目前开发进度正常，但测试资源的瓶颈有点儿明显。', pinyin: 'Wǒ tóupíng yíxià. Mùqián kāifā jìndù zhèngcháng, dàn cèshì zīyuán de píngjǐng yǒudiǎnr míngxiǎn.', meaning: '화면 공유할게요. 현재 개발 진도는 정상인데 QA 리소스 병목이 좀 보입니다.' },
        { speaker: 'local', role: '팀장', hanzi: '明白，那我来协调测试组配合，周五前能出初版吗？', pinyin: 'Míngbai, nà wǒ lái xiétiáo cèshìzǔ pèihé, Zhōuwǔ qián néng chū chūbǎn ma?', meaning: '알겠어요, 제가 테스트팀 협조를 조율할 테니 금요일 전 초안 가능할까요?' },
        { speaker: 'me', role: '나', hanzi: '没问题！我一会儿整理好会议纪要，发大群同步给大家。', pinyin: 'Méi wèntí! Wǒ yíhuìr zhěnglǐ hǎo huìyì jìyào, fā dàqún tóngbù gěi dàjiā.', meaning: '문제없습니다! 이따 회의록 정리해서 전체 방에 공유드리겠습니다.' }
      ]
    }
  },
  {
    id: 'client-negotiation',
    number: 20,
    level: 'advanced',
    levelLabel: '고급',
    title: '클라이언트 미팅 & 협상·계약',
    subtitle: '미팅 잡기, 제안 발표, 단가(报价)·납기(交期) 협상, 계약',
    category: '학교·직장',
    emoji: '🤝',
    frequency: 'B2B·출장 필수',
    difficulty: '고급',
    phrases: [
      {
        id: 'cn1',
        hanzi: '王总您好，想跟您约个时间，下周方便见一面吗？',
        pinyin: 'Wángzǒng nínhǎo, xiǎng gēn nín yuē ge shíjiān, xiàzhōu fāngbiàn jiàn yí miàn ma?',
        koPron: '왕종 닌하오, 샹 건 닌 위에 거 스젠, 샤조우 팡비엔 젠 이 미엔 마',
        meaning: '왕 대표님 안녕하세요, 미팅 일정 좀 잡고 싶은데 다음 주에 한 번 뵐 수 있을까요?',
        literal: '왕 총경리님, 시간 하나 약속하고 싶어요, 다음 주 한 번 만나기 편하신가요?',
        textbook: '王经理您好，请问下周有时间面谈吗？',
        streetTip: '중국 비즈니스에서 임원·대표님은 성(姓) 뒤에 "总(종)"을 붙여 부릅니다 (예: 王总, 李总, 金总).',
        tokens: [
          { h: '王总', p: 'Wángzǒng', t: [2, 3], m: '왕 대표님/임원님' },
          { h: '约个时间', p: 'yuē ge shíjiān', t: [1, 0, 2, 1], m: '일정을 잡다' },
          { h: '见一面', p: 'jiàn yí miàn', t: [4, 2, 4], m: '얼굴 한 번 뵙다' }
        ]
      },
      {
        id: 'cn2',
        hanzi: '感谢各位今天拨冗出席，我先介绍一下合作方案。',
        pinyin: 'Gǎnxiè gèwèi jīntiān bōrǒng chūxí, wǒ xiān jièshào yíxià hézuò fāngàn.',
        koPron: '간셰 거웨이 진티엔 보롱 추시, 워 셴 졔샤오 이샤 허쭤 팡안',
        meaning: '오늘 바쁘신 와중에 참석해 주셔서 감사합니다, 먼저 협업 제안서부터 소개드리겠습니다.',
        literal: '오늘 바쁜 시간을 내어 출석해 주신 여러분께 감사드리며 협력 방안을 소개합니다.',
        textbook: '谢谢大家来参加今天的会议。',
        streetTip: '"拨冗出席(바쁜 시간을 쪼개 참석하다)"은 공식 미팅 시작에서 격식을 확 올려주는 고급 비즈니스 표현입니다.',
        tokens: [
          { h: '拨冗出席', p: 'bōrǒng chūxí', t: [1, 3, 1, 2], m: '바쁜 와중에 참석하다' },
          { h: '合作方案', p: 'hézuò fāngàn', t: [2, 4, 1, 4], m: '협업 제안서' }
        ]
      },
      {
        id: 'cn3',
        hanzi: '这份报价我们很感兴趣，但价格还有没有谈判空间？',
        pinyin: 'Zhè fèn bàojià wǒmen hěn gǎn xìngqù, dàn jiàgé hái yǒu méiyǒu tánpàn kōngjiān?',
        koPron: '저 펀 바오쟈 워먼 헌 간 싱취, 단 쟈거 하이 요우 메이요우 탄판 콩젠',
        meaning: '이 견적 아주 관심 있는데, 단가 협상 여지가 조금 더 있을까요?',
        literal: '이 견적서 우리 흥미가 크지만, 가격에 아직 담판 공간이 있나요?',
        textbook: '请问这个报价还能再优惠一些吗？',
        streetTip: '견적은 报价(바오쟈), 협상 여지는 谈判空间(탄판 콩젠) 또는 让利空间(할인 여지)!',
        tokens: [
          { h: '报价', p: 'bàojià', t: [4, 4], m: '견적(제시가)' },
          { h: '谈判空间', p: 'tánpàn kōngjiān', t: [2, 4, 1, 1], m: '협상 여지' }
        ]
      },
      {
        id: 'cn4',
        hanzi: '如果采购量能翻倍，我们可以给您申请九折优惠。',
        pinyin: 'Rúguǒ cǎigòuliàng néng fānbèi, wǒmen kěyǐ gěi nín shēnqǐng jiǔ zhé yōuhuì.',
        koPron: '루궈 차이꼬우량 넝 판베이, 워먼 커이 게이 닌 션칭 쥬 저 요우훼이',
        meaning: '발주 물량을 두 배로 늘려 주시면 10% 할인을 내부 승인 요청해 보겠습니다.',
        literal: '만약 구매량이 배로 늘 수 있으면 90% 가격 혜택을 신청해 드릴게요.',
        textbook: '如果数量增加一倍，可以打九折。',
        streetTip: '협상에서 바로 깎아주지 않고 "给您申请(내부 승인 요청해 볼게요)"라고 말하면 신뢰감과 협상력이 동시에 올라갑니다.',
        tokens: [
          { h: '采购量', p: 'cǎigòuliàng', t: [3, 4, 4], m: '발주(구매) 물량' },
          { h: '翻倍', p: 'fānbèi', t: [1, 4], m: '두 배가 되다' },
          { h: '九折优惠', p: 'jiǔ zhé yōuhuì', t: [3, 2, 1, 4], m: '10% 할인 혜택' }
        ]
      },
      {
        id: 'cn5',
        hanzi: '我们对品质和交期要求很严，能确保按时交付吗？',
        pinyin: 'Wǒmen duì pǐnzhì hé jiāoqī yāoqiú hěn yán, néng quèbǎo ànshí jiāofù ma?',
        koPron: '워먼 뛔이 핀즈 허 쟈오치 야오치우 헌 옌, 넝 췌바오 안스 쟈오푸 마',
        meaning: '저희는 품질과 납기 기준이 매우 엄격한데, 제때 납품 보장 가능하실까요?',
        literal: '우리는 품질과 납기 요구가 아주 엄격해요, 정시 인도를 확보할 수 있나요?',
        textbook: '请问能保证质量和按期交货吗？',
        streetTip: '무역·제조·IT 외주 미팅 핵심 단어: 交期(납기), 按时交付(정시 납품/딜리버리)!',
        tokens: [
          { h: '品质', p: 'pǐnzhì', t: [3, 4], m: '품질' },
          { h: '交期', p: 'jiāoqī', t: [1, 1], m: '납기(납품 기한)' },
          { h: '按时交付', p: 'ànshí jiāofù', t: [4, 2, 1, 4], m: '정시에 납품하다' }
        ]
      },
      {
        id: 'cn6',
        hanzi: '合同里的付款条款和违约责任，我们需要法务再审一下。',
        pinyin: 'Hétong lǐ de fùkuǎn tiáokuǎn hé wéiyuē zérèn, wǒmen xūyào fǎwù zài shěn yíxià.',
        koPron: '허통 리 더 푸콴 티아오콴 허 웨이위에 저런, 워먼 쉬야오 파우 짜이 션 이샤',
        meaning: '계약서의 결제 조건이랑 위약 책임 조항은 저희 법무팀 검토를 한 번 더 거쳐야 합니다.',
        literal: '계약 안의 대금지급 조항과 위약 책임, 우리 법무가 다시 심사해야 해요.',
        textbook: '合同条款需要由我们的法务部门审核。',
        streetTip: '계약서 合同(허통), 결제 조건 付款条款, 위약 책임 违约责任, 법무팀 法务(파우)!',
        tokens: [
          { h: '付款条款', p: 'fùkuǎn tiáokuǎn', t: [4, 3, 2, 3], m: '결제 조건 조항' },
          { h: '违约责任', p: 'wéiyuē zérèn', t: [2, 1, 2, 4], m: '위약 책임' },
          { h: '法务', p: 'fǎwù', t: [3, 4], m: '법무팀' }
        ]
      },
      {
        id: 'cn7',
        hanzi: '为了推动合作，我们可以先做一个小规模试点项目。',
        pinyin: 'Wèile tuīdòng hézuò, wǒmen kěyǐ xiān zuò yí gè xiǎo guīmó shìdiǎn xiàngmù.',
        koPron: '웨일러 투이똥 허쭤, 워먼 커이 셴 쭤 이 거 샤오 궤이모 스뎬 샹무',
        meaning: '협업을 진전시키기 위해 우선 소규모 파일럿(PoC) 프로젝트부터 시작해 보시죠.',
        literal: '협력을 추진하기 위해 우리 먼저 소규모 시범 프로젝트를 하나 해 볼 수 있어요.',
        textbook: '我们可以先从小规模测试合作开始。',
        streetTip: '처음 거래하는 중국 파트너와 리스크를 줄일 때 "试点项目(파일럿 프로젝트)" 제안이 가장 먹힙니다.',
        tokens: [
          { h: '推动合作', p: 'tuīdòng hézuò', t: [1, 4, 2, 4], m: '협업을 추진하다' },
          { h: '试点项目', p: 'shìdiǎn xiàngmù', t: [4, 3, 4, 4], m: '파일럿(시범) 프로젝트' }
        ]
      },
      {
        id: 'cn8',
        hanzi: '这个条件确实超出我们的预算底线了，咱们各退一步吧。',
        pinyin: 'Zhège tiáojiàn quèshí chāochū wǒmen de yùsuàn dǐxiàn le, zánmen gè tuì yí bù ba.',
        koPron: '저거 티아오젠 췌스 차오추 워먼 더 위쏸 띠시엔 러, 잔먼 거 투이 이 부 바',
        meaning: '이 조건은 정말 저희 예산 마지노선을 넘었습니다, 서로 한 발씩 양보하시죠.',
        literal: '이 조건 확실히 우리 예산 밑바닥 선을 넘었어요, 우리 각자 한 걸음 물러납시다.',
        textbook: '这个价格超出了我们的预算范围。',
        streetTip: '"底线(마지노선)"과 "各退一步(서로 한 발 양보하다)"는 팽팽한 협상을 타결로 이끄는 명문장입니다.',
        tokens: [
          { h: '预算底线', p: 'yùsuàn dǐxiàn', t: [4, 4, 3, 4], m: '예산 마지노선' },
          { h: '各退一步', p: 'gè tuì yí bù', t: [4, 4, 2, 4], m: '서로 한 발 양보하다' }
        ]
      },
      {
        id: 'cn9',
        hanzi: '如果双方都没有异议，咱们争取这周就把合同签了。',
        pinyin: 'Rúguǒ shuāngfāng dōu méiyǒu yìyì, zánmen zhēngqǔ zhè zhōu jiù bǎ hétong qiān le.',
        koPron: '루궈 슈앙팡 또우 메이요우 이이, 잔먼 정취 저 조우 쥬 바 허통 치엔 러',
        meaning: '양측 모두 이견이 없으시면 이번 주 안에 계약서 서명(체결)까지 마무리해 보죠.',
        literal: '만약 쌍방 다 이의가 없으면 이번 주 내로 계약을 서명하도록 힘씁시다.',
        textbook: '如果没问题，我们本周签署合同。',
        streetTip: '서명/체결은 签合同(치엔 허통), 날인(도장 찍기)은 盖公章(까이 공장 — 중국은 회사 법인 직인이 필수)!',
        tokens: [
          { h: '异议', p: 'yìyì', t: [4, 4], m: '이견, 이의' },
          { h: '签合同', p: 'qiān hétong', t: [1, 2, 0], m: '계약을 체결하다' }
        ]
      },
      {
        id: 'cn10',
        hanzi: '非常感谢您今天的接待，回去后我们马上跟进落实。',
        pinyin: 'Fēicháng gǎnxiè nín jīntiān de jiēdài, huíqù hòu wǒmen mǎshàng gēnjìn luòshí.',
        koPron: '페이창 간셰 닌 진티엔 더 졔따이, 훼이취 호우 워먼 마샹 건진 루어스',
        meaning: '오늘 환대해 주셔서 진심으로 감사합니다, 돌아가는 대로 바로 후속 진행하겠습니다.',
        literal: '오늘 접대에 대단히 감사합니다, 돌아간 후 바로 팔로업하고 실행하겠습니다.',
        textbook: '谢谢您的款待，回去后我们会尽快处理。',
        streetTip: '팔로업은 跟进(건진), 실제 이행은 落实(루어스)! 미팅 끝나고 위챗 감사 메시지에도 그대로 써먹으세요.',
        tokens: [
          { h: '接待', p: 'jiēdài', t: [1, 4], m: '접대, 응대' },
          { h: '跟进落实', p: 'gēnjìn luòshí', t: [1, 4, 4, 2], m: '팔로업하고 실행하다' }
        ]
      },
      {
        id: 'cn11',
        hanzi: '不好意思，原定周三的会议我们这边临时有冲突，能改到周四吗？',
        pinyin: 'Bù hǎoyìsi, yuándìng Zhōusān de huìyì wǒmen zhèbiān línshí yǒu chōngtū, néng gǎi dào Zhōusì ma?',
        koPron: '부 하오이스, 위엔띵 조우산 더 훼이이 워먼 저비엔 린스 요우 총투, 넝 까이 따오 조우스 마',
        meaning: '죄송하지만 원래 잡혀 있던 수요일 미팅이 저희 쪽 일정과 겹쳐서요, 목요일로 옮길 수 있을까요?',
        literal: '미안해요, 원래 정한 수요일 회의 우리 쪽 갑자기 충돌 있어요, 목요일로 바꿀 수 있나요?',
        textbook: '抱歉，周三的会面时间与我们的行程冲突，请问能改期吗？',
        streetTip: '일정이 겹칠 때 "有冲突(총투가 있다)"라고 표현하면 비즈니스에서 아주 자연스럽고 격식 있습니다.',
        tokens: [
          { h: '原定', p: 'yuándìng', t: [2, 4], m: '원래 예정된' },
          { h: '冲突', p: 'chōngtū', t: [1, 1], m: '(일정 등이) 겹치다, 충돌' }
        ]
      },
      {
        id: 'cn12',
        hanzi: '为了避免后面产生误解，咱们把交付标准写进附件里吧。',
        pinyin: 'Wèile bìmiǎn hòumiàn chǎnshēng wùjiě, zánmen bǎ jiāofù biāozhǔn xiě jìn fùjiàn lǐ ba.',
        koPron: '웨이러 비미엔 호우미엔 찬셩 우졔, 잔먼 바 쟈오푸 뱌오준 셰 진 푸젠 리 바',
        meaning: '나중에 오해가 생기지 않도록 납품 기준을 별첨(첨부 문서)에 명시해 두시죠.',
        literal: '뒤에 오해 발생하는 걸 피하기 위해, 납품 기준을 첨부 안에 적어 넣읍시다.',
        textbook: '为避免后续分歧，建议将验收标准写入合同附件。',
        streetTip: '협상 중 껄끄러운 조건도 "为了避免误解(오해를 피하기 위해)"로 감싸면 상대가 훨씬 편하게 수용합니다.',
        tokens: [
          { h: '误解', p: 'wùjiě', t: [4, 3], m: '오해' },
          { h: '交付标准', p: 'jiāofù biāozhǔn', t: [1, 4, 1, 3], m: '납품·인도 기준' },
          { h: '附件', p: 'fùjiàn', t: [4, 4], m: '첨부 파일, 계약서 별첨' }
        ]
      },
      {
        id: 'cn13',
        hanzi: '请问贵司的付款周期一般是月结还是按节点付？',
        pinyin: 'Qǐngwèn guìsī de fùkuǎn zhōuqī yìbān shì yuèjié háishi àn jiédiǎn fù?',
        koPron: '칭원 꿔이스 더 푸콴 조우치 이반 스 위에졔 하이스 안 졔뎬 푸',
        meaning: '귀사의 대금 지급 주기는 보통 월말 정산인가요, 마일스톤(단계)별 지급인가요?',
        literal: '여쭤볼게요 귀사의 지불 주기는 일반적으로 월 정산인가요 아니면 단계별 지불인가요?',
        textbook: '请问贵公司通常采用哪种结算方式？',
        streetTip: '상대 회사를 높여 부를 땐 "贵司(꿔이스)", 월 정산은 "月结(위에졔)", 단계별 지급은 "按节点付"라고 합니다.',
        tokens: [
          { h: '付款周期', p: 'fùkuǎn zhōuqī', t: [4, 3, 1, 1], m: '결제·지급 주기' },
          { h: '月结', p: 'yuèjié', t: [4, 2], m: '월 단위 정산' }
        ]
      },
      {
        id: 'cn14',
        hanzi: '这个价格目前我们实在做不到，不过可以在售后服务上多支持您。',
        pinyin: 'Zhège jiàgé mùqián wǒmen shízài zuò bu dào, búguò kěyǐ zài shòuhòu fúwù shàng duō zhīchí nín.',
        koPron: '저거 쟈거 무치엔 워먼 스짜이 쭤 부 따오, 부궈 커이 짜이 쇼우호우 푸우 샹 뚜어 즈츠 닌',
        meaning: '이 단가는 현재 저희가 도저히 맞추기 어렵습니다만, 대신 A/S(사후 지원) 쪽에서 더 챙겨드릴 수 있습니다.',
        literal: '이 가격 현재 우리 정말 해낼 수 없어요, 다만 애프터서비스에서 더 지지해 드릴 수 있어요.',
        textbook: '抱歉，这个报价无法达成，但我们可以提供更优质的售后支持。',
        streetTip: '가격 거절을 하면서도 대안(A/S·납기·부대혜택)을 제시해 협상 판을 살리는 고급 스킬입니다.',
        tokens: [
          { h: '做不到', p: 'zuò bu dào', t: [4, 0, 4], m: '해내기 어렵다(불가능하다)' },
          { h: '售后服务', p: 'shòuhòu fúwù', t: [4, 4, 2, 4], m: '사후 서비스(A/S)' }
        ]
      }
    ],
    dialogue: {
      title: '클라이언트와의 단가·납기 본협상 미팅',
      setting: '견적 단가와 파일럿 프로젝트 조건을 조율해 합의를 이끌어내는 상황',
      turns: [
        { speaker: 'local', role: '클라이언트', hanzi: '这份方案我们挺满意的，不过报价还有没有谈判空间？', pinyin: 'Zhè fèn fāngàn wǒmen tǐng mǎnyì de, búguò bàojià hái yǒu méiyǒu tánpàn kōngjiān?', meaning: '이 제안서는 꽤 만족스러운데, 견적 가격 협상 여지가 더 있을까요?' },
        { speaker: 'me', role: '나', hanzi: '王总，这已经是很有诚意的价格了。如果首期采购量翻倍，我可以帮您申请九折。', pinyin: 'Wángzǒng, zhè yǐjīng shì hěn yǒu chéngyì de jiàgé le. Rúguǒ shǒuqī cǎigòuliàng fānbèi, wǒ kěyǐ bāng nín shēnqǐng jiǔ zhé.', meaning: '왕 대표님, 정말 성의를 다한 가격입니다. 1차 발주량을 두 배로 해 주시면 10% 할인 신청해 보겠습니다.' },
        { speaker: 'local', role: '클라이언트', hanzi: '行，咱们各退一步，先签一个小规模试点，按时交付没问题吧？', pinyin: 'Xíng, zánmen gè tuì yí bù, xiān qiān yí gè xiǎo guīmó shìdiǎn, ànshí jiāofù méi wèntí ba?', meaning: '좋아요, 서로 한 발 양보해서 소규모 파일럿부터 계약하죠. 정시 납품 문제없죠?' },
        { speaker: 'me', role: '나', hanzi: '完全没问题！法务审完条款，咱们争取这周就把合同签了。', pinyin: 'Wánquán méi wèntí! Fǎwù shěn wán tiáokuǎn, zánmen zhēngqǔ zhè zhōu jiù bǎ hétong qiān le.', meaning: '전혀 문제없습니다! 법무팀 검토 끝나면 이번 주 안에 계약 체결하시죠.' }
      ]
    }
  },
  {
    id: 'business-networking',
    number: 21,
    level: 'advanced',
    levelLabel: '고급',
    title: '비즈니스 식사 자리(饭局) & 네트워킹',
    subtitle: '첫인사, 건배·차 대신 술, 완곡한 거절, 자리 마무리',
    category: '소통·대처',
    emoji: '💼',
    frequency: '출장·비즈니스 핵심',
    difficulty: '고급',
    phrases: [
      {
        id: 'bn1',
        hanzi: '久仰大名，今天终于见面了！',
        pinyin: 'Jiǔyǎng dàmíng, jīntiān zhōngyú jiànmiàn le!',
        koPron: '쥬양 따밍, 진티엔 종위 젠미엔 러',
        meaning: '명성은 익히 들었습니다, 오늘 드디어 뵙게 되네요!',
        literal: '오래전부터 큰 이름을 우러렀어요, 오늘 마침내 만났네요!',
        textbook: '很高兴认识您。',
        streetTip: '중국 비즈니스 파트너 첫 만남에서 격을 높여주는 클래식한 첫인사입니다.',
        tokens: [
          { h: '久仰大名', p: 'jiǔyǎng dàmíng', t: [3, 3, 4, 2], m: '말씀 많이 들었습니다' },
          { h: '终于', p: 'zhōngyú', t: [1, 2], m: '드디어' }
        ]
      },
      {
        id: 'bn2',
        hanzi: '我以茶代酒，敬您一杯！',
        pinyin: 'Wǒ yǐ chá dài jiǔ, jìng nín yì bēi!',
        koPron: '워 이 차 따이 쥬, 징 닌 이 베이',
        meaning: '술 대신 차로 한 잔 올리겠습니다!',
        literal: '내가 차로써 술을 대신해 당신께 한 잔 바칩니다!',
        textbook: '我不能喝酒，我喝茶吧。',
        streetTip: '술자리(饭局)에서 술 못 마실 때 분위기 깨지 않고 예의를 지키는 1등 사자성어!',
        tokens: [
          { h: '以茶代酒', p: 'yǐ chá dài jiǔ', t: [3, 2, 4, 3], m: '술 대신 차로 대신하다' },
          { h: '敬您一杯', p: 'jìng nín yì bēi', t: [4, 2, 4, 1], m: '한 잔 올리다' }
        ]
      },
      {
        id: 'bn3',
        hanzi: '这个方案我们回去再研究一下，尽快给您答复。',
        pinyin: 'Zhège fāngàn wǒmen huíqù zài yánjiū yíxià, jǐnkuài gěi nín dáfù.',
        koPron: '저거 팡안 워먼 훼이취 짜이 옌쥬 이샤, 진콰이 게이 닌 따푸',
        meaning: '이 제안서는 돌아가서 좀 더 검토해 보고 최대한 빨리 답변드리겠습니다.',
        literal: '이 방안 우리 돌아가서 다시 연구해 보고 빨리 답변드릴게요.',
        textbook: '我需要考虑一下。',
        streetTip: '즉답을 피하거나 완곡하게 보류할 때 쓰는 프로페셔널한 표현입니다.',
        tokens: [
          { h: '研究一下', p: 'yánjiū yíxià', t: [2, 1, 2, 4], m: '검토해 보다' },
          { h: '给您答复', p: 'gěi nín dáfù', t: [3, 2, 2, 4], m: '답변드리다' }
        ]
      },
      {
        id: 'bn4',
        hanzi: '具体细节咱们在微信上沟通吧。',
        pinyin: 'Jùtǐ xìjié zánmen zài Wēixìn shàng gōutōng ba.',
        koPron: '쥐티 시졔 잔먼 짜이 웨이신 샹 꼬우통 바',
        meaning: '구체적인 세부 사항은 위챗으로 계속 소통하시죠.',
        literal: '구체적인 세부 사항 우리 위챗 위에서 소통합시다.',
        textbook: '请发邮件联系我。',
        streetTip: '중국 실무 소통의 95%는 위챗으로 이어집니다.',
        tokens: [
          { h: '具体细节', p: 'jùtǐ xìjié', t: [4, 3, 4, 2], m: '구체적 세부 사항' },
          { h: '沟通', p: 'gōutōng', t: [1, 1], m: '소통하다' }
        ]
      },
      {
        id: 'bn5',
        hanzi: '时间不早了，今天先到这儿吧，保持联系！',
        pinyin: 'Shíjiān bù zǎo le, jīntiān xiān dào zhèr ba, bǎochí liánxì!',
        koPron: '스젠 부 자오 러, 진티엔 셴 따오 절 바, 바오츠 리엔시',
        meaning: '시간이 꽤 늦었네요, 오늘은 여기까지 하시죠. 계속 연락해요!',
        literal: '시간이 이르지 않네요, 오늘 먼저 여기까지 합시다, 연락 유지해요!',
        textbook: '现在很晚了，我要回家了。',
        streetTip: '식사나 모임에서 자연스럽게 일어설 수 있는 세련된 마무리 멘트입니다.',
        tokens: [
          { h: '时间不早了', p: 'shíjiān bù zǎo le', t: [2, 1, 4, 3, 0], m: '시간이 꽤 늦었다' },
          { h: '保持联系', p: 'bǎochí liánxì', t: [3, 2, 2, 4], m: '계속 연락하다' }
        ]
      },
      {
        id: 'bn6',
        hanzi: '以后还请多多关照，合作愉快！',
        pinyin: 'Yǐhòu hái qǐng duōduō guānzhào, hézuò yúkuài!',
        koPron: '이호우 하이 칭 뚜어뚜어 관자오, 허쭤 위콰이',
        meaning: '앞으로도 잘 부탁드립니다, 즐거운 협업이 되길 바랍니다!',
        literal: '앞으로도 많이 보살펴 주세요, 협력이 유쾌하길!',
        textbook: '请多帮助，谢谢合作。',
        streetTip: '건배·악수할 때 "合作愉快!"를 외치면 분위기가 단숨에 화기애애해집니다.',
        tokens: [
          { h: '多多关照', p: 'duōduō guānzhào', t: [1, 1, 1, 4], m: '잘 부탁드립니다' },
          { h: '合作愉快', p: 'hézuò yúkuài', t: [2, 4, 2, 4], m: '즐거운 협업이 되길' }
        ]
      },
      {
        id: 'bn7',
        hanzi: '您先请坐主位，别客气！',
        pinyin: 'Nín xiān qǐngzuò zhǔwèi, bié kèqi!',
        koPron: '닌 셴 칭쭤 주웨이, 볘 커치',
        meaning: '상석(주빈석)에 먼저 앉으세요, 사양하지 마세요!',
        literal: '당신 먼저 주인 자리에 앉으세요, 예의 차리지 마세요!',
        textbook: '请您坐到主宾的位置上。',
        streetTip: '중국 둥근 테이블(圆桌) 식사 매너: 출입문을 정면으로 바라보는 자리가 가장 높은 상석(主位)입니다!',
        tokens: [
          { h: '请坐', p: 'qǐngzuò', t: [3, 4], m: '앉으세요' },
          { h: '主位', p: 'zhǔwèi', t: [3, 4], m: '상석(주빈석)' }
        ]
      },
      {
        id: 'bn8',
        hanzi: '我干了，您随意！',
        pinyin: 'Wǒ gān le, nín suíyì!',
        koPron: '워 간 러, 닌 쉐이이',
        meaning: '저는 원샷할게요, 대표님은 편하신 만큼 드세요!',
        literal: '나는 비웠어요, 당신은 뜻대로 하세요!',
        textbook: '我喝完这一杯，您请自便。',
        streetTip: '중국 건배 문화 최고 명대사! 상대방에게 술을 강요하지 않고 본인의 성의를 보이는 완벽한 매너이며, 잔 부딪힐 땐 상대보다 살짝 낮게 부딪히세요!',
        tokens: [
          { h: '干了', p: 'gān le', t: [1, 0], m: '원샷하다(잔을 비우다)' },
          { h: '随意', p: 'suíyì', t: [2, 4], m: '편하신 대로' }
        ]
      },
      {
        id: 'bn9',
        hanzi: '这是我们的一点儿心意，不成敬意，请您收下。',
        pinyin: 'Zhè shì wǒmen de yìdiǎnr xīnyì, bù chéng jìngyì, qǐng nín shōuxià.',
        koPron: '저 스 워먼 더 이뎔 신이, 부 청 징이, 칭 닌 쇼우샤',
        meaning: '저희의 작은 성의입니다, 약소하지만 받아 주세요.',
        literal: '이것은 우리의 작은 마음이에요, 경의를 다 이루지 못하지만 받아 주세요.',
        textbook: '这是一份小礼物，请收下。',
        streetTip: '비즈니스 선물 전달 시 주의: 시계(钟 — 죽음과 발음 유사)나 4개 세트는 피하고, 한국 홍삼·화장품·전통 과자 등이 인기입니다!',
        tokens: [
          { h: '心意', p: 'xīnyì', t: [1, 4], m: '성의, 마음' },
          { h: '不成敬意', p: 'bù chéng jìngyì', t: [4, 2, 4, 4], m: '약소하지만(겸손 표현)' },
          { h: '收下', p: 'shōuxià', t: [1, 4], m: '받다' }
        ]
      },
      {
        id: 'bn10',
        hanzi: '请问怎么称呼您？这是我的名片，请多指教。',
        pinyin: 'Qǐngwèn zěnme chēnghu nín? Zhè shì wǒ de míngpiàn, qǐng duō zhǐjiào.',
        koPron: '칭원 전머 청후 닌? 저 스 워 더 밍피엔, 칭 뚜어 즈쟈오',
        meaning: '성함이 어떻게 되시는지요? 제 명함입니다, 잘 부탁드립니다.',
        literal: '어떻게 호칭해야 할까요? 이건 제 명함입니다, 많은 지도 부탁드려요.',
        textbook: '请问您贵姓？这是我的名片。',
        streetTip: '명함은 두 손으로 글자가 상대 쪽을 향하게 건네고, 받은 명함은 바로 주머니에 넣지 말고 잠시 읽어보는 것이 매너입니다.',
        tokens: [
          { h: '称呼', p: 'chēnghu', t: [1, 0], m: '호칭하다, 부르다' },
          { h: '名片', p: 'míngpiàn', t: [2, 4], m: '명함' },
          { h: '指教', p: 'zhǐjiào', t: [3, 4], m: '지도·조언하다' }
        ]
      },
      {
        id: 'bn11',
        hanzi: '实在不好意思，我酒量不太行，这杯我意思一下！',
        pinyin: 'Shízài bù hǎoyìsi, wǒ jiǔliàng bú tài xíng, zhè bēi wǒ yìsi yíxià!',
        koPron: '스짜이 부 하오이스, 워 쥬량 부 타이 싱, 저 베이 워 이스 이샤',
        meaning: '정말 죄송하지만 제가 주량이 약해서요, 이 잔은 성의만 표시하겠습니다(조금만 마실게요)!',
        literal: '정말 미안해요, 내 주량이 별로 안 돼요, 이 잔은 뜻만 잠깐 표할게요!',
        textbook: '抱歉，我不太会喝酒，只能少喝一点。',
        streetTip: '중국 술자리에서 무리하지 않고 품위 있게 조금만 마실 때 "我意思一下(성의만 표할게요)"가 만능 방패입니다!',
        tokens: [
          { h: '酒量', p: 'jiǔliàng', t: [3, 4], m: '주량' },
          { h: '意思一下', p: 'yìsi yíxià', t: [4, 0, 2, 4], m: '성의만 조금 표시하다' }
        ]
      },
      {
        id: 'bn12',
        hanzi: '您看大家口味偏清淡还是能吃辣？我来点菜。',
        pinyin: 'Nín kàn dàjiā kǒuwèi piān qīngdàn háishi néng chī là? Wǒ lái diǎncài.',
        koPron: '닌 칸 따쟈 코우웨이 피엔 칭딴 하이스 넝 츠 라? 워 라이 뎬차이',
        meaning: '다들 담백한 쪽을 좋아하시나요, 매운 것도 잘 드시나요? 제가 주문할게요.',
        literal: '모두 입맛이 담백한 편인지 매운 걸 먹을 수 있는지 보세요, 내가 주문할게요.',
        textbook: '请问各位平时喜欢清淡一点还是偏辣的菜？',
        streetTip: '식사 호스트일 때 주문 전 참석자 취향(口味)을 먼저 배려해 묻는 것이 饭局(비즈니스 식사)의 기본 매너입니다.',
        tokens: [
          { h: '口味', p: 'kǒuwèi', t: [3, 4], m: '입맛, 취향' },
          { h: '清淡', p: 'qīngdàn', t: [1, 4], m: '담백하다, 싱겁다' }
        ]
      },
      {
        id: 'bn13',
        hanzi: '今天让您破费了，下回来首尔一定让我尽地主之谊！',
        pinyin: 'Jīntiān ràng nín pòfèi le, xià huí lái Shǒu’ěr yídìng ràng wǒ jìn dìzhǔzhīyí!',
        koPron: '진티엔 랑 닌 포페이 러, 샤 훼이 라이 쇼우얼 이띵 랑 워 진 띠주즈이',
        meaning: '오늘 너무 과분한 대접을 받았네요, 다음에 서울 오시면 꼭 제가 극진히 모시겠습니다!',
        literal: '오늘 돈을 많이 쓰시게 했어요, 다음번 서울 오면 꼭 주인의 도리를 다하게 해 주세요!',
        textbook: '感谢您的盛情款待，下次来韩国请务必让我招待您。',
        streetTip: '"破费(돈을 많이 쓰시다)"와 "尽地主之谊(손님을 정성껏 대접하다)"는 중국 비즈니스 인사의 격을 확 높여 줍니다.',
        tokens: [
          { h: '破费', p: 'pòfèi', t: [4, 4], m: '돈을 많이 쓰다(대접하다)' },
          { h: '尽地主之谊', p: 'jìn dìzhǔzhīyí', t: [4, 4, 3, 1, 2], m: '주인으로서 극진히 대접하다' }
        ]
      },
      {
        id: 'bn14',
        hanzi: '我来帮大家拉个群吧，后面沟通起来更方便。',
        pinyin: 'Wǒ lái bāng dàjiā lā ge qún ba, hòumiàn gōutōng qǐlái gèng fāngbiàn.',
        koPron: '워 라이 방 따쟈 라 거 췬 바, 호우미엔 꼬우통 치라이 껑 팡비엔',
        meaning: '제가 단톡방 하나 팔게요, 앞으로 소통하기가 훨씬 편할 거예요.',
        literal: '내가 모두를 도와 그룹방 하나 당길게요, 뒤에 소통하기 더 편해요.',
        textbook: '我建一个微信工作群，方便大家后续联系。',
        streetTip: '중국 비즈니스에서는 이메일보다 위챗 단톡방 파기("拉个群, 라 거 췬")가 협업의 시작 신호입니다!',
        tokens: [
          { h: '拉个群', p: 'lā ge qún', t: [1, 0, 2], m: '단톡방을 만들다(파다)' },
          { h: '沟通', p: 'gōutōng', t: [1, 1], m: '소통하다' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 비즈니스 파트너와 저녁 식사 자리(饭局)',
      setting: '첫 미팅 후 저녁 식사에서 건배하고 선물을 건네며 협업을 다지는 상황',
      turns: [
        { speaker: 'local', role: '파트너', hanzi: '欢迎来北京！来，这杯我敬您，合作愉快！', pinyin: 'Huānyíng lái Běijīng! Lái, zhè bēi wǒ jìng nín, hézuò yúkuài!', meaning: '베이징에 오신 걸 환영합니다! 자, 이 잔 제가 올리겠습니다, 좋은 협업 기대합니다!' },
        { speaker: 'me', role: '나', hanzi: '久仰大名！我不太能喝酒，以茶代酒敬您一杯，我干了，您随意！', pinyin: 'Jiǔyǎng dàmíng! Wǒ bú tài néng hējiǔ, yǐ chá dài jiǔ jìng nín yì bēi, wǒ gān le, nín suíyì!', meaning: '말씀 많이 들었습니다! 술을 잘 못 해서 차로 대신 올릴게요, 저는 원샷하고 대표님은 편히 드세요!' },
        { speaker: 'local', role: '파트너', hanzi: '没关系，随意就好！刚聊的方案您觉得怎么样？', pinyin: 'Méi guānxi, suíyì jiù hǎo! Gāng liáo de fāngàn nín juéde zěnmeyàng?', meaning: '괜찮아요, 편하게 드세요! 아까 나눈 제안서는 어떻게 생각하세요?' },
        { speaker: 'me', role: '나', hanzi: '方向非常好，具体细节咱们在微信上沟通，回去再研究一下尽快给您答复。', pinyin: 'Fāngxiàng fēicháng hǎo, jùtǐ xìjié zánmen zài Wēixìn shàng gōutōng, huíqù zài yánjiū yíxià jǐnkuài gěi nín dáfù.', meaning: '방향이 아주 좋습니다. 세부 사항은 위챗으로 소통하고, 검토 후 빨리 답변드리겠습니다.' }
      ]
    }
  },
  {
    id: 'complaints-solving',
    number: 22,
    level: 'advanced',
    levelLabel: '고급',
    title: '클레임·환불 & 갈등 해결',
    subtitle: '오주문 정정, 배달 오배송, 교환·환불, 과다 청구 대응',
    category: '소통·대처',
    emoji: '⚖️',
    frequency: '실전 필수 · 돌발 대처',
    difficulty: '고급',
    phrases: [
      {
        id: 'cs1',
        hanzi: '不好意思，您好像上错菜了。',
        pinyin: 'Bù hǎoyìsi, nín hǎoxiàng shàng cuò cài le.',
        koPron: '부 하오이스, 닌 하오샹 샹 추어 차이 러',
        meaning: '실례지만 음식이 잘못 나온 것 같아요.',
        literal: '죄송하지만 요리를 잘못 올리신 것 같아요.',
        textbook: '这不是我点的菜。',
        streetTip: '"好像(아마 ~인 것 같다)"을 붙이면 상대 체면을 살리며 훨씬 빠르게 해결됩니다.',
        tokens: [
          { h: '好像', p: 'hǎoxiàng', t: [3, 4], m: '~인 것 같다' },
          { h: '上错菜了', p: 'shàng cuò cài le', t: [4, 4, 4, 0], m: '음식을 잘못 내오다' }
        ]
      },
      {
        id: 'cs2',
        hanzi: '这个有点儿问题，能帮我换一个新的吗？',
        pinyin: 'Zhège yǒudiǎnr wèntí, néng bāng wǒ huàn yí gè xīn de ma?',
        koPron: '저거 요우뎔 원티, 넝 방 워 환 이거 신 더 마',
        meaning: '이거 좀 문제가 있는데 새 걸로 교환해 주실 수 있나요?',
        literal: '이것 조금 문제가 있어요, 새 것 하나로 바꿔 주실래요?',
        textbook: '这个商品坏了，我要退换货。',
        streetTip: '차분하지만 분명하게 교환을 요구할 때 정석 표현입니다.',
        tokens: [
          { h: '有点儿问题', p: 'yǒudiǎnr wèntí', t: [3, 3, 0, 4, 2], m: '문제가 좀 있다' },
          { h: '换一个新的', p: 'huàn yí gè xīn de', t: [4, 2, 4, 1, 0], m: '새 것으로 교환하다' }
        ]
      },
      {
        id: 'cs3',
        hanzi: '不好意思，账单好像算错了，您核对一下。',
        pinyin: 'Bù hǎoyìsi, zhàngdān hǎoxiàng suàn cuò le, nín héduì yíxià.',
        koPron: '부 하오이스, 장단 하오샹 쏸 추어 러, 닌 허뛔이 이샤',
        meaning: '실례지만 계산서가 잘못된 것 같은데 한 번 확인해 주시겠어요?',
        literal: '계산서가 잘못 계산된 것 같아요, 대조해 보세요.',
        textbook: '你多收我钱了。',
        streetTip: '"核对一下(대조 확인해 보세요)"는 갈등 없이 오차를 잡는 고급 동사입니다.',
        tokens: [
          { h: '账单', p: 'zhàngdān', t: [4, 1], m: '계산서' },
          { h: '核对一下', p: 'héduì yíxià', t: [2, 4, 2, 4], m: '대조 확인하다' }
        ]
      },
      {
        id: 'cs4',
        hanzi: '等了快四十分钟了，还能等多久啊？',
        pinyin: 'Děng le kuài sìshí fēnzhōng le, hái néng děng duōjiǔ a?',
        koPron: '덩 러 콰이 쓰스 펀종 러, 하이 넝 덩 뚜어쥬 아',
        meaning: '거의 40분째 기다렸는데, 얼마나 더 기다려야 하나요?',
        literal: '기다린 지 거의 40분이 됐어요, 아직 얼마나 더 기다려야 해요?',
        textbook: '我等了很久，请快一点。',
        streetTip: '식당 주문 누락 시 "帮我催一下菜(음식 좀 재촉해 주세요)"와 함께 쓰세요.',
        tokens: [
          { h: '四十分钟', p: 'sìshí fēnzhōng', t: [4, 2, 1, 1], m: '40분' },
          { h: '等多久', p: 'děng duōjiǔ', t: [3, 1, 3], m: '얼마나 기다리다' }
        ]
      },
      {
        id: 'cs5',
        hanzi: '实在不行的话，麻烦帮我退了吧。',
        pinyin: 'Shízài bù xíng de huà, máfan bāng wǒ tuì le ba.',
        koPron: '스짜이 부 싱 더 화, 마판 방 워 투이 러 바',
        meaning: '정말 안 된다면 죄송하지만 환불(취소)해 주세요.',
        literal: '정말 안 되는 경우라면 환불해 주세요.',
        textbook: '我不要了，请退款。',
        streetTip: '"退了吧"는 주문 취소·상품 환불 모두에 쓰는 자연스러운 구어입니다.',
        tokens: [
          { h: '实在不行', p: 'shízài bù xíng', t: [2, 4, 4, 2], m: '정말 안 되다' },
          { h: '退了吧', p: 'tuì le ba', t: [4, 0, 0], m: '환불/취소하다' }
        ]
      },
      {
        id: 'cs6',
        hanzi: '这事儿咱们怎么解决比较合适？',
        pinyin: 'Zhè shìr zánmen zěnme jiějué bǐjiào héshì?',
        koPron: '저 셜 잔먼 전머 졔쥐에 비쟈오 허스',
        meaning: '이 일은 우리가 어떻게 해결하는 게 적절할까요?',
        literal: '이 일 우리 어떻게 해결하면 비교적 적절할까요?',
        textbook: '你们打算怎么处理这个问题？',
        streetTip: '북경식 "咱们(우리)"을 쓰면 대립이 아닌 협력적 해결을 유도합니다.',
        tokens: [
          { h: '这事儿', p: 'zhè shìr', t: [4, 4, 0], m: '이 일' },
          { h: '怎么解决', p: 'zěnme jiějué', t: [3, 0, 3, 2], m: '어떻게 해결하다' }
        ]
      },
      {
        id: 'cs7',
        hanzi: '刚才点的外卖漏送了一样，能补发或者部分退款吗？',
        pinyin: 'Gāngcái diǎn de wàimài lòusòng le yí yàng, néng bǔfā huòzhě bùfen tuìkuǎn ma?',
        koPron: '깡차이 뎬 더 와이마이 로우쏭 러 이 양, 넝 부파 후어저 부펀 투이콴 마',
        meaning: '방금 시킨 배달에 메뉴 하나가 빠져서 왔어요, 다시 보내주시거나 부분 환불 가능할까요?',
        literal: '방금 시킨 배달 한 가지 빠뜨리고 보냈어요, 보충 발송이나 부분 환불 되나요?',
        textbook: '我的外卖少了一份餐品，请处理。',
        streetTip: '배달 누락 漏送(로우쏭), 오배송 送错了(쏭 추어 러), 부분 환불 部分退款(부펀 투이콴)!',
        tokens: [
          { h: '漏送', p: 'lòusòng', t: [4, 4], m: '빠뜨리고 배달하다' },
          { h: '部分退款', p: 'bùfen tuìkuǎn', t: [4, 0, 4, 3], m: '부분 환불' }
        ]
      },
      {
        id: 'cs8',
        hanzi: '师傅，您好像绕路了，导航显示的不是这条路线。',
        pinyin: 'Shīfu, nín hǎoxiàng ràolù le, dǎoháng xiǎnshì de bú shì zhè tiáo lùxiàn.',
        koPron: '스푸, 닌 하오샹 라오루 러, 다오항 시엔스 더 부 스 저 티아오 루시엔',
        meaning: '기사님, 길을 좀 돌아가시는 것 같아요, 내비게이션엔 이 경로가 아니던데요.',
        literal: '기사님, 우회하신 것 같아요, 내비가 표시한 게 이 노선이 아니에요.',
        textbook: '司机，你走远路了。',
        streetTip: '택시 바가지(绕路, 돌아가기) 의심될 때 지도 앱(高德地图/百度地图) 화면을 보며 차분하게 짚어주는 필수 방어 표현!',
        tokens: [
          { h: '绕路', p: 'ràolù', t: [4, 4], m: '길을 돌아가다(우회하다)' },
          { h: '导航', p: 'dǎoháng', t: [3, 2], m: '내비게이션' }
        ]
      },
      {
        id: 'cs9',
        hanzi: '能请你们店长或者值班经理过来沟通一下吗？',
        pinyin: 'Néng qǐng nǐmen diànzhǎng huòzhě zhíbān jīnglǐ guòlái gōutōng yíxià ma?',
        koPron: '넝 칭 니먼 뎬장 후어저 즈반 징리 궈라이 꼬우통 이샤 마',
        meaning: '점장님이나 당직 매니저분 좀 모셔 와서 얘기할 수 있을까요?',
        literal: '점장이나 당직 경리 이쪽으로 와서 소통할 수 있나요?',
        textbook: '我要见你们的负责人。',
        streetTip: '일반 직원이 권한이 없어 해결 못 할 때, 소리 지르지 말고 침착하게 "值班经理(당직 매니저)"를 요청하면 일사천리로 풀립니다.',
        tokens: [
          { h: '店长', p: 'diànzhǎng', t: [4, 3], m: '점장' },
          { h: '值班经理', p: 'zhíbān jīnglǐ', t: [2, 1, 1, 3], m: '당직 매니저' }
        ]
      },
      {
        id: 'cs10',
        hanzi: '这个服务体验实在让人失望，希望能妥善处理。',
        pinyin: 'Zhège fúwù tǐyàn shízài ràng rén shīwàng, xīwàng néng tuǒshàn chǔlǐ.',
        koPron: '저거 푸우 티옌 스짜이 랑 런 스왕, 시왕 넝 투어샨 추리',
        meaning: '이번 서비스 경험은 정말 실망스럽네요, 원만하게 처리해 주시길 바랍니다.',
        literal: '이 서비스 체험 정말 사람을 실망시켜요, 적절히 처리되길 바라요.',
        textbook: '我对你们的服务很不满意。',
        streetTip: '호텔·항공사·고객센터에 단호하면서도 품위 있게 불만을 전달하는 고급 표현입니다.',
        tokens: [
          { h: '服务体验', p: 'fúwù tǐyàn', t: [2, 4, 3, 4], m: '서비스 경험' },
          { h: '妥善处理', p: 'tuǒshàn chǔlǐ', t: [3, 4, 3, 3], m: '원만하게 처리하다' }
        ]
      },
      {
        id: 'cs11',
        hanzi: '我刚收到包裹，打开一看里面的东西压坏了。',
        pinyin: 'Wǒ gāng shōudào bāoguǒ, dǎkāi yí kàn lǐmiàn de dōngxi yāhuài le.',
        koPron: '워 깡 쇼우따오 바오궈, 다카이 이 칸 리미엔 더 똥시 야화이 러',
        meaning: '방금 택배를 받았는데, 열어 보니 안에 물건이 눌려서 망가졌어요.',
        literal: '나 방금 소포 받았어요, 열어 한 번 보니 안의 물건이 눌려 부서졌어요.',
        textbook: '我收到的商品在运输过程中损坏了。',
        streetTip: '타오바오·징둥 고객센터에 파손 사진과 함께 보내거나 전화로 교환 요청할 때 바로 쓸 수 있습니다.',
        tokens: [
          { h: '包裹', p: 'bāoguǒ', t: [1, 3], m: '소포, 택배 상자' },
          { h: '压坏了', p: 'yāhuài le', t: [1, 4, 0], m: '눌려서 파손되다' }
        ]
      },
      {
        id: 'cs12',
        hanzi: '刚才提前说好了不含这个费用，为什么最后又加上了？',
        pinyin: 'Gāngcái tíqián shuōhǎo le bù hán zhège fèiyòng, wèishénme zuìhòu yòu jiā shàng le?',
        koPron: '깡차이 티치엔 슈어하오 러 부 한 저거 페이용, 웨이션머 쭈이호우 요우 쟈 샹 러',
        meaning: '아까 미리 이 비용은 안 들어간다고 약속했는데, 왜 마지막에 또 추가된 거죠?',
        literal: '방금 미리 말 맞춰 놓았잖아요 이 비용 불포함이라고, 왜 마지막에 또 더해졌어요?',
        textbook: '之前已经确认过没有这项收费，请问为什么账单里出现了？',
        streetTip: '바가지요금이나 숨은 추가 청구를 발견했을 때 차분하지만 분명하게 따지는 핵심 문장입니다.',
        tokens: [
          { h: '说好了', p: 'shuōhǎo le', t: [1, 3, 0], m: '미리 합의하다, 약속하다' },
          { h: '费用', p: 'fèiyòng', t: [4, 4], m: '비용, 요금' }
        ]
      },
      {
        id: 'cs13',
        hanzi: '我理解你们现在很忙，但也请给我一个明确的处理时间。',
        pinyin: 'Wǒ lǐjiě nǐmen xiànzài hěn máng, dàn yě qǐng gěi wǒ yí gè míngquè de chǔlǐ shíjiān.',
        koPron: '워 리졔 니먼 시엔짜이 헌 망, 딴 예 칭 게이 워 이 거 밍취에 더 추리 스젠',
        meaning: '지금 많이 바쁘신 건 이해하지만, 언제까지 처리해 주실지 명확한 시간을 알려 주세요.',
        literal: '나 당신들 지금 바쁜 거 이해해요, 하지만 나에게 명확한 처리 시간 하나 주세요.',
        textbook: '理解您的工作很忙，但请明确告知何时能够解决。',
        streetTip: '무작정 화내기보다 "我理解(이해합니다)"로 시작해 기한을 못 박으면 해결 속도가 훨씬 빨라집니다.',
        tokens: [
          { h: '理解', p: 'lǐjiě', t: [3, 3], m: '이해하다' },
          { h: '明确', p: 'míngquè', t: [2, 4], m: '명확하다' },
          { h: '处理时间', p: 'chǔlǐ shíjiān', t: [3, 3, 2, 1], m: '처리 시간' }
        ]
      },
      {
        id: 'cs14',
        hanzi: '不好意思，这道菜里面有根头发，麻烦帮我们退掉吧。',
        pinyin: 'Bù hǎoyìsi, zhè dào cài lǐmiàn yǒu gēn tóufa, máfan bāng wǒmen tuìdiào ba.',
        koPron: '부 하오이스, 저 따오 차이 리미엔 요우 건 토우파, 마판 방 워먼 투이땨오 바',
        meaning: '죄송한데 이 음식 안에 머리카락이 들어 있어요, 이건 취소(빼기)해 주세요.',
        literal: '미안해요, 이 요리 안에 머리카락 한 올 있어요, 우리 도와 빼 버려 주세요.',
        textbook: '对不起，菜里有异物，请帮我退菜。',
        streetTip: '식당에서 이물질이 나왔을 때 조용히 직원을 불러 "退掉(취소해 주세요)" 또는 "重做一份(새로 만들어 주세요)"라고 요청하세요.',
        tokens: [
          { h: '头发', p: 'tóufa', t: [2, 0], m: '머리카락' },
          { h: '退掉', p: 'tuìdiào', t: [4, 4], m: '취소하다, 환불 빼다' }
        ]
      },
      {
        id: 'cs15',
        hanzi: '麻烦您把售后客服的联系方式给我一下，谢谢。',
        pinyin: 'Máfan nín bǎ shòuhòu kèfú de liánxì fāngshì gěi wǒ yíxià, xièxie.',
        koPron: '마판 닌 바 쇼우호우 커푸 더 리엔시 팡스 게이 워 이샤, 셰셰',
        meaning: '죄송하지만 고객센터(A/S) 연락처 좀 알려 주시겠어요, 감사합니다.',
        literal: '번거롭지만 사후 고객서비스의 연락 방식을 나한테 좀 주세요, 고마워요.',
        textbook: '请告诉我售后服务中心的联系电话。',
        streetTip: '현장에서 바로 해결이 안 될 때 고객센터(客服, 커푸) 연락처를 받아 두는 깔끔한 마무리 표현입니다.',
        tokens: [
          { h: '客服', p: 'kèfú', t: [4, 2], m: '고객센터(CS)' },
          { h: '联系方式', p: 'liánxì fāngshì', t: [2, 4, 1, 4], m: '연락처' }
        ]
      }
    ],
    dialogue: {
      title: '식당에서 주문 누락 & 영수증 오차 깔끔하게 해결하기',
      setting: '바쁜 식당에서 잘못 나온 요리와 계산서 오류를 정중하게 바로잡는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '不好意思，您好像上错菜了，我点的是宫保鸡丁。', pinyin: 'Bù hǎoyìsi, nín hǎoxiàng shàng cuò cài le, wǒ diǎn de shì Gōngbǎo Jīdīng.', meaning: '실례지만 음식이 잘못 나온 것 같아요, 제가 시킨 건 궁바오지딩이에요.' },
        { speaker: 'local', role: '매니저', hanzi: '真不好意思！后厨搞混了，马上给您重新做一份。', pinyin: 'Zhēn bù hǎoyìsi! Hòuchú gǎohùn le, mǎshàng gěi nín chóngxīn zuò yí fèn.', meaning: '정말 죄송합니다! 주방에서 헷갈렸네요, 바로 새로 만들어 드리겠습니다.' },
        { speaker: 'me', role: '나', hanzi: '另外账单好像多算了一瓶饮料，您核对一下。', pinyin: 'Lìngwài zhàngdān hǎoxiàng duō suàn le yì píng yǐnliào, nín héduì yíxià.', meaning: '그리고 계산서에 음료 한 병이 더 찍힌 것 같은데 확인 좀 해 주시겠어요?' },
        { speaker: 'local', role: '매니저', hanzi: '马上给您去掉，今天这顿给您打九折，实在抱歉！', pinyin: 'Mǎshàng gěi nín qùdiào, jīntiān zhè dùn gěi nín dǎ jiǔ zhé, shízài bàoqiàn!', meaning: '바로 빼 드리겠습니다, 오늘 식사 10% 할인해 드릴게요, 정말 죄송합니다!' }
      ]
    }
  },
  {
    id: 'native-reactions',
    number: 23,
    level: 'advanced',
    levelLabel: '고급',
    title: '현지인 찐 리액션 & 북경 구어',
    subtitle: '1초 감탄사, 찐 추임새, 유행어, 북경식 호쾌한 표현',
    category: '소통·대처',
    emoji: '🔥',
    frequency: '최상 · 매 대화',
    difficulty: '고급',
    phrases: [
      {
        id: 'nr1',
        hanzi: '太赞了！简直绝了！',
        pinyin: 'Tài zàn le! Jiǎnzhí jué le!',
        koPron: '타이 짠 러! 젠즈 쥐에 러',
        meaning: '진짜 최고다! 완전 미쳤어(대박)!',
        literal: '너무 칭찬할 만해! 정말 절정이야!',
        textbook: '非常好！',
        streetTip: '맛있는 음식·멋진 풍경 앞에서 쓰는 중국 찐 감탄사!',
        tokens: [
          { h: '太赞了', p: 'tài zàn le', t: [4, 4, 0], m: '진짜 최고다' },
          { h: '绝了', p: 'jué le', t: [2, 0], m: '대박이다, 끝내준다' }
        ]
      },
      {
        id: 'nr2',
        hanzi: '真的假的？太离谱了吧！',
        pinyin: 'Zhēn de jiǎ de? Tài lípǔ le ba!',
        koPron: '전 더 쟈 더? 타이 리푸 러 바',
        meaning: '진짜야 거짓말이야? 말도 안 돼!',
        literal: '진짜야 가짜야? 너무 상식을 벗어났잖아!',
        textbook: '这是真的吗？我不敢相信。',
        streetTip: '"真的假的？"는 영어의 "No way! Really?"와 100% 동일한 반응!',
        tokens: [
          { h: '真的假的', p: 'zhēn de jiǎ de', t: [1, 0, 3, 0], m: '진짜야 가짜야?' },
          { h: '太离谱了', p: 'tài lípǔ le', t: [4, 2, 3, 0], m: '너무 황당하다/말도 안 돼' }
        ]
      },
      {
        id: 'nr3',
        hanzi: '没问题，包在我身上！',
        pinyin: 'Méi wèntí, bāo zài wǒ shēnshang!',
        koPron: '메이 원티, 바오 짜이 워 션샹',
        meaning: '문제없어, 나만 믿어!',
        literal: '문제없어, 내 몸 위에 다 싸매 둬!',
        textbook: '好的，我可以帮你办这件事。',
        streetTip: '호쾌하고 믿음직스러운 북경식 승낙 표현!',
        tokens: [
          { h: '没问题', p: 'méi wèntí', t: [2, 4, 2], m: '문제없어요' },
          { h: '包在我身上', p: 'bāo zài wǒ shēnshang', t: [1, 4, 3, 1, 0], m: '나만 믿어' }
        ]
      },
      {
        id: 'nr4',
        hanzi: '算了吧，无所谓。',
        pinyin: 'Suàn le ba, wúsuǒwèi.',
        koPron: '쏸 러 바, 우수어웨이',
        meaning: '에이 관둬, 상관없어(아무래도 좋아).',
        literal: '그만 치자, 말할 바 없다.',
        textbook: '没关系，怎么都可以。',
        streetTip: '쿨하게 포기하거나 넘길 때 현지인이 매일 쓰는 한 마디!',
        tokens: [
          { h: '算了吧', p: 'suàn le ba', t: [4, 0, 0], m: '관둬, 됐어' },
          { h: '无所谓', p: 'wúsuǒwèi', t: [2, 3, 4], m: '상관없다' }
        ]
      },
      {
        id: 'nr5',
        hanzi: '辛苦了！慢慢来，不着急。',
        pinyin: 'Xīnkǔ le! Mànmàn lái, bù zháojí.',
        koPron: '신쿠 러! 만만 라이, 부 자오지',
        meaning: '고생하셨어요! 천천히 하세요, 안 급해요.',
        literal: '수고했어요! 천천히 와요, 급하지 않아요.',
        textbook: '你很累吧，请不要着急。',
        streetTip: '어디서든 호감을 얻는 따뜻한 배려 멘트입니다.',
        tokens: [
          { h: '辛苦了', p: 'xīnkǔ le', t: [1, 3, 0], m: '수고하셨습니다' },
          { h: '不着急', p: 'bù zháojí', t: [4, 2, 2], m: '급하지 않아요' }
        ]
      },
      {
        id: 'nr6',
        hanzi: '行，那就这么定了！走吧！',
        pinyin: 'Xíng, nà jiù zhème dìng le! Zǒu ba!',
        koPron: '싱, 나 쥬 저머 딩 러! 조우 바',
        meaning: '좋아, 그럼 그렇게 정하자! 가자!',
        literal: '돼, 그럼 바로 이렇게 정했어! 가자!',
        textbook: '好的，我们决定了，现在出发吧。',
        streetTip: '약속이나 결정을 시원하게 확정 짓는 마무리 멘트!',
        tokens: [
          { h: '行', p: 'xíng', t: [2], m: '좋아, OK' },
          { h: '这么定了', p: 'zhème dìng le', t: [4, 0, 4, 0], m: '그렇게 정하자' }
        ]
      },
      {
        id: 'nr7',
        hanzi: '怪不得呢，难怪我觉得眼熟！',
        pinyin: 'Guàibude ne, nánguài wǒ juéde yǎnshú!',
        koPron: '과이부더 너, 난과이 워 쥐에더 옌슈',
        meaning: '어쩐지 그렇더라니, 어쩐지 낯이 익더라!',
        literal: '이상할 게 없네, 어쩐지 내가 눈에 익다 느꼈어!',
        textbook: '原来如此，所以我觉得很熟悉。',
        streetTip: '"怪不得(어쩐지!)" 하나만 자연스럽게 써도 중국어 실력이 확 고급스러워 보입니다.',
        tokens: [
          { h: '怪不得', p: 'guàibude', t: [4, 0, 0], m: '어쩐지 그렇더라니' },
          { h: '眼熟', p: 'yǎnshú', t: [3, 2], m: '낯이 익다' }
        ]
      },
      {
        id: 'nr8',
        hanzi: '别提了，今天真是倒霉透了。',
        pinyin: 'Bié tí le, jīntiān zhēn shì dǎoméi tòu le.',
        koPron: '볘 티 러, 진티엔 전 스 다오메이 토우 러',
        meaning: '말도 마, 오늘 진짜 재수 옴 붙었어(완전 꼬였어).',
        literal: '꺼내지도 마, 오늘 진짜 운이 완전히 바닥이야.',
        textbook: '不要说了，我今天运气很差。',
        streetTip: '친구가 "오늘 어땠어?" 물을 때 웃픈 하소연을 시작하는 완벽한 오프너 "别提了(말도 마)!"',
        tokens: [
          { h: '别提了', p: 'bié tí le', t: [2, 2, 0], m: '말도 마' },
          { h: '倒霉透了', p: 'dǎoméi tòu le', t: [3, 2, 4, 0], m: '완전 운이 없다' }
        ]
      },
      {
        id: 'nr9',
        hanzi: '说白了，这事儿没你想的那么复杂。',
        pinyin: 'Shuōbái le, zhè shìr méi nǐ xiǎng de nàme fùzá.',
        koPron: '슈어바이 러, 저 셜 메이 니 샹 더 나머 푸자',
        meaning: '솔직히 까놓고 말해서, 이 일 네 생각만큼 그렇게 복잡하지 않아.',
        literal: '하얗게 말해서, 이 일 네가 생각한 것만큼 복잡하지 않아.',
        textbook: '坦白地说，这件事其实很简单。',
        streetTip: '"说白了(까놓고 말하면 / 핵심만 말하면)"는 토론·일상 대화에서 논점을 찌를 때 중국인이 엄청 자주 씁니다.',
        tokens: [
          { h: '说白了', p: 'shuōbái le', t: [1, 2, 0], m: '솔직히/까놓고 말해서' },
          { h: '复杂', p: 'fùzá', t: [4, 2], m: '복잡하다' }
        ]
      },
      {
        id: 'nr10',
        hanzi: '靠谱！跟你一起做事儿就是省心。',
        pinyin: 'Kàopǔ! Gēn nǐ yìqǐ zuòshìr jiù shì shěngxīn.',
        koPron: '카오푸! 건 니 이치 쭤셜 쥬 스 셩신',
        meaning: '믿음직스러워! 너랑 같이 일하면 진짜 마음 편해.',
        literal: '악보에 기대어(믿을 만해)! 너와 일하면 바로 마음을 아껴.',
        textbook: '你很可靠，和你合作很放心。',
        streetTip: '북경 발원 전국 유행어 1위 "靠谱(카오푸 — 믿을 만하다, 든든하다)"! 반대는 不靠谱(미덥지 않다).',
        tokens: [
          { h: '靠谱', p: 'kàopǔ', t: [4, 3], m: '믿음직스럽다, 든든하다' },
          { h: '省心', p: 'shěngxīn', t: [3, 1], m: '신경 쓸 일 없다(마음 편하다)' }
        ]
      },
      {
        id: 'nr11',
        hanzi: '行啊，这主意不错，就按你说的办！',
        pinyin: 'Xíng a, zhè zhǔyi búcuò, jiù àn nǐ shuō de bàn!',
        koPron: '싱 아, 저 주이 부추어, 쥬 안 니 슈어 더 반',
        meaning: '오 좋아, 그 아이디어 괜찮네, 딱 네 말대로 하자!',
        literal: '돼, 이 생각 괜찮아, 바로 네가 말한 대로 처리해!',
        textbook: '好的，这个想法很好，就照你的意思去做吧。',
        streetTip: '상대방 제안을 시원하게 수락하며 힘을 실어 줄 때 북경 사람들이 가장 즐겨 쓰는 표현입니다.',
        tokens: [
          { h: '主意', p: 'zhǔyi', t: [3, 0], m: '아이디어, 생각' },
          { h: '按你说的', p: 'àn nǐ shuō de', t: [4, 3, 1, 0], m: '네 말대로' }
        ]
      },
      {
        id: 'nr12',
        hanzi: '可不是嘛！我早就觉得会这样。',
        pinyin: 'Kě bú shì ma! Wǒ zǎo jiù juéde huì zhèyàng.',
        koPron: '커 부 스 마! 워 자오 쥬 쥐에더 훼이 저양',
        meaning: '내 말이 딱 그거야! 나 진작부터 이럴 줄 알았어.',
        literal: '그러게 말이야! 나 일찍부터 이렇게 될 줄 알았어.',
        textbook: '确实如此，我早就预料到了。',
        streetTip: '"可不是嘛(커 부 스 마)"는 100% 폭풍 공감할 때 튀어나오는 찐 북경 구어 리액션입니다!',
        tokens: [
          { h: '可不是嘛', p: 'kě bú shì ma', t: [3, 2, 4, 0], m: '내 말이 그거야, 그러게 말이야' },
          { h: '早就', p: 'zǎo jiù', t: [3, 4], m: '진작부터, 일찍이' }
        ]
      },
      {
        id: 'nr13',
        hanzi: '别急别急，一步一步来，总会有办法的。',
        pinyin: 'Bié jí bié jí, yíbù yíbù lái, zǒng huì yǒu bànfǎ de.',
        koPron: '비에 지 비에 지, 이부 이부 라이, 종 훼이 요우 반파 더',
        meaning: '조급해하지 마, 차근차근 하나씩 해 보자, 분명 방법이 있을 거야.',
        literal: '급해하지 마, 한 걸음 한 걸음 와, 결국 방법이 있을 거야.',
        textbook: '不要着急，循序渐进，一定能找到解决办法。',
        streetTip: '당황하거나 스트레스 받은 친구·동료를 진정시키고 다독여 줄 때 아주 따뜻한 격려 멘트입니다.',
        tokens: [
          { h: '别急', p: 'bié jí', t: [2, 2], m: '서두르지 마, 조급해하지 마' },
          { h: '一步一步', p: 'yíbù yíbù', t: [2, 4, 2, 4], m: '차근차근, 한 걸음씩' },
          { h: '办法', p: 'bànfǎ', t: [4, 3], m: '방법, 해결책' }
        ]
      },
      {
        id: 'nr14',
        hanzi: '说真的，这事儿我心里也没底。',
        pinyin: 'Shuō zhēn de, zhè shìr wǒ xīnlǐ yě méidǐ.',
        koPron: '슈어 전 더, 저 셜 워 신리 예 메이띠',
        meaning: '솔직히 말해서, 이 일은 나도 확신이 잘 안 서.',
        literal: '진짜로 말하는데, 이 일 내 마음속에도 바닥(근거)이 없어.',
        textbook: '说实话，这件事我也没有把握。',
        streetTip: '"心里没底(신리 메이띠 — 속으로 확신이 없다)"! 반대로 확신이 설 때는 "心里有底了(이제 감이 잡혔어)"라고 합니다.',
        tokens: [
          { h: '说真的', p: 'shuō zhēn de', t: [1, 1, 0], m: '솔직히 말해서, 진짜로' },
          { h: '没底', p: 'méidǐ', t: [2, 3], m: '확신이 없다, 감이 안 잡히다' }
        ]
      },
      {
        id: 'nr15',
        hanzi: '好家伙，你这效率也太高了吧！',
        pinyin: 'Hǎojiāhuo, nǐ zhè xiàolǜ yě tài gāo le ba!',
        koPron: '하오쟈후어, 니 저 샤오뤼 예 타이 까오 러 바',
        meaning: '어이구 세상에, 너 일 처리 속도가 진짜 엄청 빠르네!',
        literal: '대단한 녀석, 너 이 효율 너무 높은 거 아냐!',
        textbook: '真厉害，你的工作效率非常高。',
        streetTip: '"好家伙(하오쟈후어)"는 놀라거나 감탄할 때 쓰는 북경식 대표 감탄사입니다. 칭찬에 섞으면 현지인 느낌 200%!',
        tokens: [
          { h: '好家伙', p: 'hǎojiāhuo', t: [3, 1, 0], m: '어이구, 세상에(감탄)' },
          { h: '效率', p: 'xiàolǜ', t: [4, 4], m: '효율, 속도' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 오리구이(烤鸭) 맛집 번개 약속',
      setting: '친구와 급하게 저녁 메뉴를 정하고 칭찬을 주고받는 상황',
      turns: [
        { speaker: 'local', role: '현지 친구', hanzi: '我抢到了那家老字号烤鸭的号！', pinyin: 'Wǒ qiǎngdào le nà jiā lǎozìhào kǎoyā de hào!', meaning: '나 그 유명한 전통 오리구이집 대기표 잡았어!' },
        { speaker: 'me', role: '나', hanzi: '真的假的？太赞了！你办事儿就是靠谱！', pinyin: 'Zhēn de jiǎ de? Tài zàn le! Nǐ bànshìr jiù shì kàopǔ!', meaning: '진짜야?! 완전 최고다! 넌 일 처리가 진짜 믿음직스럽다니까!' },
        { speaker: 'local', role: '현지 친구', hanzi: '哈哈，一会儿你负责点菜啊。', pinyin: 'Hāhā, yíhuìr nǐ fùzé diǎncài a.', meaning: '하하, 이따가 주문은 네가 맡아.' },
        { speaker: 'me', role: '나', hanzi: '没问题，包在我身上！那就这么定了，走吧！', pinyin: 'Méi wèntí, bāo zài wǒ shēnshang! Nà jiù zhème dìng le, zǒu ba!', meaning: '문제없어, 나만 믿어! 그럼 그렇게 정하고 출발하자!' }
      ]
    }
  },
  {
    id: 'housing-living',
    number: 24,
    level: 'advanced',
    levelLabel: '고급',
    title: '부동산·집 구하기 & 장기 체류',
    subtitle: '집 보기(看房), 월세·보증금(押一付三), 관리비, 수리, 퇴실',
    category: '쇼핑·생활',
    emoji: '🏠',
    frequency: '주재원·유학·장기체류',
    difficulty: '고급',
    phrases: [
      {
        id: 'hl1',
        hanzi: '你好，我想在国贸附近租一套一居室，预算八千左右。',
        pinyin: 'Nǐhǎo, wǒ xiǎng zài Guómào fùjìn zū yí tào yījūshì, yùsuàn bāqiān zuǒyòu.',
        koPron: '니하오, 워 샹 짜이 궈마오 푸진 주 이 타오 이쥐스, 위쏸 바치엔 주어여우',
        meaning: '안녕하세요, 궈마오 근처에 원룸(방1거실1) 구하려고요, 예산은 8천 위안 정도예요.',
        literal: '궈마오 부근에 1거실 집 한 채 빌리고 싶어요, 예산 8천 좌우예요.',
        textbook: '我想在国贸周边租一间一室一厅的房子。',
        streetTip: '집 구조 표현: 开间(오픈형 원룸), 一居室(방1 거실1), 两居室(투룸)!',
        tokens: [
          { h: '租一套', p: 'zū yí tào', t: [1, 2, 4], m: '집 한 채를 빌리다' },
          { h: '一居室', p: 'yījūshì', t: [1, 1, 4], m: '방 1개 아파트(1.5룸)' },
          { h: '预算', p: 'yùsuàn', t: [4, 4], m: '예산' }
        ]
      },
      {
        id: 'hl2',
        hanzi: '这套房子房租怎么付？是押一付三吗？',
        pinyin: 'Zhè tào fángzi fángzū zěnme fù? Shì yā yī fù sān ma?',
        koPron: '저 타오 팡즈 팡주 전머 푸? 스 야 이 푸 싼 마',
        meaning: '이 집 월세는 어떻게 내나요? 보증금 1개월에 3개월 선납인가요?',
        literal: '이 집 집세 어떻게 지불해요? 1압류 3지불인가요?',
        textbook: '请问租金和押金的支付方式是什么？',
        streetTip: '중국 월세 표준 공식 "押一付三(야 이 푸 싼 — 보증금 1달치 + 월세 3달치 선납)"! 월납은 押一付一.',
        tokens: [
          { h: '房租', p: 'fángzū', t: [2, 1], m: '월세(집세)' },
          { h: '押一付三', p: 'yā yī fù sān', t: [1, 1, 4, 1], m: '보증금 1개월·월세 3개월 선납' }
        ]
      },
      {
        id: 'hl3',
        hanzi: '房租包含物业费、取暖费和网费吗？',
        pinyin: 'Fángzū bāohán wùyèfèi, qǔnuǎnfèi hé wǎngfèi ma?',
        koPron: '팡주 바오한 우예페이, 취놘페이 허 왕페이 마',
        meaning: '월세에 관리비, 난방비, 인터넷 요금이 포함인가요?',
        literal: '집세에 관리비, 취난비, 망비가 포함인가요?',
        textbook: '请问租金里含不包含物业管理费？',
        streetTip: '베이징은 겨울 중앙난방비(取暖费)가 별도 수천 위안이라 보통 집주인이 부담하는지 계약서에 꼭 명시해야 합니다!',
        tokens: [
          { h: '物业费', p: 'wùyèfèi', t: [4, 4, 4], m: '관리비' },
          { h: '取暖费', p: 'qǔnuǎnfèi', t: [3, 3, 4], m: '난방비' },
          { h: '网费', p: 'wǎngfèi', t: [3, 4], m: '인터넷 요금' }
        ]
      },
      {
        id: 'hl4',
        hanzi: '请问，这套房子采光怎么样？隔音好不好？',
        pinyin: 'Qǐngwèn, zhè tào fángzi cǎiguāng zěnmeyàng? Géyīn hǎo bu hǎo?',
        koPron: '칭원, 저 타오 팡즈 차이광 전머양? 거인 하오 부 하오',
        meaning: '이 집 채광은 어때요? 방음은 잘 되나요?',
        literal: '이 집 채광 어때요? 소리 차단이 좋나요 안 좋나요?',
        textbook: '请问房间的采光和隔音效果如何？',
        streetTip: '집 볼 때(看房) 필수 체크: 朝南(남향), 采光(채광), 隔音(방음), 民水民电(가정용 수도·전기 요금)!',
        tokens: [
          { h: '采光', p: 'cǎiguāng', t: [3, 1], m: '채광(햇빛)' },
          { h: '隔音', p: 'géyīn', t: [2, 1], m: '방음' }
        ]
      },
      {
        id: 'hl5',
        hanzi: '中介费怎么收？可以稍微优惠一点儿吗？',
        pinyin: 'Zhōngjièfèi zěnme shōu? Kěyǐ shāowēi yōuhuì yìdiǎnr ma?',
        koPron: '종졔페이 전머 쇼우? 커이 샤오웨이 요우훼이 이뎔 마',
        meaning: '중개 수수료(복비)는 어떻게 받나요? 조금 깎아 주실 수 있어요?',
        literal: '중개비 어떻게 받나요? 조금 혜택 줄 수 있나요?',
        textbook: '请问房屋中介的服务费标准是多少？',
        streetTip: '베이징 부동산 복비(中介费)는 보통 월세 1개월 치이지만, 비수기에는 8~9折 흥정도 가능합니다!',
        tokens: [
          { h: '中介费', p: 'zhōngjièfèi', t: [1, 4, 4], m: '중개 수수료(복비)' },
          { h: '怎么收', p: 'zěnme shōu', t: [3, 0, 1], m: '어떻게 받나요' }
        ]
      },
      {
        id: 'hl6',
        hanzi: '房东您好，厨房下水道堵了，能找师傅来修一下吗？',
        pinyin: 'Fángdōng nínhǎo, chúfáng xiàshuǐdào dǔ le, néng zhǎo shīfu lái xiū yíxià ma?',
        koPron: '팡똥 닌하오, 추팡 샤쉐이다오 두 러, 넝 자오 스푸 라이 슈 이샤 마',
        meaning: '집주인님, 주방 하수구가 막혔는데 수리 기사님 좀 불러 주실 수 있나요?',
        literal: '방주인님, 부엌 하수도가 막혔어요, 사부님 찾아 고칠 수 있나요?',
        textbook: '房东，厨房的水管堵塞了，请派人维修。',
        streetTip: '집주인은 房东(팡똥), 세입자는 租客(주커), 누수는 漏水(로우쉐이), 막힘은 堵了(두 러)!',
        tokens: [
          { h: '房东', p: 'fángdōng', t: [2, 1], m: '집주인' },
          { h: '下水道堵了', p: 'xiàshuǐdào dǔ le', t: [4, 3, 4, 3, 0], m: '하수구가 막혔다' }
        ]
      },
      {
        id: 'hl7',
        hanzi: '租房合同下个月到期，我想续租一年，房租不变吧？',
        pinyin: 'Zūfáng hétong xià gè yuè dàoqī, wǒ xiǎng xùzū yì nián, fángzū bú biàn ba?',
        koPron: '주팡 허통 샤 거 위에 따오치, 워 샹 쉬주 이 니엔, 팡주 부 비엔 바',
        meaning: '임대 계약이 다음 달 만료인데 1년 연장하고 싶어요, 월세는 그대로죠?',
        literal: '집 임대 계약 다음 달 기한 도착해요, 1년 계속 빌리고 싶어요, 월세 안 변하죠?',
        textbook: '租约快到期了，我打算续签一年。',
        streetTip: '계약 연장은 续租(쉬주), 퇴실 해지는 退租(투이주)! 보통 만료 30일 전에 미리 알려야 합니다.',
        tokens: [
          { h: '到期', p: 'dàoqī', t: [4, 1], m: '만료되다' },
          { h: '续租', p: 'xùzū', t: [4, 1], m: '재계약(연장)하다' }
        ]
      },
      {
        id: 'hl8',
        hanzi: '外国人在这儿租房，需要去派出所办住宿登记对吧？',
        pinyin: 'Wàiguórén zài zhèr zūfáng, xūyào qù pàichūsuǒ bàn zhùsù dēngjì duì ba?',
        koPron: '와이궈런 짜이 절 주팡, 쉬야오 취 파이추수어 반 주쑤 덩지 뛔이 바',
        meaning: '외국인이 여기서 집 구하면 파출소에 임시 주숙 등기 해야 하는 거 맞죠?',
        literal: '외국인이 여기 집 빌리면 파출소 가서 숙박 등기 처리해야 하죠?',
        textbook: '外国人租房后需要在24小时内办理住宿登记吗？',
        streetTip: '중국 장기체류 핵심 법규! 호텔이 아닌 일반 집 입주 후 24시간 내 관할 파출소(또는 위챗 미니프로그램)에 住宿登记(주숙등기) 필수!',
        tokens: [
          { h: '住宿登记', p: 'zhùsù dēngjì', t: [4, 4, 1, 4], m: '외국인 임시 주숙 등기' }
        ]
      },
      {
        id: 'hl9',
        hanzi: '请问，小区的垃圾分类点和快递柜在哪儿？',
        pinyin: 'Qǐngwèn, xiǎoqū de lājī fēnlèidiǎn hé kuàidìguì zài nǎr?',
        koPron: '칭원, 샤오취 더 라지 펀레이뎬 허 콰이띠궤이 짜이 날',
        meaning: '아파트 단지 분리수거장이랑 무인 택배함이 어디에 있나요?',
        literal: '소구의 쓰레기 분류 지점과 택배함이 어디 있나요?',
        textbook: '请问小区里哪里可以扔垃圾和取快递？',
        streetTip: '중국 아파트 단지는 小区(샤오취), 무인 택배함은 快递柜(콰이띠궤이 / 丰巢)!',
        tokens: [
          { h: '小区', p: 'xiǎoqū', t: [3, 1], m: '아파트 단지' },
          { h: '垃圾分类', p: 'lājī fēnlèi', t: [1, 1, 1, 4], m: '쓰레기 분리수거' },
          { h: '快递柜', p: 'kuàidìguì', t: [4, 4, 4], m: '무인 택배함' }
        ]
      },
      {
        id: 'hl10',
        hanzi: '退房验收没问题的话，押金什么时候能原路退回？',
        pinyin: 'Tuìfáng yànshōu méi wèntí de huà, yājīn shénme shíhou néng yuánlù tuìhuí?',
        koPron: '투이팡 옌쇼우 메이 원티 더 화, 야진 션머 스호우 넝 위엔루 투이훼이',
        meaning: '퇴실 점검에 문제없으면 보증금은 언제 원래 계좌로 돌려받을 수 있나요?',
        literal: '퇴실 검수 문제없다면 보증금 언제 원래 경로로 반환되나요?',
        textbook: '请问退租后押金多久退还？',
        streetTip: '입주 날 집 상태 사진을 꼼꼼히 찍어 두면 퇴실 점검(验收) 때 보증금(押金) 전액 돌려받기 완벽합니다!',
        tokens: [
          { h: '验收', p: 'yànshōu', t: [4, 1], m: '퇴실 검수하다' },
          { h: '原路退回', p: 'yuánlù tuìhuí', t: [2, 4, 4, 2], m: '원래 계좌/결제수단으로 환불' }
        ]
      },
      {
        id: 'hl11',
        hanzi: '请问，这套房子水电燃气费是民用标准还是商用标准？',
        pinyin: 'Qǐngwèn, zhè tào fángzi shuǐdiàn ránqìfèi shì mínyòng biāozhǔn háishi shāngyòng biāozhǔn?',
        koPron: '칭원, 저 타오 팡즈 쉐이뎬 란치페이 스 민용 뱌오준 하이스 샹용 뱌오준',
        meaning: '이 집 수도·전기·가스 요금이 가정용(민수) 기준인가요, 상업용 기준인가요?',
        literal: '여쭤볼게요, 이 집 수도전기 가스비 민용 표준인가요 상용 표준인가요?',
        textbook: '请问这里的日常水电费是按民水民电计费吗？',
        streetTip: '중국 오피스텔(商住)은 商水商电(상업용)이라 관리비·전기세가 가정용(民水民电)의 2배 가까이 나오니 계약 전 필수 확인!',
        tokens: [
          { h: '水电燃气费', p: 'shuǐdiàn ránqìfèi', t: [3, 4, 2, 4, 4], m: '수도·전기·가스 요금' },
          { h: '民用', p: 'mínyòng', t: [2, 4], m: '가정용(민수용)' },
          { h: '商用', p: 'shāngyòng', t: [1, 4], m: '상업용' }
        ]
      },
      {
        id: 'hl12',
        hanzi: '房东您好，我想提前一个月退租，合同里违约金怎么算？',
        pinyin: 'Fángdōng nínhǎo, wǒ xiǎng tíqián yí gè yuè tuìzū, hétong lǐ wéiyuējīn zěnme suàn?',
        koPron: '팡똥 닌하오, 워 샹 티치엔 이 거 위에 투이주, 허통 리 웨이위에진 전머 쏸',
        meaning: '집주인님, 한 달 일찍 중도 퇴실하려는데 계약서상 위약금이 어떻게 계산되나요?',
        literal: '집주인 안녕하세요, 나 한 달 앞서 임대 해지하고 싶어요, 계약서 안 위약금 어떻게 계산해요?',
        textbook: '如果提前解除租房合同，需要支付多少违约金？',
        streetTip: '중도 퇴실(提前退租) 시 새 세입자를 직접 구해 넘기는 "转租(좐주)"를 협의하면 위약금을 아낄 수 있습니다.',
        tokens: [
          { h: '退租', p: 'tuìzū', t: [4, 1], m: '임대 해지(퇴실)하다' },
          { h: '违约金', p: 'wéiyuējīn', t: [2, 1, 1], m: '위약금' }
        ]
      },
      {
        id: 'hl13',
        hanzi: '你好，小区物业吗？我家门锁没电打不开了，能派人来看看吗？',
        pinyin: 'Nǐhǎo, xiǎoqū wùyè ma? Wǒ jiā ménsuǒ méidiàn dǎ bu kāi le, néng pài rén lái kànkan ma?',
        koPron: '니하오, 샤오취 우예 마? 워 쟈 먼쑤어 메이뎬 다 부 카이 러, 넝 파이 런 라이 칸칸 마',
        meaning: '안녕하세요, 단지 관리사무소죠? 저희 집 도어락 배터리가 나가서 문이 안 열려요, 직원분 좀 보내 주실래요?',
        literal: '안녕, 단지 관리소인가요? 우리 집 문 자물쇠 전기 없어 못 열어요, 사람 보내 봐줄 수 있나요?',
        textbook: '物业您好，我家电子门锁没电无法开锁，请派维修人员协助。',
        streetTip: '아파트 관리사무소는 "物业(우예)"! 집안 설비나 열쇠, 주차, 소음 문제는 모두 物业 위챗으로 연락하면 됩니다.',
        tokens: [
          { h: '物业', p: 'wùyè', t: [4, 4], m: '아파트 관리사무소' },
          { h: '门锁', p: 'ménsuǒ', t: [2, 3], m: '도어락, 문 자물쇠' },
          { h: '打不开', p: 'dǎ bu kāi', t: [3, 0, 1], m: '열리지 않다' }
        ]
      },
      {
        id: 'hl14',
        hanzi: '请问，宽带可以自己装吗？还是房子里原本就带网络？',
        pinyin: 'Qǐngwèn, kuāndài kěyǐ zìjǐ zhuāng ma? Háishi fángzi lǐ yuánběn jiù dài wǎngluò?',
        koPron: '칭원, 콴따이 커이 쯔지 좡 마? 하이스 팡즈 리 위엔번 쥬 따이 왕루어',
        meaning: '인터넷(광랜)은 제가 따로 설치해야 하나요, 아니면 원래 집에 들어와 있나요?',
        literal: '여쭤볼게요, 광대역 스스로 설치할 수 있나요? 아니면 집 안에 원래 네트워크 딸려 있나요?',
        textbook: '请问房间内已包含宽带网络，还是需要自行报装？',
        streetTip: '집 유선 인터넷을 중국어로 "宽带(콴따이)"라고 합니다. 입주 전 확인해 두면 이사 당일 바로 쓸 수 있어요.',
        tokens: [
          { h: '宽带', p: 'kuāndài', t: [1, 4], m: '초고속 인터넷(광랜)' },
          { h: '原本', p: 'yuánběn', t: [2, 3], m: '원래, 본래' }
        ]
      },
      {
        id: 'hl15',
        hanzi: '麻烦在签合同前，把现有的家具和家电清单核对一遍。',
        pinyin: 'Máfan zài qiān hétong qián, bǎ xiànyǒu de jiājù hé jiādiàn qīngdān héduì yí biàn.',
        koPron: '마판 짜이 치엔 허통 치엔, 바 시엔요우 더 쟈쥐 허 쟈뎬 칭단 허뚜이 이 비엔',
        meaning: '계약서 쓰기 전에 집에 있는 가구랑 가전 목록을 한 번 같이 확인해 주세요.',
        literal: '번거롭지만 계약 서명 전에 현재 있는 가구와 가전 리스트를 한 번 대조해요.',
        textbook: '签约前请一起清点并确认房屋内的家具家电清单。',
        streetTip: '입주 시 가구·가전 목록(清单)과 상태를 사진·서명으로 남겨 두어야 퇴실 때 분쟁이 생기지 않습니다!',
        tokens: [
          { h: '家具', p: 'jiājù', t: [1, 4], m: '가구' },
          { h: '家电', p: 'jiādiàn', t: [1, 4], m: '가전제품' },
          { h: '清单', p: 'qīngdān', t: [1, 1], m: '목록, 리스트' },
          { h: '核对', p: 'héduì', t: [2, 4], m: '대조 확인하다' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 부동산 중개인과 아파트 집 보기(看房)',
      setting: '궈마오 근처 남향 원룸을 둘러보고 월세·관리비 조건을 확인하는 상황',
      turns: [
        { speaker: 'local', role: '중개인', hanzi: '您看这套朝南一居室，采光特别好，走去地铁站只要五分钟。', pinyin: 'Nín kàn zhè tào cháonán yījūshì, cǎiguāng tèbié hǎo, zǒu qù dìtiězhàn zhǐ yào wǔ fēnzhōng.', meaning: '이 남향 원룸 보세요, 채광 엄청 좋고 지하철역까지 걸어서 딱 5분이에요.' },
        { speaker: 'me', role: '나', hanzi: '确实挺亮堂的！房租怎么付？包含物业费和取暖费吗？', pinyin: 'Quèshí tǐng liàngtang de! Fángzū zěnme fù? Bāohán wùyèfèi hé qǔnuǎnfèi ma?', meaning: '확실히 엄청 환하네요! 월세는 어떻게 내나요? 관리비랑 난방비 포함인가요?' },
        { speaker: 'local', role: '중개인', hanzi: '押一付三，物业费和取暖费房东全包，您只交水电网就行。', pinyin: 'Yā yī fù sān, wùyèfèi hé qǔnuǎnfèi fángdōng quánbāo, nín zhǐ jiāo shuǐdiànwǎng jiù xíng.', meaning: '보증금 1달에 3개월 선납이고, 관리비·난방비는 집주인 부담이에요. 수도·전기·인터넷만 내시면 돼요.' },
        { speaker: 'me', role: '나', hanzi: '条件不错！那入住后帮我一起办一下外国人住宿登记可以吗？', pinyin: 'Tiáojiàn búcuò! Nà rùzhù hòu bāng wǒ yìqǐ bàn yíxià wàiguórén zhùsù dēngjì kěyǐ ma?', meaning: '조건 괜찮네요! 그럼 입주 후 외국인 주숙 등기도 같이 도와주실 수 있을까요?' }
      ]
    }
  }
];
