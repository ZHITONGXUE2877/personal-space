import { Link } from 'react-router-dom';
import { TrendingUp, Users, Star } from 'lucide-react';
import type { Template } from '../data/mockData';

const hookTypeColors: Record<string, string> = {
  '痛点共鸣': 'bg-orange-500/20 text-orange-400',
  '价格冲击': 'bg-red-500/20 text-red-400',
  '对比反转': 'bg-purple-500/20 text-purple-400',
  '悬念引导': 'bg-yellow-500/20 text-yellow-400',
  '权威背书': 'bg-blue-500/20 text-blue-400',
  '场景代入': 'bg-green-500/20 text-green-400',
};

const industryColors: Record<string, string> = {
  '女装': 'bg-pink-500/10 text-pink-400',
  '美妆': 'bg-rose-500/10 text-rose-400',
  '食品': 'bg-amber-500/10 text-amber-400',
  '家居': 'bg-teal-500/10 text-teal-400',
  '3C数码': 'bg-cyan-500/10 text-cyan-400',
  '运动户外': 'bg-lime-500/10 text-lime-400',
};

export default function TemplateCard({ template }: { template: Template }) {
  const hookColor = hookTypeColors[template.hookType] || 'bg-gray-700 text-gray-300';
  const industryColor = industryColors[template.industry] || 'bg-gray-700 text-gray-300';

  return (
    <Link to={`/templates/${template.id}`} className="card p-5 hover:border-gray-600 transition-all hover:scale-[1.01] group block">
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{template.thumbnail}</div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            <span className="text-xs font-bold">{template.score}</span>
          </div>
          <span className={`badge ${hookColor}`}>{template.hookType}</span>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-white leading-snug mb-3 group-hover:text-red-400 transition-colors line-clamp-2">
        {template.title}
      </h3>

      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`badge ${industryColor}`}>{template.industry}</span>
        {template.tags.slice(0, 2).map(tag => (
          <span key={tag} className="badge bg-gray-800 text-gray-400">#{tag}</span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-800">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-green-400 mb-0.5">
            <TrendingUp className="w-3 h-3" />
            <span className="text-xs font-bold">{template.avgCtr}</span>
          </div>
          <div className="text-xs text-gray-500">平均CTR</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold text-white mb-0.5">ROAS {template.avgROAS}x</div>
          <div className="text-xs text-gray-500">平均ROI</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-gray-300 mb-0.5">
            <Users className="w-3 h-3" />
            <span className="text-xs font-bold">{(template.usageCount / 1000).toFixed(1)}k</span>
          </div>
          <div className="text-xs text-gray-500">使用次数</div>
        </div>
      </div>
    </Link>
  );
}
