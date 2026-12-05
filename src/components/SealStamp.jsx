import React from 'react';

const SealStamp = ({ size = 'md', tone = 'light', className = '' }) => {
  const sizes = {
    sm: 'w-9 h-9 text-base',
    md: 'w-12 h-12 text-xl',
    lg: 'w-14 h-14 text-2xl',
  };

  const styles =
    tone === 'dark'
      ? 'bg-vermilion border border-paper/35 text-paper'
      : 'border-2 border-vermilion text-vermilion';

  return (
    <span
      aria-label="Sceau de la famille Lam (林)"
      title="Famille Lam — Depuis 1981"
      className={`inline-flex items-center justify-center font-serif font-bold select-none -rotate-2 relative shrink-0 ${sizes[size]} ${styles} ${className}`}
    >
      <span
        className={`absolute inset-[2px] border pointer-events-none ${
          tone === 'dark' ? 'border-paper/45' : 'border-vermilion/60'
        }`}
      />
      <span className="leading-none">林</span>
    </span>
  );
};

export default SealStamp;
