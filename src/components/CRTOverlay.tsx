import React from 'react';

interface CRTOverlayProps {
  enabled: boolean;
}

export const CRTOverlay: React.FC<CRTOverlayProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-lg">
      {/* Scanlines */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.75) 50%)',
          backgroundSize: '100% 4px',
        }}
      />
      {/* CRT Vignette curvature */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 60px rgba(0, 0, 0, 0.75)',
        }}
      />
    </div>
  );
};
