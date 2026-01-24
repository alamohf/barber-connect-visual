import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { OptionSection } from '@/components/OptionSection';
import { OptionButton } from '@/components/OptionButton';
import { ServiceCard } from '@/components/ServiceCard';
import { StyleEditModal } from '@/components/StyleEditModal';
import { Button } from '@/components/ui/button';
import { useSelection } from '@/contexts/SelectionContext';
import { useCustomStyles } from '@/contexts/CustomStylesContext';
import { 
  cuttingMethods, 
  machineHeights, 
  sideStyles, 
  finishStyles,
  fadeTypes
} from '@/data/barberData';
import { styleConfigs, CuttingMethod, SideStyle, FinishStyle, FadeType } from '@/types/barber';
import { ArrowRight } from 'lucide-react';

const HaircutDetails = () => {
  const navigate = useNavigate();
  const { selection, setHaircutDetails } = useSelection();
  const { getFadeTypeCustom, updateStyle, resetStyle } = useCustomStyles();
  const { haircutDetails, haircutStyle } = selection;

  const [editingFadeType, setEditingFadeType] = useState<typeof fadeTypes[number] | null>(null);

  // Configuration based on selected style
  const styleId = haircutStyle?.id || 'default';
  const config = styleConfigs[styleId] || styleConfigs.default;
  const isFadeStyle = styleId === 'fade';

  // Filter options based on style config
  const availableMethods = cuttingMethods.filter(m => 
    config.methods.includes(m.id as CuttingMethod)
  );
  const availableSideStyles = sideStyles.filter(s => 
    config.sideStyles.includes(s.id as SideStyle)
  );
  const availableFinishStyles = finishStyles.filter(f => 
    config.finishStyles.includes(f.id as FinishStyle)
  );

  // Auto-select when only one option exists
  useEffect(() => {
    if (availableMethods.length === 1 && haircutDetails.method !== availableMethods[0].id) {
      setHaircutDetails({ method: availableMethods[0].id as CuttingMethod });
    }
    if (availableSideStyles.length === 1 && haircutDetails.sideStyle !== availableSideStyles[0].id) {
      setHaircutDetails({ sideStyle: availableSideStyles[0].id as SideStyle });
    }
    if (availableFinishStyles.length === 1 && haircutDetails.finish !== availableFinishStyles[0].id) {
      setHaircutDetails({ finish: availableFinishStyles[0].id as FinishStyle });
    }
  }, [styleId, availableMethods, availableSideStyles, availableFinishStyles, haircutDetails, setHaircutDetails]);

  const handleNext = () => {
    if (selection.serviceType === "both") {
      navigate("/beard");
    } else {
      navigate("/confirmation");
    }
  };

  const getProgress = () => {
    if (selection.serviceType === "both") {
      return { current: 2, total: 5 };
    }
    return { current: 2, total: 3 };
  };

  const handleSaveFadeType = (name: string, imageData?: string) => {
    if (editingFadeType) {
      updateStyle(editingFadeType.id, 'fadeType', name, imageData);
      setEditingFadeType(null);
    }
  };

  const handleResetFadeType = () => {
    if (editingFadeType) {
      resetStyle(editingFadeType.id, 'fadeType');
      setEditingFadeType(null);
    }
  };

  const getFadeTypeDisplay = (fade: typeof fadeTypes[number]) => {
    const custom = getFadeTypeCustom(fade.id);
    return {
      name: custom?.name || fade.label,
      imageData: custom?.imageData,
    };
  };

  const isComplete = 
    haircutDetails.method && 
    haircutDetails.sideStyle && 
    haircutDetails.finish &&
    (!isFadeStyle || haircutDetails.fadeType);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHeader
        title="Detalhes do Corte"
        backTo="/haircut"
        progress={getProgress()}
      />

      <main className="flex-1 container max-w-2xl mx-auto px-4 py-6 space-y-8">
        {/* Fade Type - Only for Fade style */}
        {isFadeStyle && (
          <OptionSection title="Tipo de Degradê">
            {fadeTypes.map(fade => {
              const display = getFadeTypeDisplay(fade);
              return (
                <ServiceCard
                  key={fade.id}
                  icon={fade.icon}
                  label={display.name}
                  description={fade.description}
                  imageData={display.imageData}
                  selected={haircutDetails.fadeType === fade.id}
                  onClick={() => setHaircutDetails({ fadeType: fade.id as FadeType })}
                  onEdit={() => setEditingFadeType(fade)}
                  compact
                  editable
                />
              );
            })}
          </OptionSection>
        )}

        {/* Cutting Method - Show if more than 1 option */}
        {availableMethods.length > 1 && (
          <OptionSection title="Método de Corte">
            {availableMethods.map(method => (
              <OptionButton
                key={method.id}
                icon={method.icon}
                label={method.label}
                selected={haircutDetails.method === method.id}
                onClick={() => setHaircutDetails({ method: method.id as CuttingMethod })}
              />
            ))}
          </OptionSection>
        )}

        {/* Machine Height (Only if method is machine) */}
        {haircutDetails.method === "machine" && (
          <OptionSection title="Altura da Máquina">
            {machineHeights.map((height) => (
              <OptionButton
                key={height.id}
                icon={height.icon}
                label={height.label}
                selected={haircutDetails.machineHeight === height.id}
                onClick={() => setHaircutDetails({ machineHeight: height.id })}
              />
            ))}
          </OptionSection>
        )}

        {/* Sides - Show if more than 1 option */}
        {availableSideStyles.length > 1 && (
          <OptionSection title="Laterais">
            {availableSideStyles.map(style => (
              <OptionButton
                key={style.id}
                icon={style.icon}
                label={style.label}
                selected={haircutDetails.sideStyle === style.id}
                onClick={() => setHaircutDetails({ sideStyle: style.id as SideStyle })}
              />
            ))}
          </OptionSection>
        )}

        {/* Finish - Show if more than 1 option */}
        {availableFinishStyles.length > 1 && (
          <OptionSection title="Acabamento">
            {availableFinishStyles.map(finish => (
              <OptionButton
                key={finish.id}
                icon={finish.icon}
                label={finish.label}
                selected={haircutDetails.finish === finish.id}
                onClick={() => setHaircutDetails({ finish: finish.id as FinishStyle })}
              />
            ))}
          </OptionSection>
        )}

        {/* Auto-selected Summary */}
        {(availableMethods.length === 1 || availableSideStyles.length === 1 || availableFinishStyles.length === 1) && (
          <div className="p-4 bg-secondary/50 rounded-2xl space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Opções do estilo {haircutStyle?.name}:</p>
            {availableMethods.length === 1 && (
              <p className="text-foreground">• Método: {availableMethods[0].label}</p>
            )}
            {availableSideStyles.length === 1 && (
              <p className="text-foreground">• Laterais: {availableSideStyles[0].label}</p>
            )}
            {availableFinishStyles.length === 1 && (
              <p className="text-foreground">• Acabamento: {availableFinishStyles[0].label}</p>
            )}
          </div>
        )}
      </main>

      {/* Footer Button */}
      <div className="sticky bottom-0 p-4 bg-background/95 backdrop-blur-sm border-t border-border safe-bottom">
        <div className="container max-w-2xl mx-auto">
          <Button
            onClick={handleNext}
            disabled={!isComplete}
            className="w-full h-14 text-lg font-semibold"
            size="lg"
          >
            Continuar
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Fade Edit Modal */}
      {editingFadeType && (
        <StyleEditModal
          isOpen={!!editingFadeType}
          onClose={() => setEditingFadeType(null)}
          onSave={handleSaveFadeType}
          onReset={handleResetFadeType}
          styleName={getFadeTypeDisplay(editingFadeType).name}
          currentImage={getFadeTypeDisplay(editingFadeType).imageData}
          styleIcon={editingFadeType.icon}
        />
      )}
    </div>
  );
};

export default HaircutDetails;