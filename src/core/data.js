/* Pelican Vice — shared data: cast, rides, palette, barks, run tuning. */

export const PALETTE = {
  sun: 0xffcb6b,
  coral: 0xff6b5a,
  flamingo: 0xff4f9a,
  aqua: 0x2ed8c8,
  mint: 0x9be8c4,
  cream: 0xfff3dc,
  sand: 0xf3d3a2,
  navy: 0x14233d,
  asphalt: 0x4a5568,
  lilac: 0xc9a7eb,
};

export const CSS = {
  sun: '#FFCB6B',
  coral: '#FF6B5A',
  flamingo: '#FF4F9A',
  aqua: '#2ED8C8',
  mint: '#9BE8C4',
  cream: '#FFF3DC',
  sand: '#F3D3A2',
  navy: '#14233D',
  asphalt: '#4A5568',
  lilac: '#C9A7EB',
};

export const BIKES = {
  bomber: {
    id: 'bomber',
    name: '海滨轰炸机',
    short: '轰炸机',
    value: 0,
    heat: 0,
    maxSpeed: 18.5,
    accel: 8.2,
    brake: 15,
    handling: 2.55,
    boostMax: 1.0,
    boostForce: 8.5,
    color: 0x2ed8c8,
    accent: 0xff6b5a,
    desc: '你最靠谱的海滩巡洋舰，闻起来像防晒霜。',
  },
  fixie: {
    id: 'fixie',
    name: '火烈鸟死飞',
    short: '死飞',
    value: 480,
    heat: 0.85,
    maxSpeed: 23.5,
    accel: 10.2,
    brake: 13,
    handling: 3.25,
    boostMax: 1.0,
    boostForce: 9.5,
    color: 0xff4f9a,
    accent: 0xfff3dc,
    desc: '没有刹车，没有变速，没有恐惧。主要是没有刹车。',
  },
  tank: {
    id: 'tank',
    name: '提基坦克',
    short: '坦克',
    value: 760,
    heat: 1.15,
    maxSpeed: 25.5,
    accel: 6.8,
    brake: 17,
    handling: 2.05,
    boostMax: 1.0,
    boostForce: 10,
    color: 0xffcb6b,
    accent: 0x9be8c4,
    desc: '焊了个提基酒吧的货运自行车。快得离谱。',
  },
  tandem: {
    id: 'tandem',
    name: '火箭双人车',
    short: '双人',
    value: 980,
    heat: 1.25,
    maxSpeed: 22,
    accel: 8.8,
    brake: 14,
    handling: 2.35,
    boostMax: 1.55,
    boostForce: 11.5,
    color: 0xc9a7eb,
    accent: 0x2ed8c8,
    desc: '两个座位，一枚偷来的火箭绑在后座。',
  },
  goldwing: {
    id: 'goldwing',
    name: '镀金海鸥',
    short: '海鸥',
    value: 1650,
    heat: 1.8,
    maxSpeed: 27,
    accel: 9.6,
    brake: 16,
    handling: 2.9,
    boostMax: 1.2,
    boostForce: 12,
    color: 0xffcb6b,
    accent: 0xfff3dc,
    desc: '纯金打造。馊主意。海岸线上的皇冠明珠。',
  },
  cop: {
    id: 'cop',
    name: '圣鹈鹕巡逻车',
    short: '巡逻',
    value: 1250,
    heat: 2.2,
    maxSpeed: 25,
    accel: 9.2,
    brake: 16,
    handling: 2.75,
    boostMax: 1.0,
    boostForce: 10.5,
    color: 0x14233d,
    accent: 0xff4f9a,
    desc: '从圣鹈鹕自行车巡逻队顺来的。非常缺德。',
  },
};

export const BIKE_ORDER = ['bomber', 'fixie', 'tank', 'tandem', 'goldwing', 'cop'];

export const STYLES = {
  player: { label: '马龙·“大嘴”·维加', jacket: 0x2ed8c8, beak: 0xffa23f, accent: 0xff4f9a, hat: 'cap' },
  gus: { label: '大块头格斯·古拉', jacket: 0xff6b5a, beak: 0xff9a3d, accent: 0xffcb6b, hat: 'chain' },
  pouchette: { label: '波谢特·拉包', jacket: 0xff4f9a, beak: 0xffb45e, accent: 0xfff3dc, hat: 'sunhat' },
  steve: { label: '邋遢史蒂夫', jacket: 0x9be8c4, beak: 0xd97a2e, accent: 0x14233d, hat: 'fanny' },
  mimi: { label: '咪咪·拉芙', jacket: 0xc9a7eb, beak: 0xffa94d, accent: 0xfff3dc, hat: 'pearls' },
  cop: { label: '圣鹈鹕自行车巡警', jacket: 0x14233d, beak: 0xffa23f, accent: 0x2ed8c8, hat: 'patrol' },
  racer: { label: '阳光桑尼', jacket: 0xffcb6b, beak: 0xff8f2e, accent: 0x2ed8c8, hat: 'headband' },
  tourist: { label: '海滩游客', jacket: 0x8fd7ff, beak: 0xffb45e, accent: 0xff6b5a, hat: 'visor' },
};

/* Ambient riders: style + their ride + barks. */
export const VICTIM_TEMPLATES = [
  { style: 'gus', bikeId: 'tank', speed: 8.2, quip: '喂！那是我的提基坦克，你这只长毛的贼！' },
  { style: 'pouchette', bikeId: 'goldwing', speed: 10.5, quip: '你知不知道这车多贵？叫我的律师来。再叫我的另一个律师！' },
  { style: 'steve', bikeId: 'fixie', speed: 9.5, quip: '那车是我捡的！在垃圾箱里捡的！一个非常贵的垃圾箱！' },
  { style: 'mimi', bikeId: 'tandem', speed: 8.8, quip: '这是双人车，你这个彻头彻尾的祸害！' },
  { style: 'racer', bikeId: 'fixie', speed: 12.2, quip: '想比赛？行啊。你已经输了！' },
  { style: 'tourist', bikeId: 'bomber', speed: 6.5, quip: '有人告诉我这是家庭海滩！' },
];

export const COP_NAMES = ['克莱图斯警官', '迪娜副警长', '比克斯利警长', '普卢姆学员'];
export const COP_TEMPLATES = [
  { style: 'cop', bikeId: 'cop', speed: 20.5, quip: '靠边停车！你晃得太危险了！' },
];

export const COP_BARKS = [
  '靠边停车！你晃得太危险了！',
  '那辆车有车牌号的，你知道吗！',
  '以圣鹈鹕自行车巡逻队的名义，立刻停车！',
  '我得看看你这张鸟嘴的驾照！',
  '你不能像捡贝壳一样到处捡车！',
  '立刻离开犯罪现场，用脚蹬的！',
  '我追了你六个街区，头盔里全是沙子！',
];

export const BUST_LINES = [
  '重大自行车盗窃罪，外加鸟嘴过于嚣张。',
  '巡警扣了你的车，也扣了你的尊严。',
  '你被宣读权利了。鹈鹕版基本就是一顿乱叫。',
  '翅膀被铐，车没了，防晒霜也被没收。',
  '日落前你就能出去。车可出不去。',
  '你被控“骑得太好，形迹可疑”。',
];

export const STEAL_LINES = [
  '拿来吧你！', '现在是我的了！', '一嘴叼走！', '谢谢，下一位！', '不好意思，不不好意思！',
  '白嫖成功！', '车不错。归我了。', '被鹈鹕了！',
];

export const KICK_LINES = [
  '羽毛漫天！', '再见，小鸟！', '一脚送走！', '滚出我的鸟群！', '鞋底执法！',
];

export const BANK_LINES = [
  '赃款落袋', '干净撤离', '栖木认证', '尾羽换现金',
];

export const RADIO_LINES = [
  'KPEL 88.8——阳光全天候，音乐不打烊。',
  '你在珊瑚海岸，和桑迪·肖一起吹海风。保持松弛。',
  '天气：100% 有鹈鹕。交通：也全是鹈鹕。',
  '刚才那首《木板路晒伤》还在你脑子里循环。不用谢。',
  '记住：自行车，就是一辆你可以偷走的友谊。',
];

export const OBJECTIVES = {
  steal: '偷一辆车',
  stealMore: '再偷一辆',
  escape: '甩掉巡警',
  bank: '去栖木存赃款',
  bankReady: '去栖木存赃款',
  explore: '寻找金色羽毛',
  cruise: '沿着珊瑚海岸兜风',
};

export const BUST_RADIUS = 3.4;
export const BANK_RADIUS = 7.5;
export const GRAB_RADIUS = 3.6;
export const KICK_RADIUS = 3.1;
export const HEAT_MAX = 5;

export const QUIPS_BY_STYLE = {
  gus: '大块头格斯会记住这件事。大块头格斯什么都记得。',
  pouchette: '波谢特正在给律师打电话。还有她的心理医生。',
  steve: '史蒂夫已经去找下一个垃圾箱自行车了。',
  mimi: '咪咪的帽子没事。咪咪的尊严有事。',
  racer: '桑尼下次会赢你。大概吧。也许吧。',
  tourist: '这位游客准备写一条措辞非常严厉的差评。',
  cop: '巡逻队会记住这一脚。',
};
