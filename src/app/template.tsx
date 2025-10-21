export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div data-template-shell>
      {/* minimal visual cue on remount */}
      <span aria-hidden="true" data-template-progress />
      {children}
      <style>{`
        [data-template-shell] [data-template-progress] {
          position: fixed;
          top: 0;
          left: 0;
          height: 2px;
          width: 100%;
          background: #6366f1; /* indigo-500 */
          transform: scaleX(0);
          transform-origin: left;
          animation: templateProgress 220ms ease-out forwards;
          z-index: 50;
        }
        @keyframes templateProgress {
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
