import { TrendingUp, Upload, ArrowUpRight, Award, Wallet, Star, ChevronRight } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { creatorStats } from '../data/mockData';
import { Link } from 'react-router-dom';

const tiers = [
  { name: '新手创作者', threshold: '0-10个模板', share: '3%', perks: ['基础分成', '平台露出', '数据报告'] },
  { name: '精英创作者', threshold: '10-50个模板', share: '4%', perks: ['提高分成', '首页推荐', '优先审核', '专属客服'], current: true },
  { name: '头部创作者', threshold: '50+个模板', share: '5%', perks: ['最高分成', '独家频道', '品牌合作对接', '定制化活动'] },
];

export default function Creator() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">创作者中心</h1>
          <p className="text-sm text-gray-400">你的模板被商家每调用一次，自动获得千川消耗的 4% 分成</p>
        </div>
        <Link to="/studio" className="btn-primary">
          <Upload className="w-4 h-4" />
          上传新模板
        </Link>
      </div>

      {/* Creator profile card */}
      <div className="card p-6 mb-8 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-700">
        <div className="flex items-center gap-4 mb-5">
          <div className="text-5xl">🎯</div>
          <div>
            <div className="text-xl font-black text-white">爆款拆解王</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="badge bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                <Award className="w-3 h-3 inline mr-1" />
                精英创作者
              </span>
              <span className="text-xs text-gray-500">加入 180 天</span>
            </div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-3xl font-black text-white">¥{creatorStats.totalEarnings.toLocaleString()}</div>
            <div className="text-sm text-gray-400">累计分成收益</div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-gray-800">
          <div>
            <div className="text-xl font-bold text-white">{creatorStats.totalTemplates}</div>
            <div className="text-xs text-gray-400">上传模板</div>
          </div>
          <div>
            <div className="text-xl font-bold text-white">{creatorStats.activeTemplates}</div>
            <div className="text-xs text-gray-400">活跃中</div>
          </div>
          <div>
            <div className="text-xl font-bold text-white">{creatorStats.totalUsage.toLocaleString()}</div>
            <div className="text-xs text-gray-400">总调用次数</div>
          </div>
          <div>
            <div className="text-xl font-bold text-white">{creatorStats.avgROAS}x</div>
            <div className="text-xs text-gray-400">平均ROAS</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Monthly earnings chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              分成收益趋势（元）
            </h2>
            <div className="text-sm text-gray-400">
              本月：<span className="text-green-400 font-bold">¥{creatorStats.monthlyEarnings.toLocaleString()}</span>
              <span className="text-green-500 text-xs ml-2">↑21%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={creatorStats.earningHistory}>
              <defs>
                <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v) => [`¥${Number(v).toLocaleString()}`, '分成收益']}
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Area type="monotone" dataKey="earnings" name="分成收益" stroke="#22c55e" fill="url(#earningsGrad)" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Payout card */}
        <div className="card p-6 flex flex-col">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-blue-400" />
            收益结算
          </h2>
          <div className="flex-1 space-y-3">
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">待结算收益</div>
              <div className="text-2xl font-black text-yellow-400">¥{creatorStats.pendingPayout.toLocaleString()}</div>
              <div className="text-xs text-gray-500 mt-1">每月15日自动打款</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">本月已确认</div>
              <div className="text-xl font-bold text-white">¥{creatorStats.monthlyEarnings.toLocaleString()}</div>
            </div>
          </div>
          <button className="btn-primary w-full justify-center mt-4 text-sm">
            申请提前结算
          </button>
          <p className="text-xs text-gray-500 text-center mt-2">提前结算手续费 1%</p>
        </div>
      </div>

      {/* Top templates */}
      <div className="card overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <h2 className="font-bold text-white flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            我的爆款模板排行
          </h2>
          <button className="text-xs text-gray-400 hover:text-white flex items-center gap-1">
            查看全部 <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                {['模板名称', '调用次数', '分成收益', '本月趋势'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 font-medium py-3 px-6 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {creatorStats.topTemplates.map((t, i) => (
                <tr key={i} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-gray-600 w-4">#{i + 1}</span>
                      <span className="text-sm font-medium text-white">{t.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-300">{t.usage.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-green-400 font-bold">¥{t.earnings.toLocaleString()}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full flex items-center gap-1 w-fit">
                      <ArrowUpRight className="w-3 h-3" />
                      {t.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tier system */}
      <div>
        <h2 className="text-xl font-bold text-white mb-5">创作者等级体系</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`card p-6 relative ${tier.current ? 'border-yellow-500/40 bg-yellow-950/10' : ''}`}
            >
              {tier.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="badge bg-yellow-500 text-yellow-950 font-bold text-xs px-3">当前等级</span>
                </div>
              )}
              <div className="text-2xl mb-3">{tier.current ? '⭐' : '📊'}</div>
              <h3 className="font-bold text-white mb-1">{tier.name}</h3>
              <div className="text-xs text-gray-500 mb-3">{tier.threshold}</div>
              <div className="text-2xl font-black text-green-400 mb-4">{tier.share} 分成</div>
              <div className="space-y-1.5">
                {tier.perks.map(perk => (
                  <div key={perk} className="flex items-center gap-2 text-xs text-gray-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    {perk}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
