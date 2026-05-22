// A cinnabar seal-square bearing 字 (zì, "character") — the brand mark.
export default function SealMark({ className = "", char = "字" }: { className?: string; char?: string }) {
  return (
    <span className={`grid place-items-center rounded-[4px] bg-cinnabar text-bone ${className}`}>
      <span className="font-zh leading-none" style={{ fontSize: "0.62em" }}>{char}</span>
    </span>
  );
}
