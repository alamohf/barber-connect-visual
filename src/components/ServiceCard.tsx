import { useState } from 'react';
import { cn } from '@/lib/utils';
import { DynamicIcon } from './DynamicIcon';

interface ServiceCardProps {
  icon: string;
  label: string;
  description?: string;
  selected?: boolean;
  onClick: () => void;
  size?: 'default' | 'large';
}

export function ServiceCard({
  icon,
  label,
  description,
  selected = false,
  onClick,
  size = 'default',
}: ServiceCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    onClick();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'service-card w-full',
        selected && 'selected',
        isAnimating && 'pulse-selection',
        size === 'large' && 'min-h-[200px] p-10'
      )}
      aria-pressed={selected}
    >
      <DynamicIcon
        name={icon}
        className={cn(
          'transition-colors duration-200',
          size === 'large' ? 'h-16 w-16' : 'h-12 w-12',
          selected ? 'text-primary' : 'text-muted-foreground'
        )}
      />
      <span className={cn(
        'font-semibold text-center',
        size === 'large' ? 'text-xl' : 'text-lg',
        selected ? 'text-primary' : 'text-foreground'
      )}>
        {label}
      </span>
      {description && (
        <span className="text-sm text-muted-foreground text-center">
          {description}
        </span>
      )}
    </button>
  );
}