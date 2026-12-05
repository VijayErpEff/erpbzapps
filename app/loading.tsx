/** Route transition indicator: a thin bar that fills along the top edge. */
export default function Loading() {
  return (
    <div className="fixed inset-x-0 top-0 z-toast h-[3px] overflow-hidden" role="progressbar" aria-label="Loading page">
      <style>{`
        @keyframes erp-load { 0% { transform: scaleX(0); } 60% { transform: scaleX(0.75); } 100% { transform: scaleX(0.92); } }
        .erp-load { animation: erp-load 1.6s var(--ease-out) forwards; }
        @media (prefers-reduced-motion: reduce) { .erp-load { animation: none; transform: scaleX(0.6); } }
      `}</style>
      <div className="erp-load h-full w-full origin-left bg-brand-600" />
    </div>
  );
}
