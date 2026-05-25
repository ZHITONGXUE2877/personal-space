import { useState } from 'react';
import { Search, SlidersHorizontal, TrendingUp, Flame } from 'lucide-react';
import { templates } from '../data/mockData';
import type { HookType, Industry } from '../data/mockData';
import TemplateCard from '../components/TemplateCard';

const hookTypes: HookType[] = ['痛点共鸣', '价格冲击', '对比反转', '悬念引导', '权威背书', '场景代入'];
const industries: Industry[] = ['女装', '美妆', '食品', '家居', '3C数码', '运动户外'];

const hookColors: Record<string, string> = {
  '痛点共鸣': 'border-orange-500/50 bg-orange-500/10 text-orange-300',
  '价格冲击': 'border-red-500/50 bg-red-500/10 text-red-300',
  '对比反转': 'border-purple-500/50 bg-purple-500/10 text-purple-300',
  '悬念引导': 'border-yellow-500/50 bg-yellow-500/10 text-yellow-300',
  '权威背书': 'border-blue-500/50 bg-blue-500/10 text-blue-300',
  '场景代入': 'border-green-500/50 bg-green-500/10 text-green-300',
};

type SortKey = 'score' | 'usageCount' | 'avgROAS';

export default function Templates() {
  const [search, setSearch] = useState('');
  const [selectedHook, setSelectedHook] = useState<HookType | ''>('');
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | ''>('');
  const [sortBy, setSortBy] = useState<SortKey>('score');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = templates
    .filter(t => {
      if (search && !t.title.includes(search) && !t.tags.some(tag => tag.includes(search))) return false;
      if (selectedHook && t.hookType !== selectedHook) return false;
      if (selectedIndustry && t.industry !== selectedIndustry) return false;
      return true;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">钩子模板库</h1>
        <p className="text-gray-400">每日更新 · 共 <span className="text-white font-semibold">{templates.length}</span> 个精选模板 · 按真实ROAS排序</p>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="搜索模板名、标签..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as SortKey)}
            className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-gray-500 cursor-pointer"
          >
            <option value="score">综合评分</option>
            <option value="usageCount">使用次数</option>
            <option value="avgROAS">平均ROAS</option>
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary text-sm py-2.5 ${showFilters ? 'border-gray-500 text-white' : ''}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            筛选
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card p-5 mb-6 space-y-4">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" /> 钩子类型
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedHook('')}
                className={`badge border cursor-pointer transition-all ${selectedHook === '' ? 'border-white bg-white/10 text-white' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
              >
                全部
              </button>
              {hookTypes.map(h => (
                <button
                  key={h}
                  onClick={() => setSelectedHook(h === selectedHook ? '' : h)}
                  className={`badge border cursor-pointer transition-all ${selectedHook === h ? hookColors[h] : 'border-gray-700 text-gray-400 hover:border-gray-600'}`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> 行业
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedIndustry('')}
                className={`badge border cursor-pointer transition-all ${selectedIndustry === '' ? 'border-white bg-white/10 text-white' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
              >
                全部
              </button>
              {industries.map(ind => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind === selectedIndustry ? '' : ind)}
                  className={`badge border cursor-pointer transition-all ${selectedIndustry === ind ? 'border-white bg-white/10 text-white' : 'border-gray-700 text-gray-400 hover:border-gray-600'}`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          找到 <span className="text-white font-semibold">{filtered.length}</span> 个模板
        </p>
        {(selectedHook || selectedIndustry || search) && (
          <button
            onClick={() => { setSelectedHook(''); setSelectedIndustry(''); setSearch(''); }}
            className="text-xs text-red-400 hover:text-red-300"
          >
            清除筛选
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(t => (
            <TemplateCard key={t.id} template={t} />
          ))}
        </div>
      ) : (
        <div className="card p-16 text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-gray-400">没有找到匹配的模板</p>
          <button onClick={() => { setSelectedHook(''); setSelectedIndustry(''); setSearch(''); }} className="btn-secondary text-sm mt-4">
            清除筛选条件
          </button>
        </div>
      )}
    </div>
  );
}
