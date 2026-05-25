import { BarChart2, TrendingUp, ArrowUpRight, Zap, CircleDollarSign } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { merchantStats } from '../data/mockData';

const statusColors: Record<string, string> = {
  '投放中': 'bg-green-500/20 text-green-400',
  '已完成': 'bg-gray-700 text-gray-400',
  '暂停': 'bg-yellow-500/20 text-yellow-400',
};

const StatCard = ({ icon: Icon, label, value, sub, color }: {
  icon: typeof BarChart2; label: string; value: string; sub?: string; color?: string;
}) => (
  <div className="card p-5">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-2.5 rounded-xl ${color || 'bg-gray-800'}`}>
        <Icon className="w-5 h-5 text-gray-300" />
      </div>
      <ArrowUpRight className="w-4 h-4 text-green-400" />
    </div>
    <div className="text-2xl font-black text-white mb-1">{value}</div>
    <div className="text-sm text-gray-400">{label}</div>
    {sub && <div className="text-xs text-gray-600 mt-0.5">{sub}</div>}
  </div>
);

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-3 text-xs">
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="font-semibold">
            {p.name}: ¥{(p.value / 10000).toFixed(1)}万
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white mb-2">投放看板</h1>
          <p className="text-gray-400 text-sm">直连千川数据 · 实时更新</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-300 focus:outline-none cursor-pointer">
            <option>最近30天</option>
            <option>最近7天</option>
            <option>本月</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={CircleDollarSign} label="总消耗" value={`¥${(merchantStats.totalSpend / 10000).toFixed(1)}万`} color="bg-red-500/20" />
        <StatCard icon={TrendingUp} label="总GMV" value={`¥${(merchantStats.totalRevenue / 10000).toFixed(0)}万`} color="bg-green-500/20" />
        <StatCard icon={Zap} label="综合ROAS" value={`${merchantStats.overallROAS}x`} sub="所有素材均值" color="bg-blue-500/20" />
        <StatCard icon={BarChart2} label="活跃素材" value={`${merchantStats.activeTemplates} 条`} sub="钩子模板生成" color="bg-purple-500/20" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Spend/Revenue trend */}
        <div className="card p-6">
          <h3 className="font-bold text-white mb-5 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            消耗 vs GMV 趋势（万元）
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={merchantStats.spendHistory}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/10000).toFixed(0)}万`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Area type="monotone" dataKey="spend" name="消耗" stroke="#ef4444" fill="url(#spendGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="revenue" name="GMV" stroke="#22c55e" fill="url(#revenueGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ROAS by campaign */}
        <div className="card p-6">
          <h3 className="font-bold text-white mb-5 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            各计划 ROAS 对比
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={merchantStats.campaigns} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 8]} />
              <Tooltip
                formatter={(v) => [`${v}x`, 'ROAS']}
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Bar dataKey="roas" name="ROAS" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Campaign Table */}
      <div className="card overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <h3 className="font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            投放计划详情
          </h3>
          <button className="btn-primary text-sm py-2">
            + 新建计划
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                {['计划名称', '使用模板', '消耗', 'GMV', 'ROAS', 'CTR', '状态'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 font-medium py-3 px-5 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {merchantStats.campaigns.map((c, i) => (
                <tr key={i} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-5">
                    <span className="text-sm font-medium text-white">{c.name}</span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="text-xs text-gray-400">{c.template}</span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="text-sm text-white">¥{(c.spend / 10000).toFixed(1)}万</span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="text-sm text-green-400 font-semibold">¥{(c.revenue / 10000).toFixed(1)}万</span>
                  </td>
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-14 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${Math.min((c.roas / 8) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm text-white font-semibold">{c.roas}x</span>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="text-sm text-white">{c.ctr}</span>
                  </td>
                  <td className="py-4 px-5">
                    <span className={`badge ${statusColors[c.status]}`}>{c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
