import { ShieldAlert } from 'lucide-react'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#1C1C1C] opacity-90" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'radial-gradient(#FF9F1C 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#161616] border border-[#444] rounded-sm shadow-2xl overflow-hidden">
          <div className="bg-[#222] px-4 py-3 flex items-center justify-between border-b border-[#333]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="text-[10px] font-mono text-[#666] uppercase tracking-widest">
              SECURE_UPLINK_ESTABLISHED
            </div>
          </div>

          <div className="p-8">
            <div className="mb-8 text-center">
              <div className="w-12 h-12 bg-[#FF9F1C]/10 border border-[#FF9F1C]/30 flex items-center justify-center text-[#FF9F1C] rounded-sm mx-auto mb-4">
                <ShieldAlert size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white uppercase tracking-tight mb-2">{title}</h2>
              <p className="text-sm text-[#A0A0A0] font-mono">{subtitle}</p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
