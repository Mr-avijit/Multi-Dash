import React from 'react';
import Avatar from 'boring-avatars';
import { cn } from '@/lib/utils';

export type UserAvatarVariant = "marble" | "beam" | "pixel" | "sunset" | "ring" | "bauhaus";

interface UserAvatarProps {
  name: string;
  src?: string | null;
  size?: number | string;
  variant?: UserAvatarVariant;
  className?: string;
  colors?: string[];
  gender?: string | null;
}

// Gender-aware palettes for more personalized generated avatars
const GENDER_PALETTES: Record<string, { variant: UserAvatarVariant; colors: string[] }> = {
  male: {
    variant: 'beam',
    colors: ['#1E3A5F', '#3B82F6', '#60A5FA', '#1E293B', '#F1F5F9'],
  },
  female: {
    variant: 'marble',
    colors: ['#DB2777', '#F472B6', '#FBBF24', '#7C3AED', '#FDF2F8'],
  },
  default: {
    variant: 'beam',
    colors: ['#CA8A04', '#FBBC05', '#1E293B', '#64748B', '#F1F5F9'],
  },
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  src,
  size = 40,
  variant,
  className,
  colors,
  gender,
}) => {
  // If we have a verified source (like a base64 or URL), show the image
  if (src && src.trim() !== '' && !src.includes('api.dicebear.com')) {
    return (
      <div 
        className={cn("overflow-hidden rounded-full flex-shrink-0", className)}
        style={{ width: size, height: size }}
      >
        <img 
          src={src} 
          alt={name} 
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to Boring Avatar if image fails to load
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
    );
  }

  // Select palette based on gender
  const genderKey = gender && GENDER_PALETTES[gender] ? gender : 'default';
  const palette = GENDER_PALETTES[genderKey];
  const finalVariant = variant || palette.variant;
  const finalColors = colors || palette.colors;

  return (
    <div className={cn("inline-block rounded-full overflow-hidden flex-shrink-0", className)}>
      <Avatar
        size={size}
        name={name}
        variant={finalVariant}
        colors={finalColors}
      />
    </div>
  );
};

