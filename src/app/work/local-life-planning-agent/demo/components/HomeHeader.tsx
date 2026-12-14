type HomeHeaderProps = {
  onResetDemo: () => void;
  className?: string;
};

export function HomeHeader({ onResetDemo, className = "" }: HomeHeaderProps) {
  return (
    <header
      data-testid="home-header"
      className={`pointer-events-auto bg-gradient-to-b from-white/85 via-white/35 to-transparent px-4 pb-2 pt-2 ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wide text-black/45">语音成行 · AI 规划助手</p>
          <h1 className="mt-0.5 text-lg font-extrabold tracking-tight text-meituan-ink">动嘴说需求，马上排好路线</h1>
          <p className="mt-0.5 text-[11px] leading-4 text-black/55">无需手动填表，漏了时间或地点我会语音追问你</p>
        </div>
        <button
          type="button"
          onClick={onResetDemo}
          className="shrink-0 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-black/55 shadow-sm transition hover:bg-white hover:text-black/80"
        >
          新对话
        </button>
      </div>
    </header>
  );
}
