export type HookType = '痛点共鸣' | '价格冲击' | '对比反转' | '悬念引导' | '权威背书' | '场景代入';
export type Industry = '女装' | '美妆' | '食品' | '家居' | '3C数码' | '运动户外';

export interface HookSegment {
  second: string;
  action: string;
  script: string;
  technique: string;
}

export interface Template {
  id: string;
  title: string;
  hookType: HookType;
  industry: Industry;
  thumbnail: string;
  duration: string;
  usageCount: number;
  avgROAS: number;
  avgCtr: string;
  score: number;
  creator: string;
  creatorAvatar: string;
  createdAt: string;
  tags: string[];
  segments: HookSegment[];
  scriptTemplate: string;
  tips: string[];
  monthlyRevenue: number;
}

export const templates: Template[] = [
  {
    id: '001',
    title: '「你胖吗？」开场直击痛点 — 女装显瘦钩子',
    hookType: '痛点共鸣',
    industry: '女装',
    thumbnail: '👗',
    duration: '0-5s',
    usageCount: 3847,
    avgROAS: 4.2,
    avgCtr: '12.8%',
    score: 98,
    creator: '素材猎手_小鱼',
    creatorAvatar: '🐟',
    createdAt: '2025-05-10',
    tags: ['显瘦', '女装', '痛点', '夏季'],
    segments: [
      { second: '0-1s', action: '近景特写脸', script: '你胖吗？', technique: '直接提问，引发自我代入' },
      { second: '1-2s', action: '镜头拉远全身', script: '还是穿衣显胖？', technique: '延伸痛点，精准戳中' },
      { second: '2-3s', action: '叠化转场', script: '姐妹等一下——', technique: '叫停式转折，制造期待' },
      { second: '3-4s', action: '产品特写+模特上身', script: '这件显瘦25斤的裙子你一定要看', technique: '数字量化承诺' },
      { second: '4-5s', action: '模特360°展示', script: '我家镜子不会说谎！', technique: '真实感背书，消除疑虑' },
    ],
    scriptTemplate: '你[痛点描述]吗？还是[相关问题]？姐妹等一下——这件[产品卖点数字]的[产品名]你一定要看！[佐证语句]！',
    tips: ['胖/瘦类词效果最好，CTR均高于8%', '镜头必须从近到远，制造"揭示感"', '"等一下"是最强叫停词之一'],
    monthlyRevenue: 2840,
  },
  {
    id: '002',
    title: '「工厂价」直播价格冲击 — 白牌食品钩子',
    hookType: '价格冲击',
    industry: '食品',
    thumbnail: '🍱',
    duration: '0-5s',
    usageCount: 5120,
    avgROAS: 5.8,
    avgCtr: '15.3%',
    score: 96,
    creator: '爆款拆解王',
    creatorAvatar: '🎯',
    createdAt: '2025-05-08',
    tags: ['价格战', '食品', '工厂', '白牌'],
    segments: [
      { second: '0-1s', action: '产品特写堆叠', script: '这是我们工厂自己生产的！', technique: '源头背书，消除中间商溢价感' },
      { second: '1-2s', action: '划掉价格动画', script: '市场价卖198——', technique: '先锚定高价' },
      { second: '2-3s', action: 'BOOM音效+红色大字', script: '直播间今天只要39！', technique: '价格落差冲击' },
      { second: '3-4s', action: '库存倒计时', script: '只有200单，', technique: '稀缺感制造' },
      { second: '4-5s', action: '主播指向屏幕', script: '点左下角马上抢！', technique: '明确行动指令' },
    ],
    scriptTemplate: '这是我们工厂自己[来源说明]！市场价卖[高锚价]——直播间今天只要[低价]！只有[库存数]单，点左下角马上抢！',
    tips: ['锚价和实价落差必须>60%', '库存数字越具体越好，"200单"比"少量"强3倍', '音效+颜色冲击是记忆点'],
    monthlyRevenue: 4120,
  },
  {
    id: '003',
    title: '「专柜同款」对比反转 — 美妆平替钩子',
    hookType: '对比反转',
    industry: '美妆',
    thumbnail: '💄',
    duration: '0-5s',
    usageCount: 2930,
    avgROAS: 3.9,
    avgCtr: '11.2%',
    score: 94,
    creator: '美妆素材库',
    creatorAvatar: '💅',
    createdAt: '2025-05-12',
    tags: ['平替', '美妆', '对比', '大牌'],
    segments: [
      { second: '0-1s', action: '大牌产品特写', script: '这是某大牌，卖600块', technique: '建立对标参照物' },
      { second: '1-2s', action: '快切到平替产品', script: '这是它的平替——', technique: '对比悬念' },
      { second: '2-3s', action: '成分表特写', script: '成分表一模一样！', technique: '专业背书' },
      { second: '3-4s', action: '上妆效果并排对比', script: '上妆效果你来看：', technique: '视觉证明' },
      { second: '4-5s', action: '价格字幕冲击', script: '79块，我买100瓶！', technique: '极度认同感表达' },
    ],
    scriptTemplate: '这是[大牌名]，卖[大牌价]块。这是它的平替——[产品特点]一模一样！上妆效果你来看：[效果描述]，[平替价]块，我买[夸张数量]瓶！',
    tips: ['避免直接点名大牌，用"某知名品牌"规避风险', '成分表对比是美妆类最强信任建立方式', '"我买N瓶"句式激活从众心理'],
    monthlyRevenue: 1980,
  },
  {
    id: '004',
    title: '「上班前三分钟」场景代入 — 护肤品钩子',
    hookType: '场景代入',
    industry: '美妆',
    thumbnail: '🌅',
    duration: '0-5s',
    usageCount: 1840,
    avgROAS: 3.5,
    avgCtr: '9.7%',
    score: 91,
    creator: '早安素材铺',
    creatorAvatar: '☀️',
    createdAt: '2025-05-14',
    tags: ['早晨', '护肤', '上班族', '场景'],
    segments: [
      { second: '0-1s', action: '闹钟画面', script: '早上7点，你的护肤步骤有几步？', technique: '精准场景锚定' },
      { second: '1-2s', action: '匆忙化妆快镜头', script: '上班族根本来不及——', technique: '共情痛点' },
      { second: '2-3s', action: '产品入镜', script: '直到我发现这个3步搞定的方法', technique: '解决方案出现' },
      { second: '3-4s', action: '演示快速使用', script: '洁面—精华—防晒，三分钟搞定', technique: '具体化可操作' },
      { second: '4-5s', action: '出门自信笑脸', script: '皮肤好了，男朋友都说我变了！', technique: '情感收益描绘' },
    ],
    scriptTemplate: '早上[时间点]，你的[场景问题]？[用户群体]根本来不及——直到我发现这个[产品卖点]的方法。[步骤说明]，[时间]搞定。[情感收益]！',
    tips: ['场景时间越具体越强，"早上7点"比"早上"强', '结尾情感收益一定要超出产品本身（男朋友/同事/boss夸）', '快节奏剪辑配合场景代入效果翻倍'],
    monthlyRevenue: 1240,
  },
  {
    id: '005',
    title: '「皮肤科医生推荐」权威背书 — 功能护肤钩子',
    hookType: '权威背书',
    industry: '美妆',
    thumbnail: '🩺',
    duration: '0-5s',
    usageCount: 4210,
    avgROAS: 6.1,
    avgCtr: '14.1%',
    score: 97,
    creator: '专业内容工坊',
    creatorAvatar: '🏥',
    createdAt: '2025-05-06',
    tags: ['医美', '功效', '权威', '敏感肌'],
    segments: [
      { second: '0-1s', action: '白大褂医生形象', script: '我是皮肤科医生，这款产品我推荐了5年', technique: '身份权威建立' },
      { second: '1-2s', action: '数据图表', script: '临床数据显示：28天修复率91%', technique: '数据可信度' },
      { second: '2-3s', action: '对比前后图', script: '你看这是我患者的28天变化', technique: '真实结果呈现' },
      { second: '3-4s', action: '产品成分说明', script: '核心成分B5+神经酰胺，修复屏障', technique: '专业成分背书' },
      { second: '4-5s', action: '推荐手势', script: '敏感肌必入，我自己也在用', technique: '个人使用背书' },
    ],
    scriptTemplate: '我是[专业身份]，这款产品我推荐了[时长]。[专业数据]。你看[真实案例]。核心成分[成分]，[功效说明]。[人群]必入，我自己也在用。',
    tips: ['身份必须可信且具体，"皮肤科医生"比"医生"强', '数据必须有来源且合规，不能夸大', '结尾"我自己也在用"是医生类最强收尾'],
    monthlyRevenue: 3560,
  },
  {
    id: '006',
    title: '「等等！先别划走」悬念引导 — 家居好物钩子',
    hookType: '悬念引导',
    industry: '家居',
    thumbnail: '🛋️',
    duration: '0-5s',
    usageCount: 6340,
    avgROAS: 4.7,
    avgCtr: '16.9%',
    score: 99,
    creator: '家居混剪大师',
    creatorAvatar: '🏠',
    createdAt: '2025-05-01',
    tags: ['悬念', '家居', '好物', '爆款'],
    segments: [
      { second: '0-1s', action: '手势"停止"入镜', script: '等等！先别划走！', technique: '物理叫停，阻断划屏' },
      { second: '1-2s', action: '神秘包裹特写', script: '这个东西99%的人不知道', technique: '制造稀缺信息感' },
      { second: '2-3s', action: '缓慢拆包，切到产品', script: '它能解决你家最烦的问题——', technique: '延迟揭示，维持张力' },
      { second: '3-4s', action: '痛点场景快速蒙太奇', script: '乱糟糟的电线？收纳乱？', technique: '痛点共振' },
      { second: '4-5s', action: '产品解决方案展示', script: '这个解决了！你敢信？', technique: '惊喜落点' },
    ],
    scriptTemplate: '等等！先别划走！这个东西99%的人不知道。它能解决你家[痛点]——[痛点细化]？[产品解决方案]！你敢信？',
    tips: ['"等等先别划走"是全平台通用最强叫停钩子', '拆包动作天然制造悬念，慢动作尤佳', '"99%的人不知道"触发信息稀缺心理'],
    monthlyRevenue: 5280,
  },
  {
    id: '007',
    title: '「限时秒杀倒计时」价格冲击 — 3C数码钩子',
    hookType: '价格冲击',
    industry: '3C数码',
    thumbnail: '📱',
    duration: '0-5s',
    usageCount: 2100,
    avgROAS: 5.2,
    avgCtr: '13.4%',
    score: 93,
    creator: '数码素材站',
    creatorAvatar: '⚡',
    createdAt: '2025-05-15',
    tags: ['秒杀', '3C', '限时', '数码'],
    segments: [
      { second: '0-1s', action: '红色大字倒计时', script: '还剩最后3分钟！', technique: '时间紧迫感开场' },
      { second: '1-2s', action: '产品亮相', script: '这款[产品]原价1299', technique: '价格锚定' },
      { second: '2-3s', action: '价格划掉动画', script: '直播间秒杀价——399！', technique: '价格冲击' },
      { second: '3-4s', action: '参数快速展示', script: '旗舰配置一样没少！', technique: '品质保证' },
      { second: '4-5s', action: '主播紧张表情', script: '快快快！库存只剩50台！', technique: '稀缺+紧迫双重压力' },
    ],
    scriptTemplate: '还剩最后[时间]！这款[产品]原价[锚价]，直播间秒杀价——[秒杀价]！[卖点一句话]！快快快！库存只剩[库存数]台！',
    tips: ['开场倒计时必须可见，配合音效', '库存数越小越好，但必须真实', '主播面部紧张感是传染性情绪触发器'],
    monthlyRevenue: 1680,
  },
  {
    id: '008',
    title: '「穿搭改变命运」反转钩子 — 运动服钩子',
    hookType: '对比反转',
    industry: '运动户外',
    thumbnail: '🏃',
    duration: '0-5s',
    usageCount: 1560,
    avgROAS: 3.8,
    avgCtr: '10.5%',
    score: 90,
    creator: '运动达人工坊',
    creatorAvatar: '💪',
    createdAt: '2025-05-16',
    tags: ['运动', '穿搭', '反转', '励志'],
    segments: [
      { second: '0-1s', action: '普通穿着出发健身', script: '上个月的我：抵触健身', technique: '负面before状态' },
      { second: '1-2s', action: '画面变灰+沮丧表情', script: '觉得配不上健身房', technique: '自我否定痛点' },
      { second: '2-3s', action: '闪光转场+运动装备', script: '直到换了这套装备——', technique: '转折点出现' },
      { second: '3-4s', action: '充满活力跑步场景', script: '每天5公里停不下来！', technique: '正面after结果' },
      { second: '4-5s', action: '展示产品细节', script: '这套运动服真的给了我自信', technique: '情感化产品归因' },
    ],
    scriptTemplate: '[时间段]的我：[负面状态]。[自我否定描述]。直到换了这套[产品]——[正面改变结果]！这[产品类别]真的给了我[情感收益]。',
    tips: ['before/after时间差越大情绪落差越强', '情感归因比功能归因转化率高40%', '转场特效是反转节奏的视觉锚点'],
    monthlyRevenue: 980,
  },
];

export const creatorStats = {
  totalEarnings: 21680,
  monthlyEarnings: 4120,
  totalTemplates: 23,
  activeTemplates: 18,
  totalUsage: 28547,
  avgROAS: 4.6,
  pendingPayout: 3840,
  earningHistory: [
    { month: '12月', earnings: 1200 },
    { month: '1月', earnings: 1800 },
    { month: '2月', earnings: 2200 },
    { month: '3月', earnings: 2800 },
    { month: '4月', earnings: 3400 },
    { month: '5月', earnings: 4120 },
  ],
  topTemplates: [
    { name: '等等先别划走', usage: 6340, earnings: 5280, trend: '+23%' },
    { name: '工厂价格冲击', usage: 5120, earnings: 4120, trend: '+18%' },
    { name: '皮肤科医生推荐', usage: 4210, earnings: 3560, trend: '+31%' },
    { name: '你胖吗痛点', usage: 3847, earnings: 2840, trend: '+12%' },
  ],
};

export const merchantStats = {
  totalSpend: 284000,
  totalRevenue: 1180000,
  overallROAS: 4.15,
  activeTemplates: 12,
  campaigns: [
    { name: '夏季女装推广', template: '你胖吗痛点钩子', spend: 45000, revenue: 189000, roas: 4.2, ctr: '12.8%', status: '投放中' },
    { name: '白牌零食测品', template: '工厂价格冲击钩子', spend: 28000, revenue: 162400, roas: 5.8, ctr: '15.3%', status: '投放中' },
    { name: '家居好物种草', template: '等等先别划走钩子', spend: 52000, revenue: 244400, roas: 4.7, ctr: '16.9%', status: '已完成' },
    { name: '功效护肤专场', template: '医生权威背书钩子', spend: 38000, revenue: 231800, roas: 6.1, ctr: '14.1%', status: '投放中' },
  ],
  spendHistory: [
    { week: 'W1', spend: 38000, revenue: 142000 },
    { week: 'W2', spend: 52000, revenue: 198000 },
    { week: 'W3', spend: 71000, revenue: 310000 },
    { week: 'W4', spend: 68000, revenue: 295000 },
    { week: 'W5', spend: 55000, revenue: 235000 },
  ],
};
