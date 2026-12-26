export const CHAPTERS_BEGINNER = [
  {
    id: 'street-basics',
    number: 1,
    level: 'beginner',
    levelLabel: '초급',
    title: '길거리 인사 & 기본 생존',
    subtitle: '지나갈 때, 부탁, 거절, 길·화장실, 시간 묻기',
    category: '필수 생존',
    emoji: '👋',
    frequency: '최상 · 매일 사용',
    difficulty: '초급',
    phrases: [
      {
        id: 'sb1',
        hanzi: '不好意思，借过一下。',
        pinyin: 'Bù hǎoyìsi, jièguò yíxià.',
        koPron: '부 하오이스, 졔궈 이샤',
        meaning: '실례합니다, 좀 지나갈게요.',
        literal: '미안해요, 잠깐 길 좀 빌릴게요.',
        textbook: '对不起，请让我过去。',
        streetTip: '지하철·시장·엘리베이터에서 하루에도 수십 번 쓰는 필수 표현입니다. 급할 땐 "借过!"만 말해도 통합니다.',
        tokens: [
          { h: '不好意思', p: 'bù hǎoyìsi', t: [4, 3, 4, 0], m: '실례합니다, 죄송해요' },
          { h: '借过', p: 'jièguò', t: [4, 4], m: '잠깐 지나가다' },
          { h: '一下', p: 'yíxià', t: [2, 4], m: '잠깐, 좀' }
        ]
      },
      {
        id: 'sb2',
        hanzi: '没事儿，没事儿。',
        pinyin: 'Méishìr, méishìr.',
        koPron: '메이셜, 메이셜',
        meaning: '괜찮아요, 별일 아니에요.',
        literal: '일 없어요, 일 없어요.',
        textbook: '没关系。',
        streetTip: '북경 표준어의 상징인 얼화(儿化) 발음! "没关系"보다 훨씬 친근하고 따뜻한 현지 뉘앙스입니다.',
        tokens: [
          { h: '没事儿', p: 'méishìr', t: [2, 4, 0], m: '괜찮아요, 별일 없어요' }
        ]
      },
      {
        id: 'sb3',
        hanzi: '麻烦您一下。',
        pinyin: 'Máfan nín yíxià.',
        koPron: '마판 닌 이샤',
        meaning: '잠깐 실례 좀 할게요 / 부탁 좀 드릴게요.',
        literal: '당신을 잠깐 번거롭게 할게요.',
        textbook: '请问…',
        streetTip: '북경에서는 처음 보는 사람이나 어른에게 你 대신 您(닌)을 쓰면 훨씬 예의 바르고 호감을 얻습니다.',
        tokens: [
          { h: '麻烦', p: 'máfan', t: [2, 0], m: '번거롭게 하다, 부탁하다' },
          { h: '您', p: 'nín', t: [2], m: '당신(존칭)' },
          { h: '一下', p: 'yíxià', t: [2, 4], m: '잠깐' }
        ]
      },
      {
        id: 'sb4',
        hanzi: '不用了，谢谢！',
        pinyin: 'Búyòng le, xièxie!',
        koPron: '부용 러, 셰셰',
        meaning: '괜찮아요(필요 없어요), 감사합니다!',
        literal: '안 써도 돼요, 고마워요!',
        textbook: '我不需要，谢谢。',
        streetTip: '호객 행위, 영수증, 봉투, 추가 서비스를 부드럽게 거절할 때 만능으로 쓰는 한 마디입니다.',
        tokens: [
          { h: '不用了', p: 'búyòng le', t: [2, 4, 0], m: '필요 없어요, 됐어요' },
          { h: '谢谢', p: 'xièxie', t: [4, 0], m: '감사합니다' }
        ]
      },
      {
        id: 'sb5',
        hanzi: '听不太懂，能说慢点儿吗？',
        pinyin: 'Tīng bú tài dǒng, néng shuō màn diǎnr ma?',
        koPron: '팅 부 타이 동, 넝 슈어 만 뎔 마',
        meaning: '잘 못 알아들었어요, 좀 천천히 말씀해 주실래요?',
        literal: '듣기에 별로 이해 안 돼요, 느리게 좀 말할 수 있나요?',
        textbook: '我听不懂，请你再说一遍。',
        streetTip: '"听不懂"보다 "听不太懂"이 부드러워서 상대방이 친절하게 속도를 낮춰 다시 말해 줍니다.',
        tokens: [
          { h: '听不太懂', p: 'tīng bú tài dǒng', t: [1, 2, 4, 3], m: '잘 못 알아듣다' },
          { h: '能', p: 'néng', t: [2], m: '~할 수 있다' },
          { h: '说慢点儿', p: 'shuō màn diǎnr', t: [1, 4, 3, 0], m: '조금 천천히 말하다' },
          { h: '吗', p: 'ma', t: [0], m: '~인가요?' }
        ]
      },
      {
        id: 'sb6',
        hanzi: '打扰一下，卫生间在哪儿？',
        pinyin: 'Dǎrǎo yíxià, wèishēngjiān zài nǎr?',
        koPron: '다라오 이샤, 웨이셩젠 짜이 날',
        meaning: '실례합니다, 화장실이 어디에 있나요?',
        literal: '잠깐 방해할게요, 화장실이 어디에 있나요?',
        textbook: '请问厕所在哪里？',
        streetTip: '식당·쇼핑몰에서는 厕所보다 卫生间(웨이셩젠)이나 洗手间(시쇼우젠)이 훨씬 깔끔한 표현입니다.',
        tokens: [
          { h: '打扰', p: 'dǎrǎo', t: [3, 3], m: '방해하다, 실례하다' },
          { h: '卫生间', p: 'wèishēngjiān', t: [4, 1, 1], m: '화장실' },
          { h: '在哪儿', p: 'zài nǎr', t: [4, 3, 0], m: '어디에 있다' }
        ]
      },
      {
        id: 'sb7',
        hanzi: '请问，这儿可以充电吗？',
        pinyin: 'Qǐngwèn, zhèr kěyǐ chōngdiàn ma?',
        koPron: '칭원, 절 커이 총뎬 마',
        meaning: '실례지만 여기서 휴대폰 충전할 수 있나요?',
        literal: '여쭤볼게요, 여기 충전 가능한가요?',
        textbook: '请问这里有电源插座吗？',
        streetTip: '중국 카페·식당엔 공유 보조배터리(充电宝, 총뎬바오) 대여기가 거의 다 있어서 "有充电宝吗？"도 아주 자주 씁니다.',
        tokens: [
          { h: '这儿', p: 'zhèr', t: [4, 0], m: '여기' },
          { h: '可以', p: 'kěyǐ', t: [3, 3], m: '~할 수 있다' },
          { h: '充电', p: 'chōngdiàn', t: [1, 4], m: '충전하다' }
        ]
      },
      {
        id: 'sb8',
        hanzi: '稍等一下，我马上来。',
        pinyin: 'Shāoděng yíxià, wǒ mǎshàng lái.',
        koPron: '샤오덩 이샤, 워 마샹 라이',
        meaning: '잠시만 기다려 주세요, 금방 갈게요.',
        literal: '잠깐 기다려요, 나 곧 와요.',
        textbook: '请等我一会儿，我立刻过去。',
        streetTip: '약속 장소에 거의 도착했거나 계산대에서 앱을 켜는 동안 쓰는 자연스러운 구어입니다.',
        tokens: [
          { h: '稍等', p: 'shāoděng', t: [1, 3], m: '잠시 기다리다' },
          { h: '马上', p: 'mǎshàng', t: [3, 4], m: '금방, 곧' },
          { h: '来', p: 'lái', t: [2], m: '오다(가다)' }
        ]
      },
      {
        id: 'sb9',
        hanzi: '这个用中文怎么说？',
        pinyin: 'Zhège yòng Zhōngwén zěnme shuō?',
        koPron: '저거 용 종원 전머 슈어',
        meaning: '이거 중국어로 어떻게 말해요?',
        literal: '이것 중국어를 사용해 어떻게 말하나요?',
        textbook: '请问这个东西的中文名称是什么？',
        streetTip: '길거리나 식당에서 모르는 물건이나 메뉴를 가리키며 현지인에게 바로 배울 때 쓰는 만능 질문입니다.',
        tokens: [
          { h: '这个', p: 'zhège', t: [4, 0], m: '이것' },
          { h: '用中文', p: 'yòng Zhōngwén', t: [4, 1, 2], m: '중국어로' },
          { h: '怎么说', p: 'zěnme shuō', t: [3, 0, 1], m: '어떻게 말하다' }
        ]
      },
      {
        id: 'sb10',
        hanzi: '太感谢您了，帮大忙了！',
        pinyin: 'Tài gǎnxiè nín le, bāng dàmáng le!',
        koPron: '타이 간셰 닌 러, 방 따망 러',
        meaning: '정말 감사합니다, 큰 도움 주셨어요!',
        literal: '너무 감사해요, 큰 도움을 주셨어요!',
        textbook: '非常感谢你的帮助。',
        streetTip: '단순한 谢谢보다 훨씬 진심이 담겨 현지인들이 매우 기뻐하는 북경식 감사 표현입니다.',
        tokens: [
          { h: '太感谢', p: 'tài gǎnxiè', t: [4, 3, 4], m: '정말 감사하다' },
          { h: '帮大忙', p: 'bāng dàmáng', t: [1, 4, 2], m: '큰 도움을 주다' }
        ]
      },
      {
        id: 'sb11',
        hanzi: '不好意思，您刚才说什么？能再说一遍吗？',
        pinyin: 'Bù hǎoyìsi, nín gāngcái shuō shénme? Néng zài shuō yí biàn ma?',
        koPron: '부 하오이스, 닌 깡차이 슈어 션머? 넝 짜이 슈어 이 비엔 마',
        meaning: '죄송한데 방금 뭐라고 하셨나요? 한 번만 다시 말씀해 주실래요?',
        literal: '미안해요, 당신 방금 무슨 말 했나요? 다시 한 번 말할 수 있나요?',
        textbook: '对不起，我没听清，请再重复一遍。',
        streetTip: '시끄러운 길거리나 지하철에서 못 들었을 때 "再说一遍(짜이 슈어 이 비엔)"만 정중히 붙여도 바로 다시 말해 줍니다.',
        tokens: [
          { h: '刚才', p: 'gāngcái', t: [1, 2], m: '방금, 아까' },
          { h: '再说一遍', p: 'zài shuō yí biàn', t: [4, 1, 2, 4], m: '한 번 더 말하다' }
        ]
      },
      {
        id: 'sb12',
        hanzi: '请问，您能帮我写一下或者发我微信吗？',
        pinyin: 'Qǐngwèn, nín néng bāng wǒ xiě yíxià huòzhě fā wǒ Wēixìn ma?',
        koPron: '칭원, 닌 넝 방 워 셰 이샤 후어저 파 워 웨이신 마',
        meaning: '죄송하지만 한 번 적어 주시거나 제 위챗으로 보내 주실래요?',
        literal: '여쭤볼게요, 저를 도와 잠깐 쓰거나 제 위챗으로 보내줄 수 있나요?',
        textbook: '请你把地址写下来告诉我。',
        streetTip: '주소나 지명, 고유명사가 안 들릴 때 한자로 적어 달라고 하면 번역기·지도 검색이 훨씬 정확해집니다.',
        tokens: [
          { h: '写一下', p: 'xiě yíxià', t: [3, 2, 4], m: '잠깐 적다' },
          { h: '或者', p: 'huòzhě', t: [4, 3], m: '혹은, 아니면' },
          { h: '微信', p: 'Wēixìn', t: [1, 4], m: '위챗(WeChat)' }
        ]
      },
      {
        id: 'sb13',
        hanzi: '打扰一下，附近有便利店吗？走过去远不远？',
        pinyin: 'Dǎrǎo yíxià, fùjìn yǒu biànlìdiàn ma? Zǒu guòqù yuǎn bu yuǎn?',
        koPron: '다라오 이샤, 푸진 요우 비엔리뎬 마? 조우 궈취 위엔 부 위엔',
        meaning: '실례합니다, 이 근처에 편의점 있나요? 걸어가기 먼가요?',
        literal: '잠깐 실례할게요, 근처에 편의점 있나요? 걸어 넘어가기 먼가요 안 먼가요?',
        textbook: '请问这附近有没有便利店？步行需要多久？',
        streetTip: '방향뿐 아니라 "走过去远不远(걸어가기 멀어요?)"를 같이 물으면 걸어갈지 택시 탈지 바로 판단할 수 있어요.',
        tokens: [
          { h: '附近', p: 'fùjìn', t: [4, 4], m: '근처, 부근' },
          { h: '便利店', p: 'biànlìdiàn', t: [4, 4, 4], m: '편의점' },
          { h: '走过去', p: 'zǒu guòqù', t: [3, 4, 0], m: '걸어가다' }
        ]
      },
      {
        id: 'sb14',
        hanzi: '不好意思，请问现在几点了？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn xiànzài jǐ diǎn le?',
        koPron: '부 하오이스, 칭원 시엔짜이 지 뎬 러',
        meaning: '실례합니다, 지금 몇 시인가요?',
        literal: '미안해요, 여쭤볼게요 지금 몇 시 됐나요?',
        textbook: '请问现在是什么时间？',
        streetTip: '휴대폰 배터리가 나갔을 때 가장 간단하게 시간을 묻는 일상 표현입니다.',
        tokens: [
          { h: '现在', p: 'xiànzài', t: [4, 4], m: '지금, 현재' },
          { h: '几点了', p: 'jǐ diǎn le', t: [3, 3, 0], m: '몇 시인가요' }
        ]
      },
      {
        id: 'sb15',
        hanzi: '抱歉，我今天不太方便，改天再说吧。',
        pinyin: 'Bàoqiàn, wǒ jīntiān bú tài fāngbiàn, gǎitiān zài shuō ba.',
        koPron: '바오치엔, 워 진티엔 부 타이 팡비엔, 까이티엔 짜이 슈어 바',
        meaning: '죄송한데 오늘은 좀 곤란해요, 다음에 다시 얘기해요.',
        literal: '미안해요, 나 오늘 별로 편하지 않아요, 다른 날 다시 말해요.',
        textbook: '对不起，我今天没空，下次再约吧。',
        streetTip: '직접적으로 "안 돼요(不行)"라고 하기보다 "不太方便(좀 곤란해요)"이라고 하면 중국에서 훨씬 부드러운 정중한 거절이 됩니다.',
        tokens: [
          { h: '抱歉', p: 'bàoqiàn', t: [4, 4], m: '죄송하다, 미안하다' },
          { h: '不太方便', p: 'bú tài fāngbiàn', t: [2, 4, 1, 4], m: '좀 곤란하다, 편치 않다' },
          { h: '改天', p: 'gǎitiān', t: [3, 1], m: '다음에, 다른 날' }
        ]
      },
      {
        id: 'sb16',
        hanzi: '不好意思，刚才是我看错了，真对不住！',
        pinyin: 'Bù hǎoyìsi, gāngcái shì wǒ kàncuò le, zhēn duìbuzhù!',
        koPron: '부 하오이스, 깡차이 스 워 칸추어 러, 전 뚜이부주',
        meaning: '죄송해요, 아까 제가 잘못 봤네요, 정말 미안합니다!',
        literal: '미안해요, 방금 내가 잘못 봤어요, 진짜 면목 없어요!',
        textbook: '对不起，刚才我看错了。',
        streetTip: '"真对不住(전 뚜이부주)"는 베이징 사람들이 진심으로 미안할 때 쓰는 정감 있는 사과 표현입니다.',
        tokens: [
          { h: '看错了', p: 'kàncuò le', t: [4, 4, 0], m: '잘못 보다' },
          { h: '对不住', p: 'duìbuzhù', t: [4, 0, 4], m: '미안하다, 면목 없다' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 지하철역에서 길 묻기',
      setting: '사람이 붐비는 환승역에서 지나가다 길을 물어보는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '不好意思，借过一下。', pinyin: 'Bù hǎoyìsi, jièguò yíxià.', meaning: '실례합니다, 좀 지나갈게요.' },
        { speaker: 'local', role: '현지인', hanzi: '没事儿，您先过。', pinyin: 'Méishìr, nín xiān guò.', meaning: '괜찮아요, 먼저 지나가세요.' },
        { speaker: 'me', role: '나', hanzi: '麻烦您一下，卫生间在哪儿？', pinyin: 'Máfan nín yíxià, wèishēngjiān zài nǎr?', meaning: '잠깐 부탁드릴게요, 화장실이 어디에 있나요?' },
        { speaker: 'local', role: '현지인', hanzi: '往前走左转就看到了。', pinyin: 'Wǎng qián zǒu zuǒ zhuǎn jiù kàndào le.', meaning: '앞으로 가서 왼쪽으로 돌면 바로 보여요.' },
        { speaker: 'me', role: '나', hanzi: '太感谢您了，帮大忙了！', pinyin: 'Tài gǎnxiè nín le, bāng dàmáng le!', meaning: '정말 감사합니다, 큰 도움 주셨어요!' }
      ]
    }
  },
  {
    id: 'restaurant',
    number: 2,
    level: 'beginner',
    levelLabel: '초급',
    title: '식당 & 길거리 음식',
    subtitle: 'QR 주문, 맵기·고수 조절, 웨이팅, 포장, 계산',
    category: '먹거리',
    emoji: '🥟',
    frequency: '최상 · 하루 3번',
    difficulty: '초급',
    phrases: [
      {
        id: 'rs1',
        hanzi: '扫码点单吗？',
        pinyin: 'Sǎomǎ diǎndān ma?',
        koPron: '사오마 뎬단 마',
        meaning: 'QR코드 찍고 주문하나요?',
        literal: '코드를 스캔해서 주문하나요?',
        textbook: '请给我菜单。',
        streetTip: '중국 식당 대부분이 테이블 위 QR(二维码)을 위챗/알리페이로 스캔해 주문합니다.',
        tokens: [
          { h: '扫码', p: 'sǎomǎ', t: [3, 3], m: 'QR 스캔하다' },
          { h: '点单', p: 'diǎndān', t: [3, 1], m: '주문하다' },
          { h: '吗', p: 'ma', t: [0], m: '~인가요?' }
        ]
      },
      {
        id: 'rs2',
        hanzi: '老板，你们这儿招牌菜是什么？',
        pinyin: 'Lǎobǎn, nǐmen zhèr zhāopáicài shì shénme?',
        koPron: '라오반, 니먼 절 자오파이차이 스 션머',
        meaning: '사장님, 여기 대표 메뉴가 뭐예요?',
        literal: '사장님, 여기 간판 요리가 무엇인가요?',
        textbook: '请问有什么推荐的菜？',
        streetTip: '招牌菜(자오파이차이)는 가게의 간판 시그니처 메뉴를 뜻합니다.',
        tokens: [
          { h: '老板', p: 'lǎobǎn', t: [3, 3], m: '사장님' },
          { h: '招牌菜', p: 'zhāopáicài', t: [1, 2, 4], m: '대표 메뉴' },
          { h: '是什么', p: 'shì shénme', t: [4, 2, 0], m: '무엇인가요' }
        ]
      },
      {
        id: 'rs3',
        hanzi: '微辣就行，不要香菜。',
        pinyin: 'Wēilà jiù xíng, búyào xiāngcài.',
        koPron: '웨이라 쥬 싱, 부야오 샹차이',
        meaning: '약간 맵게 해 주시고, 고수는 빼 주세요.',
        literal: '약간 매운 거면 되고, 고수 원치 않아요.',
        textbook: '请做微辣的，不要放香菜。',
        streetTip: '맵기: 免辣(안 맵게) · 微辣(약간) · 中辣(보통) · 特辣(아주 맵게). 파 빼달라면 不要葱!',
        tokens: [
          { h: '微辣', p: 'wēilà', t: [1, 4], m: '약간 매운맛' },
          { h: '就行', p: 'jiù xíng', t: [4, 2], m: '~이면 돼요' },
          { h: '不要', p: 'búyào', t: [2, 4], m: '빼주세요' },
          { h: '香菜', p: 'xiāngcài', t: [1, 4], m: '고수(샹차이)' }
        ]
      },
      {
        id: 'rs4',
        hanzi: '别太咸，少放点儿油。',
        pinyin: 'Bié tài xián, shǎo fàng diǎnr yóu.',
        koPron: '볘 타이 셴, 샤오 팡 뎔 요우',
        meaning: '너무 짜지 않게, 기름 좀 적게 넣어 주세요.',
        literal: '너무 짜지 마세요, 기름을 조금 적게 넣으세요.',
        textbook: '请做得清淡一点。',
        streetTip: '볶음요리가 짭짤하고 기름질 때 주문과 동시에 꼭 덧붙이는 마법의 한 마디입니다.',
        tokens: [
          { h: '别太咸', p: 'bié tài xián', t: [2, 4, 2], m: '너무 짜지 않게' },
          { h: '少放点儿', p: 'shǎo fàng diǎnr', t: [3, 4, 3, 0], m: '조금 적게 넣다' },
          { h: '油', p: 'yóu', t: [2], m: '기름' }
        ]
      },
      {
        id: 'rs5',
        hanzi: '吃不完，帮我打包吧。',
        pinyin: 'Chī bu wán, bāng wǒ dǎbāo ba.',
        koPron: '츠 부 완, 방 워 다바오 바',
        meaning: '다 못 먹겠어요, 포장 좀 해 주세요.',
        literal: '다 먹을 수 없어요, 나 포장 좀 도와줘요.',
        textbook: '我想把剩下的菜带走。',
        streetTip: '중국에서는 남은 음식을 포장(打包)해 가는 문화가 매우 자연스럽습니다.',
        tokens: [
          { h: '吃不完', p: 'chī bu wán', t: [1, 0, 2], m: '다 못 먹다' },
          { h: '帮我', p: 'bāng wǒ', t: [1, 3], m: '저 좀 ~해 주세요' },
          { h: '打包', p: 'dǎbāo', t: [3, 1], m: '포장하다' }
        ]
      },
      {
        id: 'rs6',
        hanzi: '服务员，买单！',
        pinyin: 'Fúwùyuán, mǎidān!',
        koPron: '푸우위엔, 마이단',
        meaning: '여기요, 계산할게요!',
        literal: '직원분, 계산서 살게요!',
        textbook: '请问一共多少钱？',
        streetTip: '계산할 땐 "买单(마이단)" 또는 "结账(졔장)" 둘 다 북경에서 매일 씁니다.',
        tokens: [
          { h: '服务员', p: 'fúwùyuán', t: [2, 4, 2], m: '직원분(여기요)' },
          { h: '买单', p: 'mǎidān', t: [3, 1], m: '계산하다' }
        ]
      },
      {
        id: 'rs7',
        hanzi: '请问，现在需要排队吗？前面还有几桌？',
        pinyin: 'Qǐngwèn, xiànzài xūyào páiduì ma? Qiánmiàn hái yǒu jǐ zhuō?',
        koPron: '칭원, 시엔짜이 쉬야오 파이뛔이 마? 치엔미엔 하이 요우 지 주어',
        meaning: '지금 줄 서야 하나요? 앞에 몇 팀(테이블) 남았나요?',
        literal: '지금 대기해야 하나요? 앞에 아직 몇 테이블 있나요?',
        textbook: '请问需要等位吗？',
        streetTip: '중국 인기 맛집은 대기표(取号)를 뽑고 "小桌(1~2인) / 中桌(3~4인) / 大桌(5인+)"로 나눕니다.',
        tokens: [
          { h: '排队', p: 'páiduì', t: [2, 4], m: '줄 서다, 웨이팅하다' },
          { h: '前面', p: 'qiánmiàn', t: [2, 4], m: '앞에' },
          { h: '几桌', p: 'jǐ zhuō', t: [3, 1], m: '몇 테이블' }
        ]
      },
      {
        id: 'rs8',
        hanzi: '麻烦再加一副碗筷和纸巾。',
        pinyin: 'Máfan zài jiā yí fù wǎnkuài hé zhǐjīn.',
        koPron: '마판 짜이 쟈 이 푸 완콰이 허 즈진',
        meaning: '죄송하지만 앞접시·젓가락 한 세트랑 휴지 좀 더 주세요.',
        literal: '번거롭지만 그릇·젓가락 한 벌과 휴지 추가해 주세요.',
        textbook: '请再给我一套餐具和餐巾纸。',
        streetTip: '중국 식당에서는 휴지(纸巾)가 1~2위안 유료인 곳도 많으니 참고하세요!',
        tokens: [
          { h: '再加', p: 'zài jiā', t: [4, 1], m: '더 추가하다' },
          { h: '碗筷', p: 'wǎnkuài', t: [3, 4], m: '그릇과 젓가락' },
          { h: '纸巾', p: 'zhǐjīn', t: [3, 1], m: '휴지, 티슈' }
        ]
      },
      {
        id: 'rs9',
        hanzi: '这个份量大不大？两个人点几个菜够吃？',
        pinyin: 'Zhège fènliàng dà bu dà? Liǎng gè rén diǎn jǐ gè cài gòu chī?',
        koPron: '저거 펀량 따 부 따? 량 거 런 뎬 지 거 차이 꼬우 츠',
        meaning: '이거 양이 많은가요? 둘이서 몇 가지 시키면 충분할까요?',
        literal: '이것 분량이 크나요? 두 사람이 요리 몇 개 시키면 먹기에 충분할까요?',
        textbook: '这道菜的分量多吗？',
        streetTip: '북경(북방) 식당은 요리 1접시 양이 꽤 많아서 보통 인원수+1개 또는 2인 2~3개면 배부릅니다.',
        tokens: [
          { h: '份量', p: 'fènliàng', t: [4, 4], m: '양, 분량' },
          { h: '点几个菜', p: 'diǎn jǐ gè cài', t: [3, 3, 4, 4], m: '요리 몇 개를 시키다' },
          { h: '够吃', p: 'gòu chī', t: [4, 1], m: '먹기에 충분하다' }
        ]
      },
      {
        id: 'rs10',
        hanzi: '麻烦给我来杯冰水，或者常温的也行。',
        pinyin: 'Máfan gěi wǒ lái bēi bīngshuǐ, huòzhě chángwēn de yě xíng.',
        koPron: '마판 게이 워 라이 베이 빙쉐이, 후어저 창원 더 예 싱',
        meaning: '찬물 한 잔만 주세요, 아니면 미지근한 물도 괜찮아요.',
        literal: '번거롭지만 나에게 얼음물 한 잔 줘요, 혹은 상온도 괜찮아요.',
        textbook: '请给我一杯凉水。',
        streetTip: '중국 식당은 기본으로 뜨거운 물(热水)이나 차를 줍니다. 찬물을 원하면 꼭 "冰水(빙쉐이)"라고 요청하세요!',
        tokens: [
          { h: '冰水', p: 'bīngshuǐ', t: [1, 3], m: '찬물, 얼음물' },
          { h: '或者', p: 'huòzhě', t: [4, 3], m: '혹은, 아니면' },
          { h: '常温的', p: 'chángwēn de', t: [2, 1, 0], m: '상온의(미지근한)' }
        ]
      },
      {
        id: 'rs11',
        hanzi: '你好，我们提前订了位，姓金，两位。',
        pinyin: 'Nǐhǎo, wǒmen tíqián dìng le wèi, xìng Jīn, liǎng wèi.',
        koPron: '니하오, 워먼 티치엔 띵 러 웨이, 싱 진, 량 웨이',
        meaning: '안녕하세요, 미리 자리 예약했어요, 성은 김이고 두 명이에요.',
        literal: '안녕, 우리 미리 자리 정했어요, 성이 김, 두 분.',
        textbook: '你好，我预约了两个人的座位，我姓金。',
        streetTip: '중국 식당 입장할 때 "订了位(예약했어요)" + 성씨(姓~) + 인원수(两位/三位) 순으로 말하면 바로 안내받습니다.',
        tokens: [
          { h: '提前', p: 'tíqián', t: [2, 2], m: '미리, 사전에' },
          { h: '订了位', p: 'dìng le wèi', t: [4, 0, 4], m: '자리를 예약했다' },
          { h: '两位', p: 'liǎng wèi', t: [3, 4], m: '두 분(두 명)' }
        ]
      },
      {
        id: 'rs12',
        hanzi: '请问，有靠窗或者安静一点儿的位子吗？',
        pinyin: 'Qǐngwèn, yǒu kàochuāng huòzhě ānjìng yìdiǎnr de wèizi ma?',
        koPron: '칭원, 요우 카오촹 후어저 안징 이뎔 더 웨이즈 마',
        meaning: '실례지만 창가 자리나 좀 조용한 자리 있을까요?',
        literal: '여쭤볼게요, 창에 기대거나 조금 조용한 자리 있나요?',
        textbook: '请问有靠窗户的座位吗？',
        streetTip: '구어에서는 座位보다 "位子(웨이즈)"를 훨씬 자주 씁니다. 단체 룸을 원할 땐 "有包间吗(바오젠 있나요)?"라고 하세요.',
        tokens: [
          { h: '靠窗', p: 'kàochuāng', t: [4, 1], m: '창가' },
          { h: '安静', p: 'ānjìng', t: [1, 4], m: '조용하다' },
          { h: '位子', p: 'wèizi', t: [4, 0], m: '자리, 좌석' }
        ]
      },
      {
        id: 'rs13',
        hanzi: '不好意思，我不吃牛肉，这道菜里有牛肉吗？',
        pinyin: 'Bù hǎoyìsi, wǒ bù chī niúròu, zhè dào cài lǐ yǒu niúròu ma?',
        koPron: '부 하오이스, 워 부 츠 뉴로우, 저 따오 차이 리 요우 뉴로우 마',
        meaning: '죄송한데 제가 소고기를 안 먹어요, 이 요리에 소고기가 들어가나요?',
        literal: '미안해요, 나 소고기 안 먹어요, 이 요리 안에 소고기 있나요?',
        textbook: '请问这道菜含有牛肉吗？我不吃牛肉。',
        streetTip: '돼지고기(猪肉), 해산물(海鲜), 땅콩(花生) 등 못 먹는 재료만 바꿔서 바로 응용할 수 있습니다.',
        tokens: [
          { h: '牛肉', p: 'niúròu', t: [2, 4], m: '소고기' },
          { h: '这道菜', p: 'zhè dào cài', t: [4, 4, 4], m: '이 요리' }
        ]
      },
      {
        id: 'rs14',
        hanzi: '服务员，麻烦再加一份米饭，谢谢！',
        pinyin: 'Fúwùyuán, máfan zài jiā yí fèn mǐfàn, xièxie!',
        koPron: '푸우위엔, 마판 짜이 쟈 이 펀 미판, 셰셰',
        meaning: '저기요, 공깃밥 하나만 더 추가해 주세요, 감사합니다!',
        literal: '직원분, 번거롭지만 밥 1인분 더 추가해요, 고마워요!',
        textbook: '请再来一碗白米饭。',
        streetTip: '메뉴 추가할 땐 무조건 "再加一份~(짜이 쟈 이 펀 ~)"! 공깃밥은 米饭(미판), 면은 面条(미엔탸오)입니다.',
        tokens: [
          { h: '再加', p: 'zài jiā', t: [4, 1], m: '더 추가하다' },
          { h: '一份', p: 'yí fèn', t: [2, 4], m: '1인분, 한 개' },
          { h: '米饭', p: 'mǐfàn', t: [3, 4], m: '쌀밥, 공깃밥' }
        ]
      },
      {
        id: 'rs15',
        hanzi: '不好意思，我们点的菜还没齐，麻烦催一下。',
        pinyin: 'Bù hǎoyìsi, wǒmen diǎn de cài hái méi qí, máfan cuī yíxià.',
        koPron: '부 하오이스, 워먼 뎬 더 차이 하이 메이 치, 마판 추이 이샤',
        meaning: '실례지만 저희가 시킨 음식이 아직 다 안 나왔어요, 주방에 좀 확인(독촉)해 주세요.',
        literal: '미안해요, 우리 주문한 요리 아직 다 안 갖춰졌어요, 좀 재촉해 주세요.',
        textbook: '请问我们点的菜什么时候能上齐？',
        streetTip: '"催一下(추이 이샤 — 좀 재촉해 주세요)"는 바쁜 중국 식당에서 음식이 늦을 때 가장 자연스럽고 효과적인 말입니다.',
        tokens: [
          { h: '还没齐', p: 'hái méi qí', t: [2, 2, 2], m: '아직 다 안 나왔다' },
          { h: '催一下', p: 'cuī yíxià', t: [1, 2, 4], m: '좀 재촉하다, 확인하다' }
        ]
      },
      {
        id: 'rs16',
        hanzi: '这个汤可以免费加汤吗？',
        pinyin: 'Zhège tāng kěyǐ miǎnfèi jiātāng ma?',
        koPron: '저거 탕 커이 미엔페이 쟈탕 마',
        meaning: '이 국물(육수) 무료로 리필되나요?',
        literal: '이 탕 무료로 탕 추가할 수 있나요?',
        textbook: '请问可以免费续汤吗？',
        streetTip: '훠궈(火锅)나 국수집에서 육수 리필할 때 "加汤(쟈탕)"! 찻물 리필은 "加水(쟈쉐이)"라고 합니다.',
        tokens: [
          { h: '免费', p: 'miǎnfèi', t: [3, 4], m: '무료' },
          { h: '加汤', p: 'jiātāng', t: [1, 1], m: '육수·국물을 추가하다' }
        ]
      }
    ],
    dialogue: {
      title: '후통(胡同) 골목 국수집에서 주문하기',
      setting: '베이징 로컬 맛집에서 대표 메뉴를 시키고 맛을 조절하는 상황',
      turns: [
        { speaker: 'local', role: '사장님', hanzi: '几位？坐里边儿吧。', pinyin: 'Jǐ wèi? Zuò lǐbiānr ba.', meaning: '몇 분이세요? 안쪽에 앉으세요.' },
        { speaker: 'me', role: '나', hanzi: '一位。老板，扫码点单吗？', pinyin: 'Yí wèi. Lǎobǎn, sǎomǎ diǎndān ma?', meaning: '한 명이요. 사장님, QR로 주문하나요?' },
        { speaker: 'local', role: '사장님', hanzi: '直接跟我说就行，吃点儿什么？', pinyin: 'Zhíjiē gēn wǒ shuō jiù xíng, chī diǎnr shénme?', meaning: '저한테 바로 말씀하시면 돼요, 뭐 드실래요?' },
        { speaker: 'me', role: '나', hanzi: '来一碗牛肉面，微辣就行，不要香菜。', pinyin: 'Lái yì wǎn niúròumiàn, wēilà jiù xíng, búyào xiāngcài.', meaning: '우육면 한 그릇 주세요, 약간 맵게 해 주시고 고수는 빼 주세요.' },
        { speaker: 'local', role: '사장님', hanzi: '好嘞，马上就好！', pinyin: 'Hǎolei, mǎshàng jiù hǎo!', meaning: '알겠습니다, 금방 나와요!' }
      ]
    }
  },
  {
    id: 'cafe-milktea',
    number: 3,
    level: 'beginner',
    levelLabel: '초급',
    title: '카페 & 밀크티 커스텀',
    subtitle: '얼음·당도·토핑, 우유 변경, 테이크아웃, 와이파이',
    category: '먹거리',
    emoji: '🧋',
    frequency: '높음 · 매일 카페',
    difficulty: '초급',
    phrases: [
      {
        id: 'cf1',
        hanzi: '来一杯冰美式，带走。',
        pinyin: 'Lái yì bēi bīng měishì, dàizǒu.',
        koPron: '라이 이 베이 빙 메이쓰, 따이조우',
        meaning: '아이스 아메리카노 한 잔 주세요, 테이크아웃이요.',
        literal: '아이스 아메리카노 한 잔 와요, 가져가요.',
        textbook: '我要一杯冰美式咖啡，外带。',
        streetTip: '먹고 갈 땐 "堂食(탕스)", 가져갈 땐 "带走(따이조우)" 또는 "打包(다바오)"!',
        tokens: [
          { h: '来一杯', p: 'lái yì bēi', t: [2, 4, 1], m: '한 잔 주세요' },
          { h: '冰美式', p: 'bīng měishì', t: [1, 3, 4], m: '아이스 아메리카노' },
          { h: '带走', p: 'dàizǒu', t: [4, 3], m: '테이크아웃' }
        ]
      },
      {
        id: 'cf2',
        hanzi: '少冰，三分糖。',
        pinyin: 'Shǎo bīng, sānfēn táng.',
        koPron: '샤오 빙, 싼펀 탕',
        meaning: '얼음 적게, 당도 30%로 해 주세요.',
        literal: '적은 얼음, 3할 설탕.',
        textbook: '请少放一点冰和糖。',
        streetTip: '당도: 无糖(0%) · 三分糖(30%) · 半糖(50%) · 七分糖(70%) · 正常糖(100%).',
        tokens: [
          { h: '少冰', p: 'shǎo bīng', t: [3, 1], m: '얼음 적게' },
          { h: '三分糖', p: 'sānfēn táng', t: [1, 1, 2], m: '당도 30%' }
        ]
      },
      {
        id: 'cf3',
        hanzi: '去冰，做热的也行。',
        pinyin: 'Qù bīng, zuò rè de yě xíng.',
        koPron: '취 빙, 쭤 러 더 예 싱',
        meaning: '얼음 빼 주세요, 따뜻하게 해 주셔도 괜찮아요.',
        literal: '얼음 제거, 뜨거운 걸로 만들어도 괜찮아요.',
        textbook: '不要冰块，或者请给我热的。',
        streetTip: '去冰은 얼음만 빼고 차갑게 주는 옵션! 따뜻한 건 热饮(러인).',
        tokens: [
          { h: '去冰', p: 'qù bīng', t: [4, 1], m: '얼음 빼기' },
          { h: '做热的', p: 'zuò rè de', t: [4, 4, 0], m: '따뜻하게 만들다' },
          { h: '也行', p: 'yě xíng', t: [3, 2], m: '~도 괜찮다' }
        ]
      },
      {
        id: 'cf4',
        hanzi: '有Wi-Fi吗？密码是多少？',
        pinyin: 'Yǒu Wi-Fi ma? Mìmǎ shì duōshao?',
        koPron: '요우 와이파이 마? 미마 스 뚜어샤오',
        meaning: '와이파이 있나요? 비밀번호가 뭐예요?',
        literal: 'Wi-Fi 있나요? 비밀번호는 얼마인가요?',
        textbook: '请问无线网络的密码是什么？',
        streetTip: '중국에서도 Wi-Fi는 그대로 영어로 발음합니다.',
        tokens: [
          { h: '有', p: 'yǒu', t: [3], m: '있다' },
          { h: '密码', p: 'mìmǎ', t: [4, 3], m: '비밀번호' },
          { h: '是多少', p: 'shì duōshao', t: [4, 1, 0], m: '무엇인가요' }
        ]
      },
      {
        id: 'cf5',
        hanzi: '帮我加热一下这个面包。',
        pinyin: 'Bāng wǒ jiārè yíxià zhège miànbāo.',
        koPron: '방 워 쟈러 이샤 저거 멘바오',
        meaning: '이 빵 좀 데워 주실래요?',
        literal: '나 이 빵 잠깐 가열하는 것 좀 도와줘요.',
        textbook: '请帮我把这个面包热一下。',
        streetTip: '빵집·카페 어디서나 "加热一下(쟈러 이샤)"면 따뜻하게 데워 줍니다.',
        tokens: [
          { h: '帮我', p: 'bāng wǒ', t: [1, 3], m: '저 좀 ~해 주세요' },
          { h: '加热', p: 'jiārè', t: [1, 4], m: '데우다' },
          { h: '面包', p: 'miànbāo', t: [4, 1], m: '빵' }
        ]
      },
      {
        id: 'cf6',
        hanzi: '大概还要等多久？',
        pinyin: 'Dàgài hái yào děng duōjiǔ?',
        koPron: '따까이 하이 야오 덩 뚜어쥬',
        meaning: '대략 얼마나 더 기다려야 하나요?',
        literal: '대략 아직 얼마나 오래 기다려야 하나요?',
        textbook: '我的饮料什么时候好？',
        streetTip: '인기 밀크티 매장(헤이티·차지·루이싱) 대기 시간 확인할 때 딱입니다.',
        tokens: [
          { h: '大概', p: 'dàgài', t: [4, 4], m: '대략' },
          { h: '还要', p: 'hái yào', t: [2, 4], m: '아직 더 ~해야 하다' },
          { h: '等多久', p: 'děng duōjiǔ', t: [3, 1, 3], m: '얼마나 기다리다' }
        ]
      },
      {
        id: 'cf7',
        hanzi: '牛奶可以换成燕麦奶吗？',
        pinyin: 'Niúnǎi kěyǐ huànchéng yànmàinǎi ma?',
        koPron: '뉴나이 커이 환청 옌마이나이 마',
        meaning: '우유를 오트밀크(귀리우유)로 바꿀 수 있나요?',
        literal: '우유 귀리우유로 바꿀 수 있나요?',
        textbook: '可以把牛奶替换成燕麦奶吗？',
        streetTip: '두유는 豆奶(떠우나이), 코코넛밀크(생코코넛라떼!)는 椰奶(예나이) 또는 生椰拿铁(셩예나티에)!',
        tokens: [
          { h: '牛奶', p: 'niúnǎi', t: [2, 3], m: '우유' },
          { h: '换成', p: 'huànchéng', t: [4, 2], m: '~로 바꾸다' },
          { h: '燕麦奶', p: 'yànmàinǎi', t: [4, 4, 3], m: '귀리우유(오트밀크)' }
        ]
      },
      {
        id: 'cf8',
        hanzi: '再加一份珍珠和芝士奶盖。',
        pinyin: 'Zài jiā yí fèn zhēnzhū hé zhīshì nǎigài.',
        koPron: '짜이 쟈 이 펀 전주 허 즈쓰 나이까이',
        meaning: '타피오카 펄이랑 치즈폼 하나씩 추가해 주세요.',
        literal: '펄 1인분과 치즈 밀크폼 더 추가해요.',
        textbook: '请帮我额外加珍珠和奶盖。',
        streetTip: '인기 토핑: 珍珠(펄), 椰果(코코넛젤리), 芋圆(타로볼), 芝士奶盖(치즈폼)!',
        tokens: [
          { h: '一份', p: 'yí fèn', t: [2, 4], m: '한 개(토핑 1회분)' },
          { h: '珍珠', p: 'zhēnzhū', t: [1, 1], m: '타피오카 펄' },
          { h: '芝士奶盖', p: 'zhīshì nǎigài', t: [1, 4, 3, 4], m: '치즈폼(밀크폼)' }
        ]
      },
      {
        id: 'cf9',
        hanzi: '要大杯的，双份浓缩。',
        pinyin: 'Yào dàbēi de, shuāngfèn nóngsuō.',
        koPron: '야오 따베이 더, 슈앙펀 농수어',
        meaning: '라지 사이즈로 주시고 투샷(더블샷)으로 해 주세요.',
        literal: '큰 컵으로 원해요, 더블 에스프레소.',
        textbook: '我要大杯，加两份浓缩咖啡。',
        streetTip: '사이즈: 中杯(미디엄) · 大杯(라지) · 超大杯(벤티). 샷 추가는 "加一份浓缩(쟈 이 펀 농수어)".',
        tokens: [
          { h: '大杯', p: 'dàbēi', t: [4, 1], m: '라지 사이즈' },
          { h: '双份', p: 'shuāngfèn', t: [1, 4], m: '더블, 두 배' },
          { h: '浓缩', p: 'nóngsuō', t: [2, 1], m: '에스프레소 샷' }
        ]
      },
      {
        id: 'cf10',
        hanzi: '麻烦给我一根粗吸管和杯托。',
        pinyin: 'Máfan gěi wǒ yì gēn cū xīguǎn hé bēituō.',
        koPron: '마판 게이 워 이 건 추 시관 허 베이투어',
        meaning: '굵은 빨대 하나랑 컵 캐리어 좀 주세요.',
        literal: '번거롭지만 나에게 굵은 빨대 하나와 컵 받침 줘요.',
        textbook: '请给我吸管和打包托。',
        streetTip: '펄 들어간 밀크티엔 粗吸管(굵은 빨대), 일반 음료엔 细吸管(가는 빨대), 여러 잔 들 땐 杯托(캐리어) 또는 打包袋(음료 봉투)!',
        tokens: [
          { h: '粗吸管', p: 'cū xīguǎn', t: [1, 1, 3], m: '굵은 빨대' },
          { h: '杯托', p: 'bēituō', t: [1, 1], m: '컵 홀더/캐리어' }
        ]
      },
      {
        id: 'cf11',
        hanzi: '不好意思，有低因咖啡吗？晚上喝怕睡不着。',
        pinyin: 'Bù hǎoyìsi, yǒu dīyīn kāfēi ma? Wǎnshang hē pà shuì bu zháo.',
        koPron: '부 하오이스, 요우 띠인 카페이 마? 완샹 허 파 쉐이 부 자오',
        meaning: '실례지만 디카페인 커피 있나요? 저녁에 마시면 잠 안 올까 봐요.',
        literal: '미안해요, 저카페인 커피 있나요? 밤에 마시면 잠 못 잘까 봐 걱정이에요.',
        textbook: '请问你们提供无咖啡因咖啡吗？',
        streetTip: '중국 카페에서는 디카페인을 "低因(띠인)" 또는 "无咖啡因(우 카페이인)"이라고 합니다.',
        tokens: [
          { h: '低因咖啡', p: 'dīyīn kāfēi', t: [1, 1, 1, 1], m: '디카페인 커피' },
          { h: '睡不着', p: 'shuì bu zháo', t: [4, 0, 2], m: '잠이 안 오다' }
        ]
      },
      {
        id: 'cf12',
        hanzi: '我在这儿喝，请问有带插座的座位吗？',
        pinyin: 'Wǒ zài zhèr hē, qǐngwèn yǒu dài chāzuò de zuòwèi ma?',
        koPron: '워 짜이 절 허, 칭원 요우 따이 차줘 더 쭤웨이 마',
        meaning: '여기서 마실 건데, 콘센트 있는 자리 있나요?',
        literal: '나 여기서 마셔요, 콘센트 딸린 좌석 있나요?',
        textbook: '我在店里用，请问哪里有电源插座？',
        streetTip: '매장 이용은 "在这儿喝(짜이 절 허)" 또는 "堂食(탕스)", 콘센트는 "插座(차줘)"입니다.',
        tokens: [
          { h: '在这儿喝', p: 'zài zhèr hē', t: [4, 4, 0, 1], m: '매장에서 마시다' },
          { h: '插座', p: 'chāzuò', t: [1, 4], m: '콘센트' },
          { h: '座位', p: 'zuòwèi', t: [4, 4], m: '좌석, 자리' }
        ]
      },
      {
        id: 'cf13',
        hanzi: '请问，这款奶茶喝起来会很甜吗？',
        pinyin: 'Qǐngwèn, zhè kuǎn nǎichá hē qǐlái huì hěn tián ma?',
        koPron: '칭원, 저 콴 나이차 허 치라이 훼이 헌 티엔 마',
        meaning: '실례지만 이 밀크티 마셔 보면 많이 달까요?',
        literal: '여쭤볼게요, 이 종류 밀크티 마시기에 매우 달까요?',
        textbook: '请问这杯奶茶甜度高吗？',
        streetTip: '중국 밀크티는 기본 당도(全糖)가 꽤 달아서 꼭 확인하고 三分糖(30%)이나 不另外加糖(추가 당 없음)을 추천해요!',
        tokens: [
          { h: '这款', p: 'zhè kuǎn', t: [4, 3], m: '이 제품/메뉴' },
          { h: '奶茶', p: 'nǎichá', t: [3, 2], m: '밀크티' },
          { h: '喝起来', p: 'hē qǐlái', t: [1, 3, 2], m: '마셔 보기에' }
        ]
      },
      {
        id: 'cf14',
        hanzi: '不好意思，我刚才点的是去冰，这杯有冰块。',
        pinyin: 'Bù hǎoyìsi, wǒ gāngcái diǎn de shì qùbīng, zhè bēi yǒu bīngkuài.',
        koPron: '부 하오이스, 워 깡차이 뎬 더 스 취빙, 저 베이 요우 빙콰이',
        meaning: '죄송한데 제가 방금 얼음 빼고 주문했는데, 이 잔에 얼음이 들어 있어요.',
        literal: '미안해요, 나 방금 시킨 게 얼음 제거인데, 이 컵에 얼음 조각이 있어요.',
        textbook: '对不起，您做错了，我点的是去冰的。',
        streetTip: '커스텀 주문이 잘못 나왔을 때 감정 섞지 않고 차분히 사실만 말하면 바로 새로 만들어 줍니다.',
        tokens: [
          { h: '去冰', p: 'qùbīng', t: [4, 1], m: '얼음 빼기' },
          { h: '冰块', p: 'bīngkuài', t: [1, 4], m: '얼음 조각' }
        ]
      },
      {
        id: 'cf15',
        hanzi: '麻烦帮我分两个杯子装，谢谢！',
        pinyin: 'Máfan bāng wǒ fēn liǎng gè bēizi zhuāng, xièxie!',
        koPron: '마판 방 워 펀 량 거 베이즈 좡, 셰셰',
        meaning: '죄송하지만 컵 두 개로 나눠 담아 주실 수 있을까요, 감사합니다!',
        literal: '번거롭지만 나를 도와 두 개 컵으로 나누어 담아 줘요, 고마워요!',
        textbook: '请帮我分成两杯。',
        streetTip: '아이나 일행과 음료를 나눠 마실 때 유용합니다. 빈 컵 하나만 필요하면 "给个空杯子(게이 거 콩 베이즈)"!',
        tokens: [
          { h: '分两个', p: 'fēn liǎng gè', t: [1, 3, 4], m: '두 개로 나누다' },
          { h: '杯子', p: 'bēizi', t: [1, 0], m: '컵, 잔' }
        ]
      },
      {
        id: 'cf16',
        hanzi: '我用小程序提前下单了，来取一下。',
        pinyin: 'Wǒ yòng xiǎochéngxù tíqián xiàdān le, lái qǔ yíxià.',
        koPron: '워 용 샤오청쉬 티치엔 샤단 러, 라이 취 이샤',
        meaning: '미니프로그램으로 미리 주문해 뒀어요, 픽업하러 왔습니다.',
        literal: '나 미니프로그램 써서 미리 주문했어요, 찾으러 왔어요.',
        textbook: '我在手机上已经点好单了，来拿饮品。',
        streetTip: '루이싱(瑞幸)·헤이티(喜茶)·바왕차지(霸王茶姬) 등 중국 카페는 위챗 小程序(미니프로그램) 사전 주문이 기본입니다!',
        tokens: [
          { h: '小程序', p: 'xiǎochéngxù', t: [3, 2, 4], m: '위챗 미니프로그램' },
          { h: '下单', p: 'xiàdān', t: [4, 1], m: '주문하다' },
          { h: '取一下', p: 'qǔ yíxià', t: [3, 2, 4], m: '픽업하다, 찾아가다' }
        ]
      }
    ],
    dialogue: {
      title: '산리툰(三里屯) 밀크티 매장에서',
      setting: '시그니처 밀크티를 취향대로 커스텀해서 주문하는 상황',
      turns: [
        { speaker: 'local', role: '직원', hanzi: '您好，喝点儿什么？', pinyin: 'Nínhǎo, hē diǎnr shénme?', meaning: '안녕하세요, 뭐 마시겠어요?' },
        { speaker: 'me', role: '나', hanzi: '来一杯珍珠奶茶，带走。', pinyin: 'Lái yì bēi zhēnzhū nǎichá, dàizǒu.', meaning: '버블티 한 잔 주세요, 테이크아웃이요.' },
        { speaker: 'local', role: '직원', hanzi: '冰度和甜度有要求吗？', pinyin: 'Bīngdù hé tiándù yǒu yāoqiú ma?', meaning: '얼음과 당도는 어떻게 해 드릴까요?' },
        { speaker: 'me', role: '나', hanzi: '少冰，三分糖就行。大概还要等多久？', pinyin: 'Shǎo bīng, sānfēn táng jiù xíng. Dàgài hái yào děng duōjiǔ?', meaning: '얼음 적게, 당도 30%로 해 주세요. 대략 얼마나 더 기다리나요?' },
        { speaker: 'local', role: '직원', hanzi: '前面还有三杯，五分钟左右。', pinyin: 'Qiánmiàn hái yǒu sān bēi, wǔ fēnzhōng zuǒyòu.', meaning: '앞에 세 잔 있어서 5분 정도 걸려요.' }
      ]
    }
  },
  {
    id: 'convenience-delivery',
    number: 4,
    level: 'beginner',
    levelLabel: '초급',
    title: '편의점 & 배달(와이마이)',
    subtitle: '봉투, 전자레인지, 배달 기사님 통화, 쿠폰',
    category: '쇼핑·생활',
    emoji: '🛵',
    frequency: '높음 · 일상 밀착',
    difficulty: '초급',
    phrases: [
      {
        id: 'cd1',
        hanzi: '要袋子吗？不用了，我自己有。',
        pinyin: 'Yào dàizi ma? Búyòng le, wǒ zìjǐ yǒu.',
        koPron: '야오 따이즈 마? 부용 러, 워 쯔지 요우',
        meaning: '(봉투 필요하세요?) 괜찮아요, 제 거 있어요.',
        literal: '봉투 원해요? 필요 없어요, 나 스스로 있어요.',
        textbook: '我不需要塑料袋。',
        streetTip: '편의점 계산대에서 직원이 100% 물어보는 질문이 "要袋子吗？"입니다.',
        tokens: [
          { h: '袋子', p: 'dàizi', t: [4, 0], m: '봉투, 가방' },
          { h: '不用了', p: 'búyòng le', t: [2, 4, 0], m: '필요 없어요' },
          { h: '我自己有', p: 'wǒ zìjǐ yǒu', t: [3, 4, 3, 3], m: '제가 가지고 있어요' }
        ]
      },
      {
        id: 'cd2',
        hanzi: '麻烦帮我微波炉热一下。',
        pinyin: 'Máfan bāng wǒ wēibōlú rè yíxià.',
        koPron: '마판 방 워 웨이보루 러 이샤',
        meaning: '죄송하지만 전자레인지에 좀 데워 주세요.',
        literal: '번거롭지만 나 전자레인지로 잠깐 데우는 것 좀 도와줘요.',
        textbook: '请用微波炉帮我加热。',
        streetTip: '편의점 도시락·주먹밥 살 때 "热一下"만 말해도 바로 데워 줍니다.',
        tokens: [
          { h: '微波炉', p: 'wēibōlú', t: [1, 1, 2], m: '전자레인지' },
          { h: '热一下', p: 'rè yíxià', t: [4, 2, 4], m: '잠깐 데우다' }
        ]
      },
      {
        id: 'cd3',
        hanzi: '外卖放门口就行，谢谢！',
        pinyin: 'Wàimài fàng ménkǒu jiù xíng, xièxie!',
        koPron: '와이마이 팡 먼코우 쥬 싱, 셰셰',
        meaning: '배달 음식 문 앞에 두고 가시면 돼요, 감사합니다!',
        literal: '배달 문 입구에 놓으면 돼요, 고마워요!',
        textbook: '请把外卖放在门外。',
        streetTip: '호텔 투숙 시엔 "放前台(프런트에 둬 주세요)" 또는 "放外卖柜(배달 보관함에 넣어 주세요)"!',
        tokens: [
          { h: '外卖', p: 'wàimài', t: [4, 4], m: '배달 음식' },
          { h: '放门口', p: 'fàng ménkǒu', t: [4, 2, 3], m: '문 앞에 두다' },
          { h: '就行', p: 'jiù xíng', t: [4, 2], m: '~이면 돼요' }
        ]
      },
      {
        id: 'cd4',
        hanzi: '到了给我打个电话。',
        pinyin: 'Dào le gěi wǒ dǎ ge diànhuà.',
        koPron: '따오 러 게이 워 다 거 뎬화',
        meaning: '도착하면 전화 한 통 주세요.',
        literal: '도착했으면 나에게 전화 하나 걸어 주세요.',
        textbook: '到达以后请打电话通知我。',
        streetTip: '배달 앱 요청사항이나 택배 기사님에게 아주 자주 씁니다.',
        tokens: [
          { h: '到了', p: 'dào le', t: [4, 0], m: '도착하면' },
          { h: '打个电话', p: 'dǎ ge diànhuà', t: [3, 0, 4, 4], m: '전화 한 통 걸다' }
        ]
      },
      {
        id: 'cd5',
        hanzi: '这个现在打折吗？',
        pinyin: 'Zhège xiànzài dǎzhé ma?',
        koPron: '저거 시엔짜이 다저 마',
        meaning: '이거 지금 할인하나요?',
        literal: '이것 지금 할인 중인가요?',
        textbook: '这个商品有优惠吗？',
        streetTip: '중국 할인 표기: "八折(8折)"은 원가의 80% 가격, 즉 20% 할인입니다!',
        tokens: [
          { h: '现在', p: 'xiànzài', t: [4, 4], m: '지금' },
          { h: '打折', p: 'dǎzhé', t: [3, 2], m: '할인하다' }
        ]
      },
      {
        id: 'cd6',
        hanzi: '不好意思，有零钱换一下吗？',
        pinyin: 'Bù hǎoyìsi, yǒu língqián huàn yíxià ma?',
        koPron: '부 하오이스, 요우 링치엔 환 이샤 마',
        meaning: '실례합니다, 잔돈 좀 바꿀 수 있을까요?',
        literal: '미안해요, 잔돈 잠깐 바꿀 거 있나요?',
        textbook: '请问可以把这张大钞换成零钱吗？',
        streetTip: '모바일 결제가 대세라 100위안 현금 거스름돈이 없는 가게가 많으니 미리 확인하세요.',
        tokens: [
          { h: '零钱', p: 'língqián', t: [2, 2], m: '잔돈' },
          { h: '换一下', p: 'huàn yíxià', t: [4, 2, 4], m: '잠깐 바꾸다' }
        ]
      },
      {
        id: 'cd7',
        hanzi: '第二件半价对吧？那我拿两个。',
        pinyin: 'Dì èr jiàn bànjià duì ba? Nà wǒ ná liǎng gè.',
        koPron: '띠 얼 젠 반쟈 뛔이 바? 나 워 나 량 거',
        meaning: '두 번째 상품 반값 맞죠? 그럼 두 개로 살게요.',
        literal: '두 번째 건 반가격 맞죠? 그럼 내가 두 개 챙길게요.',
        textbook: '请问第二个是半价优惠吗？',
        streetTip: '편의점(로손·세븐일레븐·패밀리마트) 1+1은 "买一送一(마이 이 쏭 이)", 두 번째 반값은 "第二件半价"!',
        tokens: [
          { h: '第二件', p: 'dì èr jiàn', t: [4, 4, 4], m: '두 번째 상품' },
          { h: '半价', p: 'bànjià', t: [4, 4], m: '반값' },
          { h: '拿两个', p: 'ná liǎng gè', t: [2, 3, 4], m: '두 개 가져가다' }
        ]
      },
      {
        id: 'cd8',
        hanzi: '麻烦给两双一次性筷子和勺子。',
        pinyin: 'Máfan gěi liǎng shuāng yícìxìng kuàizi hé sháozi.',
        koPron: '마판 게이 량 슈앙 이츠싱 콰이즈 허 샤오즈',
        meaning: '일회용 젓가락 두 개랑 숟가락 좀 주세요.',
        literal: '번거롭지만 일회용 젓가락 두 켤레와 숟가락 줘요.',
        textbook: '请给我餐具。',
        streetTip: '편의점 컵라면이나 도시락 살 때 포크는 叉子(차즈), 숟가락은 勺子(샤오즈)!',
        tokens: [
          { h: '一次性', p: 'yícìxìng', t: [2, 4, 4], m: '일회용' },
          { h: '筷子', p: 'kuàizi', t: [4, 0], m: '젓가락' },
          { h: '勺子', p: 'sháozi', t: [2, 0], m: '숟가락' }
        ]
      },
      {
        id: 'cd9',
        hanzi: '师傅，麻烦帮我放在酒店前台外卖架上。',
        pinyin: 'Shīfu, máfan bāng wǒ fàng zài jiǔdiàn qiántái wàimàijià shàng.',
        koPron: '스푸, 마판 방 워 팡 짜이 쥬뎬 치엔타이 와이마이쟈 샹',
        meaning: '기사님, 호텔 프런트 배달 선반에 올려놔 주세요.',
        literal: '기사님, 호텔 프런트 배달 거치대 위에 놓는 것 좀 도와줘요.',
        textbook: '请把外卖交到酒店前台。',
        streetTip: '중국 호텔은 배달 로봇이 올라오거나 로비 外卖架(배달 선반)에 두는 경우가 많아 여행 시 필수 표현입니다.',
        tokens: [
          { h: '酒店前台', p: 'jiǔdiàn qiántái', t: [3, 4, 2, 2], m: '호텔 프런트' },
          { h: '外卖架', p: 'wàimàijià', t: [4, 4, 4], m: '배달 음식 선반' }
        ]
      },
      {
        id: 'cd10',
        hanzi: '不好意思，取餐码是多少？',
        pinyin: 'Bù hǎoyìsi, qǔcānmǎ shì duōshao?',
        koPron: '부 하오이스, 취찬마 스 뚜어샤오',
        meaning: '실례지만 픽업 번호(수령 코드)가 몇 번인가요?',
        literal: '미안해요, 음식 찾는 번호가 얼마인가요?',
        textbook: '请问我的取餐号码是什么？',
        streetTip: '배달 보관함이나 패스트푸드점·카페 픽업대에서 번호 확인할 때 꼭 씁니다.',
        tokens: [
          { h: '取餐码', p: 'qǔcānmǎ', t: [3, 1, 3], m: '음식 픽업 번호' },
          { h: '是多少', p: 'shì duōshao', t: [4, 1, 0], m: '몇 번인가요' }
        ]
      },
      {
        id: 'cd11',
        hanzi: '不好意思，麻烦给我拿两串关东煮，加点儿汤。',
        pinyin: 'Bù hǎoyìsi, máfan gěi wǒ ná liǎng chuàn guāndōngzhǔ, jiā diǎnr tāng.',
        koPron: '부 하오이스, 마판 게이 워 나 량 촨 꽌똥주, 쟈 뎔 탕',
        meaning: '실례지만 어묵(오뎅) 두 꼬치 주시고 국물도 좀 담아 주세요.',
        literal: '미안해요, 나에게 관동주 두 꼬치 집어주고 탕 좀 더해 주세요.',
        textbook: '我要两串关东煮，请多放一些汤。',
        streetTip: '중국 편의점(로손·세븐일레븐·패밀리마트) 야식 최강자 关东煮(오뎅)! 꼬치 단위는 串(촨)입니다.',
        tokens: [
          { h: '两串', p: 'liǎng chuàn', t: [3, 4], m: '두 꼬치' },
          { h: '关东煮', p: 'guāndōngzhǔ', t: [1, 1, 3], m: '편의점 어묵(오뎅)' },
          { h: '加点儿汤', p: 'jiā diǎnr tāng', t: [1, 3, 0, 1], m: '국물 좀 더 넣다' }
        ]
      },
      {
        id: 'cd12',
        hanzi: '不好意思，请问这儿可以借充电宝吗？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn zhèr kěyǐ jiè chōngdiànbǎo ma?',
        koPron: '부 하오이스, 칭원 절 커이 졔 총뎬바오 마',
        meaning: '실례지만 여기서 공유 보조배터리 빌릴 수 있나요?',
        literal: '미안해요, 여기 보조배터리 빌릴 수 있나요?',
        textbook: '请问这里有共享充电宝可以租借吗？',
        streetTip: '편의점 카운터 옆에 거의 다 充电宝 대여기가 있습니다. 위챗/알리페이로 QR 찍으면 바로 튀어나옵니다.',
        tokens: [
          { h: '借', p: 'jiè', t: [4], m: '빌리다' },
          { h: '充电宝', p: 'chōngdiànbǎo', t: [1, 4, 3], m: '보조배터리' }
        ]
      },
      {
        id: 'cd13',
        hanzi: '师傅，不好意思我填错地址了，能改送到旁边那栋楼吗？',
        pinyin: 'Shīfu, bù hǎoyìsi wǒ tiáncuò dìzhǐ le, néng gǎi sòng dào pángbiān nà dòng lóu ma?',
        koPron: '스푸, 부 하오이스 워 티엔추어 띠즈 러, 넝 까이 송 따오 팡비엔 나 똥 로우 마',
        meaning: '기사님, 죄송한데 주소를 잘못 적었어요, 바로 옆 건물로 바꿔서 배달해 주실 수 있나요?',
        literal: '기사님, 미안해요 나 주소 잘못 기입했어요, 옆 그 건물로 바꿔 보낼 수 있나요?',
        textbook: '对不起，我的收货地址写错了，可以改送一下吗？',
        streetTip: '배달 주소를 잘못 입력했을 때 바로 전화해서 "填错地址了(주소 잘못 적었어요)"라고 말하면 빠르게 해결됩니다.',
        tokens: [
          { h: '填错', p: 'tiáncuò', t: [2, 4], m: '잘못 기입하다' },
          { h: '地址', p: 'dìzhǐ', t: [4, 3], m: '주소' },
          { h: '旁边', p: 'pángbiān', t: [2, 1], m: '옆, 바로 옆' }
        ]
      },
      {
        id: 'cd14',
        hanzi: '不好意思，小票不用了，谢谢！',
        pinyin: 'Bù hǎoyìsi, xiǎopiào búyòng le, xièxie!',
        koPron: '부 하오이스, 샤오피아오 부용 러, 셰셰',
        meaning: '괜찮아요, 영수증은 안 주셔도 돼요, 감사합니다!',
        literal: '미안해요, 작은 표(영수증) 필요 없어요, 고마워요!',
        textbook: '我不需要购物小票，谢谢。',
        streetTip: '편의점·마트 계산 후 직원이 "要小票吗(영수증 드릴까요)?"라고 물을 때 즉답하는 한 마디입니다.',
        tokens: [
          { h: '小票', p: 'xiǎopiào', t: [3, 4], m: '영수증' },
          { h: '不用了', p: 'búyòng le', t: [2, 4, 0], m: '필요 없어요, 됐어요' }
        ]
      },
      {
        id: 'cd15',
        hanzi: '外卖送晚了没关系，您路上慢点儿骑，注意安全！',
        pinyin: 'Wàimài sòng wǎn le méi guānxi, nín lùshang màn diǎnr qí, zhùyì ānquán!',
        koPron: '와이마이 송 완 러 메이 꽌시, 닌 루샹 만 뎔 치, 주이 안취엔',
        meaning: '배달 좀 늦어도 괜찮아요, 오시는 길 천천히 안전운전하세요!',
        literal: '배달 늦게 보내도 관계없어요, 길 위에서 좀 천천히 타세요, 안전 주의해요!',
        textbook: '外卖晚到没关系，请您注意交通安全。',
        streetTip: '비 오는 날이나 점심 피크에 배달 기사님께 이 말을 건네면 정말 따뜻하게 감사해합니다.',
        tokens: [
          { h: '外卖', p: 'wàimài', t: [4, 4], m: '배달 음식' },
          { h: '注意安全', p: 'zhùyì ānquán', t: [4, 4, 1, 2], m: '안전에 주의하다' }
        ]
      },
      {
        id: 'cd16',
        hanzi: '请问，这个便当盒能直接放微波炉里吗？',
        pinyin: 'Qǐngwèn, zhège biàndānghé néng zhíjiē fàng wēibōlú lǐ ma?',
        koPron: '칭원, 저거 비엔땅허 넝 즈졔 팡 웨이보루 리 마',
        meaning: '실례지만 이 도시락 용기 전자레인지에 바로 넣어도 되나요?',
        literal: '여쭤볼게요, 이 도시락 통 바로 전자레인지 안에 넣을 수 있나요?',
        textbook: '请问这个餐盒可以直接微波加热吗？',
        streetTip: '편의점 도시락·죽을 사서 집이나 숙소에서 데워 먹을 때 꼭 확인하면 좋은 질문입니다.',
        tokens: [
          { h: '便当盒', p: 'biàndānghé', t: [4, 1, 2], m: '도시락 용기' },
          { h: '直接', p: 'zhíjiē', t: [2, 1], m: '바로, 직접' },
          { h: '微波炉', p: 'wēibōlú', t: [1, 1, 2], m: '전자레인지' }
        ]
      }
    ],
    dialogue: {
      title: '배달(外卖) 기사님과 전화 통화하기',
      setting: '호텔 로비나 집 문 앞으로 시킨 배달이 도착해 전화가 온 상황',
      turns: [
        { speaker: 'local', role: '기사님', hanzi: '喂，您好，您的外卖到了！', pinyin: 'Wéi, nínhǎo, nín de wàimài dào le!', meaning: '여보세요, 안녕하세요, 배달 도착했습니다!' },
        { speaker: 'me', role: '나', hanzi: '好的，放门口就行，谢谢！', pinyin: 'Hǎo de, fàng ménkǒu jiù xíng, xièxie!', meaning: '네, 문 앞에 두고 가시면 돼요, 감사합니다!' },
        { speaker: 'local', role: '기사님', hanzi: '好的，已经放门口了，记得趁热吃啊。', pinyin: 'Hǎo de, yǐjīng fàng ménkǒu le, jìde chènrè chī a.', meaning: '네, 문 앞에 뒀습니다. 식기 전에 드세요!' },
        { speaker: 'me', role: '나', hanzi: '辛苦了！', pinyin: 'Xīnkǔ le!', meaning: '고생하셨습니다!' }
      ]
    }
  },
  {
    id: 'mart-market',
    number: 5,
    level: 'beginner',
    levelLabel: '초급',
    title: '마트 & 전통시장 장보기',
    subtitle: '무게(근) 계량, 신선도 확인, 진열대 찾기, 셀프계산',
    category: '쇼핑·생활',
    emoji: '🛒',
    frequency: '높음 · 생활 장보기',
    difficulty: '초급',
    phrases: [
      {
        id: 'mm1',
        hanzi: '请问，生活用品区在几层？',
        pinyin: 'Qǐngwèn, shēnghuó yòngpǐn qū zài jǐ céng?',
        koPron: '칭원, 셩후어 용핀 취 짜이 지 청',
        meaning: '실례지만 생필품 코너가 몇 층에 있나요?',
        literal: '여쭤볼게요, 생활용품 구역이 몇 층에 있나요?',
        textbook: '请问日用品在哪里卖？',
        streetTip: '대형 마트(허마·월마트·우메이)에서 生鲜区(신선식품), 零食区(과자), 饮料区(음료)로 바꿔 물어보세요.',
        tokens: [
          { h: '生活用品', p: 'shēnghuó yòngpǐn', t: [1, 2, 4, 3], m: '생활용품' },
          { h: '区', p: 'qū', t: [1], m: '구역, 코너' },
          { h: '几层', p: 'jǐ céng', t: [3, 2], m: '몇 층' }
        ]
      },
      {
        id: 'mm2',
        hanzi: '这个苹果多少钱一斤？',
        pinyin: 'Zhège píngguǒ duōshao qián yì jīn?',
        koPron: '저거 핑궈 뚜어샤오 치엔 이 진',
        meaning: '이 사과 한 근(500g)에 얼마예요?',
        literal: '이 사과 1근에 얼마인가요?',
        textbook: '请问苹果的价格是多少？',
        streetTip: '중국 마트와 시장은 kg이 아니라 **1斤(500g)** 단위 가격표가 기본입니다! 1kg은 1公斤(공진).',
        tokens: [
          { h: '苹果', p: 'píngguǒ', t: [2, 3], m: '사과' },
          { h: '多少钱', p: 'duōshao qián', t: [1, 0, 2], m: '얼마예요' },
          { h: '一斤', p: 'yì jīn', t: [4, 1], m: '한 근 (500g)' }
        ]
      },
      {
        id: 'mm3',
        hanzi: '麻烦帮我称一下这个，贴个价签。',
        pinyin: 'Máfan bāng wǒ chēng yíxià zhège, tiē ge jiàqiān.',
        koPron: '마판 방 워 청 이샤 저거, 티에 거 쟈치엔',
        meaning: '이거 무게 좀 재고 가격 스티커 붙여 주세요.',
        literal: '번거롭지만 이것 저울질하고 가격표 하나 붙여 주세요.',
        textbook: '请帮我称重。',
        streetTip: '중국 마트에서 과일·채소를 담으면 계산대 가기 전에 꼭 계량대(称重台)에서 무게를 재고 바코드(价签)를 붙여야 합니다!',
        tokens: [
          { h: '称一下', p: 'chēng yíxià', t: [1, 2, 4], m: '무게를 재다' },
          { h: '贴', p: 'tiē', t: [1], m: '붙이다' },
          { h: '价签', p: 'jiàqiān', t: [4, 1], m: '가격 바코드 스티커' }
        ]
      },
      {
        id: 'mm4',
        hanzi: '这西瓜甜不甜？能帮我挑一个吗？',
        pinyin: 'Zhè xīguā tián bu tián? Néng bāng wǒ tiāo yí gè ma?',
        koPron: '저 시과 티엔 부 티엔? 넝 방 워 티아오 이 거 마',
        meaning: '이 수박 달아요? 맛있는 걸로 하나 골라 주실래요?',
        literal: '이 수박 달아요 안 달아요? 나 하나 고르는 거 도와줄 수 있나요?',
        textbook: '请问西瓜新鲜吗？请帮我选一个。',
        streetTip: '과일 가게 아저씨에게 "帮我挑一个甜的(단 걸로 골라 주세요)"라고 하면 통통 두드려 제일 잘 익은 걸 골라 줍니다.',
        tokens: [
          { h: '西瓜', p: 'xīguā', t: [1, 1], m: '수박' },
          { h: '甜不甜', p: 'tián bu tián', t: [2, 0, 2], m: '달아요?' },
          { h: '挑一个', p: 'tiāo yí gè', t: [1, 2, 4], m: '하나 고르다' }
        ]
      },
      {
        id: 'mm5',
        hanzi: '这个保质期到什么时候？',
        pinyin: 'Zhège bǎozhìqī dào shénme shíhou?',
        koPron: '저거 바오즈치 따오 션머 스호우',
        meaning: '이거 유통기한이 언제까지예요?',
        literal: '이것 품질보증기간이 언제까지인가요?',
        textbook: '请问这个食品什么时候过期？',
        streetTip: '중국 식품은 보통 **生产日期(제조일자)** + **保质期(보관가능일수, 예: 12个月)**로 적혀 있으니 잘 확인하세요!',
        tokens: [
          { h: '保质期', p: 'bǎozhìqī', t: [3, 4, 1], m: '유통기한' },
          { h: '到什么时候', p: 'dào shénme shíhou', t: [4, 2, 0, 2, 0], m: '언제까지' }
        ]
      },
      {
        id: 'mm6',
        hanzi: '有没有大包装或者家庭装的？',
        pinyin: 'Yǒu méiyǒu dà bāozhuāng huòzhě jiātíngzhuāng de?',
        koPron: '요우 메이요우 따 바오주앙 후어저 쟈팅주앙 더',
        meaning: '대용량이나 패밀리팩으로 나온 거 있나요?',
        literal: '큰 포장 혹은 가정용 포장이 있나요?',
        textbook: '请问有更大规格的吗？',
        streetTip: '반대로 소포장은 小包装(샤오 바오주앙), 선물용은 礼盒装(리허주앙)!',
        tokens: [
          { h: '大包装', p: 'dà bāozhuāng', t: [4, 1, 1], m: '대용량 포장' },
          { h: '家庭装', p: 'jiātíngzhuāng', t: [1, 2, 1], m: '패밀리팩' }
        ]
      },
      {
        id: 'mm7',
        hanzi: '自助结账机在哪边？',
        pinyin: 'Zìzhù jiézhàngjī zài nǎbiān?',
        koPron: '쯔주 졔장지 짜이 나비엔',
        meaning: '셀프 계산대가 어느 쪽에 있나요?',
        literal: '자율 계산기가 어느 쪽에 있나요?',
        textbook: '请问自助收银台在哪里？',
        streetTip: '중국 대형 마트는 셀프 계산대(自助结账)가 줄이 훨씬 짧아 알리페이/위챗페이로 10초 만에 계산 끝납니다.',
        tokens: [
          { h: '自助', p: 'zìzhù', t: [4, 4], m: '셀프, 자율' },
          { h: '结账机', p: 'jiézhàngjī', t: [2, 4, 1], m: '계산기(키오스크)' },
          { h: '在哪边', p: 'zài nǎbiān', t: [4, 3, 1], m: '어느 쪽에 있다' }
        ]
      },
      {
        id: 'mm8',
        hanzi: '麻烦给我来半斤排骨，帮我剁成小块。',
        pinyin: 'Máfan gěi wǒ lái bàn jīn páigǔ, bāng wǒ duò chéng xiǎokuài.',
        koPron: '마판 게이 워 라이 반 진 파이구, 방 워 뚜어 청 샤오콰이',
        meaning: '돼지갈비 반 근 주시고, 작은 토막으로 썰어 주세요.',
        literal: '반 근 갈비 주고, 작은 덩어리로 다져 주세요.',
        textbook: '请给我二百五十克排骨并切块。',
        streetTip: '정육 코너에서 切片(얇게 썰기), 切丝(채 썰기), 剁块(토막 내기)를 요청하면 손질을 무료로 다 해 줍니다!',
        tokens: [
          { h: '半斤', p: 'bàn jīn', t: [4, 1], m: '반 근 (250g)' },
          { h: '排骨', p: 'páigǔ', t: [2, 3], m: '갈비' },
          { h: '剁成小块', p: 'duò chéng xiǎokuài', t: [4, 2, 3, 4], m: '작은 토막으로 썰다' }
        ]
      },
      {
        id: 'mm9',
        hanzi: '请问，有会员卡积分吗？',
        pinyin: 'Qǐngwèn, yǒu huìyuánkǎ jīfēn ma?',
        koPron: '칭원, 요우 훼이위엔카 지펀 마',
        meaning: '멤버십 카드 포인트 적립되나요?',
        literal: '회원카드 적립 있나요?',
        textbook: '我可以累积会员积分吗？',
        streetTip: '계산대 직원이 먼저 "有会员吗？(멤버십 있으세요?)"라고 자주 묻는데, 없으면 "没有(없어요)" 하면 됩니다.',
        tokens: [
          { h: '会员卡', p: 'huìyuánkǎ', t: [4, 2, 3], m: '멤버십 카드' },
          { h: '积分', p: 'jīfēn', t: [1, 1], m: '포인트 적립' }
        ]
      },
      {
        id: 'mm10',
        hanzi: '这个买回去需要放冰箱冷藏吗？',
        pinyin: 'Zhège mǎi huíqù xūyào fàng bīngxiāng lěngcáng ma?',
        koPron: '저거 마이 훼이취 쉬야오 팡 빙샹 렁창 마',
        meaning: '이거 사가서 냉장 보관해야 하나요?',
        literal: '이것 사서 돌아가면 냉장고에 냉장 넣어야 하나요?',
        textbook: '这个需要低温保存吗？',
        streetTip: '냉장은 冷藏(렁창), 냉동은 冷冻(렁똥), 실온 보관은 常温保存(창원 바오춘)!',
        tokens: [
          { h: '放冰箱', p: 'fàng bīngxiāng', t: [4, 1, 1], m: '냉장고에 넣다' },
          { h: '冷藏', p: 'lěngcáng', t: [3, 2], m: '냉장 보관하다' }
        ]
      },
      {
        id: 'mm11',
        hanzi: '阿姨，这草莓新鲜吗？能先尝一颗吗？',
        pinyin: 'Āyí, zhè cǎoméi xīnxiān ma? Néng xiān cháng yì kē ma?',
        koPron: '아이, 저 차오메이 신시엔 마? 넝 시엔 창 이 커 마',
        meaning: '이모님, 이 딸기 신선한가요? 하나만 먼저 맛봐도 될까요?',
        literal: '이모, 이 딸기 신선해요? 먼저 한 알 맛볼 수 있나요?',
        textbook: '请问这个草莓新鲜吗？可以试吃吗？',
        streetTip: '전통시장 과일 가게에서는 "尝一颗(한 알 맛보다)"라고 웃으며 물으면 흔쾌히 건네줍니다.',
        tokens: [
          { h: '草莓', p: 'cǎoméi', t: [3, 2], m: '딸기' },
          { h: '新鲜', p: 'xīnxiān', t: [1, 1], m: '신선하다' },
          { h: '尝一颗', p: 'cháng yì kē', t: [2, 4, 1], m: '한 알 맛보다' }
        ]
      },
      {
        id: 'mm12',
        hanzi: '少称点儿就行，我一个人吃不了那么多。',
        pinyin: 'Shǎo chēng diǎnr jiù xíng, wǒ yí gè rén chī bu liǎo nàme duō.',
        koPron: '샤오 청 뎔 쥬 싱, 워 이 거 런 츠 부 랴오 나머 뚜어',
        meaning: '조금만 달아 주시면 돼요, 저 혼자라 그렇게 많이 못 먹어요.',
        literal: '적게 무게 재면 돼요, 나 한 사람 그렇게 많이 못 먹어요.',
        textbook: '请少给我拿一点，我一个人吃不完。',
        streetTip: '시장 상인이 넉넉하게 담아 줄 때 부담 없이 양을 줄여 달라고 하는 아주 자연스러운 표현입니다.',
        tokens: [
          { h: '少称点儿', p: 'shǎo chēng diǎnr', t: [3, 1, 3, 0], m: '조금만 달다(계량하다)' },
          { h: '吃不了', p: 'chī bu liǎo', t: [1, 0, 3], m: '다 못 먹다' }
        ]
      },
      {
        id: 'mm13',
        hanzi: '麻烦帮我把这条鱼收拾干净，去鳞去内脏。',
        pinyin: 'Máfan bāng wǒ bǎ zhè tiáo yú shōushi gānjìng, qù lín qù nèizàng.',
        koPron: '마판 방 워 바 저 탸오 위 쇼우스 깐징, 취 린 취 네이짱',
        meaning: '이 생선 비늘이랑 내장 빼고 깨끗하게 손질 좀 해 주세요.',
        literal: '번거롭지만 이 생선 깨끗이 치워주고, 비늘 제거 내장 제거해 주세요.',
        textbook: '请帮我把鱼处理干净。',
        streetTip: '중국 마트 수산 코너는 생선 손질을 무료로 해 줍니다! "收拾干净(쇼우스 깐징)"만 말해도 알아서 깔끔히 손질해 줍니다.',
        tokens: [
          { h: '收拾干净', p: 'shōushi gānjìng', t: [1, 0, 1, 4], m: '깨끗이 손질하다' },
          { h: '去鳞', p: 'qù lín', t: [4, 2], m: '비늘을 제거하다' },
          { h: '内脏', p: 'nèizàng', t: [4, 4], m: '내장' }
        ]
      },
      {
        id: 'mm14',
        hanzi: '不好意思，冰袋可以给我两个吗？我路上要走半小时。',
        pinyin: 'Bù hǎoyìsi, bīngdài kěyǐ gěi wǒ liǎng gè ma? Wǒ lùshang yào zǒu bàn xiǎoshí.',
        koPron: '부 하오이스, 빙따이 커이 게이 워 량 거 마? 워 루샹 야오 조우 반 샤오스',
        meaning: '죄송한데 아이스팩 두 개 주실 수 있나요? 집에 가는 데 30분 걸려서요.',
        literal: '미안해요, 얼음 주머니 나한테 두 개 줄 수 있나요? 길 위에서 반 시간 걸어야 해요.',
        textbook: '请问能多给我两个冰袋吗？回家路程较远。',
        streetTip: '여름철 마트에서 고기·유제품·아이스크림 살 때 "冰袋(빙따이)"를 요청하면 무료로 챙겨 줍니다.',
        tokens: [
          { h: '冰袋', p: 'bīngdài', t: [1, 4], m: '아이스팩' },
          { h: '半小时', p: 'bàn xiǎoshí', t: [4, 3, 2], m: '30분(반 시간)' }
        ]
      },
      {
        id: 'mm15',
        hanzi: '请问，购物车在哪儿推？需要投币吗？',
        pinyin: 'Qǐngwèn, gòuwùchē zài nǎr tuī? Xūyào tóubì ma?',
        koPron: '칭원, 꼬우우처 짜이 날 투이? 쉬야오 토우비 마',
        meaning: '실례지만 쇼핑 카트 어디서 가져가나요? 동전 넣어야 하나요?',
        literal: '여쭤볼게요, 쇼핑카트 어디서 미나요? 동전 투입 필요한가요?',
        textbook: '请问超市手推车在哪里取用？',
        streetTip: '중국 대형 마트 카트는 대부분 무료거나 위챗 QR 잠금 해제 방식입니다. 장바구니는 购物篮(꼬우우란)!',
        tokens: [
          { h: '购物车', p: 'gòuwùchē', t: [4, 4, 1], m: '쇼핑 카트' },
          { h: '投币', p: 'tóubì', t: [2, 4], m: '동전을 넣다' }
        ]
      },
      {
        id: 'mm16',
        hanzi: '麻烦问一下，这款牛奶还有生产日期更新鲜的吗？',
        pinyin: 'Máfan wèn yíxià, zhè kuǎn niúnǎi hái yǒu shēngchǎn rìqī gèng xīnxiān de ma?',
        koPron: '마판 원 이샤, 저 콴 뉴나이 하이 요우 셩찬 르치 껑 신시엔 더 마',
        meaning: '잠깐 여쭤볼게요, 이 우유 제조일자 더 최근(신선) 걸로 있나요?',
        literal: '번거롭지만 잠깐 물을게요, 이 우유 생산 날짜 더 신선한 거 있나요?',
        textbook: '请问还有最新生产的牛奶吗？',
        streetTip: '중국 식품 포장은 유통기한 대신 "生产日期(제조일자)" + "保质期(보관 기간)"가 적혀 있으니 꼭 확인하세요!',
        tokens: [
          { h: '牛奶', p: 'niúnǎi', t: [2, 3], m: '우유' },
          { h: '生产日期', p: 'shēngchǎn rìqī', t: [1, 3, 4, 1], m: '제조일자' }
        ]
      }
    ],
    dialogue: {
      title: '동네 대형 마트 과일 코너에서 장보기',
      setting: '사과와 수박을 고르고 계량대에서 가격 스티커를 붙이는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '阿姨，这西瓜甜不甜？能帮我挑一个吗？', pinyin: 'Āyí, zhè xīguā tián bu tián? Néng bāng wǒ tiāo yí gè ma?', meaning: '이모님, 이 수박 달아요? 하나 골라 주실래요?' },
        { speaker: 'local', role: '직원', hanzi: '甜着呢！今天刚到的，你拿这个，保甜！', pinyin: 'Tián zhe ne! Jīntiān gāng dào de, nǐ ná zhège, bǎo tián!', meaning: '엄청 달아요! 오늘 막 들어온 거예요, 이거 가져가세요, 무조건 달아요!' },
        { speaker: 'me', role: '나', hanzi: '太好了！麻烦帮我称一下，贴个价签。', pinyin: 'Tài hǎo le! Máfan bāng wǒ chēng yíxià, tiē ge jiàqiān.', meaning: '좋아요! 무게 좀 재고 가격표 붙여 주세요.' },
        { speaker: 'local', role: '직원', hanzi: '贴好了，自助结账机就在出口那边。', pinyin: 'Tiē hǎo le, zìzhù jiézhàngjī jiù zài chūkǒu nàbiān.', meaning: '붙였어요, 셀프 계산대는 바로 출구 쪽에 있어요.' }
      ]
    }
  },
  {
    id: 'subway-bus',
    number: 6,
    level: 'beginner',
    levelLabel: '초급',
    title: '지하철 & 시내버스 완전 정복',
    subtitle: '노선·환승, QR 승차, 출구 확인, 버스 하차 질문',
    category: '교통·공항',
    emoji: '🚇',
    frequency: '최상 · 매일 이동',
    difficulty: '초급',
    phrases: [
      {
        id: 'tr1',
        hanzi: '请问，去地铁站怎么走？',
        pinyin: 'Qǐngwèn, qù dìtiězhàn zěnme zǒu?',
        koPron: '칭원, 취 띠티에잔 전머 조우',
        meaning: '실례지만 지하철역으로 어떻게 가나요?',
        literal: '여쭤볼게요, 지하철역 어떻게 걸어가나요?',
        textbook: '请问地铁站在什么方向？',
        streetTip: '"去 + 장소 + 怎么走？"만 기억하면 어디든 길 묻기 만능 공식입니다.',
        tokens: [
          { h: '地铁站', p: 'dìtiězhàn', t: [4, 3, 4], m: '지하철역' },
          { h: '怎么走', p: 'zěnme zǒu', t: [3, 0, 3], m: '어떻게 가나요' }
        ]
      },
      {
        id: 'tr2',
        hanzi: '坐几号线？在哪儿换乘？',
        pinyin: 'Zuò jǐ hào xiàn? Zài nǎr huànchéng?',
        koPron: '쭤 지 하오 시엔? 짜이 날 환청',
        meaning: '몇 호선 타야 해요? 어디서 환승하나요?',
        literal: '몇 호선 타나요? 어디서 갈아타나요?',
        textbook: '应该乘坐几号线并在哪里转车？',
        streetTip: '환승은 "换乘(환청)" 또는 구어로 "倒车(다오처)"라고도 많이 말합니다.',
        tokens: [
          { h: '几号线', p: 'jǐ hào xiàn', t: [3, 4, 4], m: '몇 호선' },
          { h: '换乘', p: 'huànchéng', t: [4, 2], m: '환승하다' }
        ]
      },
      {
        id: 'tr3',
        hanzi: '可以直接刷支付宝乘车码吗？',
        pinyin: 'Kěyǐ zhíjiē shuā Zhīfùbǎo chéngchēmǎ ma?',
        koPron: '커이 즈졔 슈아 즈푸바오 청처마 마',
        meaning: '알리페이 교통 QR코드로 바로 찍고 탈 수 있나요?',
        literal: '바로 알리페이 승차 코드를 찍을 수 있나요?',
        textbook: '请问可以用手机扫码进站吗？',
        streetTip: '베이징 지하철·버스는 표 안 사고 알리페이 乘车码(교통QR)로 바로 찍고 타고 내리면 끝!',
        tokens: [
          { h: '直接刷', p: 'zhíjiē shuā', t: [2, 1, 1], m: '바로 찍다(태그하다)' },
          { h: '乘车码', p: 'chéngchēmǎ', t: [2, 1, 3], m: '교통 QR 승차코드' }
        ]
      },
      {
        id: 'tr4',
        hanzi: '往这个方向坐对不对？',
        pinyin: 'Wǎng zhège fāngxiàng zuò duì bu duì?',
        koPron: '왕 저거 팡샹 쭤 뛔이 부 뛔이',
        meaning: '이 방향으로 타는 거 맞나요?',
        literal: '이 방향을 향해 타는 게 맞나요 틀리나요?',
        textbook: '请问这趟车的方向正确吗？',
        streetTip: '승강장에서 반대편 열차를 타지 않도록 타기 직전 옆 사람에게 확인하는 필수 표현입니다.',
        tokens: [
          { h: '往', p: 'wǎng', t: [3], m: '~쪽으로' },
          { h: '方向', p: 'fāngxiàng', t: [1, 4], m: '방향' },
          { h: '对不对', p: 'duì bu duì', t: [4, 0, 4], m: '맞나요?' }
        ]
      },
      {
        id: 'tr5',
        hanzi: '到天安门东应该从哪个口出？',
        pinyin: 'Dào Tiān’ānmén Dōng yīnggāi cóng nǎge kǒu chū?',
        koPron: '따오 티엔안먼 동 잉까이 총 나거 코우 추',
        meaning: '천안문 동역에서는 몇 번 출구로 나가야 하나요?',
        literal: '천안문 동에 도착하면 어느 입구로부터 나가야 하나요?',
        textbook: '请问应该走哪个出口？',
        streetTip: '베이징 지하철 출구는 A·B·C·D 알파벳으로 표시됩니다. "哪个口出(어느 출구로 나가요)?"가 현지인 표현!',
        tokens: [
          { h: '应该', p: 'yīnggāi', t: [1, 1], m: '~해야 한다' },
          { h: '哪个口出', p: 'nǎge kǒu chū', t: [3, 0, 3, 1], m: '어느 출구로 나가다' }
        ]
      },
      {
        id: 'tr6',
        hanzi: '师傅，这趟公交车到故宫吗？',
        pinyin: 'Shīfu, zhè tàng gōngjiāochē dào Gùgōng ma?',
        koPron: '스푸, 저 탕 공쟈오처 따오 꾸공 마',
        meaning: '기사님, 이 버스 자금성(고궁) 가나요?',
        literal: '기사님, 이 편 시내버스 고궁 도착하나요?',
        textbook: '请问这路公共汽车经过故宫吗？',
        streetTip: '중국에서 시내버스는 公交车(공쟈오처)라고 부릅니다. 앞문으로 타고 뒷문으로 내릴 때 둘 다 카드/QR을 찍어야 하는 구간요금 버스가 많아요!',
        tokens: [
          { h: '这趟', p: 'zhè tàng', t: [4, 4], m: '이 편(차량)' },
          { h: '公交车', p: 'gōngjiāochē', t: [1, 1, 1], m: '시내버스' },
          { h: '到', p: 'dào', t: [4], m: '~에 가다/도착하다' }
        ]
      },
      {
        id: 'tr7',
        hanzi: '麻烦到站提醒我一下，谢谢！',
        pinyin: 'Máfan dào zhàn tíxǐng wǒ yíxià, xièxie!',
        koPron: '마판 따오 잔 티싱 워 이샤, 셰셰',
        meaning: '정류장 도착하면 잠깐 알려 주실 수 있나요, 감사합니다!',
        literal: '번거롭지만 역에 도착하면 나 좀 깨우쳐 줘요.',
        textbook: '到站时请通知我。',
        streetTip: '버스 안내방송이 안 들릴 때 기사님이나 옆 승객에게 미리 부탁해 두면 놓치지 않습니다.',
        tokens: [
          { h: '到站', p: 'dào zhàn', t: [4, 4], m: '정류장/역에 도착하다' },
          { h: '提醒', p: 'tíxǐng', t: [2, 3], m: '알려 주다, 상기시키다' }
        ]
      },
      {
        id: 'tr8',
        hanzi: '下一站下车，麻烦让一下！',
        pinyin: 'Xià yí zhàn xiàchē, máfan ràng yíxià!',
        koPron: '샤 이 잔 샤처, 마판 랑 이샤',
        meaning: '다음 정거장에서 내려요, 길 좀 비켜 주세요!',
        literal: '다음 한 역에서 하차해요, 잠깐 양보해 주세요!',
        textbook: '我下一站要下车，请借过。',
        streetTip: '출퇴근 시간 만원 지하철이나 버스 문 앞으로 미리 이동할 때 100% 쓰는 실전 문장입니다.',
        tokens: [
          { h: '下一站', p: 'xià yí zhàn', t: [4, 2, 4], m: '다음 역/정거장' },
          { h: '下车', p: 'xiàchē', t: [4, 1], m: '내리다' },
          { h: '让一下', p: 'ràng yíxià', t: [4, 2, 4], m: '잠깐 비켜 주다' }
        ]
      },
      {
        id: 'tr9',
        hanzi: '末班车是几点？千万别错过了。',
        pinyin: 'Mòbānchē shì jǐ diǎn? Qiānwàn bié cuòguò le.',
        koPron: '모반처 스 지 뎬? 치엔완 볘 추어궈 러',
        meaning: '막차가 몇 시예요? 절대 놓치면 안 되는데.',
        literal: '마지막 편 차가 몇 시인가요? 절대 놓치지 마세요.',
        textbook: '请问最后一班地铁几点发车？',
        streetTip: '첫차는 首班车(쇼우반처), 막차는 末班车(모반처)! 베이징 지하철 막차는 보통 밤 10시 40분~11시 반 사이로 빠른 편입니다.',
        tokens: [
          { h: '末班车', p: 'mòbānchē', t: [4, 1, 1], m: '막차' },
          { h: '千万别', p: 'qiānwàn bié', t: [1, 4, 2], m: '절대 ~하지 마라' },
          { h: '错过', p: 'cuòguò', t: [4, 4], m: '놓치다' }
        ]
      },
      {
        id: 'tr10',
        hanzi: '下车的时候需要再刷一次卡吗？',
        pinyin: 'Xiàchē de shíhou xūyào zài shuā yí cì kǎ ma?',
        koPron: '샤처 더 스호우 쉬야오 짜이 슈아 이 츠 카 마',
        meaning: '버스 내릴 때 카드(QR) 한 번 더 찍어야 하나요?',
        literal: '하차할 때 다시 한 번 카드를 긁어야 하나요?',
        textbook: '请问下车需要刷卡吗？',
        streetTip: '베이징 버스는 거리에 따라 요금이 달라져 승차·하차 모두 태그해야 합니다. 안 찍으면 종점까지 최고 요금이 빠져나가요!',
        tokens: [
          { h: '的时候', p: 'de shíhou', t: [0, 2, 0], m: '~할 때' },
          { h: '再刷一次', p: 'zài shuā yí cì', t: [4, 1, 2, 4], m: '한 번 더 찍다' }
        ]
      },
      {
        id: 'tr11',
        hanzi: '不好意思，我坐过站了，对面坐回去对吧？',
        pinyin: 'Bù hǎoyìsi, wǒ zuò guò zhàn le, duìmiàn zuò huíqù duì ba?',
        koPron: '부 하오이스, 워 쭤 궈 잔 러, 뚜이미엔 쭤 훼이취 뚜이 바',
        meaning: '실례지만 제가 내릴 역을 지나쳤어요, 맞은편에서 타고 돌아가면 되죠?',
        literal: '미안해요, 나 정거장 지나쳐 앉았어요, 맞은편에서 타고 돌아가면 맞죠?',
        textbook: '请问我坐过站了，应该去对面换乘反方向吗？',
        streetTip: '역을 지나쳤을 땐 "坐过站了(쭤 궈 잔 러)", 반대로 탔을 땐 "坐反了(쭤 판 러)"라고 합니다.',
        tokens: [
          { h: '坐过站', p: 'zuò guò zhàn', t: [4, 4, 4], m: '내릴 역을 지나치다' },
          { h: '对面', p: 'duìmiàn', t: [4, 4], m: '맞은편, 건너편' }
        ]
      },
      {
        id: 'tr12',
        hanzi: '请问，从这儿到三里屯还得坐几站？',
        pinyin: 'Qǐngwèn, cóng zhèr dào Sānlǐtún hái děi zuò jǐ zhàn?',
        koPron: '칭원, 총 절 따오 산리툰 하이 데이 쭤 지 잔',
        meaning: '실례지만 여기서 산리툰까지 몇 정거장 더 가야 해요?',
        literal: '여쭤볼게요, 여기부터 산리툰까지 아직 몇 정거장 타야 하나요?',
        textbook: '请问距离三里屯还有几站路？',
        streetTip: '북경 구어에서는 需要 대신 "得(děi, 데이 — ~해야 하다)"를 엄청 자주 씁니다!',
        tokens: [
          { h: '还得', p: 'hái děi', t: [2, 3], m: '아직 ~해야 한다' },
          { h: '几站', p: 'jǐ zhàn', t: [3, 4], m: '몇 정거장' }
        ]
      },
      {
        id: 'tr13',
        hanzi: '请问，带大行李的话，直梯在哪边？',
        pinyin: 'Qǐngwèn, dài dà xíngli de huà, zhítī zài nǎbiān?',
        koPron: '칭원, 따이 따 싱리 더 화, 즈티 짜이 나비엔',
        meaning: '실례지만 큰 캐리어가 있는데 엘리베이터가 어느 쪽에 있나요?',
        literal: '여쭤볼게요, 큰 짐 들고 있으면 직통 엘리베이터 어느 쪽에 있나요?',
        textbook: '请问无障碍电梯在哪里？',
        streetTip: '중국 지하철에서 에스컬레이터는 扶梯(푸티), 수직 엘리베이터는 直梯(즈티)라고 구분해서 부릅니다!',
        tokens: [
          { h: '大行李', p: 'dà xíngli', t: [4, 2, 0], m: '큰 짐, 대형 캐리어' },
          { h: '直梯', p: 'zhítī', t: [2, 1], m: '엘리베이터' }
        ]
      },
      {
        id: 'tr14',
        hanzi: '不好意思，我的二维码刷不过去，能帮我看一下吗？',
        pinyin: 'Bù hǎoyìsi, wǒ de èrwéimǎ shuā bú guòqù, néng bāng wǒ kàn yíxià ma?',
        koPron: '부 하오이스, 워 더 얼웨이마 슈아 부 궈취, 넝 방 워 칸 이샤 마',
        meaning: '죄송한데 제 QR코드가 안 찍혀요, 잠깐 봐주실 수 있나요?',
        literal: '미안해요, 내 QR코드 긁어 통과가 안 돼요, 좀 봐줄 수 있나요?',
        textbook: '我的乘车码无法识别，请帮忙处理一下。',
        streetTip: '개찰구에서 QR 인식이 안 될 때 역무원에게 이 한 마디면 바로 수동 처리해 줍니다.',
        tokens: [
          { h: '二维码', p: 'èrwéimǎ', t: [4, 2, 3], m: 'QR코드' },
          { h: '刷不过去', p: 'shuā bú guòqù', t: [1, 2, 4, 0], m: '태그(스캔)가 안 되다' }
        ]
      },
      {
        id: 'tr15',
        hanzi: '麻烦问一下，买单程票怎么在机器上操作？',
        pinyin: 'Máfan wèn yíxià, mǎi dānchéngpiào zěnme zài jīqì shàng cāozuò?',
        koPron: '마판 원 이샤, 마이 단청피아오 전머 짜이 지치 샹 차오줘',
        meaning: '잠깐 여쭤볼게요, 1회용 승차권은 발매기에서 어떻게 사나요?',
        literal: '번거롭지만 잠깐 물을게요, 편도표 사는 거 기계 위에서 어떻게 조작하나요?',
        textbook: '请问怎么使用自动售票机买票？',
        streetTip: '1회권은 单程票(단청피아오), 충전식 교통카드는 一卡通(이카통)입니다.',
        tokens: [
          { h: '单程票', p: 'dānchéngpiào', t: [1, 2, 4], m: '1회용(편도) 승차권' },
          { h: '操作', p: 'cāozuò', t: [1, 4], m: '조작하다, 사용하다' }
        ]
      },
      {
        id: 'tr16',
        hanzi: '请问，换乘十号线往哪个方向走？',
        pinyin: 'Qǐngwèn, huànchéng shíhàoxiàn wǎng nǎge fāngxiàng zǒu?',
        koPron: '칭원, 환청 스하오시엔 왕 나거 팡샹 조우',
        meaning: '실례지만 10호선 환승하려면 어느 방향으로 가야 해요?',
        literal: '여쭤볼게요, 10호선 환승 어느 방향으로 걸어가나요?',
        textbook: '请问怎么去十号线换乘通道？',
        streetTip: '베이징 지하철 환승 통로가 길어서 갈림길에서 노선 번호만 바꿔 바로 확인하면 시간 낭비를 크게 줄입니다.',
        tokens: [
          { h: '换乘', p: 'huànchéng', t: [4, 2], m: '환승하다' },
          { h: '方向', p: 'fāngxiàng', t: [1, 4], m: '방향' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 시내버스 타고 자금성 가기',
      setting: '버스 정류장에서 노선을 확인하고 타고 내리는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '师傅，这趟公交车到故宫吗？', pinyin: 'Shīfu, zhè tàng gōngjiāochē dào Gùgōng ma?', meaning: '기사님, 이 버스 자금성 가나요?' },
        { speaker: 'local', role: '기사님', hanzi: '到的，上车扫码就行，下车别忘了再扫一次。', pinyin: 'Dào de, shàngchē sǎomǎ jiù xíng, xiàchē bié wàng le zài sǎo yí cì.', meaning: '가요, 탈 때 QR 찍고 내릴 때도 한 번 더 찍는 거 잊지 마세요.' },
        { speaker: 'me', role: '나', hanzi: '明白了，大概还有几站？', pinyin: 'Míngbai le, dàgài hái yǒu jǐ zhàn?', meaning: '알겠습니다, 대략 몇 정거장 남았나요?' },
        { speaker: 'local', role: '기사님', hanzi: '还有四站，到了前门下车走过去就行。', pinyin: 'Hái yǒu sì zhàn, dào le Qiánmén xiàchē zǒu guòqù jiù xíng.', meaning: '네 정거장 남았어요, 전문역에 내려 걸어가면 돼요.' }
      ]
    }
  },
  {
    id: 'airport',
    number: 7,
    level: 'beginner',
    levelLabel: '초급',
    title: '공항 출입국 & 탑승 수속',
    subtitle: '체크인, 좌석, 수하물, 보안검색, 게이트, 환승',
    category: '교통·공항',
    emoji: '✈️',
    frequency: '여행 필수 · 공항',
    difficulty: '초급',
    phrases: [
      {
        id: 'ap1',
        hanzi: '您好，我办理值机，这是我的护照。',
        pinyin: 'Nínhǎo, wǒ bànlǐ zhíjī, zhè shì wǒ de hùzhào.',
        koPron: '닌하오, 워 반리 즈지, 저 스 워 더 후자오',
        meaning: '안녕하세요, 탑승 수속(체크인)하려고요, 여기 여권입니다.',
        literal: '안녕하세요, 체크인을 처리합니다, 이것은 제 여권입니다.',
        textbook: '我想办理登机手续。',
        streetTip: '공항 체크인은 중국어로 "办理值机(반리 즈지)"! 탑승권은 登机牌(덩지파이)입니다.',
        tokens: [
          { h: '办理值机', p: 'bànlǐ zhíjī', t: [4, 3, 2, 1], m: '체크인 수속하다' },
          { h: '护照', p: 'hùzhào', t: [4, 4], m: '여권' }
        ]
      },
      {
        id: 'ap2',
        hanzi: '麻烦帮我安排一个靠窗的座位。',
        pinyin: 'Máfan bāng wǒ ānpái yí gè kàochuāng de zuòwèi.',
        koPron: '마판 방 워 안파이 이 거 카오추앙 더 쭤웨이',
        meaning: '창가 좌석으로 배정해 주실 수 있을까요?',
        literal: '창가에 기댄 좌석 하나 배정하는 것 좀 도와줘요.',
        textbook: '我想坐靠窗户的位置。',
        streetTip: '창가석은 靠窗(카오추앙), 복도석은 靠过道(카오 궈다오)!',
        tokens: [
          { h: '安排', p: 'ānpái', t: [1, 2], m: '배정하다' },
          { h: '靠窗', p: 'kàochuāng', t: [4, 1], m: '창가 쪽' },
          { h: '座位', p: 'zuòwèi', t: [4, 4], m: '좌석' }
        ]
      },
      {
        id: 'ap3',
        hanzi: '我有一件行李需要托运，这个随身带。',
        pinyin: 'Wǒ yǒu yí jiàn xíngli xūyào tuōyùn, zhège suíshēn dài.',
        koPron: '워 요우 이 젠 싱리 쉬야오 투어윈, 저거 쉐이션 따이',
        meaning: '부칠 짐이 하나 있고, 이건 기내에 들고 탈게요.',
        literal: '위탁 운송할 수하물이 한 건 있고, 이건 몸에 지니고 가요.',
        textbook: '我要托运这件箱子，这个带上飞机。',
        streetTip: '위탁 수하물은 托运(투어윈), 기내 반입은 随身带(쉐이션 따이). 보조배터리(充电宝)는 반드시 기내 반입!',
        tokens: [
          { h: '行李', p: 'xíngli', t: [2, 0], m: '수하물, 짐' },
          { h: '托运', p: 'tuōyùn', t: [1, 4], m: '위탁하다(부치다)' },
          { h: '随身带', p: 'suíshēn dài', t: [2, 1, 4], m: '기내에 들고 타다' }
        ]
      },
      {
        id: 'ap4',
        hanzi: '请问，安检口和登机口往哪边走？',
        pinyin: 'Qǐngwèn, ānjiǎnkǒu hé dēngjīkǒu wǎng nǎbiān zǒu?',
        koPron: '칭원, 안젠코우 허 덩지코우 왕 나비엔 조우',
        meaning: '보안검색대와 탑승구는 어느 쪽으로 가야 하나요?',
        literal: '안전검사구와 탑승구 어느 쪽으로 가나요?',
        textbook: '请问怎么去登机口？',
        streetTip: '베이징 다싱·서우두 공항은 규모가 매우 커서 安检(보안검색) 후 이동 시간을 넉넉히 잡아야 합니다.',
        tokens: [
          { h: '安检口', p: 'ānjiǎnkǒu', t: [1, 3, 3], m: '보안검색대' },
          { h: '登机口', p: 'dēngjīkǒu', t: [1, 1, 3], m: '탑승구(게이트)' }
        ]
      },
      {
        id: 'ap5',
        hanzi: '这班飞机有没有延误？几点开始登机？',
        pinyin: 'Zhè bān fēijī yǒu méiyǒu yánwù? Jǐ diǎn kāishǐ dēngjī?',
        koPron: '저 반 페이지 요우 메이요우 옌우? 지 뎬 카이스 덩지',
        meaning: '이 비행기 지연 있나요? 몇 시에 탑승 시작하나요?',
        literal: '이 편 비행기 지연 있나요 없나요? 몇 시에 탑승 시작해요?',
        textbook: '请问航班是否准点？',
        streetTip: '지연은 延误(옌우), 정시 출발은 准点(준뎬), 게이트 변경은 更换登机口!',
        tokens: [
          { h: '延误', p: 'yánwù', t: [2, 4], m: '지연되다' },
          { h: '开始登机', p: 'kāishǐ dēngjī', t: [1, 3, 1, 1], m: '탑승을 시작하다' }
        ]
      },
      {
        id: 'ap6',
        hanzi: '我是来旅游的，大概待五天。',
        pinyin: 'Wǒ shì lái lǚyóu de, dàgài dāi wǔ tiān.',
        koPron: '워 스 라이 뤼요우 더, 따까이 다이 우 티엔',
        meaning: '여행하러 왔고, 대략 5일 정도 머물 예정이에요.',
        literal: '나는 여행 온 것이고, 대략 5일 머물러요.',
        textbook: '我此次来中国的目的是旅游。',
        streetTip: '입국심사(边检) 단골 질문 대응! 출장이라면 "我是来出差的(워 스 라이 추차이 더)"!',
        tokens: [
          { h: '旅游', p: 'lǚyóu', t: [3, 2], m: '여행하다' },
          { h: '待五天', p: 'dāi wǔ tiān', t: [1, 3, 1], m: '5일간 머무르다' }
        ]
      },
      {
        id: 'ap7',
        hanzi: '请问，行李提取处在几号转盘？',
        pinyin: 'Qǐngwèn, xíngli tíqǔchù zài jǐ hào zhuànpán?',
        koPron: '칭원, 싱리 티취추 짜이 지 하오 주안판',
        meaning: '수하물 찾는 곳이 몇 번 컨베이어 벨트인가요?',
        literal: '짐 수취 장소가 몇 번 회전판에 있나요?',
        textbook: '请问在哪取托运行李？',
        streetTip: '도착 후 "行李提取(수하물 수취)" 표지판에서 내 항공편 번호의 转盘(벨트 번호)을 확인하세요.',
        tokens: [
          { h: '行李提取处', p: 'xíngli tíqǔchù', t: [2, 0, 2, 3, 4], m: '수하물 찾는 곳' },
          { h: '转盘', p: 'zhuànpán', t: [4, 2], m: '수하물 벨트' }
        ]
      },
      {
        id: 'ap8',
        hanzi: '机场快轨或者大巴在哪儿坐？',
        pinyin: 'Jīchǎng kuàiguǐ huòzhě dàbā zài nǎr zuò?',
        koPron: '지창 콰이궤이 후어저 따바 짜이 날 쭤',
        meaning: '공항철도나 리무진 버스는 어디서 타나요?',
        literal: '공항 고속전철 혹은 대형버스 어디서 타나요?',
        textbook: '请问怎么乘坐交通工具去市区？',
        streetTip: '베이징 서우두·다싱 공항 모두 시내로 바로 가는 机场快轨(공항철도)가 가장 빠르고 안 막힙니다.',
        tokens: [
          { h: '机场快轨', p: 'jīchǎng kuàiguǐ', t: [1, 3, 4, 3], m: '공항철도' },
          { h: '大巴', p: 'dàbā', t: [4, 1], m: '리무진 버스' }
        ]
      },
      {
        id: 'ap9',
        hanzi: '不好意思，我的行李箱没找到，请问怎么登记？',
        pinyin: 'Bù hǎoyìsi, wǒ de xínglixiāng méi zhǎodào, qǐngwèn zěnme dēngjì?',
        koPron: '부 하오이스, 워 더 싱리샹 메이 자오따오, 칭원 전머 덩지',
        meaning: '죄송한데 제 캐리어가 안 나왔어요, 분실 신고는 어떻게 하나요?',
        literal: '제 여행가방을 못 찾았어요, 어떻게 등록하나요?',
        textbook: '我的行李丢失了，需要申报。',
        streetTip: '수하물 파손이나 지연 시 수하물 태그(行李牌)를 들고 항공사 분실 창구(行李查询)에서 접수합니다.',
        tokens: [
          { h: '行李箱', p: 'xínglixiāng', t: [2, 0, 1], m: '캐리어, 여행가방' },
          { h: '没找到', p: 'méi zhǎodào', t: [2, 3, 4], m: '못 찾았다' },
          { h: '登记', p: 'dēngjì', t: [1, 4], m: '접수/등록하다' }
        ]
      },
      {
        id: 'ap10',
        hanzi: '请问，免税店买了东西可以直接带上飞机吗？',
        pinyin: 'Qǐngwèn, miǎnshuìdiàn mǎi le dōngxi kěyǐ zhíjiē dài shàng fēijī ma?',
        koPron: '칭원, 미엔쉐이뎬 마이 러 똥시 커이 즈졔 따이 샹 페이지 마',
        meaning: '면세점에서 산 물건은 바로 기내에 들고 탈 수 있나요?',
        literal: '면세점 산 물건 바로 비행기 위에 들고 올라갈 수 있나요?',
        textbook: '免税商品能手提登机吗？',
        streetTip: '액체류 면세품은 밀봉 봉투(密封袋)를 뜯지 말고 영수증과 함께 보관해야 환승 시 통과됩니다.',
        tokens: [
          { h: '免税店', p: 'miǎnshuìdiàn', t: [3, 4, 4], m: '면세점' },
          { h: '带上飞机', p: 'dài shàng fēijī', t: [4, 4, 1, 1], m: '기내에 들고 타다' }
        ]
      },
      {
        id: 'ap11',
        hanzi: '请问，充电宝和电脑需要单独拿出来过安检吗？',
        pinyin: 'Qǐngwèn, chōngdiànbǎo hé diànnǎo xūyào dāndú ná chūlái guò ānjiǎn ma?',
        koPron: '칭원, 총뎬바오 허 뎬나오 쉬야오 단두 나 추라이 궈 안젠 마',
        meaning: '실례지만 보조배터리랑 노트북은 따로 꺼내서 보안검색 받아야 하나요?',
        literal: '여쭤볼게요, 보조배터리와 컴퓨터 단독으로 꺼내 안검 통과해야 하나요?',
        textbook: '请问电子产品需要从包里取出来安检吗？',
        streetTip: '중국 공항 보안검색은 보조배터리(3C 인증·용량 표기)와 노트북·우산까지 따로 꺼내라고 요구하는 경우가 많습니다!',
        tokens: [
          { h: '单独', p: 'dāndú', t: [1, 2], m: '따로, 별도로' },
          { h: '过安检', p: 'guò ānjiǎn', t: [4, 1, 3], m: '보안검색을 통과하다' }
        ]
      },
      {
        id: 'ap12',
        hanzi: '不好意思，我行李超重了一点儿，能拿出来放随身包里吗？',
        pinyin: 'Bù hǎoyìsi, wǒ xíngli chāozhòng le yìdiǎnr, néng ná chūlái fàng suíshēnbāo lǐ ma?',
        koPron: '부 하오이스, 워 싱리 차오종 러 이뎔, 넝 나 추라이 팡 쉐이션바오 리 마',
        meaning: '죄송한데 짐 무게가 조금 초과됐네요, 좀 꺼내서 기내 가방에 넣어도 될까요?',
        literal: '미안해요, 내 짐 무게 조금 넘었어요, 꺼내서 휴대 가방 안에 넣을 수 있나요?',
        textbook: '我的行李超重了，可以把一部分装进手提包吗？',
        streetTip: '초과 수하물 요금(超重费)을 내기 전에 카운터 옆에서 가벼운 물건만 기내 가방(随身包)으로 옮기면 해결됩니다.',
        tokens: [
          { h: '超重', p: 'chāozhòng', t: [1, 4], m: '무게가 초과되다' },
          { h: '随身包', p: 'suíshēnbāo', t: [2, 1, 1], m: '기내 휴대 가방' }
        ]
      },
      {
        id: 'ap13',
        hanzi: '请问，国际中转要重新取行李再托运吗？',
        pinyin: 'Qǐngwèn, guójì zhōngzhuǎn yào chóngxīn qǔ xíngli zài tuōyùn ma?',
        koPron: '칭원, 궈지 종좐 야오 총신 취 싱리 짜이 투어윈 마',
        meaning: '실례지만 국제선 환승할 때 짐을 다시 찾아서 재위탁해야 하나요?',
        literal: '여쭤볼게요, 국제 환승 다시 짐 찾고 다시 위탁해야 하나요?',
        textbook: '请问转机时需要重新办理行李托运吗？',
        streetTip: '환승 시 수하물이 최종 목적지까지 바로 가면 "行李直挂(싱리 즈꽈)"라고 부릅니다.',
        tokens: [
          { h: '中转', p: 'zhōngzhuǎn', t: [1, 3], m: '환승, 경유' },
          { h: '重新', p: 'chóngxīn', t: [2, 1], m: '다시, 새로' },
          { h: '托运', p: 'tuōyùn', t: [1, 4], m: '수하물을 부치다' }
        ]
      },
      {
        id: 'ap14',
        hanzi: '不好意思，我赶时间，能走快速通道吗？',
        pinyin: 'Bù hǎoyìsi, wǒ gǎn shíjiān, néng zǒu kuàisù tōngdào ma?',
        koPron: '부 하오이스, 워 깐 스젠, 넝 조우 콰이수 통따오 마',
        meaning: '죄송한데 제가 시간이 급해서요, 급행(우선) 통로 이용할 수 있을까요?',
        literal: '미안해요, 나 시간 쫓겨요, 빠른 통로 걸어갈 수 있나요?',
        textbook: '我的航班快登机了，请问可以优先安检吗？',
        streetTip: '탑승 마감(快截止登机了)이 임박했을 때 직원에게 이 말을 하면 급행 레인으로 안내해 줍니다.',
        tokens: [
          { h: '赶时间', p: 'gǎn shíjiān', t: [3, 2, 1], m: '시간이 급하다' },
          { h: '快速通道', p: 'kuàisù tōngdào', t: [4, 4, 1, 4], m: '급행·우선 통로' }
        ]
      },
      {
        id: 'ap15',
        hanzi: '请问，航班延误了的话，怎么改签下一班？',
        pinyin: 'Qǐngwèn, hángbān yánwù le de huà, zěnme gǎiqiān xià yì bān?',
        koPron: '칭원, 항반 옌우 러 더 화, 전머 까이치엔 샤 이 반',
        meaning: '실례지만 비행기가 지연되면 다음 편으로 어떻게 변경하나요?',
        literal: '여쭤볼게요, 항공편 지연됐다면 다음 편 어떻게 변경하나요?',
        textbook: '请问如果航班延误，如何办理改签手续？',
        streetTip: '항공권·기차표 날짜나 편명을 바꾸는 걸 중국어로 "改签(까이치엔)"이라고 합니다.',
        tokens: [
          { h: '航班', p: 'hángbān', t: [2, 1], m: '항공편' },
          { h: '改签', p: 'gǎiqiān', t: [3, 1], m: '티켓을 변경하다' },
          { h: '下一班', p: 'xià yì bān', t: [4, 4, 1], m: '다음 편' }
        ]
      },
      {
        id: 'ap16',
        hanzi: '您好，我来办离境退税，这是退税单和购物小票。',
        pinyin: 'Nínhǎo, wǒ lái bàn líjìng tuìshuì, zhè shì tuìshuìdān hé gòuwù xiǎopiào.',
        koPron: '닌하오, 워 라이 반 리징 투이쉐이, 저 스 투이쉐이단 허 꼬우우 샤오피아오',
        meaning: '안녕하세요, 출국 세금 환급(택스리펀) 받으러 왔어요, 여기 환급 신청서랑 영수증입니다.',
        literal: '안녕, 나 출국 퇴세 처리하러 왔어요, 이건 퇴세서와 쇼핑 영수증이에요.',
        textbook: '你好，我要办理退税手续，请查收单据。',
        streetTip: '공항 체크인 전 세관 확인(海关验核) 창구에서 물품 확인 도장을 받은 뒤 환급 카운터로 가면 됩니다.',
        tokens: [
          { h: '离境退税', p: 'líjìng tuìshuì', t: [2, 4, 4, 4], m: '출국 세금 환급(택스리펀)' },
          { h: '退税单', p: 'tuìshuìdān', t: [4, 4, 1], m: '택스리펀 신청서' }
        ]
      }
    ],
    dialogue: {
      title: '베이징 공항 체크인 카운터에서',
      setting: '탑승 수속을 밟고 창가 좌석과 수하물 위탁을 요청하는 상황',
      turns: [
        { speaker: 'local', role: '직원', hanzi: '您好，请出示您的护照。', pinyin: 'Nínhǎo, qǐng chūshì nín de hùzhào.', meaning: '안녕하세요, 여권 보여 주시겠어요?' },
        { speaker: 'me', role: '나', hanzi: '您好，我办理值机。麻烦安排一个靠窗的座位。', pinyin: 'Nínhǎo, wǒ bànlǐ zhíjī. Máfan ānpái yí gè kàochuāng de zuòwèi.', meaning: '안녕하세요, 체크인하려고요. 창가 좌석으로 부탁드려요.' },
        { speaker: 'local', role: '직원', hanzi: '好的，有行李需要托运吗？里面没有充电宝吧？', pinyin: 'Hǎo de, yǒu xíngli xūyào tuōyùn ma? Lǐmiàn méiyǒu chōngdiànbǎo ba?', meaning: '네, 부치실 짐 있나요? 안에 보조배터리는 없으시죠?' },
        { speaker: 'me', role: '나', hanzi: '就这一件托运，充电宝我随身带着呢。', pinyin: 'Jiù zhè yí jiàn tuōyùn, chōngdiànbǎo wǒ suíshēn dài zhe ne.', meaning: '이것 하나만 부칠게요, 보조배터리는 들고 타요.' }
      ]
    }
  },
  {
    id: 'sightseeing',
    number: 8,
    level: 'beginner',
    levelLabel: '초급',
    title: '관광지 & 티켓·사진 부탁',
    subtitle: '예약 입장권, 사진 요청, 오디오가이드, 포토존',
    category: '여행·여가',
    emoji: '🏯',
    frequency: '여행 필수 · 관광',
    difficulty: '초급',
    phrases: [
      {
        id: 'sg1',
        hanzi: '请问，现场还能买门票吗？还是必须提前预约？',
        pinyin: 'Qǐngwèn, xiànchǎng hái néng mǎi ménpiào ma? Háishi bìxū tíqián yùyuē?',
        koPron: '칭원, 시엔창 하이 넝 마이 먼피아오 마? 하이스 비쉬 티치엔 위위에',
        meaning: '현장에서도 입장권 살 수 있나요? 아니면 꼭 사전 예약해야 하나요?',
        literal: '현장에서 아직 표 살 수 있나요? 아니면 반드시 미리 예약해야 하나요?',
        textbook: '请问这里可以当场购票吗？',
        streetTip: '베이징 자금성·국가박물관 등은 100% 사전 예약제(提前预约)가 많으니 꼭 확인하세요!',
        tokens: [
          { h: '现场', p: 'xiànchǎng', t: [4, 3], m: '현장' },
          { h: '门票', p: 'ménpiào', t: [2, 4], m: '입장권' },
          { h: '提前预约', p: 'tíqián yùyuē', t: [2, 2, 4, 1], m: '사전 예약하다' }
        ]
      },
      {
        id: 'sg2',
        hanzi: '不好意思，能帮我们拍张照吗？',
        pinyin: 'Bù hǎoyìsi, néng bāng wǒmen pāi zhāng zhào ma?',
        koPron: '부 하오이스, 넝 방 워먼 파이 장 자오 마',
        meaning: '실례지만 저희 사진 한 장만 찍어 주실 수 있나요?',
        literal: '미안해요, 우리 사진 한 장 찍는 것 좀 도와줄 수 있나요?',
        textbook: '请问你可以帮我们照一张相吗？',
        streetTip: '"竖着拍(세로로 찍어주세요)" / "横着拍(가로로 찍어주세요)" / "多拍几张(여러 장 찍어주세요)"도 함께 쓰면 완벽!',
        tokens: [
          { h: '帮我们', p: 'bāng wǒmen', t: [1, 3, 0], m: '저희 좀 도와서' },
          { h: '拍张照', p: 'pāi zhāng zhào', t: [1, 1, 4], m: '사진 한 장 찍다' }
        ]
      },
      {
        id: 'sg3',
        hanzi: '麻烦把后面的建筑也拍进去，谢谢！',
        pinyin: 'Máfan bǎ hòumiàn de jiànzhù yě pāi jìnqù, xièxie!',
        koPron: '마판 바 호우미엔 더 젠주 예 파이 진취, 셰셰',
        meaning: '뒤에 있는 건물도 같이 나오게 찍어 주세요, 감사합니다!',
        literal: '뒤쪽 건물도 안으로 찍어 넣어 주세요.',
        textbook: '请把背景拍全。',
        streetTip: '만리장성이나 자금성 앞에서 인생샷 건질 때 중국인에게 딱 부탁하기 좋은 한 마디입니다.',
        tokens: [
          { h: '后面的', p: 'hòumiàn de', t: [4, 4, 0], m: '뒤쪽의' },
          { h: '建筑', p: 'jiànzhù', t: [4, 4], m: '건축물, 건물' },
          { h: '拍进去', p: 'pāi jìnqù', t: [1, 4, 4], m: '(사진 속에) 담아 찍다' }
        ]
      },
      {
        id: 'sg4',
        hanzi: '这儿有韩语语音导览可以租吗？',
        pinyin: 'Zhèr yǒu Hányǔ yǔyīn dǎolǎn kěyǐ zū ma?',
        koPron: '절 요우 한위 위인 다오란 커이 주 마',
        meaning: '여기 한국어 오디오 가이드 대여할 수 있나요?',
        literal: '여기 한국어 음성 안내 빌릴 수 있나요?',
        textbook: '请问可以租借韩语讲解器吗？',
        streetTip: '오디오 가이드는 语音导览(위인 다오란) 또는 讲解器(쟝졔치) 둘 다 통합니다.',
        tokens: [
          { h: '韩语', p: 'Hányǔ', t: [2, 3], m: '한국어' },
          { h: '语音导览', p: 'yǔyīn dǎolǎn', t: [3, 1, 3, 3], m: '오디오 가이드' },
          { h: '租', p: 'zū', t: [1], m: '대여하다, 빌리다' }
        ]
      },
      {
        id: 'sg5',
        hanzi: '请问，这里最晚几点关门？',
        pinyin: 'Qǐngwèn, zhèlǐ zuìwǎn jǐ diǎn guānmén?',
        koPron: '칭원, 저리 줴이완 지 뎬 관먼',
        meaning: '여기는 가장 늦게 몇 시에 문 닫나요?',
        literal: '여기 제일 늦게 몇 시에 닫나요?',
        textbook: '请问景区营业时间到几点？',
        streetTip: '마지막 입장 마감 시간은 "停止入园(팅즈 루위엔)"이라고 표기되어 있어요.',
        tokens: [
          { h: '最晚', p: 'zuìwǎn', t: [4, 3], m: '가장 늦게' },
          { h: '关门', p: 'guānmén', t: [1, 2], m: '문을 닫다(폐장)' }
        ]
      },
      {
        id: 'sg6',
        hanzi: '坐缆车上长城大概要排队多久？',
        pinyin: 'Zuò lǎnchē shàng Chángchéng dàgài yào páiduì duōjiǔ?',
        koPron: '쭤 란처 샹 창청 따까이 야오 파이뛔이 뚜어쥬',
        meaning: '케이블카 타고 만리장성 올라가려면 줄을 얼마나 서야 하나요?',
        literal: '케이블카 타고 장성 오르려면 대략 얼마나 줄 서야 하나요?',
        textbook: '请问乘坐缆车需要等多长时间？',
        streetTip: '케이블카는 缆车(란처) 또는 索道(수어다오), 내려오는 썰매/루지는 滑道(화다오)!',
        tokens: [
          { h: '缆车', p: 'lǎnchē', t: [3, 1], m: '케이블카' },
          { h: '长城', p: 'Chángchéng', t: [2, 2], m: '만리장성' },
          { h: '排队多久', p: 'páiduì duōjiǔ', t: [2, 4, 1, 3], m: '얼마나 줄 서다' }
        ]
      },
      {
        id: 'sg7',
        hanzi: '请问，这附近有什么必去的打卡点？',
        pinyin: 'Qǐngwèn, zhè fùjìn yǒu shénme bìqù de dǎkǎdiǎn?',
        koPron: '칭원, 저 푸진 요우 션머 비취 더 다카뎬',
        meaning: '이 근처에 꼭 가봐야 할 인증샷 명소(핫플)가 어디인가요?',
        literal: '이 근처에 반드시 가야 할 체크인 포인트가 무엇이 있나요?',
        textbook: '请问附近有什么著名的景点？',
        streetTip: '"打卡(다카)"는 중국인들이 SNS 인증샷 찍고 핫플 방문하는 것을 뜻하는 초대박 유행어입니다!',
        tokens: [
          { h: '附近', p: 'fùjìn', t: [4, 4], m: '근처, 부근' },
          { h: '必去', p: 'bìqù', t: [4, 4], m: '꼭 가봐야 할' },
          { h: '打卡点', p: 'dǎkǎdiǎn', t: [3, 3, 3], m: '인증샷 명소, 핫플' }
        ]
      },
      {
        id: 'sg8',
        hanzi: '里面允许拍照吗？能开闪光灯吗？',
        pinyin: 'Lǐmiàn yǔnxǔ pāizhào ma? Néng kāi shǎnguāngdēng ma?',
        koPron: '리미엔 윈쉬 파이쟈오 마? 넝 카이 샨광덩 마',
        meaning: '안에서 사진 찍어도 되나요? 플래시 켜도 되나요?',
        literal: '안쪽 사진 촬영 허용되나요? 플래시 켤 수 있나요?',
        textbook: '请问展馆内可以摄影吗？',
        streetTip: '박물관이나 사찰에서는 보통 촬영은 허용해도 플래시(闪光灯)는 금지(禁止)인 곳이 많습니다.',
        tokens: [
          { h: '允许', p: 'yǔnxǔ', t: [3, 3], m: '허용하다' },
          { h: '拍照', p: 'pāizhào', t: [1, 4], m: '사진 찍다' },
          { h: '闪光灯', p: 'shǎnguāngdēng', t: [3, 1, 1], m: '플래시' }
        ]
      },
      {
        id: 'sg9',
        hanzi: '景区观光车往返票多少钱一张？',
        pinyin: 'Jǐngqū guānguāngchē wǎngfǎnpiào duōshao qián yì zhāng?',
        koPron: '징취 관광처 왕판피아오 뚜어샤오 치엔 이 장',
        meaning: '관광지 셔틀버스 왕복 티켓이 한 장에 얼마예요?',
        literal: '관광구 셔틀차 왕복표 한 장에 얼마예요?',
        textbook: '请问观光车来回车票价格是多少？',
        streetTip: '중국 관광지는 어마어마하게 넓어서 观光车(셔틀버스) 왕복(往返) / 편도(单程) 티켓을 자주 끊습니다.',
        tokens: [
          { h: '景区', p: 'jǐngqū', t: [3, 1], m: '관광지' },
          { h: '观光车', p: 'guānguāngchē', t: [1, 1, 1], m: '관광 셔틀차' },
          { h: '往返票', p: 'wǎngfǎnpiào', t: [3, 3, 4], m: '왕복 티켓' }
        ]
      },
      {
        id: 'sg10',
        hanzi: '出口往哪边走？好打车吗？',
        pinyin: 'Chūkǒu wǎng nǎbiān zǒu? Hǎo dǎchē ma?',
        koPron: '추코우 왕 나비엔 조우? 하오 다처 마',
        meaning: '출구는 어느 쪽으로 나가요? 택시 잡기 편한가요?',
        literal: '출구 어느 쪽으로 가나요? 택시 타기 좋나요?',
        textbook: '请问出口在哪里？附近容易叫出租车吗？',
        streetTip: '"好打车吗(택시 잘 잡혀요)?"는 관광지나 교외에서 돌아올 때 현지인에게 묻는 아주 실용적인 표현입니다.',
        tokens: [
          { h: '出口', p: 'chūkǒu', t: [1, 3], m: '출구' },
          { h: '好打车', p: 'hǎo dǎchē', t: [3, 3, 1], m: '택시 잡기 쉽다' }
        ]
      },
      {
        id: 'sg11',
        hanzi: '您好，我用护照预约的门票，直接刷护照进吗？',
        pinyin: 'Nínhǎo, wǒ yòng hùzhào yùyuē de ménpiào, zhíjiē shuā hùzhào jìn ma?',
        koPron: '닌하오, 워 용 후자오 위위에 더 먼피아오, 즈졔 슈아 후자오 진 마',
        meaning: '안녕하세요, 여권으로 입장권 예약했는데 바로 여권 스캔하고 들어가나요?',
        literal: '안녕, 나 여권으로 예약한 입장권, 바로 여권 긁고 들어가나요?',
        textbook: '我用护照预约了门票，请问可以直接刷护照入园吗？',
        streetTip: '자금성·이화원·천단 등은 외국인 여권 번호로 사전 예약 후 입구에서 여권 원본을 보여주고 입장합니다!',
        tokens: [
          { h: '护照', p: 'hùzhào', t: [4, 4], m: '여권' },
          { h: '预约', p: 'yùyuē', t: [4, 1], m: '예약하다' },
          { h: '门票', p: 'ménpiào', t: [2, 4], m: '입장권' }
        ]
      },
      {
        id: 'sg12',
        hanzi: '不好意思，请问能帮我们多拍两张竖屏的吗？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn néng bāng wǒmen duō pāi liǎng zhāng shùpíng de ma?',
        koPron: '부 하오이스, 칭원 넝 방 워먼 뚜어 파이 량 장 슈핑 더 마',
        meaning: '실례지만 세로 사진으로 두 장만 더 찍어 주실 수 있을까요?',
        literal: '미안해요, 우리를 도와 세로 화면으로 두 장 더 찍어 줄 수 있나요?',
        textbook: '请帮我们再拍几张竖构图的照片。',
        streetTip: '세로 사진은 竖屏(슈핑) 또는 竖着拍(슈저 파이), 가로 사진은 横屏(헝핑) 또는 横着拍(헝저 파이)이라고 합니다!',
        tokens: [
          { h: '多拍两张', p: 'duō pāi liǎng zhāng', t: [1, 1, 3, 1], m: '두 장 더 찍다' },
          { h: '竖屏', p: 'shùpíng', t: [4, 2], m: '세로 화면(세로샷)' }
        ]
      },
      {
        id: 'sg13',
        hanzi: '请问，景区里面有存包的地方吗？怎么收费？',
        pinyin: 'Qǐngwèn, jǐngqū lǐmiàn yǒu cúnbāo de dìfang ma? Zěnme shōufèi?',
        koPron: '칭원, 징취 리미엔 요우 춘바오 더 띠팡 마? 전머 쇼우페이',
        meaning: '실례지만 관광지 안에 짐 보관하는 곳 있나요? 요금은 어떻게 되나요?',
        literal: '여쭤볼게요, 관광지 안에 가방 맡기는 곳 있나요? 어떻게 요금 받나요?',
        textbook: '请问这里有行李寄存处吗？费用是多少？',
        streetTip: '자금성(故宫) 등은 입구(午门)에서 짐을 맡기면 출구(神武门)로 옮겨 주는 무료 이동 보관 서비스도 있습니다.',
        tokens: [
          { h: '景区', p: 'jǐngqū', t: [3, 1], m: '관광지' },
          { h: '存包', p: 'cúnbāo', t: [2, 1], m: '짐을 맡기다' },
          { h: '收费', p: 'shōufèi', t: [1, 4], m: '요금을 받다' }
        ]
      },
      {
        id: 'sg14',
        hanzi: '请问，这一圈逛下来大概要多久？',
        pinyin: 'Qǐngwèn, zhè yì quān guàng xiàlái dàgài yào duōjiǔ?',
        koPron: '칭원, 저 이 취엔 꽝 샤라이 따까이 야오 뚜어쥬',
        meaning: '실례지만 여기 한 바퀴 다 둘러보는 데 대략 얼마나 걸려요?',
        literal: '여쭤볼게요, 이 한 바퀴 구경해 내려오면 대략 얼마나 걸리나요?',
        textbook: '请问游览完整个景区大概需要多长时间？',
        streetTip: '관광지·박물관·공원 어디서나 동선과 체력을 가늠할 때 현지인이 딱 이렇게 묻습니다.',
        tokens: [
          { h: '一圈', p: 'yì quān', t: [4, 1], m: '한 바퀴' },
          { h: '逛下来', p: 'guàng xiàlái', t: [4, 4, 2], m: '다 둘러보다' },
          { h: '多久', p: 'duōjiǔ', t: [1, 3], m: '얼마나 오래' }
        ]
      },
      {
        id: 'sg15',
        hanzi: '谢谢，我们自己逛就行，不需要导游。',
        pinyin: 'Xièxie, wǒmen zìjǐ guàng jiù xíng, bù xūyào dǎoyóu.',
        koPron: '셰셰, 워먼 쯔지 꽝 쥬 싱, 부 쉬야오 따오요우',
        meaning: '감사합니다만 저희끼리 둘러보면 돼요, 가이드는 필요 없어요.',
        literal: '고마워요, 우리 스스로 구경하면 돼요, 가이드 필요 없어요.',
        textbook: '不用了，我们自己游览，不需要请导游。',
        streetTip: '유명 관광지 입구에서 사설 가이드나 호객꾼이 따라붙을 때 웃으면서 정중하고 단호하게 거절하는 필수 표현입니다.',
        tokens: [
          { h: '自己逛', p: 'zìjǐ guàng', t: [4, 3, 4], m: '직접(혼자) 둘러보다' },
          { h: '导游', p: 'dǎoyóu', t: [3, 2], m: '관광 가이드' }
        ]
      },
      {
        id: 'sg16',
        hanzi: '请问，今天傍晚有灯光秀或者演出吗？几点开始？',
        pinyin: 'Qǐngwèn, jīntiān bàngwǎn yǒu dēngguāngxiù huòzhě yǎnchū ma? Jǐ diǎn kāishǐ?',
        koPron: '칭원, 진티엔 방완 요우 덩꽝슈 후어저 옌추 마? 지 뎬 카이스',
        meaning: '실례지만 오늘 해 질 녘에 조명쇼나 공연 있나요? 몇 시에 시작해요?',
        literal: '여쭤볼게요, 오늘 초저녁에 조명쇼 혹은 공연 있나요? 몇 시 시작인가요?',
        textbook: '请问今晚有灯光表演吗？开始时间是几点？',
        streetTip: '고북수진·올림픽공원·야간 투어에서 라이트업 점등 시간을 확인할 때 딱 맞는 표현입니다.',
        tokens: [
          { h: '傍晚', p: 'bàngwǎn', t: [4, 3], m: '해 질 녘, 초저녁' },
          { h: '灯光秀', p: 'dēngguāngxiù', t: [1, 1, 4], m: '조명쇼(라이트쇼)' },
          { h: '演出', p: 'yǎnchū', t: [3, 1], m: '공연' }
        ]
      }
    ],
    dialogue: {
      title: '자금성(故宫) 앞에서 사진 부탁하고 길 묻기',
      setting: '관광객에게 사진 촬영을 부탁하고 출구와 핫플을 물어보는 상황',
      turns: [
        { speaker: 'me', role: '나', hanzi: '不好意思，能帮我们拍张照吗？把后面的宫殿也拍进去！', pinyin: 'Bù hǎoyìsi, néng bāng wǒmen pāi zhāng zhào ma? Bǎ hòumiàn de gōngdiàn yě pāi jìnqù!', meaning: '실례지만 사진 한 장만 찍어 주실래요? 뒤쪽 궁전도 같이 나오게요!' },
        { speaker: 'local', role: '현지인', hanzi: '没问题！一、二、三，笑一下！您看看满意吗？', pinyin: 'Méi wèntí! Yī, èr, sān, xiào yíxià! Nín kànkan mǎnyì ma?', meaning: '문제없어요! 하나, 둘, 셋, 웃으세요! 마음에 드시는지 보세요!' },
        { speaker: 'me', role: '나', hanzi: '拍得太好看了！请问这附近还有什么必去的打卡点？', pinyin: 'Pāi de tài hǎokàn le! Qǐngwèn zhè fùjìn hái yǒu shénme bìqù de dǎkǎdiǎn?', meaning: '너무 예쁘게 찍어 주셨어요! 이 근처에 꼭 가봐야 할 인증샷 명소가 또 있나요?' },
        { speaker: 'local', role: '현지인', hanzi: '从神武门出去对面就是景山公园，看日落绝了！', pinyin: 'Cóng Shénwǔmén chūqù duìmiàn jiù shì Jǐngshān Gōngyuán, kàn rìluò jué le!', meaning: '신무문으로 나가면 바로 맞은편이 경산공원인데, 노을 보면 진짜 끝내줘요!' }
      ]
    }
  }
];
