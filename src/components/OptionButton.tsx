import { useState } from 'react';
import { cn } from '@/lib/utils';
import { DynamicIcon } from './DynamicIcon';

interface OptionButtonProps {
  icon: string;
  label: string;
  selected?: boolean;
  onClick: () => void;
  fullWidth?: boolean;
}

export function OptionButton({
  icon,
  label,
  selected = false,
  onClick,
  fullWidth = false,
}: OptionButtonProps) {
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
        'selection-button',
        selected && 'selected',
        isAnimating && 'pulse-selection',
        fullWidth && 'w-full'
      )}
      aria-pressed={selected}
    >
      <DynamicIcon
        name={icon}
        className={cn(
          'h-8 w-8 transition-colors duration-200',
          selected ? 'text-primary' : 'text-muted-foreground'
        )}
      />
      <span className={cn(
        'text-base font-medium text-center',
        selected ? 'text-primary' : 'text-foreground'
      )}>
        {label}
      </span>
    </button>
  );
}