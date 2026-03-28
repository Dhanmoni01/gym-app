import React, { useState } from 'react';
import { AvatarContainer, AvatarFallback, AvatarImage, OnlineIndicator } from './Avatar.styled';
import type { AvatarProps } from './Avatar.types';

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'avatar',
  initials,
  size = 'md',
  online,
  ...rest
}) => {
  const [imgError, setImgError] = useState(false);

  const showImage = src && !imgError;

  return (
    <AvatarContainer $size={size} {...rest}>
      {showImage ? (
        <AvatarImage src={src} alt={alt} onError={() => setImgError(true)} />
      ) : (
        <AvatarFallback $size={size} aria-label={alt}>
          {initials ?? alt.slice(0, 2)}
        </AvatarFallback>
      )}
      {online !== undefined && online && (
        <OnlineIndicator aria-label="Online" />
      )}
    </AvatarContainer>
  );
};

export default Avatar;
