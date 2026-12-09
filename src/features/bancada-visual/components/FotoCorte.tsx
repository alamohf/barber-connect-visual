import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  src?: string;
  alt: string;
  fallback: ReactNode; // mostrado quando não há foto ou ela não carrega
  className?: string;
}

/** Foto do corte; se faltar o arquivo, mostra o ícone no lugar (sem imagem quebrada). */
export function FotoCorte({ src, alt, fallback, className }: Props) {
  const [falhou, setFalhou] = useState<string | undefined>();
  if (!src || falhou === src) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFalhou(src)}
      className={cn('w-full h-full object-cover', className)}
    />
  );
}
