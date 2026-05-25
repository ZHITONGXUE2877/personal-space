import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, TrendingUp, Users, Copy, Zap, ChevronRight, Lightbulb, FileText } from 'lucide-react';
import { templates } from '../data/mockData';

const hookTypeColors: Record<string, string> = {
  '痛点共鸣': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  '价格冲击': 'bg-red-500/20 text-red-400 border-red-500/30',
  '对比反转': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  '悬念引导': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  '权威背书': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  '场景代入': 'bg-green-500/20 text-green-400 border-green-500/30',
};

const segmentColors = [
  'bg-red-500',
  'bg-orange-500',
  'bg-yellow-500',
  'bg-green-500',
  'bg-blue-500',
];

export default function TemplateDetail() {
  const { id } = useParams();
  const template = templates.find(t => t.id === id);

  if (!template) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-white mb-2">模板不存在</h2>
        <Link to="/templates" className="btn-primary mt-4">返回模板库</Link>
      </div>
    );
  }

  const hookColor = hookTypeColors[template.hookType] || 'bg-gray-700 text-gray-300 border-gray-600';
  const related = templates.filter(t => t.id !== id && (t.hookType === template.hookType || t.industry === template.industry)).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Back */}
      <Link to="/templates" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> 返回模板库
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="card p-7">
            <div className="flex items-start gap-4 mb-5">
              <div className="text-5xl">{template.thumbnail}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`badge border ${hookColor}`}>{template.hookType}</span>
                  <span className="badge bg-gray-800 text-gray-300 border border-gray-700">{template.industry}</span>
                  <span className="badge bg-gray-800 text-gray-300 border border-gray-700">⏱ {template.duration}</span>
                </div>
                <h1 className="text-xl font-black text-white leading-snug mb-3">{template.title}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <div className="text-lg">{template.creatorAvatar}</div>
                    <span>{template.creator}</span>
                  </span>
                  <span className="text-gray-600">·</span>
                  <span>{template.createdAt}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-yellow-400 justify-end">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  <span className="text-lg font-black">{template.score}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">综合评分</div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-gray-800">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-green-400 mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xl font-black">{template.avgCtr}</span>
                </div>
                <div className="text-xs text-gray-500">平均点击率 CTR</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-black text-white mb-1">ROAS {template.avgROAS}x</div>
                <div className="text-xs text-gray-500">平均投资回报</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-blue-400 mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xl font-black">{template.usageCount.toLocaleString()}</span>
                </div>
                <div className="text-xs text-gray-500">总使用次数</div>
              </div>
            </div>
          </div>

          {/* Hook Timeline */}
          <div className="card p-7">
            <h2 className="text-base font-bold text-white mb-5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              前五秒钩子逐秒拆解
            </h2>
            <div className="space-y-3">
              {template.segments.map((seg, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full ${segmentColors[i]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {i + 1}
                    </div>
                    {i < template.segments.length - 1 && (
                      <div className="w-px h-full bg-gray-800 mt-1 flex-1 min-h-4" />
                    )}
                  </div>
                  <div className="card p-4 mb-3 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`badge text-xs font-mono ${segmentColors[i]} bg-opacity-20`} style={{ backgroundColor: `${segmentColors[i]}30`, color: 'white' }}>
                          {seg.second}
                        </span>
                        <span className="text-xs text-gray-400">{seg.action}</span>
                      </div>
                    </div>
                    <p className="text-white font-semibold mb-1.5">"{seg.script}"</p>
                    <p className="text-xs text-gray-400 flex items-start gap-1.5">
                      <span className="text-yellow-500 mt-0.5">↳</span>
                      {seg.technique}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Script Template */}
          <div className="card p-7">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              口播脚本公式
            </h2>
            <div className="bg-gray-950 rounded-xl p-5 border border-gray-700 relative group">
              <p className="text-sm text-gray-300 leading-relaxed font-mono">{template.scriptTemplate}</p>
              <button className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity btn-secondary text-xs py-1.5 px-3">
                <Copy className="w-3 h-3" /> 复制
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">将 <span className="text-gray-300">[方括号]</span> 内容替换为你的产品信息，保持其余句式不变</p>
          </div>

          {/* Tips */}
          <div className="card p-7">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              使用技巧 & 注意事项
            </h2>
            <div className="space-y-3">
              {template.tips.map((tip, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Use Template CTA */}
          <div className="card p-6 bg-gradient-to-br from-red-950/40 to-gray-900 border-red-900/40 sticky top-24">
            <div className="text-center mb-5">
              <div className="text-3xl mb-2">{template.thumbnail}</div>
              <h3 className="font-bold text-white text-sm mb-1">使用此模板生成素材</h3>
              <p className="text-xs text-gray-400">上传产品图/视频，AI自动生成可投千川的素材</p>
            </div>
            <Link to="/studio" className="btn-primary w-full justify-center mb-3">
              立即套用模板 <ChevronRight className="w-4 h-4" />
            </Link>
            <button className="btn-secondary w-full justify-center text-sm">
              收藏模板
            </button>
            <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500 text-center">
              本模板已被 <span className="text-white font-bold">{template.usageCount.toLocaleString()}</span> 个商家使用
            </div>
          </div>

          {/* Creator info */}
          <div className="card p-5">
            <h3 className="text-sm font-bold text-white mb-4">模板创作者</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">{template.creatorAvatar}</div>
              <div>
                <div className="font-semibold text-white text-sm">{template.creator}</div>
                <div className="text-xs text-gray-400">月分成收益</div>
              </div>
              <div className="ml-auto text-right">
                <div className="text-green-400 font-bold">¥{template.monthlyRevenue.toLocaleString()}</div>
                <div className="text-xs text-gray-500">/月</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 bg-gray-800 rounded-lg p-3">
              💡 该创作者每次模板被调用并产生千川消耗，即自动获得 4% 分成
            </div>
          </div>

          {/* Tags */}
          <div className="card p-5">
            <h3 className="text-sm font-bold text-white mb-3">标签</h3>
            <div className="flex flex-wrap gap-2">
              {template.tags.map(tag => (
                <span key={tag} className="badge bg-gray-800 text-gray-400 border border-gray-700">#{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related templates */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-5">相关模板推荐</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map(t => (
              <Link key={t.id} to={`/templates/${t.id}`} className="card p-5 hover:border-gray-600 transition-all block">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">{t.thumbnail}</div>
                  <div>
                    <span className={`badge border ${hookTypeColors[t.hookType] || ''} text-xs`}>{t.hookType}</span>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-white line-clamp-2 mb-2">{t.title}</h3>
                <div className="text-xs text-gray-400">ROAS {t.avgROAS}x · CTR {t.avgCtr}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
