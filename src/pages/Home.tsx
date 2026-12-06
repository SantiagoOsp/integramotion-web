import Hero from '../components/Hero';
import Services from '../components/Services';
import PlantStepper from '../components/home/PlantStepper';
import StatsBand from '../components/home/StatsBand';
import FeatureBlocks from '../components/home/FeatureBlocks';
import RoboticsBand from '../components/home/RoboticsBand';
import PyramidExplorer from '../components/home/PyramidExplorer';
import FeaturedProject from '../components/home/FeaturedProject';
import StagedDelivery from '../components/home/StagedDelivery';
import ContactBand from '../components/home/ContactBand';

import '../styles/home.css';

const caseStats = [
  { value: '25.000 L', label: 'de leche al día en la planta del caso' },
  { value: '22', label: 'estaciones diseñadas en la línea de quesos' },
  { value: '27', label: 'casos de decisión del PLC a la gerencia' },
  { value: '53', label: 'equipos con tag en el BOM del proyecto' }
];

const offerStats = [
  { value: '$824 M', label: 'valor presente neto' },
  { value: '24,3 %', label: 'tasa interna de retorno' },
  { value: '4,7 años', label: 'para recuperar la inversión' },
  { value: '1,46', label: 'de beneficio por cada peso invertido' }
];

export default function Home() {
  return (
    <div className="v-home">
      <Hero />
      <PlantStepper />
      <StatsBand
        title="El proyecto de Lácteos Fúquene en cifras"
        stats={caseStats}
      />
      <FeatureBlocks />
      <RoboticsBand />
      <Services />
      <StatsBand
        title="Resultados proyectados de la oferta"
        stats={offerStats}
        note="Proyección del modelo financiero del proyecto a 2037, en pesos de 2026. No son resultados medidos en planta."
      />
      <PyramidExplorer />
      <FeaturedProject />
      <StagedDelivery />
      <ContactBand />
    </div>
  );
}
