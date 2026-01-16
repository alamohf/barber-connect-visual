import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { useSelection } from '@/contexts/SelectionContext';
import { haircutStyles } from '@/data/barberData';

const HaircutCatalog = () => {
  const navigate = useNavigate();
  const { selection, setHaircutStyle } = useSelection();

  const handleSelect = (style: typeof haircutStyles[0]) => {
    setHaircutStyle(style);
    navigate('/haircut/details');
  };

  const getProgress = () => {
    if (selection.serviceType === 'both') {
      return { current: 1, total: 5 };
    }
    return { current: 1, total: 3 };
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHeader
        title="Escolha o Corte"
        backTo="/"
        progress={getProgress()}
      />

      <main className="flex-1 container max-w-2xl mx-auto px-4 py-6">
        <p className="text-accessible text-muted-foreground text-center mb-6">
          Toque no estilo desejado
        </p>

        <div className="grid grid-cols-2 gap-4">
          {haircutStyles.map((style, index) => (
            <div
              key={style.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ServiceCard
                icon={style.icon}
                label={style.name}
                description={style.description}
                selected={selection.haircutStyle?.id === style.id}
                onClick={() => handleSelect(style)}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HaircutCatalog;