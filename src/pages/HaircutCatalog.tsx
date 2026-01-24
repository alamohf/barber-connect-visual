import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { ServiceCard } from '@/components/ServiceCard';
import { StyleEditModal } from '@/components/StyleEditModal';
import { useSelection } from '@/contexts/SelectionContext';
import { useCustomStyles } from '@/contexts/CustomStylesContext';
import { HaircutStyle } from '@/types/barber';

const HaircutCatalog = () => {
  const navigate = useNavigate();
  const { selection, setHaircutStyle } = useSelection();
  const { getHaircutStyles, updateStyle, resetStyle } = useCustomStyles();
  const [editingStyle, setEditingStyle] = useState<HaircutStyle | null>(null);

  const haircutStyles = getHaircutStyles();

  const handleSelect = (style: HaircutStyle) => {
    setHaircutStyle(style);
    navigate('/haircut/details');
  };

  const handleEditSave = (name: string, imageData?: string) => {
    if (editingStyle) {
      updateStyle(editingStyle.id, 'haircut', name, imageData);
    }
  };

  const handleEditReset = () => {
    if (editingStyle) {
      resetStyle(editingStyle.id, 'haircut');
    }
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
                defaultImage={style.defaultImage}
                imageData={style.imageData}
                selected={selection.haircutStyle?.id === style.id}
                onClick={() => handleSelect(style)}
                onEdit={() => setEditingStyle(style)}
                editable
              />
            </div>
          ))}
        </div>
      </main>

      {editingStyle && (
        <StyleEditModal
          isOpen={!!editingStyle}
          onClose={() => setEditingStyle(null)}
          styleName={editingStyle.name}
          styleIcon={editingStyle.icon}
          currentImage={editingStyle.imageData || editingStyle.defaultImage}
          onSave={handleEditSave}
          onReset={handleEditReset}
        />
      )}
    </div>
  );
};

export default HaircutCatalog;
