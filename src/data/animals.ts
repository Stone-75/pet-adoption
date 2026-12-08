export type Species = 'dog' | 'cat';

const base = import.meta.env.BASE_URL;

export interface AnimalSlide {
  id: string;
  kind: 'photo' | 'story';
  src?: string;
  alt: string;
  caption: string;
  accentTone?: string;
}

export interface Animal {
  id: string;
  name: string;
  englishName: string;
  species: Species;
  speciesLabel: '狗' | '貓';
  breed: string;
  age: string;
  gender: '男生' | '女生';
  personality: string;
  healthStatus: string;
  healthHighlights: string[];
  weight: string;
  slides: AnimalSlide[];
}

export const HERO_IMAGE = `${base}src/assets/images/hero_shelter_friends_1795580625632.jpg`;

export const ANIMALS: Animal[] = [
  {
    id: 'mochi',
    name: '麻糬',
    englishName: 'Mochi',
    species: 'dog',
    speciesLabel: '狗',
    breed: '柴犬米克斯',
    age: '1 歲 6 個月',
    gender: '男生',
    weight: '11.5 kg',
    personality:
      '天生帶著微笑的陽光小暖男！看到志工靠近就會開出可愛的飛機耳，最喜歡在午後的草地上散步、追泡泡，散步回來會安靜地趴在你腳邊午睡。',
    healthStatus: '已完成三劑核心疫苗、已結紮、定期體內外驅蟲，活力與食慾極佳。',
    healthHighlights: ['已結紮與植晶片', '核心疫苗已完成', '定期驅蟲檢驗正常'],
    slides: [
      {
        id: 'mochi-1',
        kind: 'photo',
        src: `${base}src/assets/images/dog_mochi_1_1795580625476.jpg`,
        alt: '麻糬在溫暖客廳地毯上露出開心笑容的正面照片',
        caption: '在暖窩客廳乖巧坐好等點心',
      },
      {
        id: 'mochi-2',
        kind: 'photo',
        src: `${base}src/assets/images/dog_mochi_2_1795580625466.jpg`,
        alt: '麻糬在陽光草地上奔跑的活潑模樣',
        caption: '每天最期待的草地放電時光',
      },
    ],
  },
  {
    id: 'milktea',
    name: '奶茶',
    englishName: 'Milk Tea',
    species: 'cat',
    speciesLabel: '貓',
    breed: '橘白米克斯',
    age: '1 歲 2 個月',
    gender: '女生',
    weight: '4.1 kg',
    personality:
      '名副其實的「呼嚕製造機」，只要輕輕摸她的下巴就會立刻啟動高頻率呼嚕聲。喜歡在陽光灑落的窗台打盹，對羽毛逗貓棒毫無抵抗力。',
    healthStatus: '貓愛滋與白血病快篩雙陰性，已結紮並完成三合一疫苗及定期驅蟲。',
    healthHighlights: ['雙陰性健康過關', '已完成結紮手術', '三合一疫苗齊全'],
    slides: [
      {
        id: 'milktea-1',
        kind: 'photo',
        src: `${base}src/assets/images/cat_milktea_1_1795580628461.jpg`,
        alt: '奶茶坐在陽光灑落的木窗台上溫柔望向鏡頭',
        caption: '最愛在午後木窗台享受日光浴',
      },
      {
        id: 'milktea-2',
        kind: 'photo',
        src: `${base}src/assets/images/cat_milktea_2_1795580628304.jpg`,
        alt: '奶茶蜷縮在針織毛毯上香甜午睡',
        caption: '抱著小肉球進入甜甜夢鄉',
      },
    ],
  },
  {
    id: 'croissant',
    name: '可頌',
    englishName: 'Croissant',
    species: 'dog',
    speciesLabel: '狗',
    breed: '威爾斯柯基犬',
    age: '2 歲',
    gender: '女生',
    weight: '10.8 kg',
    personality:
      '短腿電力十足的貼心小甜心，學習能力超快，已經學會坐下、握手與等吃飯。親人也親狗，總愛用圓滾滾的大眼睛默默給你鼓勵。',
    healthStatus: '全身理學與血液檢查正常，已結紮並植入晶片，狂犬病與八合一疫苗齊全。',
    healthHighlights: ['血檢數值全數正常', '已結紮與植晶片', '八合一與狂犬疫苗完成'],
    slides: [
      {
        id: 'croissant-1',
        kind: 'photo',
        src: `${base}src/assets/images/dog_croissant_1_1795580626307.jpg`,
        alt: '可頌乖巧地坐在溫暖米色亞麻沙發上',
        caption: '沙發上的小小微笑守護員',
      },
      {
        id: 'croissant-2',
        kind: 'photo',
        src: `${base}src/assets/images/dog_croissant_2_1795580627056.jpg`,
        alt: '可頌趴在陽光明媚的花園木露台上休息',
        caption: '庭院露台的悠閒放空日常',
      },
    ],
  },
  {
    id: 'sesame',
    name: '芝麻',
    englishName: 'Sesame',
    species: 'cat',
    speciesLabel: '貓',
    breed: '賓士米克斯',
    age: '3 歲',
    gender: '男生',
    weight: '5.2 kg',
    personality:
      '外表看似穿著正式燕尾服的冷靜紳士，其實內心超愛撒嬌！喜歡安靜地坐在書桌旁陪你加班看書，偶爾伸出白色小手套輕輕碰你討摸。',
    healthStatus: '口腔與血檢狀況優良，已結紮及植入晶片，每月固定體內外預防投藥中。',
    healthHighlights: ['完整健檢齒科健康', '已結紮與植晶片', '穩定使用除蟲預防藥'],
    slides: [
      {
        id: 'sesame-1',
        kind: 'photo',
        src: `${base}src/assets/images/cat_sesame_1_1795580629013.jpg`,
        alt: '芝麻端正地坐在橡木椅上展現紳士氣質',
        caption: '優雅的黑白色燕尾服小紳士',
      },
      {
        id: 'sesame-2',
        kind: 'photo',
        src: `${base}src/assets/images/cat_sesame_2_1795580629308.jpg`,
        alt: '芝麻伸出白色前爪玩羽毛逗貓棒',
        caption: '遇到羽毛玩具立刻變身好奇寶寶',
      },
    ],
  },
  {
    id: 'pudding',
    name: '布丁',
    englishName: 'Pudding',
    species: 'dog',
    speciesLabel: '狗',
    breed: '台灣米克斯犬',
    age: '8 個月',
    gender: '男生',
    weight: '8.4 kg',
    personality:
      '有著焦糖色亮毛與半垂小耳朵的溫柔跟屁蟲。起初有一點點害羞，但只要給他三分鐘熟悉，就會開心地叼著繩結玩具邀請你一起玩。',
    healthStatus: '健康活潑、四肢發育良好，已完成基礎疫苗與驅蟲，後續結紮可享暖窩補助。',
    healthHighlights: ['基礎疫苗已完成', '腸胃與體格健壯', '附暖窩合作醫院結紮補助'],
    slides: [
      {
        id: 'pudding-1',
        kind: 'photo',
        src: `${base}src/assets/images/dog_pudding_1_1795580627689.jpg`,
        alt: '布丁坐在暖陽客廳裡露出好奇又真誠的眼神',
        caption: '總是歪著頭認真聽你說話',
      },
      {
        id: 'pudding-2',
        kind: 'photo',
        src: `${base}src/assets/images/dog_pudding_2_1795580627719.jpg`,
        alt: '布丁咬著彩色繩結玩具在陽光草地上奔跑',
        caption: '咬著最愛的繩結玩具奔向你',
      },
    ],
  },
  {
    id: 'puff',
    name: '泡芙',
    englishName: 'Puff',
    species: 'cat',
    speciesLabel: '貓',
    breed: '三花米克斯',
    age: '5 個月',
    gender: '女生',
    weight: '2.3 kg',
    personality:
      '好奇心滿點的小探險家！最擅長追著藍色毛線球滿屋跑，玩累了就會直接爬到你腿上睡成一顆圓滾滾的小泡芙，是家裡最甜的小太陽。',
    healthStatus: '活力滿分、已完成前兩劑幼貓疫苗與體內外驅蟲，食慾與消化均十分穩定。',
    healthHighlights: ['幼貓兩劑疫苗完成', '體內外驅蟲紀錄完整', '精神活力與消化良好'],
    slides: [
      {
        id: 'puff-1',
        kind: 'photo',
        src: `${base}src/assets/images/cat_puff_2_1795580630231.jpg`,
        alt: '泡芙在彩色編織地毯上開心地撲向毛線球',
        caption: '全力追逐藍色毛線球的小探險家',
      },
      {
        id: 'puff-2',
        kind: 'story',
        alt: '泡芙的小日常筆記卡',
        caption: '泡芙的小習慣：晚上 10 點準時呼嚕報到',
        accentTone: 'warm',
      },
    ],
  },
];
