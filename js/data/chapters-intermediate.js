export const CHAPTERS_INTERMEDIATE = [
  {
    id: 'department-store',
    number: 9,
    level: 'intermediate',
    levelLabel: '중급',
    title: '백화점 & 쇼핑몰·면세점',
    subtitle: '층별 안내, 신상·재고, 택스리펀, 선물 포장, 교환',
    category: '쇼핑·생활',
    emoji: '🏬',
    frequency: '높음 · 쇼핑 핵심',
    difficulty: '중급',
    phrases: [
      {
        id: 'ds1',
        hanzi: '请问，化妆品和护肤品专柜在几楼？',
        pinyin: 'Qǐngwèn, huàzhuāngpǐn hé hùfūpǐn zhuānguì zài jǐ lóu?',
        koPron: '칭원, 화주앙핀 허 후푸핀 주안궤이 짜이 지 로우',
        meaning: '실례지만 화장품과 스킨케어 매장이 몇 층에 있나요?',
        literal: '여쭤볼게요, 화장품과 피부관리 전문 카운터 몇 층에 있나요?',
        textbook: '请问卖化妆品的地方在几层？',
        streetTip: '백화점 브랜드 코너는 "专柜(주안궤이)"라고 부릅니다. 남성의류는 男装, 여성의류는 女装, 명품관은 奢侈品区!',
        tokens: [
          { h: '化妆品', p: 'huàzhuāngpǐn', t: [4, 1, 3], m: '화장품' },
          { h: '护肤品', p: 'hùfūpǐn', t: [4, 1, 3], m: '스킨케어 제품' },
          { h: '专柜', p: 'zhuānguì', t: [1, 4], m: '백화점 브랜드 매장' }
        ]
      },
      {
        id: 'ds2',
        hanzi: '这款是今年的新款吗？有没有其他颜色？',
        pinyin: 'Zhè kuǎn shì jīnnián de xīnkuǎn ma? Yǒu méiyǒu qítā yánsè?',
        koPron: '저 콴 스 진니엔 더 신콴 마? 요우 메이요우 치타 옌써',
        meaning: '이 모델 올해 신상인가요? 다른 색상도 있나요?',
        literal: '이 디자인 올해 신제품인가요? 기타 색깔 있나요?',
        textbook: '请问这是新上市的款式吗？',
        streetTip: '신상은 新款(신콴), 베스트셀러는 爆款(바오콴) 또는 经典款(클래식 모델)!',
        tokens: [
          { h: '这款', p: 'zhè kuǎn', t: [4, 3], m: '이 모델/디자인' },
          { h: '新款', p: 'xīnkuǎn', t: [1, 3], m: '신상품' },
          { h: '其他颜色', p: 'qítā yánsè', t: [2, 1, 2, 4], m: '다른 색상' }
        ]
      },
      {
        id: 'ds3',
        hanzi: '麻烦帮我查一下，仓库里还有全新的现货吗？',
        pinyin: 'Máfan bāng wǒ chá yíxià, cāngkù lǐ hái yǒu quánxīn de xiànhuò ma?',
        koPron: '마판 방 워 차 이샤, 창쿠 리 하이 요우 췐신 더 시엔후어 마',
        meaning: '창고에 새 상품 재고가 남아 있는지 좀 조회해 주실래요?',
        literal: '번거롭지만 창고 안에 완전히 새로운 현물 재고 있는지 확인해 주세요.',
        textbook: '请问还有没有新的库存？',
        streetTip: '진열품(样品) 대신 새 상품(全新的)을 요청할 때 백화점에서 꼭 쓰는 표현입니다.',
        tokens: [
          { h: '查一下', p: 'chá yíxià', t: [2, 2, 4], m: '조회해 보다' },
          { h: '全新的', p: 'quánxīn de', t: [2, 1, 0], m: '완전 새 것' },
          { h: '现货', p: 'xiànhuò', t: [4, 4], m: '매장 재고' }
        ]
      },
      {
        id: 'ds4',
        hanzi: '买满多少可以办理离境退税？',
        pinyin: 'Mǎi mǎn duōshao kěyǐ bànlǐ líjìng tuìshuì?',
        koPron: '마이 만 뚜어샤오 커이 반리 리징 투이쉐이',
        meaning: '얼마 이상 사면 출국 택스리펀(세금 환급)을 받을 수 있나요?',
        literal: '얼마 채워 사면 출경 퇴세를 처리할 수 있나요?',
        textbook: '请问消费满多少元可以退税？',
        streetTip: '중국 백화점(SKP, 왕푸징 등)은 당일 500위안(최근 200위안 완화 매장 확대) 이상 구매 시 여권으로 离境退税(택스리펀) 신청 가능!',
        tokens: [
          { h: '买满', p: 'mǎi mǎn', t: [3, 3], m: '~이상 구매하다' },
          { h: '离境退税', p: 'líjìng tuìshuì', t: [2, 4, 4, 4], m: '출국 택스리펀(세금 환급)' }
        ]
      },
      {
        id: 'ds5',
        hanzi: '这是送人的，麻烦帮我做个礼盒包装。',
        pinyin: 'Zhè shì sòng rén de, máfan bāng wǒ zuò ge lǐhé bāozhuāng.',
        koPron: '저 스 쏭 런 더, 마판 방 워 쭤 거 리허 바오주앙',
        meaning: '선물용인데 예쁘게 기프트 박스 포장 좀 해 주세요.',
        literal: '이건 남에게 줄 거예요, 선물상자 포장 하나 해 주세요.',
        textbook: '请帮我包装成礼物。',
        streetTip: '"送人的(선물용이에요)"라고 말하면 쇼핑백(手提袋)과 리본, 카드까지 꼼꼼히 챙겨 줍니다.',
        tokens: [
          { h: '送人的', p: 'sòng rén de', t: [4, 2, 0], m: '선물용' },
          { h: '礼盒包装', p: 'lǐhé bāozhuāng', t: [3, 2, 1, 1], m: '선물 상자 포장' }
        ]
      },
      {
        id: 'ds6',
        hanzi: '请问，试衣间在哪边？我可以拿三件试吗？',
        pinyin: 'Qǐngwèn, shìyījiān zài nǎbiān? Wǒ kěyǐ ná sān jiàn shì ma?',
        koPron: '칭원, 스이젠 짜이 나비엔? 워 커이 나 싼 젠 스 마',
        meaning: '피팅룸이 어느 쪽인가요? 세 벌 들고 들어가서 입어 봐도 되나요?',
        literal: '탈의실 어느 쪽에 있나요? 세 벌 들고 시험해 봐도 되나요?',
        textbook: '请问更衣室在哪里？',
        streetTip: '피팅룸은 试衣间(스이젠)! "有点儿紧(좀 끼어요)" / "有点儿宽松(좀 넉넉해요)"로 바로 사이즈 교환하세요.',
        tokens: [
          { h: '试衣间', p: 'shìyījiān', t: [4, 1, 1], m: '피팅룸(탈의실)' },
          { h: '拿三件试', p: 'ná sān jiàn shì', t: [2, 1, 4, 4], m: '세 벌 들고 입어 보다' }
        ]
      },
      {
        id: 'ds7',
        hanzi: '如果不合适的话，几天之内可以凭小票退换？',
        pinyin: 'Rúguǒ bù héshì de huà, jǐ tiān zhīnèi kěyǐ píng xiǎopiào tuìhuàn?',
        koPron: '루궈 부 허스 더 화, 지 티엔 즈네이 커이 핑 샤오피아오 투이환',
        meaning: '혹시 안 맞으면 며칠 이내에 영수증 가지고 교환·환불할 수 있나요?',
        literal: '만약 안 맞다면 며칠 안에 영수증에 의거해 반품·교환 가능한가요?',
        textbook: '请问买回去不合适能退货吗？',
        streetTip: '영수증은 小票(샤오피아오), 세금계산서는 发票(파피아오), 상품 택은 吊牌(띠아오파이 — 떼면 환불 불가)!',
        tokens: [
          { h: '凭小票', p: 'píng xiǎopiào', t: [2, 3, 4], m: '영수증을 지참해' },
          { h: '退换', p: 'tuìhuàn', t: [4, 4], m: '환불 및 교환' }
        ]
      },
      {
        id: 'ds8',
        hanzi: '最近商场有什么满减活动或者折扣吗？',
        pinyin: 'Zuìjìn shāngchǎng yǒu shénme mǎnjiǎn huódòng huòzhě zhékòu ma?',
        koPron: '줴이진 샹창 요우 션머 만젠 후어똥 후어저 저코우 마',
        meaning: '요즘 백화점에 금액대별 할인 이벤트나 세일 있나요?',
        literal: '최근 쇼핑몰에 어떤 채우면 깎아주는 행사나 할인이 있나요?',
        textbook: '请问现在有什么促销优惠？',
        streetTip: '"满减(만젠)"은 중국 쇼핑 핵심 용어! 예: 满1000减150 (1000위안 이상 구매 시 150위안 즉시 할인).',
        tokens: [
          { h: '商场', p: 'shāngchǎng', t: [1, 3], m: '백화점, 쇼핑몰' },
          { h: '满减活动', p: 'mǎnjiǎn huódòng', t: [3, 3, 2, 4], m: '금액대별 즉시 할인 행사' },
          { h: '折扣', p: 'zhékòu', t: [2, 4], m: '할인(세일)' }
        ]
      },
      {
        id: 'ds9',
        hanzi: '这个面料怎么洗？可以机洗还是必须干洗？',
        pinyin: 'Zhège miànliào zěnme xǐ? Kěyǐ jīxǐ háishi bìxū gānxǐ?',
        koPron: '저거 미엔리아오 전머 시? 커이 지시 하이스 비쉬 간시',
        meaning: '이 소재는 어떻게 세탁해요? 세탁기 돌려도 되나요, 드라이클리닝해야 하나요?',
        literal: '이 원단 어떻게 빨아요? 기계 세탁 되나요 아니면 반드시 드라이해야 하나요?',
        textbook: '这件衣服应该怎么清洗？',
        streetTip: '손세탁은 手洗(쇼우시), 세탁기는 机洗(지시), 드라이클리닝은 干洗(간시)!',
        tokens: [
          { h: '面料', p: 'miànliào', t: [4, 4], m: '원단, 소재' },
          { h: '机洗', p: 'jīxǐ', t: [1, 3], m: '세탁기 세탁' },
          { h: '干洗', p: 'gānxǐ', t: [1, 3], m: '드라이클리닝' }
        ]
      },
      {
        id: 'ds10',
        hanzi: '买完东西可以把购物袋寄存在服务台吗？',
        pinyin: 'Mǎi wán dōngxi kěyǐ bǎ gòuwùdài jìcún zài fúwùtái ma?',
        koPron: '마이 완 똥시 커이 바 꼬우우따이 지춘 짜이 푸우타이 마',
        meaning: '쇼핑한 뒤 쇼핑백을 고객 안내 데스크에 맡겨둘 수 있나요?',
        literal: '물건 다 사고 쇼핑백을 서비스 데스크에 보관할 수 있나요?',
        textbook: '请问商场提供免费存包服务吗？',
        streetTip: '중국 대형 백화점(SKP, 궈마오몰 등)은 1층이나 지하 안내 데스크(服务台)에서 무료 짐 보관을 제공합니다.',
        tokens: [
          { h: '购物袋', p: 'gòuwùdài', t: [4, 4, 4], m: '쇼핑백' },
          { h: '寄存', p: 'jìcún', t: [4, 2], m: '맡기다, 보관하다' },
          { h: '服务台', p: 'fúwùtái', t: [2, 4, 2], m: '안내 데스크' }
        ]
      },
      {
        id: 'ds11',
        hanzi: '不好意思，这件袖子有点儿长，商场有免费改衣服务吗？',
        pinyin: 'Bù hǎoyìsi, zhè jiàn xiùzi yǒudiǎnr cháng, shāngchǎng yǒu miǎnfèi gǎiyī fúwù ma?',
        koPron: '부 하오이스, 저 젠 슈즈 요우뎔 창, 샹창 요우 미엔페이 까이이 푸우 마',
        meaning: '실례지만 이거 소매가 좀 긴데, 백화점에 무료 수선 서비스 있나요?',
        literal: '미안해요, 이 옷 소매가 조금 길어요, 쇼핑몰에 무료 옷 수선 서비스 있나요?',
        textbook: '请问这件衣服可以在商场免费修改尺寸吗？',
        streetTip: '바지 기장은 裤脚(쿠쟈오), 소매는 袖子(슈즈), 수선은 改衣(까이이) 또는 裁边(차이비엔)이라고 합니다.',
        tokens: [
          { h: '袖子', p: 'xiùzi', t: [4, 0], m: '소매' },
          { h: '改衣', p: 'gǎiyī', t: [3, 1], m: '옷을 수선하다' }
        ]
      },
      {
        id: 'ds12',
        hanzi: '这款断码了的话，能帮我看看附近门店还有货吗？',
        pinyin: 'Zhè kuǎn duànmǎ le de huà, néng bāng wǒ kànkan fùjìn méndiàn hái yǒu huò ma?',
        koPron: '저 콴 똰마 러 더 화, 넝 방 워 칸칸 푸진 먼뎬 하이 요우 후어 마',
        meaning: '이 모델 사이즈가 품절이면, 근처 다른 지점에 재고 있는지 좀 확인해 주실래요?',
        literal: '이 제품 사이즈 끊겼다면, 근처 매장 아직 물건 있는지 좀 봐줄 수 있나요?',
        textbook: '如果这家店没号了，可以查询其他分店的库存吗？',
        streetTip: '사이즈 품절은 "断码(똰마)", 다른 지점에서 재고 가져오는 건 "调货(땨오후어)"라고 합니다.',
        tokens: [
          { h: '断码', p: 'duànmǎ', t: [4, 3], m: '사이즈가 품절되다' },
          { h: '门店', p: 'méndiàn', t: [2, 4], m: '오프라인 매장, 지점' },
          { h: '有货', p: 'yǒu huò', t: [3, 4], m: '재고가 있다' }
        ]
      },
      {
        id: 'ds13',
        hanzi: '我想先在手上试一下色号，这个有试用装吗？',
        pinyin: 'Wǒ xiǎng xiān zài shǒushang shì yíxià sèhào, zhège yǒu shìyòngzhuāng ma?',
        koPron: '워 샹 시엔 짜이 쇼우샹 스 이샤 서하오, 저거 요우 스용좡 마',
        meaning: '먼저 손등에 색상 좀 테스트해 보고 싶은데, 이거 테스터 있나요?',
        literal: '나 먼저 손 위에 색상 번호 잠깐 시험해 보고 싶어요, 이거 시용품 있나요?',
        textbook: '请问这款化妆品有试用品可以试色吗？',
        streetTip: '립스틱·파운데이션 색상 번호는 "色号(서하오)", 테스터는 "试用装(스용좡)", 샘플은 "小样(샤오양)"입니다!',
        tokens: [
          { h: '色号', p: 'sèhào', t: [4, 4], m: '화장품 색상 번호' },
          { h: '试用装', p: 'shìyòngzhuāng', t: [4, 4, 1], m: '테스터 제품' }
        ]
      },
      {
        id: 'ds14',
        hanzi: '不好意思，我再逛逛对比一下，一会儿再回来。',
        pinyin: 'Bù hǎoyìsi, wǒ zài guàngguang duìbǐ yíxià, yíhuìr zài huílái.',
        koPron: '부 하오이스, 워 짜이 꽝꽝 뚜이비 이샤, 이훨 짜이 훼이라이',
        meaning: '죄송하지만 조금 더 둘러보고 비교해 본 뒤에 이따 다시 올게요.',
        literal: '미안해요, 나 더 구경하고 비교해 볼게요, 잠시 뒤 다시 돌아올게요.',
        textbook: '我先去别家看看，待会儿再来。',
        streetTip: '직원이 열정적으로 추천해 줬지만 당장 사기 부담스러울 때 가장 세련되고 예의 바르게 빠져나오는 멘트입니다.',
        tokens: [
          { h: '对比一下', p: 'duìbǐ yíxià', t: [4, 3, 2, 4], m: '잠깐 비교해 보다' },
          { h: '一会儿', p: 'yíhuìr', t: [2, 4, 0], m: '잠시 후, 이따가' }
        ]
      },
      {
        id: 'ds15',
        hanzi: '请问，买完东西可以顺便积分抵扣停车费吗？',
        pinyin: 'Qǐngwèn, mǎi wán dōngxi kěyǐ shùnbiàn jīfēn dǐkòu tíngchēfèi ma?',
        koPron: '칭원, 마이 완 똥시 커이 슌비엔 지펀 띠코우 팅처페이 마',
        meaning: '실례지만 쇼핑한 걸로 포인트 적립해서 주차비 정산(할인)할 수 있나요?',
        literal: '여쭤볼게요, 물건 다 사고 겸사겸사 포인트로 주차비 공제할 수 있나요?',
        textbook: '请问购物小票可以减免停车费吗？',
        streetTip: '대형 쇼핑몰 미니프로그램에 영수증을 등록하면 포인트로 주차비(停车费)를 무료 공제받을 수 있습니다.',
        tokens: [
          { h: '顺便', p: 'shùnbiàn', t: [4, 4], m: '겸사겸사, 김에' },
          { h: '抵扣', p: 'dǐkòu', t: [3, 4], m: '차감하다, 공제하다' },
          { h: '停车费', p: 'tíngchēfèi', t: [2, 1, 4], m: '주차 요금' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 SKP 백화점 매장에서 쇼핑·택스리펀 문의',
      setting: '신상품 재고 확인 후 선물 포장과 택스리펀 가능 여부를 묻는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '您好，这款包是今年的新款吗？仓库里有全新的现货吗？', pinyin: 'Nínhǎo, zhè kuǎn bāo shì jīnnián de xīnkuǎn ma? Cāngkù lǐ yǒu quánxīn de xiànhuò ma?', meaning: '안녕하세요, 이 가방 올해 신상인가요? 창고에 새 제품 재고 있나요?' },
        { speaker: 'local', role: '직원', hanzi: '是的，刚上的新款，我马上去帮您拿一只全新的。', pinyin: 'Shì de, gāng shàng de xīnkuǎn, wǒ mǎshàng qù bāng nín ná yì zhī quánxīn de.', meaning: '네, 막 들어온 신상이에요, 바로 새 상품으로 가져다 드릴게요.' },
        { speaker: 'me', role: '나', hanzi: '太好了！这是送人的，麻烦做个礼盒包装。顺便问一下，可以办理离境退税吗？', pinyin: 'Tài hǎo le! Zhè shì sòng rén de, máfan zuò ge lǐhé bāozhuāng. Shùnbiàn wèn yíxià, kěyǐ bànlǐ líjìng tuìshuì ma?', meaning: '좋아요! 선물용이라 기프트 박스 포장 부탁드려요. 그리고 택스리펀도 가능한가요?' },
        { speaker: 'local', role: '직원', hanzi: '可以的，结完账您拿护照和小票去五楼服务台办理就行。', pinyin: 'Kěyǐ de, jié wán zhàng nín ná hùzhào hé xiǎopiào qù wǔ lóu fúwùtái bànlǐ jiù xíng.', meaning: '가능합니다, 결제 후 여권과 영수증 가지고 5층 안내 데스크에서 신청하시면 돼요.' }
      ]
    }
  },
  {
    id: 'payment-shopping',
    number: 10,
    level: 'intermediate',
    levelLabel: '중급',
    title: '모바일 결제 & 시장 흥정',
    subtitle: '알리페이/위챗페이, 깎기 기술, 현금/카드, 더치페이',
    category: '쇼핑·생활',
    emoji: '🛍️',
    frequency: '최상 · 매일 결제',
    difficulty: '중급',
    phrases: [
      {
        id: 'ps1',
        hanzi: '我扫你，还是你扫我？',
        pinyin: 'Wǒ sǎo nǐ, háishi nǐ sǎo wǒ?',
        koPron: '워 사오 니, 하이스 니 사오 워',
        meaning: '제가 스캔할까요, 아니면 사장님이 스캔하실래요?',
        literal: '내가 너를 스캔할까, 아니면 네가 나를 스캔할까?',
        textbook: '请问我怎么用手机付款？',
        streetTip: '중국 실전 결제 1위 문장! 가게 QR 찍으면 "我扫你", 내 바코드를 직원이 찍으면 "你扫我".',
        tokens: [
          { h: '我扫你', p: 'wǒ sǎo nǐ', t: [3, 3, 3], m: '내가 스캔하다' },
          { h: '还是', p: 'háishi', t: [2, 0], m: '아니면' },
          { h: '你扫我', p: 'nǐ sǎo wǒ', t: [3, 3, 3], m: '당신이 스캔하다' }
        ]
      },
      {
        id: 'ps2',
        hanzi: '能用支付宝或微信吗？',
        pinyin: 'Néng yòng Zhīfùbǎo huò Wēixìn ma?',
        koPron: '넝 용 즈푸바오 후어 웨이신 마',
        meaning: '알리페이나 위챗페이 쓸 수 있나요?',
        literal: '즈푸바오 혹은 웨이신을 사용할 수 있나요?',
        textbook: '可以刷卡吗？',
        streetTip: '支付宝(알리페이) · 微信(위챗페이)은 노점상에서도 100% 통합니다.',
        tokens: [
          { h: '支付宝', p: 'Zhīfùbǎo', t: [1, 4, 3], m: '알리페이' },
          { h: '微信', p: 'Wēixìn', t: [1, 4], m: '위챗(페이)' }
        ]
      },
      {
        id: 'ps3',
        hanzi: '这个怎么卖？',
        pinyin: 'Zhège zěnme mài?',
        koPron: '저거 전머 마이',
        meaning: '이거 얼마예요? (어떻게 팔아요?)',
        literal: '이것 어떻게 팔아요?',
        textbook: '请问这个多少钱？',
        streetTip: '시장·과일가게·길거리 노점에서 가장 자연스러운 가격 질문입니다.',
        tokens: [
          { h: '这个', p: 'zhège', t: [4, 0], m: '이것' },
          { h: '怎么卖', p: 'zěnme mài', t: [3, 0, 4], m: '얼마에 팔아요' }
        ]
      },
      {
        id: 'ps4',
        hanzi: '太贵了，能便宜点儿吗？',
        pinyin: 'Tài guì le, néng piányi diǎnr ma?',
        koPron: '타이 궤이 러, 넝 피엔이 뎔 마',
        meaning: '너무 비싸요, 좀 깎아 주실 수 있어요?',
        literal: '너무 비싸요, 조금 싸게 할 수 있나요?',
        textbook: '请便宜一点。',
        streetTip: '웃으면서 "便宜点儿吧(좀 깎아 주세요)"라고 하면 시장 흥정 성공률이 확 올라갑니다.',
        tokens: [
          { h: '太贵了', p: 'tài guì le', t: [4, 4, 0], m: '너무 비싸요' },
          { h: '便宜点儿', p: 'piányi diǎnr', t: [2, 0, 3, 0], m: '조금 싸게 하다' }
        ]
      },
      {
        id: 'ps5',
        hanzi: '可以试穿吗？有小一号的吗？',
        pinyin: 'Kěyǐ shìchuān ma? Yǒu xiǎo yí hào de ma?',
        koPron: '커이 스촨 마? 요우 샤오 이 하오 더 마',
        meaning: '입어 봐도 되나요? 한 치수 작은 거 있나요?',
        literal: '입어봐도 되나요? 한 치수 작은 것이 있나요?',
        textbook: '我可以试一下这件衣服吗？',
        streetTip: '큰 치수는 大一号的, 작은 치수는 小一号的!',
        tokens: [
          { h: '试穿', p: 'shìchuān', t: [4, 1], m: '입어 보다' },
          { h: '小一号的', p: 'xiǎo yí hào de', t: [3, 2, 4, 0], m: '한 치수 작은 것' }
        ]
      },
      {
        id: 'ps6',
        hanzi: '我先随便看看，谢谢。',
        pinyin: 'Wǒ xiān suíbiàn kànkan, xièxie.',
        koPron: '워 셴 쉐이비엔 칸칸, 셰셰',
        meaning: '일단 편하게 좀 둘러볼게요, 감사합니다.',
        literal: '내가 먼저 마음대로 좀 볼게요, 고마워요.',
        textbook: '我只是看看，不买。',
        streetTip: '직원이 옆에 붙어 추천할 때 부담 없이 거절하는 가장 정중한 표현입니다.',
        tokens: [
          { h: '随便', p: 'suíbiàn', t: [2, 4], m: '편하게, 자유롭게' },
          { h: '看看', p: 'kànkan', t: [4, 0], m: '좀 둘러보다' }
        ]
      },
      {
        id: 'ps7',
        hanzi: '老板，抹个零行不行？我就买了！',
        pinyin: 'Lǎobǎn, mǒ ge líng xíng bu xíng? Wǒ jiù mǎi le!',
        koPron: '라오반, 모 거 링 싱 부 싱? 워 쥬 마이 러',
        meaning: '사장님, 끝자리(잔돈)만 떼 주시면 안 돼요? 바로 살게요!',
        literal: '사장님, 영(잔돈) 하나 지워주시면 되나요? 바로 살게요!',
        textbook: '请把零头去掉吧。',
        streetTip: '시장 흥정의 꽃 "抹个零(모 거 링)"! 예를 들어 88위안일 때 80위안으로 깔끔하게 끝자리 깎기!',
        tokens: [
          { h: '抹个零', p: 'mǒ ge líng', t: [3, 0, 2], m: '끝자리(잔돈)를 깎다' },
          { h: '行不行', p: 'xíng bu xíng', t: [2, 0, 2], m: '될까요?' }
        ]
      },
      {
        id: 'ps8',
        hanzi: '付过去了，您看收到没有？',
        pinyin: 'Fù guòqù le, nín kàn shōudào méiyǒu?',
        koPron: '푸 궈취 러, 닌 칸 쇼우따오 메이요우',
        meaning: '결제(송금) 보냈어요, 들어왔는지 확인해 보세요!',
        literal: '지불해 넘어갔어요, 받으셨는지 보세요?',
        textbook: '我已经付款了，请确认一下。',
        streetTip: 'QR 결제 완료 화면을 가게 사장님께 보여주며 100% 쓰는 리얼 현장 표현입니다.',
        tokens: [
          { h: '付过去了', p: 'fù guòqù le', t: [4, 4, 4, 0], m: '결제해 보냈다' },
          { h: '收到没有', p: 'shōudào méiyǒu', t: [1, 4, 2, 3], m: '받으셨나요?' }
        ]
      },
      {
        id: 'ps9',
        hanzi: '今天这顿咱们AA制吧，我把钱转给你。',
        pinyin: 'Jīntiān zhè dùn zánmen AA zhì ba, wǒ bǎ qián zhuǎn gěi nǐ.',
        koPron: '진티엔 저 둔 잔먼 AA 즈 바, 워 바 치엔 주안 게이 니',
        meaning: '오늘 식사는 우리 더치페이하자, 내가 돈 보내 줄게.',
        literal: '오늘 이 끼니 우리 AA제로 하자, 내가 돈을 네게 이체해 줄게.',
        textbook: '今天我们平摊费用吧。',
        streetTip: '중국에서 더치페이는 무조건 "AA(에이에이)" 또는 "AA制(에이에이즈)"라고 합니다!',
        tokens: [
          { h: 'AA制', p: 'AA zhì', t: [1, 1, 4], m: '더치페이' },
          { h: '转给你', p: 'zhuǎn gěi nǐ', t: [3, 3, 3], m: '너에게 송금하다' }
        ]
      },
      {
        id: 'ps10',
        hanzi: '可以刷海外信用卡吗？比如Visa或Master？',
        pinyin: 'Kěyǐ shuā hǎiwài xìnyòngkǎ ma? Bǐrú Visa huò Master?',
        koPron: '커이 슈아 하이와이 신융카 마? 비루 비자 후어 마스터',
        meaning: '해외 신용카드 결제 되나요? 비자나 마스터카드 같은 거요.',
        literal: '해외 신용카드 긁을 수 있나요? 예를 들어 비자나 마스터요.',
        textbook: '请问这里支持国际信用卡支付吗？',
        streetTip: '호텔·백화점·공항에서는 해외 카드(外卡, 와이카) 결제가 되지만, 일반 식당에선 알리페이/위챗페이 연동이 안전합니다.',
        tokens: [
          { h: '刷', p: 'shuā', t: [1], m: '카드를 긁다(결제하다)' },
          { h: '海外信用卡', p: 'hǎiwài xìnyòngkǎ', t: [3, 4, 4, 4, 3], m: '해외 신용카드' }
        ]
      },
      {
        id: 'ps11',
        hanzi: '老板，我买三个，能不能再少算一点儿？',
        pinyin: 'Lǎobǎn, wǒ mǎi sān gè, néng bu néng zài shǎo suàn yìdiǎnr?',
        koPron: '라오반, 워 마이 산 거, 넝 부 넝 짜이 샤오 쏸 이뎔',
        meaning: '사장님, 제가 세 개 살 건데 조금만 더 빼 주실 수 있어요?',
        literal: '사장님, 나 세 개 사요, 조금 더 적게 계산할 수 있나요?',
        textbook: '老板，多买几个可以打折吗？',
        streetTip: '그냥 깎아 달라고 하는 것보다 "多买几个(여러 개 살게요)"를 조건으로 걸면 흥정 성공률이 확 올라갑니다!',
        tokens: [
          { h: '少算', p: 'shǎo suàn', t: [3, 4], m: '덜 계산하다(깎아 주다)' },
          { h: '一点儿', p: 'yìdiǎnr', t: [4, 3, 0], m: '조금, 약간' }
        ]
      },
      {
        id: 'ps12',
        hanzi: '不好意思，刚才好像重复扣款了，您帮我查一下。',
        pinyin: 'Bù hǎoyìsi, gāngcái hǎoxiàng chóngfù kòukuǎn le, nín bāng wǒ chá yíxià.',
        koPron: '부 하오이스, 깡차이 하오샹 총푸 코우콴 러, 닌 방 워 차 이샤',
        meaning: '죄송한데 방금 중복 결제된 것 같아요, 한 번 확인해 주시겠어요?',
        literal: '미안해요, 방금 중복으로 금액 빠져나간 것 같아요, 좀 조회해 주세요.',
        textbook: '对不起，我的账户被扣了两次钱，请核实一下。',
        streetTip: '모바일 결제 시 네트워크가 느려 두 번 결제됐을 때 "重复扣款(중복 출금)"이라고 결제 내역을 보여주면 바로 환불해 줍니다.',
        tokens: [
          { h: '重复', p: 'chóngfù', t: [2, 4], m: '중복되다' },
          { h: '扣款', p: 'kòukuǎn', t: [4, 3], m: '결제(출금)되다' }
        ]
      },
      {
        id: 'ps13',
        hanzi: '请问，可以分开付吗？我们各付各的。',
        pinyin: 'Qǐngwèn, kěyǐ fēnkāi fù ma? Wǒmen gè fù gè de.',
        koPron: '칭원, 커이 펀카이 푸 마? 워먼 꺼 푸 꺼 더',
        meaning: '실례지만 따로따로 결제할 수 있나요? 각자 계산하려고요.',
        literal: '여쭤볼게요, 나누어 지불할 수 있나요? 우리 각자 자기 것 내요.',
        textbook: '请问可以分别结账吗？',
        streetTip: '"分开付(따로 결제)"와 "各付各的(각자 계산)"는 친구·동료와 쇼핑하거나 식사할 때 아주 유용합니다.',
        tokens: [
          { h: '分开付', p: 'fēnkāi fù', t: [1, 1, 4], m: '나누어 결제하다' },
          { h: '各付各的', p: 'gè fù gè de', t: [4, 4, 4, 0], m: '각자 자기 몫을 내다' }
        ]
      },
      {
        id: 'ps14',
        hanzi: '老板，您这儿能开电子发票吗？我扫码填抬头。',
        pinyin: 'Lǎobǎn, nín zhèr néng kāi diànzǐ fāpiào ma? Wǒ sǎomǎ tián táitóu.',
        koPron: '라오반, 닌 절 넝 카이 뎬즈 파피아오 마? 워 사오마 티엔 타이토우',
        meaning: '사장님, 여기 전자 영수증(세금계산서) 발급되나요? QR 찍어서 회사명 입력할게요.',
        literal: '사장님, 여기 전자 파피아오 끊을 수 있나요? 나 QR 스캔해서 명의 채울게요.',
        textbook: '请问可以开具电子发票吗？',
        streetTip: '출장비 정산에 필수인 发票(파피아오)! 영수증 하단 QR을 위챗으로 찍어 회사 정보(抬头, 타이토우)를 넣으면 끝입니다.',
        tokens: [
          { h: '电子发票', p: 'diànzǐ fāpiào', t: [4, 3, 1, 4], m: '전자 세금계산서(영수증)' },
          { h: '抬头', p: 'táitóu', t: [2, 2], m: '영수증 발급 명의(회사명)' }
        ]
      },
      {
        id: 'ps15',
        hanzi: '刚才付完款发现不太合适，现在能退吗？',
        pinyin: 'Gāngcái fù wán kuǎn fāxiàn bú tài héshì, xiànzài néng tuì ma?',
        koPron: '깡차이 푸 완 콴 파시엔 부 타이 허스, 시엔짜이 넝 투이 마',
        meaning: '방금 결제하고 보니 좀 안 맞는 것 같은데, 지금 바로 환불(취소)될까요?',
        literal: '방금 결제 마치고 별로 안 맞다는 걸 발견했어요, 지금 환불되나요?',
        textbook: '我刚刚付款，但现在想取消退货，可以吗？',
        streetTip: '결제 직후 단순 변심이나 사이즈 착오가 생겼을 때 매장 떠나기 전에 바로 요청하는 표현입니다.',
        tokens: [
          { h: '付完款', p: 'fù wán kuǎn', t: [4, 2, 3], m: '결제를 마치다' },
          { h: '不太合适', p: 'bú tài héshì', t: [2, 4, 2, 4], m: '별로 맞지 않다' }
        ]
      }
    ],
    dialogue: {
      title: '난뤄구샹(南锣鼓巷) 기념품 가게에서 흥정과 결제',
      setting: '기념품 가격을 묻고 끝자리를 깎은 뒤 모바일 결제하는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '老板，这个冰箱贴怎么卖？', pinyin: 'Lǎobǎn, zhège bīngxiāngtiē zěnme mài?', meaning: '사장님, 이 냉장고 자석 얼마예요?' },
        { speaker: 'local', role: '사장님', hanzi: '三十五一个，两个六十八。', pinyin: 'Sānshíwǔ yí gè, liǎng gè liùshíbā.', meaning: '하나에 35위안, 두 개에 68위안이에요.' },
        { speaker: 'me', role: '나', hanzi: '老板，抹个零，两个六十行不行？我就买了！', pinyin: 'Lǎobǎn, mǒ ge líng, liǎng gè liùshí xíng bu xíng? Wǒ jiù mǎi le!', meaning: '사장님, 끝자리 떼고 두 개 60위안 어때요? 바로 살게요!' },
        { speaker: 'local', role: '사장님', hanzi: '行吧，给你算六十！扫桌上那个码就行。', pinyin: 'Xíng ba, gěi nǐ suàn liùshí! Sǎo zhuōshàng nàge mǎ jiù xíng.', meaning: '좋아요, 60위안으로 해 드릴게요! 테이블 위 QR 찍으시면 돼요.' },
        { speaker: 'me', role: '나', hanzi: '付过去了，您看收到没有？', pinyin: 'Fù guòqù le, nín kàn shōudào méiyǒu?', meaning: '결제 보냈어요, 들어왔는지 확인해 보세요!' }
      ]
    }
  },
  {
    id: 'taxi-rental',
    number: 11,
    level: 'intermediate',
    levelLabel: '중급',
    title: '택시(디디) & 렌트카·주유',
    subtitle: '디디 탑승·하차, 렌트카 픽업·보험·흠집·주유·반납',
    category: '교통·공항',
    emoji: '🚗',
    frequency: '높음 · 이동·자유여행',
    difficulty: '중급',
    phrases: [
      {
        id: 'trc1',
        hanzi: '师傅，去国贸。',
        pinyin: 'Shīfu, qù Guómào.',
        koPron: '스푸, 취 궈마오',
        meaning: '기사님, 궈마오로 가 주세요.',
        literal: '사부님, 궈마오로 가요.',
        textbook: '司机先生，请送我去国贸。',
        streetTip: '택시 기사님을 부를 땐 무조건 "师傅(스푸)"!',
        tokens: [
          { h: '师傅', p: 'shīfu', t: [1, 0], m: '기사님' },
          { h: '去', p: 'qù', t: [4], m: '~로 가다' },
          { h: '国贸', p: 'Guómào', t: [2, 4], m: '궈마오' }
        ]
      },
      {
        id: 'trc2',
        hanzi: '手机尾号是1234。',
        ttsText: '手机尾号是幺二三四。',
        pinyin: 'Shǒujī wěihào shì yāo èr sān sì.',
        koPron: '쇼우지 웨이하오 스 야오 얼 싼 쓰',
        meaning: '휴대폰 뒷자리는 1234예요.',
        literal: '휴대폰 끝 번호는 1234입니다.',
        textbook: '我的电话号码最后四位是…',
        streetTip: '디디 택시 탑승 필수 확인! 숫자 1은 "yāo(야오)"로 읽어야 정확히 통합니다.',
        tokens: [
          { h: '手机尾号', p: 'shǒujī wěihào', t: [3, 1, 3, 4], m: '휴대폰 뒷자리 번호' }
        ]
      },
      {
        id: 'trc3',
        hanzi: '就在前面路口停一下。',
        pinyin: 'Jiù zài qiánmiàn lùkǒu tíng yíxià.',
        koPron: '쥬 짜이 치엔미엔 루코우 팅 이샤',
        meaning: '바로 앞 사거리에서 세워 주세요.',
        literal: '바로 앞 길목에서 잠깐 멈춰 주세요.',
        textbook: '请在这里停车。',
        streetTip: '"路边停就行(길가에 세우면 돼요)"도 함께 알아두면 좋습니다.',
        tokens: [
          { h: '前面路口', p: 'qiánmiàn lùkǒu', t: [2, 4, 4, 3], m: '앞 사거리' },
          { h: '停一下', p: 'tíng yíxià', t: [2, 2, 4], m: '잠깐 세우다' }
        ]
      },
      {
        id: 'trc4',
        hanzi: '现在堵车吗？走高架会不会快点儿？',
        pinyin: 'Xiànzài dǔchē ma? Zǒu gāojià huì bu huì kuài diǎnr?',
        koPron: '시엔짜이 두처 마? 조우 까오쟈 훼이 부 훼이 콰이 뎔',
        meaning: '지금 길 막히나요? 고가도로(고속화도로)로 가면 좀 빠를까요?',
        literal: '지금 차 막히나요? 고가도로로 가면 좀 빠를까요?',
        textbook: '请问路况拥堵吗？',
        streetTip: '고속도로 유료 구간을 탈 때 기사님이 "走高速吗？(고속도로 탈까요?)"라고 물으면 "走吧(타세요)" 하면 됩니다.',
        tokens: [
          { h: '堵车', p: 'dǔchē', t: [3, 1], m: '차가 막히다' },
          { h: '走高架', p: 'zǒu gāojià', t: [3, 1, 4], m: '고가도로로 가다' }
        ]
      },
      {
        id: 'trc5',
        hanzi: '您好，我提前预约了租车，来办取车手续。',
        pinyin: 'Nínhǎo, wǒ tíqián yùyuē le zūchē, lái bàn qǔchē shǒuxù.',
        koPron: '닌하오, 워 티치엔 위위에 러 주처, 라이 반 취처 쇼우쉬',
        meaning: '안녕하세요, 렌트카 미리 예약해서 차 픽업 수속하러 왔어요.',
        literal: '안녕하세요, 렌트카를 미리 예약해 차량 수령 절차를 밟으러 왔습니다.',
        textbook: '我预订了一辆车，现在来取车。',
        streetTip: '렌트카 빌리기는 租车(주처), 차량 픽업은 取车(취처), 반납은 还车(환처)! (중국 운전 시 임시운전면허 필요)',
        tokens: [
          { h: '租车', p: 'zūchē', t: [1, 1], m: '렌트카를 빌리다' },
          { h: '取车手续', p: 'qǔchē shǒuxù', t: [3, 1, 3, 4], m: '차량 픽업 수속' }
        ]
      },
      {
        id: 'trc6',
        hanzi: '我想买一份全险，含不计免赔的那种。',
        pinyin: 'Wǒ xiǎng mǎi yí fèn quánxiǎn, hán bú jì miǎnpéi de nà zhǒng.',
        koPron: '워 샹 마이 이 펀 췐시엔, 한 부 지 미엔페이 더 나 종',
        meaning: '완전자차 보험(면책금 없는 풀커버)으로 가입하고 싶어요.',
        literal: '전면 보험 하나 사고 싶어요, 면책금 계산 안 하는 종류로요.',
        textbook: '请帮我加上最全面的车险。',
        streetTip: '중국 렌트카에서 가장 중요한 용어: 全险(종합보험) + 不计免赔(자기부담금 면제)!',
        tokens: [
          { h: '全险', p: 'quánxiǎn', t: [2, 3], m: '종합보험(완전자차)' },
          { h: '不计免赔', p: 'bú jì miǎnpéi', t: [2, 4, 3, 2], m: '자기부담금(면책금) 면제' }
        ]
      },
      {
        id: 'trc7',
        hanzi: '取车前咱们一起检查一下车身上原有的划痕吧。',
        pinyin: 'Qǔchē qián zánmen yìqǐ jiǎnchá yíxià chēshēn shàng yuányǒu de huáhén ba.',
        koPron: '취처 치엔 잔먼 이치 젠차 이샤 처션 샹 위엔요우 더 화헌 바',
        meaning: '차 받기 전에 차체에 원래 있던 스크래치를 같이 확인해요.',
        literal: '차량 수령 전 우리 함께 차체 위 원래 있던 긁힘을 검사합시다.',
        textbook: '出发前请核对车辆外观损伤。',
        streetTip: '렌트카 픽업 시 스마트폰으로 차체 사방 동영상 찍고 划痕(스크래치)을 직원과 확인하면 반납 분쟁 0%!',
        tokens: [
          { h: '检查一下', p: 'jiǎnchá yíxià', t: [3, 2, 2, 4], m: '점검하다' },
          { h: '车身', p: 'chēshēn', t: [1, 1], m: '차체' },
          { h: '划痕', p: 'huáhén', t: [2, 2], m: '스크래치, 흠집' }
        ]
      },
      {
        id: 'trc8',
        hanzi: '师傅，92号汽油加满，开发票。',
        ttsText: '师傅，九十二号汽油加满，开发票。',
        pinyin: 'Shīfu, jiǔshí’èr hào qìyóu jiāmǎn, kāi fāpiào.',
        koPron: '스푸, 쥬스얼 하오 치요우 쟈만, 카이 파피아오',
        meaning: '직원분, 92번 휘발유 가득 넣어 주시고 영수증(세금계산서) 끊어 주세요.',
        literal: '사부님, 92호 가솔린 가득 채우고 영수증 발행해요.',
        textbook: '请帮我加满92号油。',
        streetTip: '중국 주유소는 대부분 92号(일반) 또는 95号(고급) 휘발유이며, 직원이 넣어 줍니다. 전기차 충전은 充电桩(충전소)!',
        tokens: [
          { h: '汽油', p: 'qìyóu', t: [4, 2], m: '휘발유' },
          { h: '加满', p: 'jiāmǎn', t: [1, 3], m: '가득 주유하다' },
          { h: '开发票', p: 'kāi fāpiào', t: [1, 1, 4], m: '영수증/인보이스 발행' }
        ]
      },
      {
        id: 'trc9',
        hanzi: '还车的时候需要满油还吗？支持异地还车吗？',
        pinyin: 'Huánchē de shíhou xūyào mǎnyóu huán ma? Zhīchí yìdì huánchē ma?',
        koPron: '환처 더 스호우 쉬야오 만요우 환 마? 즈츠 이띠 환처 마',
        meaning: '반납할 때 기름 가득 채워야 하나요? 다른 지점(타지역) 반납도 되나요?',
        literal: '차 돌려줄 때 기름 가득 반납해야 하나요? 다른 지역 반납 지원하나요?',
        textbook: '请问还车时油量有什么要求？',
        streetTip: '满油还车(풀탱크 반납), 异地还车(원웨이·타지점 반납)는 렌트카 계약 전 필수 확인 질문입니다.',
        tokens: [
          { h: '满油还', p: 'mǎnyóu huán', t: [3, 2, 2], m: '기름 가득 채워 반납' },
          { h: '异地还车', p: 'yìdì huánchē', t: [4, 4, 2, 1], m: '타지역/타지점 반납' }
        ]
      },
      {
        id: 'trc10',
        hanzi: '车已经加满油开回来了，麻烦验车退押金。',
        pinyin: 'Chē yǐjīng jiāmǎn yóu kāi huílái le, máfan yànchē tuì yājīn.',
        koPron: '처 이징 쟈만 요우 카이 훼이라이 러, 마판 옌처 투이 야진',
        meaning: '기름 가득 넣고 차 반납하러 왔어요, 차량 확인하고 보증금 환불 부탁드려요.',
        literal: '차 이미 기름 가득 넣어 운전해 돌아왔어요, 검차하고 보증금 돌려주세요.',
        textbook: '我来还车，请办理押金退还。',
        streetTip: '차량 반납 검수는 验车(옌처), 보증금은 押金(야진)! 과태료(违章) 확인 후 보증금이 자동 해제됩니다.',
        tokens: [
          { h: '验车', p: 'yànchē', t: [4, 1], m: '차량 상태를 검수하다' },
          { h: '退押金', p: 'tuì yājīn', t: [4, 1, 1], m: '보증금을 돌려주다' }
        ]
      },
      {
        id: 'trc11',
        hanzi: '师傅，麻烦帮我开一下后备箱，我有行李箱。',
        pinyin: 'Shīfu, máfan bāng wǒ kāi yíxià hòubèixiāng, wǒ yǒu xínglixiāng.',
        koPron: '스푸, 마판 방 워 카이 이샤 호우베이샹, 워 요우 싱리샹',
        meaning: '기사님, 트렁크 좀 열어 주세요, 캐리어가 있어요.',
        literal: '기사님, 나 도와 트렁크 잠깐 열어 줘요, 나 여행가방 있어요.',
        textbook: '司机师傅，请打开后备箱放一下行李。',
        streetTip: '택시 타기 전 운전석 창문 쪽에서 "开一下后备箱(트렁크 열어 주세요)"라고 하면 바로 열어 줍니다.',
        tokens: [
          { h: '后备箱', p: 'hòubèixiāng', t: [4, 4, 1], m: '자동차 트렁크' },
          { h: '行李箱', p: 'xínglixiāng', t: [2, 0, 1], m: '캐리어, 여행가방' }
        ]
      },
      {
        id: 'trc12',
        hanzi: '师傅，车里有点儿闷，能把空调调低一点儿或者开点儿窗吗？',
        pinyin: 'Shīfu, chēlǐ yǒudiǎnr mēn, néng bǎ kōngtiáo tiáodī yìdiǎnr huòzhě kāi diǎnr chuāng ma?',
        koPron: '스푸, 처 리 요우뎔 먼, 넝 바 콩탸오 탸오띠 이뎔 후어저 카이 뎔 촹 마',
        meaning: '기사님, 차 안이 좀 답답한데 에어컨 좀 낮춰 주시거나 창문 살짝 열어도 될까요?',
        literal: '기사님, 차 안 조금 답답해요, 에어컨 좀 낮게 조절하거나 창문 좀 열 수 있나요?',
        textbook: '请问可以把空调开冷一点或者开窗透气吗？',
        streetTip: '여름철 택시에서 에어컨을 약하게 틀어 놓는 경우가 많으니 정중하게 "调低一点儿(온도 좀 낮춰 주세요)"라고 요청하세요.',
        tokens: [
          { h: '有点儿闷', p: 'yǒudiǎnr mēn', t: [3, 3, 0, 1], m: '좀 답답하다(후덥지근하다)' },
          { h: '调低', p: 'tiáodī', t: [2, 1], m: '(온도를) 낮추다' }
        ]
      },
      {
        id: 'trc13',
        hanzi: '师傅，我就在地铁站B口旁边等您，穿白色外套。',
        pinyin: 'Shīfu, wǒ jiù zài dìtiězhàn B kǒu pángbiān děng nín, chuān báisè wàitào.',
        koPron: '스푸, 워 쥬 짜이 띠톄잔 B 코우 팡비엔 덩 닌, 촨 바이서 와이타오',
        meaning: '기사님, 저 지하철역 B번 출구 바로 옆에서 기다리고 있어요, 흰색 겉옷 입었어요.',
        literal: '기사님, 나 바로 지하철역 B출구 옆에서 기다려요, 흰색 외투 입었어요.',
        textbook: '我在地铁B出口等您，我穿着白色上衣。',
        streetTip: '디디(滴滴) 기사님에게 전화 왔을 때 출구 번호 + 옷 색깔만 말해 주면 10초 만에 만납니다!',
        tokens: [
          { h: '等您', p: 'děng nín', t: [3, 2], m: '당신을 기다리다' },
          { h: '白色外套', p: 'báisè wàitào', t: [2, 4, 4, 4], m: '흰색 겉옷(아우터)' }
        ]
      },
      {
        id: 'trc14',
        hanzi: '师傅，我刚才好像把雨伞落在您车上了，能帮我看看后座吗？',
        pinyin: 'Shīfu, wǒ gāngcái hǎoxiàng bǎ yǔsǎn là zài nín chēshàng le, néng bāng wǒ kànkan hòuzuò ma?',
        koPron: '스푸, 워 깡차이 하오샹 바 위산 라 짜이 닌 처샹 러, 넝 방 워 칸칸 호우쭤 마',
        meaning: '기사님, 방금 우산을 차에 두고 내린 것 같은데 뒷좌석 좀 봐주실 수 있을까요?',
        literal: '기사님, 나 방금 우산을 차 위에 빠뜨린 것 같아요, 뒷좌석 좀 봐줄 수 있나요?',
        textbook: '不好意思，我可能把雨伞忘在车上了，麻烦您帮忙找一下。',
        streetTip: '물건을 두고 내렸을 때 동사 落(là, 라 — 빠뜨리다)를 씁니다! 디디 앱에서 하차 후에도 기사님께 안심번호 통화가 가능합니다.',
        tokens: [
          { h: '雨伞', p: 'yǔsǎn', t: [3, 3], m: '우산' },
          { h: '后座', p: 'hòuzuò', t: [4, 4], m: '뒷좌석' }
        ]
      },
      {
        id: 'trc15',
        hanzi: '不好意思，麻烦等我两分钟，我朋友马上就下来了。',
        pinyin: 'Bù hǎoyìsi, máfan děng wǒ liǎng fēnzhōng, wǒ péngyou mǎshàng jiù xiàlái le.',
        koPron: '부 하오이스, 마판 덩 워 량 펀종, 워 펑요우 마샹 쥬 샤라이 러',
        meaning: '죄송한데 2분만 기다려 주세요, 제 친구가 지금 바로 내려오고 있어요.',
        literal: '미안해요, 나 2분만 기다려 줘요, 내 친구 금방 내려와요.',
        textbook: '请稍等两分钟，我朋友很快过来。',
        streetTip: '디디 호출 후 도착했는데 일행이 잠깐 늦을 때 미리 정중히 양해를 구하는 표현입니다.',
        tokens: [
          { h: '两分钟', p: 'liǎng fēnzhōng', t: [3, 1, 1], m: '2분' },
          { h: '马上', p: 'mǎshàng', t: [3, 4], m: '금방, 곧바로' },
          { h: '下来', p: 'xiàlái', t: [4, 2], m: '내려오다' }
        ]
      }
    ],
    dialogue: {
      title: '공항 렌트카 지점에서 차량 픽업하기',
      setting: '예약한 렌트카를 인수하며 완전자차 보험과 차체 흠집을 확인하는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '您好，我预约了租车，来办取车手续。', pinyin: 'Nínhǎo, wǒ yùyuē le zūchē, lái bàn qǔchē shǒuxù.', meaning: '안녕하세요, 렌트카 예약해서 픽업 수속하러 왔어요.' },
        { speaker: 'local', role: '직원', hanzi: '好的，需要加一份全险吗？包含不计免赔。', pinyin: 'Hǎo de, xūyào jiā yí fèn quánxiǎn ma? Bāohán bú jì miǎnpéi.', meaning: '네, 완전자차 보험 추가하실래요? 자기부담금 면제 포함입니다.' },
        { speaker: 'me', role: '나', hanzi: '要的，加一份。另外取车前咱们一起检查一下原有划痕吧。', pinyin: 'Yào de, jiā yí fèn. Lìngwài qǔchē qián zánmen yìqǐ jiǎnchá yíxià yuányǒu huáhén ba.', meaning: '네, 추가해 주세요. 그리고 출발 전에 원래 있던 흠집 같이 확인해요.' },
        { speaker: 'local', role: '직원', hanzi: '没问题，车加92号油，还车时满油还就行，祝您一路平安！', pinyin: 'Méi wèntí, chē jiā jiǔshí’èr hào yóu, huánchē shí mǎnyóu huán jiù xíng, zhù nín yílù píng’ān!', meaning: '문제없어요, 92번 휘발유 넣으시고 반납 시 가득 채워 오시면 돼요. 안전 운전하세요!' }
      ]
    }
  },
  {
    id: 'hotel-stay',
    number: 12,
    level: 'intermediate',
    levelLabel: '중급',
    title: '숙소 & 호텔 체크인·요청',
    subtitle: '체크인, 짐 보관, 시설 고장, 조식, 레이트 체크아웃',
    category: '여행·여가',
    emoji: '🏨',
    frequency: '중상 · 여행 필수',
    difficulty: '중급',
    phrases: [
      {
        id: 'ht1',
        hanzi: '您好，我订了房间，办理入住。',
        pinyin: 'Nínhǎo, wǒ dìng le fángjiān, bànlǐ rùzhù.',
        koPron: '닌하오, 워 딩 러 팡젠, 반리 루주',
        meaning: '안녕하세요, 방 예약했는데 체크인하려고요.',
        literal: '안녕하세요, 방을 예약했고 입주를 처리합니다.',
        textbook: '我想登记入住。',
        streetTip: '체크인은 办理入住, 체크아웃은 退房!',
        tokens: [
          { h: '订了房间', p: 'dìng le fángjiān', t: [4, 0, 2, 1], m: '방을 예약했다' },
          { h: '办理入住', p: 'bànlǐ rùzhù', t: [4, 3, 4, 4], m: '체크인하다' }
        ]
      },
      {
        id: 'ht2',
        hanzi: '可以先寄存一下行李吗？',
        pinyin: 'Kěyǐ xiān jìcún yíxià xíngli ma?',
        koPron: '커이 셴 지춘 이샤 싱리 마',
        meaning: '짐 좀 먼저 맡길 수 있을까요?',
        literal: '먼저 짐을 잠깐 보관할 수 있나요?',
        textbook: '请问这里有行李寄存处吗？',
        streetTip: '체크인 전·체크아웃 후 가볍게 관광할 때 매일 쓰게 됩니다.',
        tokens: [
          { h: '寄存', p: 'jìcún', t: [4, 2], m: '보관하다' },
          { h: '行李', p: 'xíngli', t: [2, 0], m: '짐, 수하물' }
        ]
      },
      {
        id: 'ht3',
        hanzi: '房间空调好像坏了，能来看一下吗？',
        pinyin: 'Fángjiān kōngtiáo hǎoxiàng huài le, néng lái kàn yíxià ma?',
        koPron: '팡젠 콩티아오 하오샹 화이 러, 넝 라이 칸 이샤 마',
        meaning: '방 에어컨이 고장 난 것 같은데, 와서 좀 봐주실 수 있나요?',
        literal: '방 에어컨이 망가진 것 같아요, 와서 잠깐 볼 수 있나요?',
        textbook: '房间的空调不能正常工作。',
        streetTip: '空调 자리에 热水(온수), 电视(TV), 淋浴(샤워기)를 넣어 바로 활용하세요.',
        tokens: [
          { h: '空调', p: 'kōngtiáo', t: [1, 2], m: '에어컨' },
          { h: '好像坏了', p: 'hǎoxiàng huài le', t: [3, 4, 4, 0], m: '고장 난 것 같다' }
        ]
      },
      {
        id: 'ht4',
        hanzi: '能多给两瓶矿泉水吗？',
        pinyin: 'Néng duō gěi liǎng píng kuàngquánshuǐ ma?',
        koPron: '넝 뚜어 게이 량 핑 쾅췐쉐이 마',
        meaning: '생수 두 병만 더 주실 수 있나요?',
        literal: '생수 두 병 더 줄 수 있나요?',
        textbook: '请再给我拿两瓶水。',
        streetTip: '수건은 毛巾, 슬리퍼는 拖鞋, 치약·칫솔은 牙膏牙刷!',
        tokens: [
          { h: '能多给', p: 'néng duō gěi', t: [2, 1, 3], m: '더 줄 수 있다' },
          { h: '矿泉水', p: 'kuàngquánshuǐ', t: [4, 2, 3], m: '생수' }
        ]
      },
      {
        id: 'ht5',
        hanzi: '明天最晚几点退房？',
        pinyin: 'Míngtiān zuìwǎn jǐ diǎn tuìfáng?',
        koPron: '밍티엔 줴이완 지 뎬 투이팡',
        meaning: '내일 가장 늦게 몇 시까지 체크아웃인가요?',
        literal: '내일 제일 늦게 몇 시에 방을 비우나요?',
        textbook: '退房时间是几点？',
        streetTip: '중국 호텔은 기본 12시~2시 퇴실이 많아 여유롭습니다.',
        tokens: [
          { h: '最晚', p: 'zuìwǎn', t: [4, 3], m: '가장 늦게' },
          { h: '退房', p: 'tuìfáng', t: [4, 2], m: '체크아웃하다' }
        ]
      },
      {
        id: 'ht6',
        hanzi: '房卡消磁了，麻烦重新刷一下。',
        pinyin: 'Fángkǎ xiāocí le, máfan chóngxīn shuā yíxià.',
        koPron: '팡카 샤오츠 러, 마판 총신 슈아 이샤',
        meaning: '카드키 인식이 안 돼요, 다시 좀 등록해 주세요.',
        literal: '방 카드 자성이 풀렸어요, 다시 한 번 등록해 주세요.',
        textbook: '我的房卡打不开门了。',
        streetTip: '"消磁了(샤오츠 러)" 한 마디면 직원과 1초 만에 의사소통 끝!',
        tokens: [
          { h: '房卡', p: 'fángkǎ', t: [2, 3], m: '객실 카드키' },
          { h: '消磁了', p: 'xiāocí le', t: [1, 2, 0], m: '자성이 풀렸다(인식 불가)' }
        ]
      },
      {
        id: 'ht7',
        hanzi: '请问，我们订的房间包含早餐吗？在几楼吃？',
        pinyin: 'Qǐngwèn, wǒmen dìng de fángjiān bāohán zǎocān ma? Zài jǐ lóu chī?',
        koPron: '칭원, 워먼 딩 더 팡젠 바오한 자오찬 마? 짜이 지 로우 츠',
        meaning: '저희가 예약한 방에 조식이 포함인가요? 몇 층에서 먹어요?',
        literal: '우리 예약한 방 아침식사 포함인가요? 몇 층에서 먹나요?',
        textbook: '请问房费含早餐吗？',
        streetTip: '조식은 早餐(자오찬), 뷔페는 自助餐(쯔주차안)!',
        tokens: [
          { h: '包含', p: 'bāohán', t: [1, 2], m: '포함하다' },
          { h: '早餐', p: 'zǎocān', t: [3, 1], m: '조식(아침 식사)' }
        ]
      },
      {
        id: 'ht8',
        hanzi: '麻烦帮我安排一间安静一点儿、无烟的房间。',
        pinyin: 'Máfan bāng wǒ ānpái yì jiān ānjìng yìdiǎnr, wúyān de fángjiān.',
        koPron: '마판 방 워 안파이 이 젠 안징 이뎔, 우옌 더 팡젠',
        meaning: '조금 조용한 금연 객실로 배정해 주실 수 있을까요?',
        literal: '조용하고 담배 없는 방 한 칸 배정 좀 도와주세요.',
        textbook: '请给我一间无烟安静的客房。',
        streetTip: '중국 호텔 체크인 시 "无烟房(금연방)"과 "不要靠马路(도로변 말고)"를 꼭 요청하면 숙면에 최고!',
        tokens: [
          { h: '安静', p: 'ānjìng', t: [1, 4], m: '조용하다' },
          { h: '无烟', p: 'wúyān', t: [2, 1], m: '금연' }
        ]
      },
      {
        id: 'ht9',
        hanzi: '不好意思，我把房卡忘在屋里了，能帮我开下门吗？',
        pinyin: 'Bù hǎoyìsi, wǒ bǎ fángkǎ wàng zài wūlǐ le, néng bāng wǒ kāi xià mén ma?',
        koPron: '부 하오이스, 워 바 팡카 왕 짜이 우리 러, 넝 방 워 카이 샤 먼 마',
        meaning: '죄송한데 카드키를 방 안에 두고 나왔어요, 문 좀 열어 주실 수 있나요?',
        literal: '방 카드를 방 안에 잊어버렸어요, 문 잠깐 열어줄 수 있나요?',
        textbook: '我的钥匙锁在房间里了。',
        streetTip: '북경 구어에서는 방 안을 "屋里(우리)"라고 정말 많이 부릅니다.',
        tokens: [
          { h: '忘在屋里', p: 'wàng zài wūlǐ', t: [4, 4, 1, 3], m: '방 안에 두고 나오다' },
          { h: '开下门', p: 'kāi xià mén', t: [1, 4, 2], m: '문 좀 열어 주다' }
        ]
      },
      {
        id: 'ht10',
        hanzi: '明天能延迟退房到下午两点吗？',
        pinyin: 'Míngtiān néng yánchí tuìfáng dào xiàwǔ liǎng diǎn ma?',
        koPron: '밍티엔 넝 옌츠 투이팡 따오 샤우 량 뎬 마',
        meaning: '내일 오후 2시까지 레이트 체크아웃 가능할까요?',
        literal: '내일 오후 2시까지 퇴실을 늦출 수 있나요?',
        textbook: '请问可以申请延迟退房吗？',
        streetTip: '중국 호텔은 빈방 여유가 있으면 오후 2시까지 무료로 延迟退房(레이트 체크아웃)을 잘 해 줍니다.',
        tokens: [
          { h: '延迟退房', p: 'yánchí tuìfáng', t: [2, 2, 4, 2], m: '레이트 체크아웃' },
          { h: '下午两点', p: 'xiàwǔ liǎng diǎn', t: [4, 3, 3, 3], m: '오후 2시' }
        ]
      },
      {
        id: 'ht11',
        hanzi: '你好，我想把预订改晚一天，或者续住一晚可以吗？',
        pinyin: 'Nǐhǎo, wǒ xiǎng bǎ yùdìng gǎiwǎn yì tiān, huòzhě xùzhù yì wǎn kěyǐ ma?',
        koPron: '니하오, 워 샹 바 위띵 까이완 이 티엔, 후어저 쉬주 이 완 커이 마',
        meaning: '안녕하세요, 예약을 하루 미루거나 1박 연장하고 싶은데 가능할까요?',
        literal: '안녕, 나 예약을 하루 늦게 바꾸거나 하루 이어서 묵고 싶어요, 될까요?',
        textbook: '请问我可以更改入住日期或者办理续住吗？',
        streetTip: '연박 연장은 "续住(쉬주)"! 일정이 바뀌었을 때 프런트에서 가장 먼저 쓰는 핵심 단어입니다.',
        tokens: [
          { h: '预订', p: 'yùdìng', t: [4, 4], m: '예약' },
          { h: '续住', p: 'xùzhù', t: [4, 4], m: '연박(투숙 연장)하다' },
          { h: '一晚', p: 'yì wǎn', t: [4, 3], m: '하룻밤(1박)' }
        ]
      },
      {
        id: 'ht12',
        hanzi: '你好，房间隔音有点儿差，能帮我换一间高楼层的吗？',
        pinyin: 'Nǐhǎo, fángjiān géyīn yǒudiǎnr chà, néng bāng wǒ huàn yì jiān gāolóucéng de ma?',
        koPron: '니하오, 팡젠 꺼인 요우뎔 차, 넝 방 워 환 이 젠 까오로우청 더 마',
        meaning: '안녕하세요, 방 방음이 좀 약한데 높은 층 방으로 바꿔 주실 수 있나요?',
        literal: '안녕, 방 방음이 좀 나빠요, 높은 층 한 칸으로 바꿔 줄 수 있나요?',
        textbook: '房间太吵了，请问可以帮我更换到高楼层的房间吗？',
        streetTip: '중국 호텔에서 방 교체를 요청할 땐 "换一间(환 이 젠)", 높은 층은 "高楼层(까오로우청)"이라고 합니다.',
        tokens: [
          { h: '隔音', p: 'géyīn', t: [2, 1], m: '방음' },
          { h: '换一间', p: 'huàn yì jiān', t: [4, 4, 1], m: '다른 방으로 바꾸다' },
          { h: '高楼层', p: 'gāolóucéng', t: [1, 2, 2], m: '고층' }
        ]
      },
      {
        id: 'ht13',
        hanzi: '麻烦帮我打扫一下房间，顺便换一下毛巾和牙刷。',
        pinyin: 'Máfan bāng wǒ dǎsǎo yíxià fángjiān, shùnbiàn huàn yíxià máojīn hé yáshuā.',
        koPron: '마판 방 워 다사오 이샤 팡젠, 슌비엔 환 이샤 마오진 허 야슈아',
        meaning: '객실 청소 좀 부탁드리고, 수건이랑 칫솔도 새 걸로 바꿔 주세요.',
        literal: '번거롭지만 방 청소 좀 해주고, 겸사겸사 수건과 칫솔 바꿔 주세요.',
        textbook: '请帮我整理房间并更换洗漱用品。',
        streetTip: '청소는 打扫房间(다사오 팡젠), 수건은 毛巾(마오진), 치약·칫솔은 牙膏牙刷(야까오 야슈아)!',
        tokens: [
          { h: '打扫', p: 'dǎsǎo', t: [3, 3], m: '청소하다' },
          { h: '毛巾', p: 'máojīn', t: [2, 1], m: '수건' },
          { h: '牙刷', p: 'yáshuā', t: [2, 1], m: '칫솔' }
        ]
      },
      {
        id: 'ht14',
        hanzi: '你好，麻烦帮我叫机器人把外卖送到806房间。',
        pinyin: 'Nǐhǎo, máfan bāng wǒ jiào jīqìrén bǎ wàimài sòng dào bālíngliù fángjiān.',
        koPron: '니하오, 마판 방 워 쟈오 지치런 바 와이마이 송 따오 바링류 팡젠',
        meaning: '안녕하세요, 배달 로봇으로 806호까지 배달 음식 좀 올려 보내 주세요.',
        literal: '안녕, 로봇 불러서 배달 음식 806호로 보내 주세요.',
        textbook: '你好，请安排送物机器人把我的外卖送到806房。',
        streetTip: '중국 호텔은 배달 기사 출입이 제한되는 대신 로비에 배달 로봇(机器人)이 있어 프런트에 전화하면 문 앞까지 갖다 줍니다!',
        tokens: [
          { h: '机器人', p: 'jīqìrén', t: [1, 4, 2], m: '로봇' },
          { h: '送到', p: 'sòng dào', t: [4, 4], m: '~까지 보내다' }
        ]
      },
      {
        id: 'ht15',
        hanzi: '请问，酒店有自助洗衣房吗？在几楼？',
        pinyin: 'Qǐngwèn, jiǔdiàn yǒu zìzhù xǐyīfáng ma? Zài jǐ lóu?',
        koPron: '칭원, 쥬뎬 요우 쯔주 시이팡 마? 짜이 지 로우',
        meaning: '실례지만 호텔에 셀프 세탁실 있나요? 몇 층에 있어요?',
        literal: '여쭤볼게요, 호텔에 셀프 빨래방 있나요? 몇 층에 있나요?',
        textbook: '请问酒店提供自助洗衣和烘干服务吗？',
        streetTip: '중국 중급 비즈니스 호텔(全季·亚朵·桔子 등) 대부분이 무료 自助洗衣房(세탁기+건조기)을 갖추고 있어 장기 여행에 최고입니다.',
        tokens: [
          { h: '自助洗衣房', p: 'zìzhù xǐyīfáng', t: [4, 4, 3, 1, 2], m: '셀프 세탁실' },
          { h: '几楼', p: 'jǐ lóu', t: [3, 2], m: '몇 층' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 호텔 프런트에서 체크인하기',
      setting: '오전에 도착해 금연방 배정, 조식, 퇴실 시간을 확인하는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '您好，我订了房间，办理入住。麻烦安排一间安静的无烟房。', pinyin: 'Nínhǎo, wǒ dìng le fángjiān, bànlǐ rùzhù. Máfan ānpái yì jiān ānjìng de wúyānfáng.', meaning: '안녕하세요, 방 예약해서 체크인하려고요. 조용한 금연방으로 부탁드려요.' },
        { speaker: 'local', role: '직원', hanzi: '好的，请出示一下护照。给您安排了高楼层无烟房。', pinyin: 'Hǎo de, qǐng chūshì yíxià hùzhào. Gěi nín ānpái le gāolóucéng wúyānfáng.', meaning: '네, 여권 좀 보여 주세요. 고층 금연방으로 배정해 드렸습니다.' },
        { speaker: 'me', role: '나', hanzi: '太好了！请问包含早餐吗？明天最晚几点退房？', pinyin: 'Tài hǎo le! Qǐngwèn bāohán zǎocān ma? Míngtiān zuìwǎn jǐ diǎn tuìfáng?', meaning: '좋아요! 조식 포함인가요? 내일 가장 늦게 몇 시 체크아웃인가요?' },
        { speaker: 'local', role: '직원', hanzi: '含双早，在二楼餐厅；下午两点前退房就行。', pinyin: 'Hán shuāngzǎo, zài èr lóu cāntīng; xiàwǔ liǎng diǎn qián tuìfáng jiù xíng.', meaning: '2인 조식 포함이고 2층 식당이에요. 오후 2시 전까지 체크아웃하시면 됩니다.' }
      ]
    }
  },
  {
    id: 'school-campus',
    number: 13,
    level: 'intermediate',
    levelLabel: '중급',
    title: '학교 & 캠퍼스·수업 생활',
    subtitle: '강의실, 교수님 질문, 과제·조별발표, 도서관, 학식',
    category: '학교·직장',
    emoji: '🎓',
    frequency: '유학·어학연수 필수',
    difficulty: '중급',
    phrases: [
      {
        id: 'sc1',
        hanzi: '同学，请问第三教学楼往哪边走？',
        pinyin: 'Tóngxué, qǐngwèn dì sān jiàoxuélóu wǎng nǎbiān zǒu?',
        koPron: '통쉐, 칭원 띠 싼 쟈오쉐로우 왕 나비엔 조우',
        meaning: '저기요(학우님), 제3강의동이 어느 쪽에 있나요?',
        literal: '동학, 제3교학동 어느 쪽으로 가나요?',
        textbook: '请问第三号教学楼在哪里？',
        streetTip: '중국 대학교 캠퍼스에서는 모르는 학생을 부를 때 무조건 "同学(통쉐)!"라고 부릅니다.',
        tokens: [
          { h: '同学', p: 'tóngxué', t: [2, 2], m: '학우, 학생(호칭)' },
          { h: '教学楼', p: 'jiàoxuélóu', t: [4, 2, 2], m: '강의동' }
        ]
      },
      {
        id: 'sc2',
        hanzi: '老师，刚才这个语法点我没太听明白，能再讲一遍吗？',
        pinyin: 'Lǎoshī, gāngcái zhège yǔfǎdiǎn wǒ méi tài tīng míngbai, néng zài jiǎng yí biàn ma?',
        koPron: '라오스, 깡차이 저거 위파뎬 워 메이 타이 팅 밍바이, 넝 짜이 쟝 이 비엔 마',
        meaning: '선생님, 방금 이 문법 포인트가 잘 이해가 안 돼서 한 번만 더 설명해 주실 수 있나요?',
        literal: '선생님, 방금 이 문법점 잘 못 알아들었어요, 다시 한 번 강의해 주실래요?',
        textbook: '老师，我不懂这个问题，请重复。',
        streetTip: '수업 중 교수님이나 어학당 선생님께 질문할 때 가장 예의 바르고 정확한 표현입니다.',
        tokens: [
          { h: '语法点', p: 'yǔfǎdiǎn', t: [3, 3, 3], m: '문법 포인트' },
          { h: '听明白', p: 'tīng míngbai', t: [1, 2, 0], m: '듣고 이해하다' },
          { h: '再讲一遍', p: 'zài jiǎng yí biàn', t: [4, 3, 2, 4], m: '한 번 더 설명하다' }
        ]
      },
      {
        id: 'sc3',
        hanzi: '请问，这门课的作业截止日期是什么时候？',
        pinyin: 'Qǐngwèn, zhè mén kè de zuòyè jiézhǐ rìqī shì shénme shíhou?',
        koPron: '칭원, 저 먼 커 더 쭤예 졔즈 르치 스 션머 스호우',
        meaning: '이 수업 과제 마감일이 언제인가요?',
        literal: '이 과목 숙제 마감 날짜가 언제인가요?',
        textbook: '请问什么时候交作业？',
        streetTip: '대학생 구어에서는 마감일을 줄여서 "DDL(데드라인)"이라고도 아주 많이 말해요!',
        tokens: [
          { h: '这门课', p: 'zhè mén kè', t: [4, 2, 4], m: '이 과목/수업' },
          { h: '作业', p: 'zuòyè', t: [4, 4], m: '과제, 숙제' },
          { h: '截止日期', p: 'jiézhǐ rìqī', t: [2, 3, 4, 1], m: '마감일' }
        ]
      },
      {
        id: 'sc4',
        hanzi: '同学，你旁边的座位有人吗？我可以坐这儿吗？',
        pinyin: 'Tóngxué, nǐ pángbiān de zuòwèi yǒu rén ma? Wǒ kěyǐ zuò zhèr ma?',
        koPron: '통쉐, 니 팡비엔 더 쭤웨이 요우 런 마? 워 커이 쭤 절 마',
        meaning: '옆자리 사람 있나요? 여기 앉아도 될까요?',
        literal: '네 옆 좌석 사람 있나요? 나 여기 앉아도 되나요?',
        textbook: '请问这个位子空着吗？',
        streetTip: '도서관이나 강의실, 카페에서 빈자리를 물을 때 매일 쓰는 표현입니다.',
        tokens: [
          { h: '旁边', p: 'pángbiān', t: [2, 1], m: '옆' },
          { h: '有人吗', p: 'yǒu rén ma', t: [3, 2, 0], m: '사람 있나요?' }
        ]
      },
      {
        id: 'sc5',
        hanzi: '咱们小组作业怎么分工？我来负责做PPT吧。',
        pinyin: 'Zánmen xiǎozǔ zuòyè zěnme fēngōng? Wǒ lái fùzé zuò PPT ba.',
        koPron: '잔먼 샤오주 쭤예 전머 펀공? 워 라이 푸저 쭤 PPT 바',
        meaning: '우리 조별 과제 역할 분담 어떻게 할까요? 제가 PPT 제작 맡을게요.',
        literal: '우리 소그룹 숙제 어떻게 분업할까? 내가 PPT 담당할게.',
        textbook: '我们小组怎么分配任务？',
        streetTip: '조별 과제는 小组作业(샤오주 쭤예), 자료 조사는 查资料(차 즈리아오), 발표는 演讲(옌쟝) 또는 上台展示!',
        tokens: [
          { h: '小组作业', p: 'xiǎozǔ zuòyè', t: [3, 3, 4, 4], m: '조별 과제' },
          { h: '分工', p: 'fēngōng', t: [1, 1], m: '역할 분담(분업)' },
          { h: '负责', p: 'fùzé', t: [4, 2], m: '담당하다, 책임지다' }
        ]
      },
      {
        id: 'sc6',
        hanzi: '下课一起去食堂吃午饭吧，二楼的麻辣香锅超好吃！',
        pinyin: 'Xiàkè yìqǐ qù shítáng chī wǔfàn ba, èr lóu de málà xiāngguō chāo hǎochī!',
        koPron: '샤커 이치 취 스탕 츠 우판 바, 얼 로우 더 마라 샹궈 차오 하오츠',
        meaning: '수업 끝나고 같이 학식 먹으러 가자, 2층 마라샹궈 진짜 맛있어!',
        literal: '하교 후 함께 식당 가서 점심 먹자, 2층 마라샹궈 초맛있어!',
        textbook: '下课以后我们去学生餐厅吃饭吧。',
        streetTip: '중국 대학 학식은 食堂(스탕)이라 부르며 엄청 맛있고 저렴합니다. 饭卡(학생증 카드)나 위챗페이로 결제!',
        tokens: [
          { h: '下课', p: 'xiàkè', t: [4, 4], m: '수업이 끝나다' },
          { h: '食堂', p: 'shítáng', t: [2, 2], m: '학생 식당(학식)' },
          { h: '超好吃', p: 'chāo hǎochī', t: [1, 3, 1], m: '완전 맛있다' }
        ]
      },
      {
        id: 'sc7',
        hanzi: '请问，借书证怎么办理？这本书能借多久？',
        pinyin: 'Qǐngwèn, jièshūzhèng zěnme bànlǐ? Zhè běn shū néng jiè duōjiǔ?',
        koPron: '칭원, 졔슈정 전머 반리? 저 번 슈 넝 졔 뚜어쥬',
        meaning: '도서 대출증은 어떻게 발급받나요? 이 책은 얼마나 빌릴 수 있어요?',
        literal: '책 빌리는 증 어떻게 처리하나요? 이 책 얼마나 오래 빌릴 수 있나요?',
        textbook: '请问在图书馆怎么借阅图书？',
        streetTip: '요즘은 학생증(校园卡, 샤오위엔카) 하나로 도서관 출입·대출·학식 결제를 다 합니다. 연장은 续借(쉬졔)!',
        tokens: [
          { h: '借书证', p: 'jièshūzhèng', t: [4, 1, 4], m: '도서 대출증' },
          { h: '能借多久', p: 'néng jiè duōjiǔ', t: [2, 4, 1, 3], m: '얼마나 빌릴 수 있나요' }
        ]
      },
      {
        id: 'sc8',
        hanzi: '下周就要期末考试了，最近每天都在图书馆熬夜复习。',
        pinyin: 'Xiàzhōu jiù yào qīmò kǎoshì le, zuìjìn měitiān dōu zài túshūguǎn áoyè fùxí.',
        koPron: '샤조우 쥬 야오 치모 카오스 러, 줴이진 메이티엔 또우 짜이 투슈관 아오예 푸시',
        meaning: '다음 주가 기말고사라 요즘 매일 도서관에서 밤새워 복습하고 있어.',
        literal: '다음 주 바로 기말시험이라 최근 매일 도서관에서 밤새 복습해요.',
        textbook: '下星期有期末考试，我在努力准备。',
        streetTip: '중간고사는 期中考试, 기말고사는 期末考试, 벼락치기/밤샘은 熬夜(아오예) 또는 突击复习!',
        tokens: [
          { h: '期末考试', p: 'qīmò kǎoshì', t: [1, 4, 3, 4], m: '기말고사' },
          { h: '熬夜', p: 'áoyè', t: [2, 4], m: '밤을 새우다' },
          { h: '复习', p: 'fùxí', t: [4, 2], m: '복습하다' }
        ]
      },
      {
        id: 'sc9',
        hanzi: '老师，我今天身体不太舒服，想请一天病假。',
        pinyin: 'Lǎoshī, wǒ jīntiān shēntǐ bú tài shūfu, xiǎng qǐng yì tiān bìngjià.',
        koPron: '라오스, 워 진티엔 션티 부 타이 슈푸, 샹 칭 이 티엔 빙쟈',
        meaning: '선생님, 오늘 몸이 좀 안 좋아서 하루 병가(결석) 좀 내고 싶습니다.',
        literal: '선생님, 오늘 몸이 별로 안 편해요, 하루 병가 청하고 싶어요.',
        textbook: '老师，我生病了，今天不能来上课。',
        streetTip: '결석/휴가 신청은 请假(칭쟈)! 병가는 病假, 개인 사유는 事假(스쟈).',
        tokens: [
          { h: '不太舒服', p: 'bú tài shūfu', t: [2, 4, 1, 0], m: '몸이 좀 안 좋다' },
          { h: '请病假', p: 'qǐng bìngjià', t: [3, 4, 4], m: '병가를 신청하다' }
        ]
      },
      {
        id: 'sc10',
        hanzi: '你有这门课的笔记吗？能借我拍一下吗？',
        pinyin: 'Nǐ yǒu zhè mén kè de bǐjì ma? Néng jiè wǒ pāi yíxià ma?',
        koPron: '니 요우 저 먼 커 더 비지 마? 넝 졔 워 파이 이샤 마',
        meaning: '이 수업 필기한 거 있어? 잠깐 사진 좀 찍어도 될까?',
        literal: '너 이 수업 노트 있니? 나한테 빌려 잠깐 찍을 수 있니?',
        textbook: '请问可以看一下你的课堂笔记吗？',
        streetTip: '수업 필기는 笔记(비지), 강의 슬라이드는 课件(커젠)! 시험 전 친구에게 꼭 묻게 되는 표현입니다.',
        tokens: [
          { h: '笔记', p: 'bǐjì', t: [3, 4], m: '필기, 노트' },
          { h: '拍一下', p: 'pāi yíxià', t: [1, 2, 4], m: '사진 잠깐 찍다' }
        ]
      },
      {
        id: 'sc11',
        hanzi: '老师，这门课期末怎么考核？平时成绩占多少？',
        pinyin: 'Lǎoshī, zhè mén kè qīmò zěnme kǎohé? Píngshí chéngjì zhàn duōshao?',
        koPron: '라오스, 저 먼 커 치모 전머 카오허? 핑스 청지 잔 뚜어샤오',
        meaning: '선생님, 이 수업 기말 평가는 어떻게 보나요? 평소 점수가 몇 퍼센트 들어가나요?',
        literal: '선생님, 이 과목 기말 어떻게 평가하나요? 평소 성적 얼마나 차지하나요?',
        textbook: '请问这门课程的成绩评定标准是什么？',
        streetTip: '개강 첫 주에 꼭 확인해야 하는 시험 방식(考核)과 출석·과제 비중(平时成绩) 질문입니다.',
        tokens: [
          { h: '考核', p: 'kǎohé', t: [3, 2], m: '평가하다, 시험 보다' },
          { h: '平时成绩', p: 'píngshí chéngjì', t: [2, 2, 2, 4], m: '평소 성적(출석·과제)' }
        ]
      },
      {
        id: 'sc12',
        hanzi: '同学，请问这间教室现在有人上课吗？能自习吗？',
        pinyin: 'Tóngxué, qǐngwèn zhè jiān jiàoshì xiànzài yǒu rén shàngkè ma? Néng zìxí ma?',
        koPron: '통쉐, 칭원 저 젠 쟈오스 시엔짜이 요우 런 샹커 마? 넝 쯔시 마',
        meaning: '저기요, 이 강의실 지금 수업 있나요? 자습해도 될까요?',
        literal: '학우님, 이 교실 지금 수업하는 사람 있나요? 자습할 수 있나요?',
        textbook: '请问这是一间空教室吗？我可以在里面自习吗？',
        streetTip: '도서관 자리가 꽉 찼을 때 빈 강의실(空教室)에서 자습(自习)할 때 자주 쓰는 표현입니다.',
        tokens: [
          { h: '教室', p: 'jiàoshì', t: [4, 4], m: '강의실, 교실' },
          { h: '自习', p: 'zìxí', t: [4, 2], m: '자습하다' }
        ]
      },
      {
        id: 'sc13',
        hanzi: '老师，我下周有个活动，想调一下发表顺序可以吗？',
        pinyin: 'Lǎoshī, wǒ xiàzhōu yǒu ge huódòng, xiǎng tiáo yíxià fābiǎo shùnxù kěyǐ ma?',
        koPron: '라오스, 워 샤조우 요우 거 후어똥, 샹 탸오 이샤 파뱌오 슌쉬 커이 마',
        meaning: '선생님, 제가 다음 주에 일정이 있어서 발표 순서 좀 조정할 수 있을까요?',
        literal: '선생님, 나 다음 주 행사가 있어요, 발표 순서 잠깐 조절하고 싶은데 될까요?',
        textbook: '老师，我可以申请调整一下下周的展示顺序吗？',
        streetTip: '발표는 发表(파뱌오) 또는 展示(잔스, 프레젠테이션), 순서 조정은 调一下顺序라고 합니다.',
        tokens: [
          { h: '活动', p: 'huódòng', t: [2, 4], m: '행사, 활동' },
          { h: '发表顺序', p: 'fābiǎo shùnxù', t: [1, 3, 4, 4], m: '발표 순서' }
        ]
      },
      {
        id: 'sc14',
        hanzi: '不好意思，校园卡余额不足了，在哪儿充值？',
        pinyin: 'Bù hǎoyìsi, xiàoyuánkǎ yú’é bùzú le, zài nǎr chōngzhí?',
        koPron: '부 하오이스, 샤오위엔카 위에 부주 러, 짜이 날 총즈',
        meaning: '실례지만 학생증(캠퍼스 카드) 잔액이 부족하네요, 어디서 충전하나요?',
        literal: '미안해요, 캠퍼스 카드 잔액 부족해요, 어디서 충전하나요?',
        textbook: '请问学生一卡通在哪里充值？',
        streetTip: '중국 대학 식당·도서관·기숙사 세탁기는 모두 校园卡(학생증)로 결제합니다. 충전은 充值(총즈)!',
        tokens: [
          { h: '校园卡', p: 'xiàoyuánkǎ', t: [4, 2, 3], m: '학생증(캠퍼스 카드)' },
          { h: '余额不足', p: 'yú’é bùzú', t: [2, 2, 4, 2], m: '잔액 부족' },
          { h: '充值', p: 'chōngzhí', t: [1, 2], m: '충전하다' }
        ]
      },
      {
        id: 'sc15',
        hanzi: '请问，选课系统卡住了，退课截止到哪天？',
        pinyin: 'Qǐngwèn, xuǎnkè xìtǒng kǎzhù le, tuìkè jiézhǐ dào nǎ tiān?',
        koPron: '칭원, 쉬엔커 시통 카주 러, 투이커 졔즈 따오 나 티엔',
        meaning: '실례지만 수강신청 사이트가 먹통이네요, 수강 취소 마감일이 언제까지예요?',
        literal: '여쭤볼게요, 과목 선택 시스템 멈췄어요, 과목 취소 어느 날까지 마감인가요?',
        textbook: '请问退选课程的截止日期是哪一天？',
        streetTip: '수강신청은 选课(쉬엔커), 수강 철회는 退课(투이커), 앱/사이트 렉 걸림은 卡住了(카주 러)입니다.',
        tokens: [
          { h: '选课', p: 'xuǎnkè', t: [3, 4], m: '수강신청' },
          { h: '卡住了', p: 'kǎzhù le', t: [3, 4, 0], m: '렉이 걸리다, 멈추다' },
          { h: '退课', p: 'tuìkè', t: [4, 4], m: '수강 취소' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 대학교 캠퍼스에서 조별 과제 상의하기',
      setting: '수업이 끝난 뒤 동기 친구와 조별 과제 역할 분담과 학식을 정하는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '下课了！咱们小组作业怎么分工？截止日期是周五吧？', pinyin: 'Xiàkè le! Zánmen xiǎozǔ zuòyè zěnme fēngōng? Jiézhǐ rìqī shì Zhōuwǔ ba?', meaning: '수업 끝났다! 우리 조별 과제 어떻게 나눌까? 마감일 금요일 맞지?' },
        { speaker: 'local', role: '동기', hanzi: '对，周五晚上交。我来查资料写初稿，你负责做PPT怎么样？', pinyin: 'Duì, Zhōuwǔ wǎnshang jiāo. Wǒ lái chá zīliào xiě chūgǎo, nǐ fùzé zuò PPT zěnmeyàng?', meaning: '응, 금요일 밤 제출이야. 내가 자료 찾아 초안 쓸 테니 네가 PPT 맡는 거 어때?' },
        { speaker: 'me', role: '나', hanzi: '没问题，包在我身上！走，先去食堂吃麻辣香锅吧！', pinyin: 'Méi wèntí, bāo zài wǒ shēnshang! Zǒu, xiān qù shítáng chī málà xiāngguō ba!', meaning: '문제없어, 나만 믿어! 가자, 일단 학식 가서 마라샹궈부터 먹자!' },
        { speaker: 'local', role: '동기', hanzi: '走吧！吃完再去图书馆复习。', pinyin: 'Zǒu ba! Chī wán zài qù túshūguǎn fùxí.', meaning: '가자! 다 먹고 도서관 가서 복습하자.' }
      ]
    }
  },
  {
    id: 'friends-smalltalk',
    number: 14,
    level: 'intermediate',
    levelLabel: '중급',
    title: '친구 사귀기 & 스몰토크',
    subtitle: '위챗 교환, 칭찬, 주말 약속, 취미, 날씨·근황',
    category: '소통·대처',
    emoji: '🤝',
    frequency: '높음 · 네트워킹',
    difficulty: '중급',
    phrases: [
      {
        id: 'fs1',
        hanzi: '加个微信吧！',
        pinyin: 'Jiā ge Wēixìn ba!',
        koPron: '쟈 거 웨이신 바',
        meaning: '우리 위챗 친구 추가해요!',
        literal: '위챗 하나 추가하자!',
        textbook: '请告诉我你的联系方式。',
        streetTip: '중국 연락처 교환 100% 필수 문장!',
        tokens: [
          { h: '加个微信', p: 'jiā ge Wēixìn', t: [1, 0, 1, 4], m: '위챗 친구 추가하다' }
        ]
      },
      {
        id: 'fs2',
        hanzi: '你是哪儿人？来北京多久了？',
        pinyin: 'Nǐ shì nǎr rén? Lái Běijīng duōjiǔ le?',
        koPron: '니 스 날 런? 라이 베이징 뚜어쥬 러',
        meaning: '어디 출신이에요? 베이징에 온 지 얼마나 됐어요?',
        literal: '너는 어디 사람이니? 베이징 온 지 얼마나 오래됐니?',
        textbook: '请问你的家乡在哪里？',
        streetTip: '고향 음식 얘기로 자연스럽게 이어지는 최강 아이스브레이커!',
        tokens: [
          { h: '哪儿人', p: 'nǎr rén', t: [3, 0, 2], m: '어디 출신 사람' },
          { h: '多久了', p: 'duōjiǔ le', t: [1, 3, 0], m: '얼마나 되었나요' }
        ]
      },
      {
        id: 'fs3',
        hanzi: '你中文说得真地道！',
        pinyin: 'Nǐ Zhōngwén shuō de zhēn dìdao!',
        koPron: '니 종원 슈어 더 전 띠다오',
        meaning: '중국어 정말 현지인처럼 잘하시네요!',
        literal: '네 중국어 말하는 게 진짜 정통이다!',
        textbook: '你的汉语说得很好。',
        streetTip: '"地道(띠다오)"는 언어 실력뿐 아니라 현지 맛집 칭찬에도 씁니다!',
        tokens: [
          { h: '中文', p: 'Zhōngwén', t: [1, 2], m: '중국어' },
          { h: '真地道', p: 'zhēn dìdao', t: [1, 4, 0], m: '정말 현지인 같다' }
        ]
      },
      {
        id: 'fs4',
        hanzi: '哪里哪里，还差得远呢。',
        pinyin: 'Nǎli nǎli, hái chà de yuǎn ne.',
        koPron: '날리 날리, 하이 차 더 위엔 너',
        meaning: '아니에요 아니에요, 아직 한참 멀었어요.',
        literal: '어디를요, 아직 거리가 멀어요.',
        textbook: '谢谢你的夸奖。',
        streetTip: '칭찬을 겸손하고 세련되게 받아치는 중국식 매너!',
        tokens: [
          { h: '哪里哪里', p: 'nǎli nǎli', t: [3, 0, 3, 0], m: '천만에요' },
          { h: '还差得远呢', p: 'hái chà de yuǎn ne', t: [2, 4, 0, 3, 0], m: '아직 한참 멀었어요' }
        ]
      },
      {
        id: 'fs5',
        hanzi: '周末有什么安排？',
        pinyin: 'Zhōumò yǒu shénme ānpái?',
        koPron: '조우모 요우 션머 안파이',
        meaning: '주말에 무슨 계획 있어요?',
        literal: '주말에 어떤 일정이 있어요?',
        textbook: '你周末打算做什么？',
        streetTip: '별 계획 없을 땐 "没什么安排，在家休息(집에서 쉬려고요)"!',
        tokens: [
          { h: '周末', p: 'zhōumò', t: [1, 4], m: '주말' },
          { h: '安排', p: 'ānpái', t: [1, 2], m: '계획, 일정' }
        ]
      },
      {
        id: 'fs6',
        hanzi: '太客气了！下次我请你吃饭。',
        pinyin: 'Tài kèqi le! Xiàcì wǒ qǐng nǐ chīfàn.',
        koPron: '타이 커치 러! 샤츠 워 칭 니 츠판',
        meaning: '너무 그러지 마세요! 다음엔 제가 밥 살게요.',
        literal: '너무 예의 차렸어요! 다음에 내가 밥 살게.',
        textbook: '不用这么客气，下次我来买单。',
        streetTip: '중국 특유의 따뜻한 정(人情)을 주고받는 단골 인사!',
        tokens: [
          { h: '太客气了', p: 'tài kèqi le', t: [4, 4, 0, 0], m: '너무 사양하세요' },
          { h: '请吃饭', p: 'qǐng chīfàn', t: [3, 1, 4], m: '밥을 사다' }
        ]
      },
      {
        id: 'fs7',
        hanzi: '你平时下班以后有什么爱好？',
        pinyin: 'Nǐ píngshí xiàbān yǐhòu yǒu shénme àihào?',
        koPron: '니 핑스 샤반 이호우 요우 션머 아이하오',
        meaning: '평소 퇴근하고 나서 어떤 취미가 있어요?',
        literal: '너 평상시 퇴근 이후 무슨 취미가 있니?',
        textbook: '你业余时间喜欢做什么？',
        streetTip: '운동(健身), 드라마(追剧), 맛집 투어(探店) 등으로 대화를 쉽게 이어갈 수 있어요.',
        tokens: [
          { h: '平时', p: 'píngshí', t: [2, 2], m: '평소에' },
          { h: '下班以后', p: 'xiàbān yǐhòu', t: [4, 1, 3, 4], m: '퇴근 후에' },
          { h: '爱好', p: 'àihào', t: [4, 4], m: '취미' }
        ]
      },
      {
        id: 'fs8',
        hanzi: '好久不见！最近忙什么呢？',
        pinyin: 'Hǎojiǔ bújiàn! Zuìjìn máng shénme ne?',
        koPron: '하오쥬 부젠! 줴이진 망 션머 너',
        meaning: '오랜만이야! 요즘 뭐 하느라 바빠?',
        literal: '오래 못 봤네! 최근 무엇으로 바쁘니?',
        textbook: '很长时间没见面了，你近来好吗？',
        streetTip: '오랜만에 위챗으로 안부 묻거나 만났을 때 1초 만에 꺼내는 자연스러운 안부 인사!',
        tokens: [
          { h: '好久不见', p: 'hǎojiǔ bújiàn', t: [3, 3, 2, 4], m: '오랜만이에요' },
          { h: '忙什么呢', p: 'máng shénme ne', t: [2, 2, 0, 0], m: '뭐 하느라 바빠요?' }
        ]
      },
      {
        id: 'fs9',
        hanzi: '今天天气真不错，挺适合出去逛逛的。',
        pinyin: 'Jīntiān tiānqì zhēn búcuò, tǐng shìhé chūqù guàngguang de.',
        koPron: '진티엔 티엔치 전 부추어, 팅 스허 추취 광광 더',
        meaning: '오늘 날씨 진짜 좋다, 밖에 나가 놀기 딱 좋네.',
        literal: '오늘 날씨 정말 괜찮아, 나가 구경하기 꽤 적합해.',
        textbook: '今天天气很好，适合外出散步。',
        streetTip: '북경 구어에서 "挺…的(꽤 ~하다)"와 "逛逛(어슬렁 구경하다)"를 쓰면 원어민 느낌이 확 살아납니다.',
        tokens: [
          { h: '天气', p: 'tiānqì', t: [1, 4], m: '날씨' },
          { h: '挺适合', p: 'tǐng shìhé', t: [3, 4, 2], m: '꽤 잘 어울리다/딱 좋다' },
          { h: '逛逛', p: 'guàngguang', t: [4, 0], m: '구경하다, 돌아다니다' }
        ]
      },
      {
        id: 'fs10',
        hanzi: '到家了给我发个微信报平安啊！',
        pinyin: 'Dào jiā le gěi wǒ fā ge Wēixìn bào píng’ān a!',
        koPron: '따오 쟈 러 게이 워 파 거 웨이신 바오 핑안 아',
        meaning: '집에 도착하면 잘 들어갔다고 위챗 하나 보내!',
        literal: '집 도착하면 나한테 위챗 보내서 평안을 알려줘!',
        textbook: '回家后请告诉我一声。',
        streetTip: '헤어질 때 건네면 상대방이 감동하는 중국식 배려 멘트입니다.',
        tokens: [
          { h: '发个微信', p: 'fā ge Wēixìn', t: [1, 0, 1, 4], m: '위챗 메시지를 보내다' },
          { h: '报平安', p: 'bào píng’ān', t: [4, 2, 1], m: '잘 도착했다고 알리다' }
        ]
      },
      {
        id: 'fs11',
        hanzi: '不好意思，我临时有点儿事，咱们把时间往后挪半小时行吗？',
        pinyin: 'Bù hǎoyìsi, wǒ línshí yǒudiǎnr shì, zánmen bǎ shíjiān wǎng hòu nuó bàn xiǎoshí xíng ma?',
        koPron: '부 하오이스, 워 린스 요우뎔 스, 잔먼 바 스젠 왕 호우 누어 반 샤오스 싱 마',
        meaning: '미안한데 갑자기 급한 일이 생겼어, 우리 약속 시간 30분만 뒤로 미뤄도 될까?',
        literal: '미안해, 나 갑자기 좀 일이 있어, 우리 시간 뒤로 반 시간 옮기면 될까?',
        textbook: '对不起，我临时有事，可以把见面时间推迟半小时吗？',
        streetTip: '구어에서는 推迟보다 "往后挪(뒤로 옮기다)"가 훨씬 자연스럽습니다. 앞당길 땐 "往前挪(앞으로 옮기다)"!',
        tokens: [
          { h: '临时', p: 'línshí', t: [2, 2], m: '갑자기, 임시로' },
          { h: '往后挪', p: 'wǎng hòu nuó', t: [3, 4, 2], m: '뒤로 미루다' }
        ]
      },
      {
        id: 'fs12',
        hanzi: '你朋友圈发的那个地方看着真不错，是在哪儿啊？',
        pinyin: 'Nǐ péngyouquān fā de nàge dìfang kànzhe zhēn búcuò, shì zài nǎr a?',
        koPron: '니 펑요우취엔 파 더 나거 띠팡 칸저 전 부추어, 스 짜이 날 아',
        meaning: '네 위챗 모멘트에 올린 그곳 진짜 좋아 보이더라, 어디야?',
        literal: '네 친구권에 올린 그 장소 보기에 진짜 괜찮아, 어디에 있어?',
        textbook: '你在朋友圈分享的那个地方很漂亮，请问是哪里？',
        streetTip: '위챗 朋友圈(모멘트) 얘기를 꺼내면 현지 친구와 대화가 100% 자연스럽게 이어집니다.',
        tokens: [
          { h: '朋友圈', p: 'péngyouquān', t: [2, 0, 1], m: '위챗 모멘트(SNS 피드)' },
          { h: '真不错', p: 'zhēn búcuò', t: [1, 2, 4], m: '진짜 괜찮다, 좋다' }
        ]
      },
      {
        id: 'fs13',
        hanzi: '别见外，有什么需要帮忙的尽管开口！',
        pinyin: 'Bié jiànwài, yǒu shénme xūyào bāngmáng de jǐnguǎn kāikǒu!',
        koPron: '비에 젠와이, 요우 션머 쉬야오 방망 더 진꽌 카이코우',
        meaning: '어려워하지 마, 도움 필요한 거 있으면 언제든 편하게 말해!',
        literal: '남처럼 대하지 마, 도움 필요한 거 있으면 마음껏 입을 열어!',
        textbook: '别客气，需要帮忙随时告诉我。',
        streetTip: '"别见外(남처럼 어려워하지 마)"는 중국인과 한 단계 더 가까워질 때 건네는 최고의 친근감 표현입니다.',
        tokens: [
          { h: '别见外', p: 'bié jiànwài', t: [2, 4, 4], m: '남처럼 어려워하지 마' },
          { h: '尽管开口', p: 'jǐnguǎn kāikǒu', t: [3, 3, 1, 3], m: '편하게 말하다' }
        ]
      },
      {
        id: 'fs14',
        hanzi: '你最近在追什么剧？有没有好看的推荐一下？',
        pinyin: 'Nǐ zuìjìn zài zhuī shénme jù? Yǒu méiyǒu hǎokàn de tuījiàn yíxià?',
        koPron: '니 쭈이진 짜이 줴이 션머 쥐? 요우 메이요우 하오칸 더 투이젠 이샤',
        meaning: '너 요즘 무슨 드라마 정주행해? 재밌는 거 있으면 좀 추천해 줘!',
        literal: '너 최근 무슨 드라마 쫓고 있어? 보기 좋은 거 좀 추천해 줄래?',
        textbook: '你最近在看什么电视剧？可以推荐一下吗？',
        streetTip: '드라마 정주행·챙겨보기를 중국어로 "追剧(줴이쥐)"라고 합니다. 친구와 스몰토크 만능 주제예요!',
        tokens: [
          { h: '最近', p: 'zuìjìn', t: [4, 4], m: '요즘, 최근' },
          { h: '推荐', p: 'tuījiàn', t: [1, 4], m: '추천하다' }
        ]
      },
      {
        id: 'fs15',
        hanzi: '实在不好意思，我今晚真走不开，下次我一定请客！',
        pinyin: 'Shízài bù hǎoyìsi, wǒ jīnwǎn zhēn zǒu bu kāi, xià cì wǒ yídìng qǐngkè!',
        koPron: '스짜이 부 하오이스, 워 진완 전 조우 부 카이, 샤 츠 워 이띵 칭커',
        meaning: '정말 미안해, 오늘 저녁엔 도저히 자리를 못 비우겠어, 다음엔 내가 꼭 살게!',
        literal: '정말 미안해, 나 오늘 밤 진짜 떠나지 못해, 다음번에 내가 꼭 한턱낼게!',
        textbook: '真抱歉，今晚实在没时间，下次我来请客。',
        streetTip: '약속을 정중히 거절할 때 "走不开(자리를 비울 수 없다)" + "下次请客(다음엔 내가 살게)" 조합이면 기분 상할 일 없습니다.',
        tokens: [
          { h: '走不开', p: 'zǒu bu kāi', t: [3, 0, 1], m: '자리를 비울 수 없다' },
          { h: '请客', p: 'qǐngkè', t: [3, 4], m: '한턱내다, 밥을 사다' }
        ]
      }
    ],
    dialogue: {
      title: '카페에서 만난 현지 친구와 친해지기',
      setting: '우연히 대화가 통해 위챗을 교환하고 주말 약속을 잡는 상황',
      turns: [
        { speaker: 'local', role: '현지 친구', hanzi: '你中文说得真地道！来北京多久了？', pinyin: 'Nǐ Zhōngwén shuō de zhēn dìdao! Lái Běijīng duōjiǔ le?', meaning: '중국어 진짜 현지인처럼 잘하시네요! 베이징 온 지 얼마나 됐어요?' },
        { speaker: 'me', role: '나', hanzi: '哪里哪里，还差得远呢。刚来一个月。', pinyin: 'Nǎli nǎli, hái chà de yuǎn ne. Gāng lái yí gè yuè.', meaning: '아니에요, 아직 한참 멀었어요. 온 지 딱 한 달 됐어요.' },
        { speaker: 'local', role: '현지 친구', hanzi: '周末有什么安排？我带你去吃好吃的！', pinyin: 'Zhōumò yǒu shénme ānpái? Wǒ dài nǐ qù chī hǎochī de!', meaning: '주말에 계획 있어요? 제가 맛있는 거 먹으러 데려갈게요!' },
        { speaker: 'me', role: '나', hanzi: '太好了！加个微信吧，下次我请你吃饭！', pinyin: 'Tài hǎo le! Jiā ge Wēixìn ba, xiàcì wǒ qǐng nǐ chīfàn!', meaning: '너무 좋아요! 위챗 추가해요, 다음엔 제가 밥 살게요!' }
      ]
    }
  },
  {
    id: 'bank-telecom',
    number: 15,
    level: 'intermediate',
    levelLabel: '중급',
    title: '은행·유심(통신) & 택배·행정',
    subtitle: '계좌 개설, 환전, 유심 개통, 데이터 충전, 택배 발송',
    category: '쇼핑·생활',
    emoji: '🏦',
    frequency: '체류·출장 필수',
    difficulty: '중급',
    phrases: [
      {
        id: 'bt1',
        hanzi: '您好，我想办一张本地电话卡，流量多一点儿的。',
        pinyin: 'Nínhǎo, wǒ xiǎng bàn yì zhāng běndì diànhuàkǎ, liúliàng duō yìdiǎnr de.',
        koPron: '닌하오, 워 샹 반 이 장 번띠 뎬화카, 류량 뚜어 이뎔 더',
        meaning: '안녕하세요, 현지 유심 하나 개통하려고요, 데이터 넉넉한 걸로요.',
        literal: '현지 전화카드 한 장 만들고 싶어요, 데이터(유량) 좀 많은 걸로요.',
        textbook: '我要办理中国手机卡。',
        streetTip: '중국 3대 통신사: 中国移动(차이나모바일), 中国联通(유니콤), 中国电信(텔레콤). 데이터는 流量(류량)!',
        tokens: [
          { h: '电话卡', p: 'diànhuàkǎ', t: [4, 4, 3], m: '유심(전화카드)' },
          { h: '流量', p: 'liúliàng', t: [2, 4], m: '모바일 데이터' }
        ]
      },
      {
        id: 'bt2',
        hanzi: '这个套餐每个月多少钱？包含多少G流量？',
        pinyin: 'Zhège tàocān měi gè yuè duōshao qián? Bāohán duōshao G liúliàng?',
        koPron: '저거 타오찬 메이 거 위에 뚜어샤오 치엔? 바오한 뚜어샤오 G 류량',
        meaning: '이 요금제 한 달에 얼마예요? 데이터 몇 기가 포함인가요?',
        literal: '이 세트 요금 매월 얼마예요? 몇 G 데이터 포함인가요?',
        textbook: '请问这个资费套餐的月租是多少？',
        streetTip: '식당 세트메뉴도 套餐, 통신사 요금제도 套餐(타오찬)이라고 부릅니다!',
        tokens: [
          { h: '套餐', p: 'tàocān', t: [4, 1], m: '요금제(세트)' },
          { h: '每个月', p: 'měi gè yuè', t: [3, 4, 4], m: '매달' }
        ]
      },
      {
        id: 'bt3',
        hanzi: '不好意思，我想把韩元换成人民币，今天汇率是多少？',
        pinyin: 'Bù hǎoyìsi, wǒ xiǎng bǎ Hányuán huànchéng Rénmínbì, jīntiān huìlǜ shì duōshao?',
        koPron: '부 하오이스, 워 샹 바 한위엔 환청 런민비, 진티엔 훼이뤼 스 뚜어샤오',
        meaning: '원화를 위안화로 환전하고 싶은데, 오늘 환율이 얼마인가요?',
        literal: '한화를 인민폐로 바꾸고 싶어요, 오늘 환율 얼마인가요?',
        textbook: '请问今天韩元兑人民币的汇率是多少？',
        streetTip: '환전할 땐 여권(护照) 필수! 중국은행(中国银行) 지점이 외화 환전 지원이 가장 확실합니다.',
        tokens: [
          { h: '韩元', p: 'Hányuán', t: [2, 2], m: '한국 원화' },
          { h: '人民币', p: 'Rénmínbì', t: [2, 2, 4], m: '중국 위안화(인민폐)' },
          { h: '汇率', p: 'huìlǜ', t: [4, 4], m: '환율' }
        ]
      },
      {
        id: 'bt4',
        hanzi: '您好，我想开一个借记卡账户，需要带什么材料？',
        pinyin: 'Nínhǎo, wǒ xiǎng kāi yí gè jièjìkǎ zhànghù, xūyào dài shénme cáiliào?',
        koPron: '닌하오, 워 샹 카이 이 거 졔지카 장후, 쉬야오 따이 션머 차이리아오',
        meaning: '체크카드 계좌를 하나 개설하고 싶은데 어떤 서류가 필요한가요?',
        literal: '체크카드 계좌 하나 열고 싶어요, 어떤 자료를 가져와야 하나요?',
        textbook: '请问外国人办理银行卡需要哪些证件？',
        streetTip: '중국 은행 체크카드는 借记卡(졔지카) 또는 储蓄卡(추쉬카)라고 하며, 여권+현지 번호+비자/거주증명이 필요합니다.',
        tokens: [
          { h: '借记卡', p: 'jièjìkǎ', t: [4, 4, 3], m: '체크카드(직불카드)' },
          { h: '账户', p: 'zhànghù', t: [4, 4], m: '계좌' },
          { h: '材料', p: 'cáiliào', t: [2, 4], m: '서류, 자료' }
        ]
      },
      {
        id: 'bt5',
        hanzi: '麻烦帮我开通手机银行，还要绑定微信支付。',
        pinyin: 'Máfan bāng wǒ kāitōng shǒujī yínháng, hái yào bǎngdìng Wēixìn zhīfù.',
        koPron: '마판 방 워 카이통 쇼우지 인항, 하이 야오 방딩 웨이신 즈푸',
        meaning: '모바일 뱅킹 개통해 주시고, 위챗페이 연동도 하려고요.',
        literal: '휴대폰 은행 개통 도와주시고, 위챗 지불도 묶어야 해요.',
        textbook: '请帮我开通网银功能。',
        streetTip: '은행 계좌 열 때 手机银行(모바일 뱅킹)과 短信提醒(문자 알림)까지 한 번에 신청해 두세요!',
        tokens: [
          { h: '开通', p: 'kāitōng', t: [1, 1], m: '개통하다' },
          { h: '手机银行', p: 'shǒujī yínháng', t: [3, 1, 2, 2], m: '모바일 뱅킹' },
          { h: '绑定', p: 'bǎngdìng', t: [3, 4], m: '연동하다(카드 등록)' }
        ]
      },
      {
        id: 'bt6',
        hanzi: '你好，我要寄一个快递到上海，大概几天到？',
        pinyin: 'Nǐhǎo, wǒ yào jì yí gè kuàidì dào Shànghǎi, dàgài jǐ tiān dào?',
        koPron: '니하오, 워 야오 지 이 거 콰이띠 따오 샹하이, 따까이 지 티엔 따오',
        meaning: '상하이로 택배 하나 보내려고요, 대략 며칠 걸려요?',
        literal: '상하이로 택배 하나 부치려고요, 대략 며칠 뒤 도착하나요?',
        textbook: '请问发快递去上海需要几天？',
        streetTip: '중국 대표 고속 택배는 顺丰(순펑, SF Express)! 급한 서류·선물은 순펑 익일배송이 최고입니다.',
        tokens: [
          { h: '寄快递', p: 'jì kuàidì', t: [4, 4, 4], m: '택배를 보내다' },
          { h: '几天到', p: 'jǐ tiān dào', t: [3, 1, 4], m: '며칠 걸려 도착하다' }
        ]
      },
      {
        id: 'bt7',
        hanzi: '不好意思，我来取快递，取件码是4-2-108。',
        ttsText: '不好意思，我来取快递，取件码是四杠二杠幺零八。',
        pinyin: 'Bù hǎoyìsi, wǒ lái qǔ kuàidì, qǔjiànmǎ shì sì-èr-yāolíngbā.',
        koPron: '부 하오이스, 워 라이 취 콰이띠, 취젠마 스 쓰 얼 야오링바',
        meaning: '택배 찾으러 왔어요, 수령 코드는 4-2-108이에요.',
        literal: '택배 수령하러 왔어요, 수령 코드는 4-2-108입니다.',
        textbook: '请问我的包裹到了吗？',
        streetTip: '중국 아파트 단지엔 菜鸟驿站(차이냐오 택배보관소)가 있어서 문자로 온 取件码(수령 코드)를 말하면 바로 찾습니다.',
        tokens: [
          { h: '取快递', p: 'qǔ kuàidì', t: [3, 4, 4], m: '택배를 찾다' },
          { h: '取件码', p: 'qǔjiànmǎ', t: [3, 4, 3], m: '택배 수령 코드' }
        ]
      },
      {
        id: 'bt8',
        hanzi: '这里可以打印和复印文件吗？彩印多少钱一张？',
        pinyin: 'Zhèlǐ kěyǐ dǎyìn hé fùyìn wénjiàn ma? Cǎiyìn duōshao qián yì zhāng?',
        koPron: '저리 커이 다인 허 푸인 원젠 마? 차이인 뚜어샤오 치엔 이 장',
        meaning: '여기서 서류 프린트랑 복사할 수 있나요? 컬러 인쇄는 장당 얼마예요?',
        literal: '여기 문건 출력과 복사 되나요? 컬러 인쇄 한 장 얼마예요?',
        textbook: '请问可以打印资料吗？',
        streetTip: '흑백 인쇄는 黑白打印, 컬러는 彩印(차이인)! 보통 위챗으로 파일을 가게 계정에 보내면 바로 뽑아 줍니다.',
        tokens: [
          { h: '打印', p: 'dǎyìn', t: [3, 4], m: '프린트하다' },
          { h: '复印', p: 'fùyìn', t: [4, 4], m: '복사하다' },
          { h: '彩印', p: 'cǎiyìn', t: [3, 4], m: '컬러 인쇄' }
        ]
      },
      {
        id: 'bt9',
        hanzi: '我的手机欠费停机了，麻烦帮我充一百块话费。',
        pinyin: 'Wǒ de shǒujī qiànfèi tíngjī le, máfan bāng wǒ chōng yìbǎi kuài huàfèi.',
        koPron: '워 더 쇼우지 치엔페이 팅지 러, 마판 방 워 총 이바이 콰이 화페이',
        meaning: '휴대폰 요금이 부족해 정지됐어요, 100위안 충전 좀 해 주세요.',
        literal: '내 휴대폰 요금 체납으로 정지됐어요, 통신비 100위안 충전해 주세요.',
        textbook: '请帮我充值话费。',
        streetTip: '선불 요금 충전은 充话费(총 화페이)! 위챗페이·알리페이 앱 안에서도 10초 만에 충전 가능합니다.',
        tokens: [
          { h: '停机了', p: 'tíngjī le', t: [2, 1, 0], m: '회선이 정지됐다' },
          { h: '充话费', p: 'chōng huàfèi', t: [1, 4, 4], m: '통신 요금을 충전하다' }
        ]
      },
      {
        id: 'bt10',
        hanzi: '这件羽绒服能干洗吗？大概几天能取？',
        pinyin: 'Zhè jiàn yǔróngfú néng gānxǐ ma? Dàgài jǐ tiān néng qǔ?',
        koPron: '저 젠 위롱푸 넝 간시 마? 따까이 지 티엔 넝 취',
        meaning: '이 패딩 드라이클리닝 되나요? 대략 며칠 뒤에 찾을 수 있어요?',
        literal: '이 다운재킷 드라이 되나요? 대략 며칠이면 찾나요?',
        textbook: '请问洗这件衣服需要多长时间？',
        streetTip: '세탁소는 干洗店(간시뎬), 패딩은 羽绒服(위롱푸), 코트는 大衣(따이), 셔츠는 衬衫(천샨)!',
        tokens: [
          { h: '羽绒服', p: 'yǔróngfú', t: [3, 2, 2], m: '패딩(다운재킷)' },
          { h: '干洗', p: 'gānxǐ', t: [1, 3], m: '드라이클리닝' },
          { h: '取', p: 'qǔ', t: [3], m: '찾아가다' }
        ]
      },
      {
        id: 'bt11',
        hanzi: '你好，我的银行卡被锁了，需要带护照来解锁吗？',
        pinyin: 'Nǐhǎo, wǒ de yínhángkǎ bèi suǒ le, xūyào dài hùzhào lái jiěsuǒ ma?',
        koPron: '니하오, 워 더 인항카 베이 쑤어 러, 쉬야오 따이 후자오 라이 졔쑤어 마',
        meaning: '안녕하세요, 제 은행 카드가 잠겼는데 여권 챙겨 와서 풀어야 하나요?',
        literal: '안녕, 내 은행카드 잠겼어요, 여권 가져와서 잠금 해제해야 하나요?',
        textbook: '请问银行卡密码错误被锁定后如何解锁？',
        streetTip: '외국인 계좌는 여권 갱신·비번 오류 등으로 가끔 일시 정지(被锁/限额)되므로 여권 원본을 지참해 창구 방문해야 합니다.',
        tokens: [
          { h: '银行卡', p: 'yínhángkǎ', t: [2, 2, 3], m: '은행 카드' },
          { h: '解锁', p: 'jiěsuǒ', t: [3, 3], m: '잠금을 해제하다' }
        ]
      },
      {
        id: 'bt12',
        hanzi: '不好意思，我想把手机套餐换成一个更便宜的保号套餐。',
        pinyin: 'Bù hǎoyìsi, wǒ xiǎng bǎ shǒujī tàocān huàn chéng yí gè gèng piányi de bǎohào tàocān.',
        koPron: '부 하오이스, 워 샹 바 쇼우지 타오찬 환 청 이 거 껑 피엔이 더 바오하오 타오찬',
        meaning: '안녕하세요, 휴대폰 요금제를 더 저렴한 번호 유지 요금제로 바꾸고 싶어요.',
        literal: '미안해요, 휴대폰 요금제를 더 싼 번호 보존 요금제로 바꾸고 싶어요.',
        textbook: '我想把现在的手机套餐降档为最低消费的保号套餐。',
        streetTip: '한국에 돌아갔다 와도 중국 번호를 유지하려면 월 8위안대 "保号套餐(바오하오 타오찬)"으로 변경하면 엄청 절약됩니다!',
        tokens: [
          { h: '套餐', p: 'tàocān', t: [4, 1], m: '요금제(세트)' },
          { h: '保号套餐', p: 'bǎohào tàocān', t: [3, 4, 4, 1], m: '번호 유지 저가 요금제' }
        ]
      },
      {
        id: 'bt13',
        hanzi: '你好，我要寄国际快递回韩国，哪些东西不能寄？',
        pinyin: 'Nǐhǎo, wǒ yào jì guójì kuàidì huí Hánguó, nǎxiē dōngxi bù néng jì?',
        koPron: '니하오, 워 야오 지 궈지 콰이띠 훼이 한궈, 나셰 똥시 부 넝 지',
        meaning: '안녕하세요, 한국으로 국제 택배 보내려는데 어떤 물건은 못 보내나요?',
        literal: '안녕, 나 한국 돌아가는 국제 택배 보내려 해요, 어떤 물건 못 보내나요?',
        textbook: '请问寄往韩国的国际包裹有哪些违禁品？',
        streetTip: '배터리·액체·육가공품·향수 등은 국제 택배 제한 품목이니 포장 전에 미리 확인하는 게 안전합니다.',
        tokens: [
          { h: '国际快递', p: 'guójì kuàidì', t: [2, 4, 4, 4], m: '국제 택배' },
          { h: '哪些', p: 'nǎxiē', t: [3, 1], m: '어떤 것들' }
        ]
      },
      {
        id: 'bt14',
        hanzi: '麻烦帮我查一下转账限额，为什么今天转不过去？',
        pinyin: 'Máfan bāng wǒ chá yíxià zhuǎnzhàng xiàn’é, wèishénme jīntiān zhuǎn bú guòqù?',
        koPron: '마판 방 워 차 이샤 좐장 시엔어, 웨이션머 진티엔 좐 부 궈취',
        meaning: '죄송한데 이체 한도 좀 확인해 주세요, 오늘 왜 송금이 안 넘어가죠?',
        literal: '번거롭지만 송금 한도 좀 조회해 주세요, 왜 오늘 안 넘어가나요?',
        textbook: '请问我的每日转账额度是多少？为什么转账失败？',
        streetTip: '중국 은행은 보이스피싱 예방 차원으로 신규 계좌의 일일 이체 한도(转账限额)를 낮게 잡아두는 경우가 많습니다.',
        tokens: [
          { h: '转账限额', p: 'zhuǎnzhàng xiàn’é', t: [3, 4, 4, 2], m: '송금·이체 한도' },
          { h: '转不过去', p: 'zhuǎn bú guòqù', t: [3, 2, 4, 0], m: '송금이 안 되다' }
        ]
      },
      {
        id: 'bt15',
        hanzi: '不好意思，我收到的快递显示已签收，但我没找到。',
        pinyin: 'Bù hǎoyìsi, wǒ shōudào de kuàidì xiǎnshì yǐ qiānshōu, dàn wǒ méi zhǎodào.',
        koPron: '부 하오이스, 워 쇼우따오 더 콰이띠 시엔스 이 치엔쇼우, 딴 워 메이 자오따오',
        meaning: '죄송한데 제 택배가 배송 완료로 뜨는데 아무리 찾아도 없어요.',
        literal: '미안해요, 내가 받은 택배 이미 수령으로 표시되는데 내가 못 찾았어요.',
        textbook: '物流信息显示已签收，但是我没有收到包裹。',
        streetTip: '중국 택배는 집 앞이 아니라 단지 내 驿站(택배 보관소)나 快递柜(무인함)에 두고 완료 처리하는 경우가 많으니 꼭 확인하세요!',
        tokens: [
          { h: '已签收', p: 'yǐ qiānshōu', t: [3, 1, 1], m: '배송·수령 완료됨' },
          { h: '没找到', p: 'méi zhǎodào', t: [2, 3, 4], m: '못 찾았다' }
        ]
      }
    ],
    dialogue: {
      title: '통신사 대리점에서 현지 유심 개통하기',
      setting: '중국 도착 후 데이터 넉넉한 현지 유심을 개통하는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '您好，我想办一张本地电话卡，流量多一点儿的。', pinyin: 'Nínhǎo, wǒ xiǎng bàn yì zhāng běndì diànhuàkǎ, liúliàng duō yìdiǎnr de.', meaning: '안녕하세요, 현지 유심 하나 개통하려고요, 데이터 많은 걸로요.' },
        { speaker: 'local', role: '직원', hanzi: '您看这个套餐，每个月五十九块，含三十G高速流量。', pinyin: 'Nín kàn zhège tàocān, měi gè yuè wǔshíjiǔ kuài, hán sānshí G gāosù liúliàng.', meaning: '이 요금제 보세요, 매달 59위안에 고속 데이터 30기가 포함이에요.' },
        { speaker: 'me', role: '나', hanzi: '挺划算的！就办这个吧，这是我的护照。', pinyin: 'Tǐng huásuàn de! Jiù bàn zhège ba, zhè shì wǒ de hùzhào.', meaning: '꽤 괜찮네요! 이걸로 개통할게요, 여기 여권입니다.' },
        { speaker: 'local', role: '직원', hanzi: '好嘞，大概十分钟办好，插卡就能用。', pinyin: 'Hǎolei, dàgài shí fēnzhōng bàn hǎo, chākǎ jiù néng yòng.', meaning: '네, 10분 정도면 완료되고 유심 꽂으면 바로 쓰실 수 있어요.' }
      ]
    }
  },
  {
    id: 'lifestyle-leisure',
    number: 16,
    level: 'intermediate',
    levelLabel: '중급',
    title: '미용실·마사지 & 영화·여가',
    subtitle: '헤어스타일, 마사지 세기, 영화관, 헬스장, KTV',
    category: '여행·여가',
    emoji: '💆',
    frequency: '중상 · 여가·힐링',
    difficulty: '중급',
    phrases: [
      {
        id: 'll1',
        hanzi: '稍微修剪一下就行，千万别剪太短！',
        pinyin: 'Shāowēi xiūjiǎn yíxià jiù xíng, qiānwàn bié jiǎn tài duǎn!',
        koPron: '샤오웨이 슈젠 이샤 쥬 싱, 치엔완 볘 젠 타이 뚜안',
        meaning: '살짝만 다듬어 주시면 돼요, 절대 너무 짧게 자르지 마세요!',
        literal: '조금만 다듬으면 돼요, 제발 너무 짧게 자르지 마세요!',
        textbook: '请帮我剪短一点，不要剪太多。',
        streetTip: '중국 미용실에서 헤어 디자이너를 농담 반 진담 반으로 "Tony老师(토니 쌤)"이라고 부릅니다. 사진 보여주며 "照这个剪(이대로 잘라주세요)"!',
        tokens: [
          { h: '稍微', p: 'shāowēi', t: [1, 1], m: '살짝, 조금' },
          { h: '修剪', p: 'xiūjiǎn', t: [1, 3], m: '다듬다' },
          { h: '别剪太短', p: 'bié jiǎn tài duǎn', t: [2, 3, 4, 3], m: '너무 짧게 자르지 마세요' }
        ]
      },
      {
        id: 'll2',
        hanzi: '水温刚刚好，麻烦多帮我按一会儿头皮。',
        pinyin: 'Shuǐwēn gānggāng hǎo, máfan duō bāng wǒ àn yíhuìr tóupí.',
        koPron: '쉐이원 깡깡 하오, 마판 뚜어 방 워 안 이훨 토우피',
        meaning: '물 온도 딱 좋아요, 두피 마사지 조금만 더 해 주세요.',
        literal: '수온이 마침 좋아요, 두피 잠시 더 눌러 주세요.',
        textbook: '水的温度很合适，请帮我按摩头部。',
        streetTip: '중국 미용실 샴푸 시 직원이 "水温可以吗？(물 온도 괜찮으세요?)"라고 물을 때 완벽한 대답입니다.',
        tokens: [
          { h: '水温', p: 'shuǐwēn', t: [3, 1], m: '물 온도' },
          { h: '刚刚好', p: 'gānggāng hǎo', t: [1, 1, 3], m: '딱 좋다' },
          { h: '头皮', p: 'tóupí', t: [2, 2], m: '두피' }
        ]
      },
      {
        id: 'll3',
        hanzi: '师傅，力度有点儿重，麻烦轻一点儿！',
        pinyin: 'Shīfu, lìdù yǒudiǎnr zhòng, máfan qīng yìdiǎnr!',
        koPron: '스푸, 리뚜 요우뎔 종, 마판 칭 이뎔',
        meaning: '관리사님, 압이 좀 세요, 살살 좀 해 주세요!',
        literal: '사부님, 힘의 정도가 조금 무거워요, 조금 가볍게 해 주세요!',
        textbook: '请按摩得轻柔一点。',
        streetTip: '중국 발마사지(足疗)·전신마사지(推拿) 필수어! 세게는 "重一点儿(종 이뎔)", 약하게는 "轻一点儿(칭 이뎔)", 딱 좋으면 "刚好(깡하오)"!',
        tokens: [
          { h: '力度', p: 'lìdù', t: [4, 4], m: '세기, 강도' },
          { h: '有点儿重', p: 'yǒudiǎnr zhòng', t: [3, 3, 0, 4], m: '조금 세다' },
          { h: '轻一点儿', p: 'qīng yìdiǎnr', t: [1, 4, 3, 0], m: '조금 살살' }
        ]
      },
      {
        id: 'll4',
        hanzi: '我肩膀和脖子特别酸，帮我重点按一下这儿。',
        pinyin: 'Wǒ jiānbǎng hé bózi tèbié suān, bāng wǒ zhòngdiǎn àn yíxià zhèr.',
        koPron: '워 젠방 허 보즈 터볘 쏸, 방 워 종뎬 안 이샤 절',
        meaning: '어깨랑 목이 엄청 뻐근해요, 여기 집중적으로 좀 풀어 주세요.',
        literal: '내 어깨와 목이 특별히 시고 뻐근해요, 여기 중점적으로 눌러 주세요.',
        textbook: '我的肩颈很酸痛，请重点按摩。',
        streetTip: '어깨 肩膀(젠방), 목 脖子(보즈), 허리 腰(야오), 종아리 小腿(샤오투이)!',
        tokens: [
          { h: '肩膀', p: 'jiānbǎng', t: [1, 3], m: '어깨' },
          { h: '脖子', p: 'bózi', t: [2, 0], m: '목' },
          { h: '重点按', p: 'zhòngdiǎn àn', t: [4, 3, 4], m: '집중적으로 마사지하다' }
        ]
      },
      {
        id: 'll5',
        hanzi: '两张七点半那场的电影票，中间靠后一点儿的位置。',
        pinyin: 'Liǎng zhāng qī diǎn bàn nà chǎng de diànyǐngpiào, zhōngjiān kàohòu yìdiǎnr de wèizhi.',
        koPron: '량 장 치 뎬 반 나 창 더 뎬잉피아오, 종젠 카오호우 이뎔 더 웨이즈',
        meaning: '7시 반 영화표 두 장 주세요, 가운데 약간 뒤쪽 자리로요.',
        literal: '7시 반 그 회차 영화표 두 장, 중간에서 조금 뒤로 기댄 자리요.',
        textbook: '我要两张七点半的电影票。',
        streetTip: '자막 있는 원어 상영관은 "原声(위엔셩)", 중국어 더빙은 "国语配音(궈위 페이인)"이니 꼭 확인하세요!',
        tokens: [
          { h: '电影票', p: 'diànyǐngpiào', t: [4, 3, 4], m: '영화표' },
          { h: '中间靠后', p: 'zhōngjiān kàohòu', t: [1, 1, 4, 4], m: '가운데 약간 뒤쪽' }
        ]
      },
      {
        id: 'll6',
        hanzi: '请问，你们健身房可以办次卡或者体验卡吗？',
        pinyin: 'Qǐngwèn, nǐmen jiànshēnfáng kěyǐ bàn cìkǎ huòzhě tǐyànkǎ ma?',
        koPron: '칭원, 니먼 젠션팡 커이 반 츠카 후어저 티옌카 마',
        meaning: '헬스장 일일권(횟수권)이나 체험권 끊을 수 있나요?',
        literal: '당신네 헬스장 횟수 카드나 체험 카드 만들 수 있나요?',
        textbook: '请问这里支持单次健身吗？',
        streetTip: '단기 체류나 출장 중 운동할 때 次卡(횟수권)·单次体验(1회 체험)을 물어보면 됩니다.',
        tokens: [
          { h: '健身房', p: 'jiànshēnfáng', t: [4, 1, 2], m: '헬스장(피트니스)' },
          { h: '次卡', p: 'cìkǎ', t: [4, 3], m: '횟수권(일일권)' },
          { h: '体验卡', p: 'tǐyànkǎ', t: [3, 4, 3], m: '체험권' }
        ]
      },
      {
        id: 'll7',
        hanzi: '今晚去唱K怎么样？我们开个中包吧！',
        pinyin: 'Jīnwǎn qù chàng K zěnmeyàng? Wǒmen kāi ge zhōngbāo ba!',
        koPron: '진완 취 창 K 전머양? 워먼 카이 거 종바오 바',
        meaning: '오늘 저녁에 노래방(KTV) 갈래? 중간 방 하나 잡자!',
        literal: '오늘 밤 K 노래하러 가는 거 어때? 우리 중형 룸 하나 열자!',
        textbook: '今天晚上去卡拉OK唱歌吧。',
        streetTip: '중국 젊은이들은 노래방 가는 걸 "唱K(창K)"라고 하고, 룸 크기는 小包/中包/大包라고 합니다.',
        tokens: [
          { h: '唱K', p: 'chàng K', t: [4, 1], m: '노래방 가다' },
          { h: '中包', p: 'zhōngbāo', t: [1, 1], m: '중형 룸' }
        ]
      },
      {
        id: 'll8',
        hanzi: '这家店的团购券怎么核销？',
        pinyin: 'Zhè jiā diàn de tuángòujuàn zěnme héxiāo?',
        koPron: '저 쟈 뎬 더 투안꼬우줸 전머 허샤오',
        meaning: '이 가게 할인 쿠폰(공동구매권) 어떻게 사용(스캔)하나요?',
        literal: '이 가게의 단체구매권 어떻게 검증 처리하나요?',
        textbook: '请问怎么使用网上的优惠券？',
        streetTip: '중국 생활의 치트키! 식당·마사지·미용실 결제 전 대중점평(大众点评)/메이퇀(美团)에서 团购券(할인권) 사서 "核销(QR 확인)"하면 20~40% 저렴해집니다!',
        tokens: [
          { h: '团购券', p: 'tuángòujuàn', t: [2, 4, 4], m: '모바일 할인쿠폰' },
          { h: '核销', p: 'héxiāo', t: [2, 1], m: '쿠폰 사용 처리하다' }
        ]
      },
      {
        id: 'll9',
        hanzi: '周末一起去公园露营或者骑车吧！',
        pinyin: 'Zhōumò yìqǐ qù gōngyuán lùyíng huòzhě qíchē ba!',
        koPron: '조우모 이치 취 공위엔 루잉 후어저 치처 바',
        meaning: '주말에 같이 공원 가서 캠핑하거나 자전거 타자!',
        literal: '주말 함께 공원 가서 노영 혹은 자전거 타자!',
        textbook: '周末我们去户外运动吧。',
        streetTip: '베이징 올림픽공원·차오양공원 주말 피크닉/자전거(骑行)는 현지인 최고 인기 여가입니다.',
        tokens: [
          { h: '露营', p: 'lùyíng', t: [4, 2], m: '캠핑하다' },
          { h: '骑车', p: 'qíchē', t: [2, 1], m: '자전거를 타다' }
        ]
      },
      {
        id: 'll10',
        hanzi: '谢谢，我不想办会员卡，这次单付就行。',
        pinyin: 'Xièxie, wǒ bù xiǎng bàn huìyuánkǎ, zhè cì dānfù jiù xíng.',
        koPron: '셰셰, 워 부 샹 반 훼이위엔카, 저 츠 단푸 쥬 싱',
        meaning: '감사하지만 회원권(정액권)은 안 만들게요, 이번 1회만 결제할게요.',
        literal: '고맙지만 회원카드 만들고 싶지 않아요, 이번 단일 지불이면 돼요.',
        textbook: '我不需要充值办卡，直接付本次费用。',
        streetTip: '중국 미용실·마사지샵에서 정액권(充卡/办卡) 권유가 들어올 때 깔끔하고 정중하게 거절하는 1등 생존 표현입니다!',
        tokens: [
          { h: '办会员卡', p: 'bàn huìyuánkǎ', t: [4, 4, 2, 3], m: '회원권을 만들다' },
          { h: '单付', p: 'dānfù', t: [1, 4], m: '1회만 단건 결제하다' }
        ]
      },
      {
        id: 'll11',
        hanzi: '你好，我想把预约改到明天下午三点，可以吗？',
        pinyin: 'Nǐhǎo, wǒ xiǎng bǎ yùyuē gǎi dào míngtiān xiàwǔ sān diǎn, kěyǐ ma?',
        koPron: '니하오, 워 샹 바 위위에 까이 따오 밍티엔 샤우 산 뎬, 커이 마',
        meaning: '안녕하세요, 예약을 내일 오후 3시로 바꾸고 싶은데 가능할까요?',
        literal: '안녕, 나 예약을 내일 오후 3시로 바꾸고 싶어요, 될까요?',
        textbook: '请问可以把我的预约时间改到明天下午三点吗？',
        streetTip: '미용실·마사지·네일샵 어디서나 통하는 예약 변경 만능 문장입니다.',
        tokens: [
          { h: '改到', p: 'gǎi dào', t: [3, 4], m: '~로 변경하다' },
          { h: '明天下午', p: 'míngtiān xiàwǔ', t: [2, 1, 4, 3], m: '내일 오후' }
        ]
      },
      {
        id: 'll12',
        hanzi: '我想剪个照片里这样的发型，发尾稍微打薄一点儿。',
        pinyin: 'Wǒ xiǎng jiǎn ge zhàopiàn lǐ zhèyàng de fàxíng, fàwěi shāowēi dǎbáo yìdiǎnr.',
        koPron: '워 샹 젠 거 자오피엔 리 저양 더 파싱, 파웨이 샤오웨이 다바오 이뎔',
        meaning: '사진 속 이런 스타일로 자르고 싶어요, 머리끝은 숱을 살짝만 쳐 주세요.',
        literal: '나 사진 속 이런 헤어스타일 자르고 싶어요, 머리 끝부분 조금 얇게 쳐 주세요.',
        textbook: '请参照这张照片帮我剪头发，发尾剪薄一些。',
        streetTip: '중국 미용실에선 말로 설명하기보다 사진 보여주고 "打薄一点儿(숱 좀 쳐 주세요)" 또는 "别打太薄(너무 치지 마세요)"만 덧붙이면 실패가 없습니다!',
        tokens: [
          { h: '发型', p: 'fàxíng', t: [4, 2], m: '헤어스타일' },
          { h: '打薄', p: 'dǎbáo', t: [3, 2], m: '(머리) 숱을 치다' }
        ]
      },
      {
        id: 'll13',
        hanzi: '不好意思，这次只需要洗剪吹，不用烫也不用染。',
        pinyin: 'Bù hǎoyìsi, zhè cì zhǐ xūyào xǐjiǎnchuī, búyòng tàng yě búyòng rǎn.',
        koPron: '부 하오이스, 저 츠 즈 쉬야오 시젠추이, 부용 탕 예 부용 란',
        meaning: '괜찮아요, 이번엔 샴푸·커트·드라이만 할게요, 펌이랑 염색은 안 할래요.',
        literal: '미안해요, 이번엔 감고 자르고 말리기만 필요해요, 펌도 염색도 필요 없어요.',
        textbook: '我今天只剪头发，不需要烫发或染发。',
        streetTip: '샴푸+커트+드라이를 묶어서 "洗剪吹(시젠추이)"라고 부릅니다. 추가 시술 권유를 깔끔히 거절할 때 최고예요.',
        tokens: [
          { h: '洗剪吹', p: 'xǐjiǎnchuī', t: [3, 3, 1], m: '샴푸·커트·드라이' },
          { h: '烫', p: 'tàng', t: [4], m: '파마하다' },
          { h: '染', p: 'rǎn', t: [3], m: '염색하다' }
        ]
      },
      {
        id: 'll14',
        hanzi: '师傅，按完足疗大概需要多长时间？房间里有热水喝吗？',
        pinyin: 'Shīfu, àn wán zúliáo dàgài xūyào duō cháng shíjiān? Fángjiān lǐ yǒu rèshuǐ hē ma?',
        koPron: '스푸, 안 완 주랴오 따까이 쉬야오 뚜어 창 스젠? 팡젠 리 요우 러쉐이 허 마',
        meaning: '관리사님, 발 마사지 다 받는 데 얼마나 걸려요? 방 안에 따뜻한 물 있나요?',
        literal: '기사님, 발 마사지 다 누르면 대략 얼마 시간 필요해요? 방 안에 뜨거운 물 마실 거 있나요?',
        textbook: '请问这次足疗项目时长是多久？可以来一杯热水吗？',
        streetTip: '발 마사지는 足疗(주랴오), 전신 안마는 推拿(투이나) 또는 全身按摩(취엔션 안모)라고 합니다.',
        tokens: [
          { h: '足疗', p: 'zúliáo', t: [2, 2], m: '발 마사지' },
          { h: '热水', p: 'rèshuǐ', t: [4, 3], m: '따뜻한 물, 뜨거운 물' }
        ]
      },
      {
        id: 'll15',
        hanzi: '请问，这场电影是原声中文字幕的吗？',
        pinyin: 'Qǐngwèn, zhè chǎng diànyǐng shì yuánshēng Zhōngwén zìmù de ma?',
        koPron: '칭원, 저 창 뎬잉 스 위엔셩 종원 쯔무 더 마',
        meaning: '실례지만 이 영화 원어 음성에 중국어 자막인가요?',
        literal: '여쭤볼게요, 이 회차 영화 원음 중문 자막인가요?',
        textbook: '请问这部电影是外语原声还是中文配音？',
        streetTip: '중국 영화관엔 더빙판(国语配音)과 원어 자막판(原声字幕)이 따로 상영되므로 예매 전 꼭 확인하세요!',
        tokens: [
          { h: '原声', p: 'yuánshēng', t: [2, 1], m: '원어(오리지널) 음성' },
          { h: '字幕', p: 'zìmù', t: [4, 4], m: '자막' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 발·전신 마사지샵에서 힐링하기',
      setting: '마사지 압을 조절하고 회원권 권유를 부드럽게 거절하며 쿠폰 결제하는 상황',
      turns: [
        { speaker: 'local', role: '관리사', hanzi: '您好，这个力度可以吗？哪里最累？', pinyin: 'Nínhǎo, zhège lìdù kěyǐ ma? Nǎli zuì lèi?', meaning: '안녕하세요, 이 강도 괜찮으세요? 어디가 제일 뻐근하세요?' },
        { speaker: 'me', role: '나', hanzi: '肩膀和脖子特别酸，麻烦重点按一下，力度稍微轻一点儿！', pinyin: 'Jiānbǎng hé bózi tèbié suān, máfan zhòngdiǎn àn yíxià, lìdù shāowēi qīng yìdiǎnr!', meaning: '어깨랑 목이 엄청 뻐근해서 집중적으로 풀어 주시고, 압은 살짝만 약하게 해 주세요!' },
        { speaker: 'local', role: '관리사', hanzi: '好嘞，这样舒服吧？我们现在办会员卡很划算哦。', pinyin: 'Hǎolei, zhèyàng shūfu ba? Wǒmen xiànzài bàn huìyuánkǎ hěn huásuàn o.', meaning: '네, 이 정도면 시원하시죠? 지금 회원권 끊으시면 아주 저렴해요.' },
        { speaker: 'me', role: '나', hanzi: '谢谢，我不想办卡，我有团购券，麻烦帮我核销一下就行！', pinyin: 'Xièxie, wǒ bù xiǎng bànkǎ, wǒ yǒu tuángòujuàn, máfan bāng wǒ héxiāo yíxià jiù xíng!', meaning: '감사하지만 회원권은 괜찮아요, 할인 쿠폰 있어서 그걸로 사용 처리해 주세요!' }
      ]
    }
  }
];
