import React, { useState } from 'react';

interface ProductVisualProps {
  image: string;
  secondaryImage?: string;
  shadeHex: string;
  alt: string;
  isHovered?: boolean;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  secondaryImage,
  shadeHex,
  alt,
  isHovered = false,
  className = '',
}) => {
  const [primaryError, setPrimaryError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);

  const showSecondary = Boolean(secondaryImage && isHovered && !secondaryError);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#EFECE6] ${className}`}>
      {!primaryError ? (
        <>
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setPrimaryError(true)}
            className={`w-full h-full object-cover transition-all duration-500 ${
              showSecondary ? 'opacity-0 scale-105' : 'opacity-100 group-hover:scale-105'
            }`}
            loading="lazy"
          />
          {secondaryImage && !secondaryError && (
            <img
              src={secondaryImage}
              alt={`${alt} - نمای دوم`}
              referrerPolicy="no-referrer"
              onError={() => setSecondaryError(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                showSecondary ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
              loading="lazy"
            />
          )}
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-[#66635D]">
          <span>{alt}</span>
        </div>
      )}

      {/* Subtle shade color indicator */}
      <span
        className="absolute bottom-3 left-3 w-4 h-4 rounded-full border-2 border-white shadow-sm pointer-events-none"
        style={{ backgroundColor: shadeHex }}
        aria-hidden="true"
      />
    </div>
  );
};
