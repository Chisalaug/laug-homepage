/** 页脚备案 / 版权小字，全站复用一个样式 */
export function SiteLegal({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dim = tone === "light" ? "text-p5-white/60" : "text-p5-black/85";

  return (
    <div className={`flex flex-col items-center gap-1 text-center font-mono text-[10px] leading-4 tracking-[0.16em] ${dim}`}>
      <p>
        咲 ICP 备 20261207 号
      </p>
      <p className="text-[9px] tracking-[0.2em]">
        ®2026 LAUG.All Rights Reserved.
      </p>
    </div>
  );
}

