import React, { useState } from 'react';

export const MobileBlocker: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Mobile screen notice"
      className="fixed inset-0 z-[99999] bg-[#0C0C0C] flex flex-col items-center justify-center p-6 text-center md:hidden"
    >
      <div className="max-w-xs space-y-5">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Not compatible for phone screen
        </h1>
        <p className="text-sm text-neutral-400 font-light leading-relaxed">
          Please use a bigger screen like a laptop or PC for the best experience.
        </p>
        <button
          onClick={() => setDismissed(true)}
          className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 active:scale-95 transition"
        >
          Preview anyway
        </button>
      </div>
    </aside>
  );
};

export default MobileBlocker;
