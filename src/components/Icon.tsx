interface IconProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  ariaLabel?: string;
}

const SIZE_PX: Record<NonNullable<IconProps['size']>, number> = {
  xs: 14,
  sm: 18,
  md: 22,
  lg: 28,
  xl: 36,
};

export function Icon({
  name,
  size = 'md',
  className = '',
  ariaLabel,
}: IconProps) {
  const px = SIZE_PX[size];
  const url = `url('/modus-icons/${name}.svg')`;
  return (
    <span
      role={ariaLabel ? 'img' : undefined}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      className={`modus-svg-icon ${className}`}
      style={{
        display: 'inline-block',
        width: px,
        height: px,
        flexShrink: 0,
        backgroundColor: 'currentColor',
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  );
}
