import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { OptionSection } from '@/components/OptionSection';
import { OptionButton } from '@/components/OptionButton';
import { Button } from '@/components/ui/button';
import { useSelection } from '@/contexts/SelectionContext';
import { 
  cuttingMethods, 
  machineHeights, 
  sideStyles, 
  finishStyles 
} from '@/data/barberData';
import { styleConfigs, CuttingMethod, SideStyle, FinishStyle } from '@/types/barber';
import { ArrowRight } from 'lucide-react';

const HaircutDetails = () => {
  const navigate = useNavigate();
  const { selection, setHaircutDetails } = useSelection();
  const { haircutDetails, haircutStyle } = selection;

  // Pega a configuração baseada no estilo selecionado
  const styleId = haircutStyle?.id || 'default';
  const config = styleConfigs[styleId] || styleConfigs.default;

  // Filtra as opções baseado na configuração do estilo
  const availableMethods = cuttingMethods.filter(m => 
    config.methods.includes(m.id as CuttingMethod)
  );
  const availableSideStyles = sideStyles.filter(s => 
    config.sideStyles.includes(s.id as SideStyle)
  );
  const availableFinishStyles = finishStyles.filter(f => 
    config.finishStyles.includes(f.id as FinishStyle)
  );

  // Auto-seleciona quando há apenas uma opção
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
    if (selection.serviceType === 'both') {
      navigate('/beard');
    } else {
      navigate('/confirmation');
    }
  };

  const getProgress = () => {
    if (selection.serviceType === 'both') {
      return { current: 2, total: 5 };
    }
    return { current: 2, total: 3 };
  };

  const isComplete = 
    haircutDetails.method && 
    haircutDetails.sideStyle && 
    haircutDetails.finish;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PageHeader
        title="Detalhes do Corte"
        backTo="/haircut"
        progress={getProgress()}
      />

      <main className="flex-1 container max-w-2xl mx-auto px-4 py-6 space-y-8">
        {/* Método de Corte - só mostra se houver mais de uma opção */}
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

        {/* Altura da Máquina (só mostra se método for máquina) */}
        {haircutDetails.method === 'machine' && (
          <OptionSection title="Altura da Máquina">
            {machineHeights.map(height => (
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

        {/* Laterais - só mostra se houver mais de uma opção */}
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

        {/* Acabamento - só mostra se houver mais de uma opção */}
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

        {/* Resumo das opções auto-selecionadas */}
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

      {/* Botão Continuar */}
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
    </div>
  );
};

export default HaircutDetails;
