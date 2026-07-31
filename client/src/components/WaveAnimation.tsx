import React from 'react';

export const WaveAnimation: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      className={`w-full h-auto ${className}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <style>{`
          @keyframes wave1 {
            0% { d: path('M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z'); }
            50% { d: path('M0,60 Q300,30 600,60 T1200,60 L1200,120 L0,120 Z'); }
            100% { d: path('M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z'); }
          }
          @keyframes wave2 {
            0% { d: path('M0,70 Q300,40 600,70 T1200,70 L1200,120 L0,120 Z'); }
            50% { d: path('M0,80 Q300,50 600,80 T1200,80 L1200,120 L0,120 Z'); }
            100% { d: path('M0,70 Q300,40 600,70 T1200,70 L1200,120 L0,120 Z'); }
          }
          @keyframes wave3 {
            0% { d: path('M0,90 Q300,60 600,90 T1200,90 L1200,120 L0,120 Z'); }
            50% { d: path('M0,100 Q300,70 600,100 T1200,100 L1200,120 L0,120 Z'); }
            100% { d: path('M0,90 Q300,60 600,90 T1200,90 L1200,120 L0,120 Z'); }
          }
          .wave1 { animation: wave1 8s ease-in-out infinite; }
          .wave2 { animation: wave2 10s ease-in-out infinite; animation-delay: 1s; }
          .wave3 { animation: wave3 12s ease-in-out infinite; animation-delay: 2s; }
        `}</style>
      </defs>
      <path
        className="wave1"
        fill="rgba(6, 182, 212, 0.3)"
        d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z"
      />
      <path
        className="wave2"
        fill="rgba(6, 182, 212, 0.2)"
        d="M0,70 Q300,40 600,70 T1200,70 L1200,120 L0,120 Z"
      />
      <path
        className="wave3"
        fill="rgba(6, 182, 212, 0.1)"
        d="M0,90 Q300,60 600,90 T1200,90 L1200,120 L0,120 Z"
      />
    </svg>
  );
};
