/** 「行家細讀」：預設收合，由 DepthToggle 一次展開或收合。 */
export default function Expert({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <details data-expert className={`expert ${className}`}>
      <summary>行家細讀</summary>
      <div className="expert-body">{children}</div>
    </details>
  );
}
