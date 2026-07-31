import React from 'react';

// Background laut + overlay gradient, dipakai konsisten di semua halaman
// supaya tampilannya nyambung, bukan cuma di halaman Home doang.
export const PageBackground: React.FC = () => {
  return (
    <>
      <div
        className="fixed inset-0 opacity-25 z-0"
        style={{
          backgroundImage: 'url(/images/bg-laut.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900/80 via-blue-900/70 to-slate-900/90 z-0" />
    </>
  );
};
