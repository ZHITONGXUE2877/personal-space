import { Link } from 'react-router-dom';
import { Zap, Users, ArrowRight, Play, ChevronRight } from 'lucide-react';
import { templates } from '../data/mockData';
import TemplateCard from '../components/TemplateCard';

const stats = [
  { value: '3,000+', label: '每日新增爆款拆解', desc: 'AI自动分析' },
  { value: '98,000+', label: '模板累计使用次数', desc: '本月' },
  { value: '4.6x', label: '平均投放ROAS', desc: '全平台' },
  { value: '￥2.8M', label: '创作者已分成', desc: '累计' },
];

const features = [
  {
    icon: '🎯',
    title: '前五秒钩子拆解',
    desc: 'AI逐帧分析每条爆款视频的黄金前五秒：运镜节奏、口播公式、情绪触发点，结构化输出可复用模板。',
  },
  {
    icon: '⚡',
    title: '一键混剪生成',
    desc: '上传你的产品素材，选择模板，AI自动匹配节奏、替换文案、生成可直投千川的短视频。全程2分钟。',
  },
  {
    icon: '💰',
    title: '创作者分成体系',
    desc: '你上传的模板被使用一次，你就获得千川消耗的4%分成。优质钩子模板月收益可达2-5万。',
  },
  {
    icon: '📊',
    title: '投放数据闭环',
    desc: '直连千川API，模板使用→素材投放→转化数据→效果排行，帮你找到ROI最高的钩子组合。',
  },
];

const howItWorks = [
  { step: '01', title: '浏览钩子模板库', desc: '按行业、钩子类型、ROAS筛选。每个模板都有完整的逐秒拆解说明。' },
  { step: '02', title: '上传产品素材', desc: '产品图/视频片段，填写核心卖点，AI理解你的产品特点。' },
  { step: '03', title: '一键生成素材', desc: 'AI将你的产品"填入"钩子模板，生成前五秒钩子+完整短视频。' },
  { step: '04', title: '直投千川，追踪数据', desc: '一键同步到千川广告库，实时追踪CTR、消耗、ROAS，持续优化。' },
];

export default function Home() {
  const topTemplates = [...templates].sort((a, b) => b.score - a.score).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-gray-950 to-gray-950" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 mb-8">
            <Zap className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span className="text-sm text-red-300 font-medium">每日自动拆解 3,000 条爆款视频</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            电商爆款视频
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              前五秒钩子工厂
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            平台每天拆解 3000 条千川爆款，提取「前五秒钩子」结构化模板。
            <br className="hidden sm:block" />
            商家一键套用生成素材，创作者按千川消耗分成。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/templates" className="btn-primary text-base px-7 py-3">
              浏览 500+ 钩子模板 <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/studio" className="btn-secondary text-base px-7 py-3">
              <Play className="w-4 h-4 fill-gray-300" />
              体验一键生成
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="card p-4">
                <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                <div className="text-xs text-gray-400 leading-tight">{s.label}</div>
                <div className="text-xs text-gray-600 mt-0.5">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-white mb-3">为什么选择钩子工厂？</h2>
          <p className="text-gray-400">中小商家买不起MCN，AI工具又太"AI味"——我们填这个缺口</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="card p-6 hover:border-gray-700 transition-colors">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-900/50 border-y border-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-3">从模板到投放，全流程2分钟</h2>
            <p className="text-gray-400">不需要剪辑技能，不需要团队，一个人搞定从素材到千川</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-gray-700 to-transparent z-10" style={{ width: 'calc(100% - 2rem)', left: 'calc(100% - 1rem)' }} />
                )}
                <div className="card p-6">
                  <div className="text-5xl font-black text-gray-800 mb-3">{step.step}</div>
                  <h3 className="font-bold text-white mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Templates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-white mb-2">本周最热钩子模板</h2>
            <p className="text-gray-400 text-sm">按ROAS和使用量综合排序</p>
          </div>
          <Link to="/templates" className="btn-secondary text-sm">
            查看全部 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {topTemplates.map((t) => (
            <TemplateCard key={t.id} template={t} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="relative overflow-hidden card p-10 text-center bg-gradient-to-br from-red-950/50 to-gray-900 border-red-900/50">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl font-black text-white mb-3">创作者计划现已开放</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              上传你的爆款模板结构，被商家调用一次就获得千川消耗的 <span className="text-red-400 font-bold">4% 分成</span>。
              优质创作者单月收益已突破 <span className="text-white font-bold">5万元</span>。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/creator" className="btn-primary px-8 py-3">
                <Users className="w-4 h-4" />
                申请创作者资格
              </Link>
              <Link to="/templates" className="btn-secondary px-8 py-3">
                先看模板怎么做 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
