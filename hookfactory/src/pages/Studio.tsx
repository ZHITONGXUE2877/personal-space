import { useState } from 'react';
import { Upload, Wand2, ChevronRight, Check, Play, RefreshCw, Download, Send } from 'lucide-react';
import { templates } from '../data/mockData';
import type { Template } from '../data/mockData';

const steps = ['选择模板', '上传素材', '填写信息', '生成预览', '投放千川'];

const hookTypeColors: Record<string, string> = {
  '痛点共鸣': 'border-orange-500/50 bg-orange-500/10 text-orange-300',
  '价格冲击': 'border-red-500/50 bg-red-500/10 text-red-300',
  '对比反转': 'border-purple-500/50 bg-purple-500/10 text-purple-300',
  '悬念引导': 'border-yellow-500/50 bg-yellow-500/10 text-yellow-300',
  '权威背书': 'border-blue-500/50 bg-blue-500/10 text-blue-300',
  '场景代入': 'border-green-500/50 bg-green-500/10 text-green-300',
};

export default function Studio() {
  const [step, setStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    price: '',
    anchor_price: '',
    painPoint: '',
    sellingPoint: '',
    targetAudience: '',
  });

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setStep(3);
    }, 2800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-white mb-2">混剪工坊</h1>
        <p className="text-gray-400">选择模板 → 上传素材 → 填写信息 → 一键生成可投千川的短视频</p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-shrink-0">
            <div
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                i < step ? 'bg-green-500/20 text-green-400' :
                i === step ? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/40' :
                'bg-gray-800/50 text-gray-500'
              }`}
            >
              {i < step ? <Check className="w-3.5 h-3.5" /> : <span className="text-xs">{i + 1}</span>}
              {s}
            </div>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-gray-700 flex-shrink-0" />}
          </div>
        ))}
      </div>

      {/* Step 0: Select Template */}
      {step === 0 && (
        <div>
          <h2 className="text-lg font-bold text-white mb-5">第一步：选择你要使用的钩子模板</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.slice(0, 6).map(t => (
              <button
                key={t.id}
                onClick={() => { setSelectedTemplate(t); setStep(1); }}
                className={`card p-5 text-left hover:border-gray-600 transition-all cursor-pointer group ${selectedTemplate?.id === t.id ? 'border-red-500/50 bg-red-950/10' : ''}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">{t.thumbnail}</div>
                  <span className={`badge border text-xs ${hookTypeColors[t.hookType] || ''}`}>{t.hookType}</span>
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug mb-3 group-hover:text-red-400 transition-colors line-clamp-2">{t.title}</h3>
                <div className="flex gap-3 text-xs text-gray-500">
                  <span>ROAS {t.avgROAS}x</span>
                  <span>CTR {t.avgCtr}</span>
                  <span>{t.industry}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Upload Assets */}
      {step === 1 && selectedTemplate && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="text-3xl">{selectedTemplate.thumbnail}</div>
            <div>
              <div className="text-xs text-gray-500 mb-1">已选模板</div>
              <h3 className="font-semibold text-white text-sm">{selectedTemplate.title}</h3>
            </div>
            <button onClick={() => setStep(0)} className="ml-auto text-xs text-gray-400 hover:text-white">更换</button>
          </div>

          <h2 className="text-lg font-bold text-white mb-5">第二步：上传你的产品素材</h2>
          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div className="card p-6 border-dashed cursor-pointer hover:border-gray-600 transition-colors group">
              <div className="text-center">
                <Upload className="w-8 h-8 text-gray-600 group-hover:text-gray-400 mx-auto mb-3 transition-colors" />
                <div className="text-sm font-medium text-gray-300 mb-1">产品主图 / 白底图</div>
                <div className="text-xs text-gray-500">PNG/JPG · 建议 1080×1080</div>
              </div>
            </div>
            <div className="card p-6 border-dashed cursor-pointer hover:border-gray-600 transition-colors group">
              <div className="text-center">
                <Upload className="w-8 h-8 text-gray-600 group-hover:text-gray-400 mx-auto mb-3 transition-colors" />
                <div className="text-sm font-medium text-gray-300 mb-1">产品使用场景视频（可选）</div>
                <div className="text-xs text-gray-500">MP4 · 时长 10-60s · 建议 9:16</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800 mb-6">
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-sm text-gray-300">
              <span className="text-white font-medium">演示模式：</span>
              素材上传功能模拟完成。实际版本接入千川素材库，直接从已有投放素材中选择。
            </div>
          </div>

          <button onClick={() => setStep(2)} className="btn-primary">
            下一步：填写产品信息 <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Fill Info */}
      {step === 2 && selectedTemplate && (
        <div>
          <h2 className="text-lg font-bold text-white mb-2">第三步：填写产品信息，AI替换脚本变量</h2>
          <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-800 mb-6">
            <div className="text-xs text-gray-500 mb-2">参考脚本公式</div>
            <p className="text-sm text-gray-300 font-mono leading-relaxed">{selectedTemplate.scriptTemplate}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              { key: 'productName', label: '产品名称', placeholder: '例：显瘦阔腿裤', hint: '对应[产品名]' },
              { key: 'sellingPoint', label: '核心卖点（数字化）', placeholder: '例：显瘦25斤、28天修复', hint: '对应[产品卖点]' },
              { key: 'price', label: '活动价格', placeholder: '例：79', hint: '对应[价格]' },
              { key: 'anchor_price', label: '锚定原价', placeholder: '例：299', hint: '对应[原价]' },
              { key: 'painPoint', label: '核心痛点', placeholder: '例：腿粗穿衣显胖', hint: '对应[痛点]' },
              { key: 'targetAudience', label: '目标人群', placeholder: '例：微胖姐妹、宝妈', hint: '对应[人群]' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                  {field.label}
                  <span className="text-xs text-gray-500 ml-2">{field.hint}</span>
                </label>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={formData[field.key as keyof typeof formData]}
                  onChange={e => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gray-500"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="btn-primary text-base px-8 py-3 disabled:opacity-60"
          >
            {generating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                AI 生成中...（约3秒）
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                一键生成视频素材
              </>
            )}
          </button>
        </div>
      )}

      {/* Generating animation */}
      {generating && (
        <div className="fixed inset-0 bg-gray-950/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="card p-10 text-center max-w-sm mx-4">
            <div className="text-5xl mb-4 animate-bounce">⚡</div>
            <h3 className="text-lg font-bold text-white mb-2">AI 正在生成...</h3>
            <div className="space-y-2 text-sm text-gray-400 mb-4">
              <div className="flex items-center gap-2 justify-center">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                匹配钩子节奏模板
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                填充产品信息到脚本
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }} />
                合成视频素材
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Preview */}
      {step === 3 && generated && selectedTemplate && (
        <div>
          <h2 className="text-lg font-bold text-white mb-6">生成完成！预览你的视频素材</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Video preview */}
            <div>
              <div className="relative aspect-[9/16] max-w-[280px] mx-auto bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-6xl mb-4">{selectedTemplate.thumbnail}</div>
                  <div className="text-center px-6">
                    <div className="text-white font-bold text-sm mb-2 leading-snug">
                      {formData.productName || '你的产品名称'}
                    </div>
                    <div className="text-red-400 text-xs">{formData.sellingPoint || '核心卖点描述'}</div>
                  </div>
                </div>
                {/* Overlay UI */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80">
                  <div className="text-white text-xs font-bold mb-1">
                    ¥{formData.price || '99'}
                    <span className="line-through text-gray-400 text-xs ml-2 font-normal">¥{formData.anchor_price || '299'}</span>
                  </div>
                  <div className="bg-red-500 text-white text-xs font-bold rounded-full px-3 py-1 inline-block">
                    立即抢购 →
                  </div>
                </div>
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </div>
                </div>
                {/* Hook type badge */}
                <div className="absolute top-3 left-3">
                  <span className={`badge text-xs border ${hookTypeColors[selectedTemplate.hookType]}`}>
                    {selectedTemplate.hookType}
                  </span>
                </div>
              </div>
              <p className="text-center text-xs text-gray-500 mt-3">演示预览 · 实际素材为完整短视频</p>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="card p-5 bg-green-950/20 border-green-900/40">
                <div className="flex items-center gap-2 text-green-400 mb-2">
                  <Check className="w-4 h-4" />
                  <span className="font-semibold text-sm">素材生成成功</span>
                </div>
                <div className="space-y-1.5 text-xs text-gray-400">
                  <div>格式：MP4 · 9:16 · 1080×1920</div>
                  <div>时长：32秒（前5秒钩子+正片27秒）</div>
                  <div>预估CTR：{selectedTemplate.avgCtr}（基于历史数据）</div>
                  <div>预估ROAS：{selectedTemplate.avgROAS}x（基于历史数据）</div>
                </div>
              </div>

              <button className="btn-primary w-full justify-center py-3 text-sm">
                <Send className="w-4 h-4" />
                一键推送到千川广告库
              </button>
              <button className="btn-secondary w-full justify-center py-3 text-sm">
                <Download className="w-4 h-4" />
                下载素材文件
              </button>
              <button
                onClick={() => { setStep(2); setGenerated(false); }}
                className="w-full text-sm text-gray-400 hover:text-white flex items-center justify-center gap-2 py-2"
              >
                <RefreshCw className="w-4 h-4" /> 重新生成 / 调整参数
              </button>

              <div className="card p-4 mt-4">
                <div className="text-xs text-gray-500 mb-2">生成的脚本预览</div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedTemplate.scriptTemplate
                    .replace('[产品名]', formData.productName || '你的产品')
                    .replace('[产品卖点数字]', formData.sellingPoint || '核心卖点')
                    .replace('[价格]', formData.price || '99')
                    .replace('[原价]', formData.anchor_price || '299')
                    .replace('[痛点描述]', formData.painPoint || '痛点')
                    .replace('[人群]', formData.targetAudience || '目标人群')
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
