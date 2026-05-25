import { Link, useLocation } from 'react-router-dom';
import { Zap, LayoutGrid, Sliders, BarChart2, Users, ChevronRight } from 'lucide-react';

const navItems = [
  { path: '/', label: '首页', icon: Zap },
  { path: '/templates', label: '模板库', icon: LayoutGrid },
  { path: '/studio', label: '混剪工坊', icon: Sliders },
  { path: '/dashboard', label: '投放看板', icon: BarChart2 },
  { path: '/creator', label: '创作者中心', icon: Users },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">钩子工厂</span>
            <span className="badge bg-red-500/20 text-red-400 ml-1">Beta</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </nav>

          <Link to="/studio" className="btn-primary text-sm py-2 px-4">
            立即生成 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-gray-800 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-red-500 rounded flex items-center justify-center">
              <Zap className="w-3 h-3 text-white fill-white" />
            </div>
            <span className="font-semibold text-gray-400">钩子工厂</span>
            <span>— 电商爆款视频素材中台</span>
          </div>
          <div className="flex gap-6">
            <span>模板授权协议</span>
            <span>创作者计划</span>
            <span>API 接入</span>
            <span>联系我们</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
