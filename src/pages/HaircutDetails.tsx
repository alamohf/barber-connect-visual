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
import { ArrowRight } from 'lucide-react';

const HaircutDetails = () => {
  const navigate = useNavigate();
  const { selection, setHaircutDetails } = useSelection();
  const { haircutDetails } = selection;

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
        {/* Método de Corte */}
        <OptionSection title="Método de Corte">
          {cuttingMethods.map(method => (
            <OptionButton
              key={method.id}
              icon={method.icon}
              label={method.label}
              selected={haircutDetails.method === method.id}
              onClick={() => setHaircutDetails({ method: method.id })}
            />
          ))}
        </OptionSection>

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

        {/* Laterais */}
        <OptionSection title="Laterais">
          {sideStyles.map(style => (
            <OptionButton
              key={style.id}
              icon={style.icon}
              label={style.label}
              selected={haircutDetails.sideStyle === style.id}
              onClick={() => setHaircutDetails({ sideStyle: style.id })}
            />
          ))}
        </OptionSection>

        {/* Acabamento */}
        <OptionSection title="Acabamento">
          {finishStyles.map(finish => (
            <OptionButton
              key={finish.id}
              icon={finish.icon}
              label={finish.label}
              selected={haircutDetails.finish === finish.id}
              onClick={() => setHaircutDetails({ finish: finish.id })}
            />
          ))}
        </OptionSection>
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