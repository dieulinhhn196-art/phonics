export interface PhonicsWord {
  word: string;
  image: string;
  ipa: string;
  meaning: string;
  emoji?: string;
  audio?: string;
}

export interface PhonicsLetter {
  letter: string;
  words: PhonicsWord[];
}

export const PHONICS_DATA: PhonicsLetter[] = [
  {
    letter: "A",
    words: [
      { word: "apple", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/apple.png", ipa: "/ˈæp.əl/", meaning: "quả táo", emoji: "🍎" },
      { word: "ax", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/axe.png", ipa: "/æks/", meaning: "cái rìu", emoji: "🪓" },
      { word: "ant", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/ant.png", ipa: "/ænt/", meaning: "con kiến", emoji: "🐜" },
      { word: "alligator", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/alligator.png", ipa: "/ˈæl.ɪ.ɡeɪ.tɚ/", meaning: "cá sấu", emoji: "🐊" },
    ],
  },
  {
    letter: "B",
    words: [
      { word: "bear", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/bear.png", ipa: "/ber/", meaning: "con gấu", emoji: "🐻" },
      { word: "bird", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/bird.png", ipa: "/bɝːd/", meaning: "con chim", emoji: "🐦" },
      { word: "bed", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/bed.png", ipa: "/bed/", meaning: "cái giường", emoji: "🛏️" },
      { word: "banana", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/banana.png", ipa: "/bəˈnæn.ə/", meaning: "quả chuối", emoji: "🍌" },
    ],
  },
  {
    letter: "C",
    words: [
      { word: "cat", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/cat.png", ipa: "/kæt/", meaning: "con mèo", emoji: "🐱" },
      { word: "cup", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/cup.png", ipa: "/kʌp/", meaning: "cái cốc", emoji: "☕" },
      { word: "car", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/car.png", ipa: "/kɑːr/", meaning: "xe hơi", emoji: "🚗" },
      { word: "computer", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/computer.png", ipa: "/kəmˈpjuː.tɚ/", meaning: "máy tính", emoji: "💻" },
    ],
  },
  {
    letter: "D",
    words: [
      { word: "dog", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/dog.png", ipa: "/dɔːɡ/", meaning: "con chó", emoji: "🐶" },
      { word: "desk", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/desk.png", ipa: "/desk/", meaning: "bàn học", emoji: "📚" },
      { word: "doll", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/doll.png", ipa: "/dɑːl/", meaning: "búp bê", emoji: "🪆" },
      { word: "duck", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/duck.png", ipa: "/dʌk/", meaning: "con vịt", emoji: "🦆" },
    ],
  },
  {
    letter: "E",
    words: [
      { word: "egg", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/egg.png", ipa: "/eɡ/", meaning: "quả trứng", emoji: "🥚" },
      { word: "elephant", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/elephant.png", ipa: "/ˈel.ɪ.fənt/", meaning: "con voi", emoji: "🐘" },
      { word: "envelope", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/envelope.png", ipa: "/ˈen.və.loʊp/", meaning: "phong bì", emoji: "✉️" },
      { word: "elbow", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/elbow.png", ipa: "/ˈel.boʊ/", meaning: "khuỷu tay", emoji: "💪" },
    ],
  },
  {
    letter: "F",
    words: [
      { word: "fish", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/fish.png", ipa: "/fɪʃ/", meaning: "con cá", emoji: "🐟" },
      { word: "fan", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/fan.png", ipa: "/fæn/", meaning: "cái quạt", emoji: "🪭" },
      { word: "farm", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/farm.png", ipa: "/fɑːrm/", meaning: "nông trại", emoji: "🚜" },
      { word: "fork", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/fork.png", ipa: "/fɔːrk/", meaning: "cái nĩa", emoji: "🍴" },
    ],
  },
  {
    letter: "G",
    words: [
      { word: "goat", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/goat.png", ipa: "/ɡoʊt/", meaning: "con dê", emoji: "🐐" },
      { word: "gift", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/gift.png", ipa: "/ɡɪft/", meaning: "món quà", emoji: "🎁" },
      { word: "girl", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/girl.png", ipa: "/ɡɝːl/", meaning: "bé gái", emoji: "👧" },
      { word: "gorilla", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/gorilla.png", ipa: "/ɡəˈrɪl.ə/", meaning: "khỉ đột", emoji: "🦍" },
    ],
  },
  {
    letter: "H",
    words: [
      { word: "horse", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/horse.png", ipa: "/hɔːrs/", meaning: "con ngựa", emoji: "🐴" },
      { word: "hat", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/hat.png", ipa: "/hæt/", meaning: "cái mũ", emoji: "🎩" },
      { word: "house", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/house.png", ipa: "/haʊs/", meaning: "ngôi nhà", emoji: "🏠" },
      { word: "hot dog", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/hot-dog.png", ipa: "/ˈhɑːt dɔːɡ/", meaning: "bánh mì xúc xích", emoji: "🌭" },
    ],
  },
  {
    letter: "I",
    words: [
      { word: "insect", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/bug.png", ipa: "/ˈɪn.sekt/", meaning: "côn trùng", emoji: "🐞" },
      { word: "ink", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/ink-bottle.png", ipa: "/ɪŋk/", meaning: "mực", emoji: "🖋️" },
      { word: "igloo", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/igloo.png", ipa: "/ˈɪɡ.luː/", meaning: "nhà băng", emoji: "🧊" },
      { word: "iguana", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/lizard.png", ipa: "/ɪˈɡwɑː.nə/", meaning: "kỳ nhông", emoji: "🦎" },
    ],
  },
  {
    letter: "J",
    words: [
      { word: "jam", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/jam.png", ipa: "/dʒæm/", meaning: "mứt", emoji: "🍓" },
      { word: "juice", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/juice.png", ipa: "/dʒuːs/", meaning: "nước ép", emoji: "🧃" },
      { word: "jacket", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/jacket.png", ipa: "/ˈdʒæk.ɪt/", meaning: "áo khoác", emoji: "🧥" },
      { word: "jet", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/fighter-jet.png", ipa: "/dʒet/", meaning: "máy bay phản lực", emoji: "✈️" },
    ],
  },
  {
    letter: "K",
    words: [
      { word: "kangaroo", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/kangaroo.png", ipa: "/ˌkæŋ.ɡəˈruː/", meaning: "chuột túi", emoji: "🦘" },
      { word: "key", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/key.png", ipa: "/kiː/", meaning: "chìa khóa", emoji: "🔑" },
      { word: "king", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/king.png", ipa: "/kɪŋ/", meaning: "vua", emoji: "🤴" },
      { word: "kite", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/kite.png", ipa: "/kaɪt/", meaning: "diều", emoji: "🪁" },
    ],
  },
  {
    letter: "L",
    words: [
      { word: "lion", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/lion.png", ipa: "/ˈlaɪ.ən/", meaning: "sư tử", emoji: "🦁" },
      { word: "lamp", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/lamp.png", ipa: "/læmp/", meaning: "đèn", emoji: "💡" },
      { word: "leaf", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/leaf.png", ipa: "/liːf/", meaning: "lá cây", emoji: "🍃" },
      { word: "lemon", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/lemon.png", ipa: "/ˈlem.ən/", meaning: "quả chanh", emoji: "🍋" },
    ],
  },
  {
    letter: "M",
    words: [
      { word: "monkey", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/monkey.png", ipa: "/ˈmʌŋ.ki/", meaning: "con khỉ", emoji: "🐵" },
      { word: "milk", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/milk.png", ipa: "/mɪlk/", meaning: "sữa", emoji: "🥛" },
      { word: "money", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/money.png", ipa: "/ˈmʌn.i/", meaning: "tiền", emoji: "💰" },
      { word: "mouse", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/mouse.png", ipa: "/maʊs/", meaning: "con chuột", emoji: "🐭" },
    ],
  },
  {
    letter: "N",
    words: [
      { word: "nut", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/peanut.png", ipa: "/nʌt/", meaning: "hạt", emoji: "🥜" },
      { word: "net", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/net.png", ipa: "/net/", meaning: "lưới", emoji: "🕸️" },
      { word: "nest", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/nest.png", ipa: "/nest/", meaning: "tổ chim", emoji: "🪺" },
      { word: "nose", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/nose.png", ipa: "/noʊz/", meaning: "cái mũi", emoji: "👃" },
    ],
  },
  {
    letter: "O",
    words: [
      { word: "octopus", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/octopus.png", ipa: "/ˈɑːk.tə.pəs/", meaning: "bạch tuộc", emoji: "🐙" },
      { word: "ox", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/ox.png", ipa: "/ɑːks/", meaning: "con bò", emoji: "🐂" },
      { word: "olive", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/olives.png", ipa: "/ˈɑː.lɪv/", meaning: "quả ô liu", emoji: "🫒" },
      { word: "ostrich", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/ostrich.png", ipa: "/ˈɑː.strɪtʃ/", meaning: "đà điểu", emoji: "🦤" },
    ],
  },
  {
    letter: "P",
    words: [
      { word: "peach", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/peach.png", ipa: "/piːtʃ/", meaning: "quả đào", emoji: "🍑" },
      { word: "pen", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/pen.png", ipa: "/pen/", meaning: "cây bút", emoji: "🖊️" },
      { word: "panda", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/panda.png", ipa: "/ˈpæn.də/", meaning: "gấu trúc", emoji: "🐼" },
      { word: "pineapple", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/pineapple.png", ipa: "/ˈpaɪnˌæp.əl/", meaning: "quả dứa", emoji: "🍍" },
    ],
  },
  {
    letter: "Q",
    words: [
      { word: "queen", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/queen.png", ipa: "/kwiːn/", meaning: "nữ hoàng", emoji: "👸" },
      { word: "quiz", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/test.png", ipa: "/kwɪz/", meaning: "câu đố", emoji: "❓" },
      { word: "quilt", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/blanket.png", ipa: "/kwɪlt/", meaning: "chăn", emoji: "🛏️" },
      { word: "question", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/question.png", ipa: "/ˈkwes.tʃən/", meaning: "câu hỏi", emoji: "❔" },
    ],
  },
  {
    letter: "R",
    words: [
      { word: "rabbit", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/rabbit.png", ipa: "/ˈræb.ɪt/", meaning: "con thỏ", emoji: "🐰" },
      { word: "rose", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/rose.png", ipa: "/roʊz/", meaning: "hoa hồng", emoji: "🌹" },
      { word: "rice", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/rice.png", ipa: "/raɪs/", meaning: "cơm", emoji: "🍚" },
      { word: "robot", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/robot.png", ipa: "/ˈroʊ.bɑːt/", meaning: "robot", emoji: "🤖" },
    ],
  },
  {
    letter: "S",
    words: [
      { word: "seal", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/seal.png", ipa: "/siːl/", meaning: "hải cẩu", emoji: "🦭" },
      { word: "sun", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/sun.png", ipa: "/sʌn/", meaning: "mặt trời", emoji: "☀️" },
      { word: "soap", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/soap.png", ipa: "/soʊp/", meaning: "xà phòng", emoji: "🧼" },
      { word: "socks", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/socks.png", ipa: "/sɑːks/", meaning: "tất", emoji: "🧦" },
    ],
  },
  {
    letter: "T",
    words: [
      { word: "turtle", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/turtle.png", ipa: "/ˈtɝː.təl/", meaning: "rùa", emoji: "🐢" },
      { word: "train", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/train.png", ipa: "/treɪn/", meaning: "tàu hỏa", emoji: "🚆" },
      { word: "tiger", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/tiger.png", ipa: "/ˈtaɪ.ɡɚ/", meaning: "con hổ", emoji: "🐯" },
      { word: "teacher", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/teacher.png", ipa: "/ˈtiː.tʃɚ/", meaning: "giáo viên", emoji: "👩‍🏫" },
    ],
  },
  {
    letter: "U",
    words: [
      { word: "umbrella", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/umbrella.png", ipa: "/ʌmˈbrel.ə/", meaning: "cái ô", emoji: "☂️" },
      { word: "up", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/up.png", ipa: "/ʌp/", meaning: "lên", emoji: "⬆️" },
      { word: "uncle", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/man.png", ipa: "/ˈʌŋ.kəl/", meaning: "chú/bác", emoji: "👨" },
      { word: "umpire", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/referee.png", ipa: "/ˈʌm.paɪɚ/", meaning: "trọng tài", emoji: "⚾" },
    ],
  },
  {
    letter: "V",
    words: [
      { word: "van", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/van.png", ipa: "/væn/", meaning: "xe tải nhỏ", emoji: "🚐" },
      { word: "vet", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/veterinarian.png", ipa: "/vet/", meaning: "bác sĩ thú y", emoji: "🩺" },
      { word: "vest", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/vest.png", ipa: "/vest/", meaning: "áo ghi lê", emoji: "🦺" },
      { word: "violin", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/violin.png", ipa: "/ˌvaɪ.əˈlɪn/", meaning: "đàn violin", emoji: "🎻" },
    ],
  },
  {
    letter: "W",
    words: [
      { word: "wolf", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/wolf.png", ipa: "/wʊlf/", meaning: "con sói", emoji: "🐺" },
      { word: "web", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/spider-web.png", ipa: "/web/", meaning: "mạng nhện", emoji: "🕸️" },
      { word: "watch", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/watch.png", ipa: "/wɑːtʃ/", meaning: "đồng hồ", emoji: "⌚" },
      { word: "water", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/water.png", ipa: "/ˈwɑː.tɚ/", meaning: "nước", emoji: "💧" },
    ],
  },
  {
    letter: "X",
    words: [
      { word: "fox", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/fox.png", ipa: "/fɑːks/", meaning: "con cáo", emoji: "🦊" },
      { word: "box", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/box.png", ipa: "/bɑːks/", meaning: "cái hộp", emoji: "📦" },
      { word: "six", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/number-6.png", ipa: "/sɪks/", meaning: "số sáu", emoji: "6️⃣" },
      { word: "wax", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/candle.png", ipa: "/wæks/", meaning: "sáp", emoji: "🕯️" },
    ],
  },
  {
    letter: "Y",
    words: [
      { word: "yo-yo", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/yo-yo.png", ipa: "/ˈjoʊ.joʊ/", meaning: "đồ chơi yo-yo", emoji: "🪀" },
      { word: "yak", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/ox.png", ipa: "/jæk/", meaning: "bò yak", emoji: "🐃" },
      { word: "yogurt", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/yogurt.png", ipa: "/ˈjoʊ.ɡɚt/", meaning: "sữa chua", emoji: "🥣" },
      { word: "yacht", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/yacht.png", ipa: "/jɑːt/", meaning: "du thuyền", emoji: "🛥️" },
    ],
  },
  {
    letter: "Z",
    words: [
      { word: "zipper", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/zipper.png", ipa: "/ˈzɪp.ɚ/", meaning: "khóa kéo", emoji: "🧷" },
      { word: "zero", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/number-0.png", ipa: "/ˈzɪr.oʊ/", meaning: "số không", emoji: "0️⃣" },
      { word: "zoo", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/zoo.png", ipa: "/zuː/", meaning: "sở thú", emoji: "🦁" },
      { word: "zebra", image: "https://images.weserv.nl/?url=img.icons8.com/fluency/400/zebra.png", ipa: "/ˈziː.brə/", meaning: "ngựa vằn", emoji: "🦓" },
    ],
  },
];
