import Hero from '../components/Hero';
import Services from '../components/Services';
import PlantStepper from '../components/home/PlantStepper';
import StatsBand from '../components/home/StatsBand';
import Overview from '../components/home/Overview';
import VideoBand from '../components/home/VideoBand';
import RoboticsBand from '../components/home/RoboticsBand';
import PyramidExplorer from '../components/home/PyramidExplorer';
import FeaturedProject from '../components/home/FeaturedProject';
import ContactBand from '../components/home/ContactBand';

import '../styles/home.css';
import '../styles/case.css';

const caseStats = [
  { value: '37.000 L', label: 'de leche al día, la meta del proyecto (hoy la planta recibe 25.000 L)' },
  { value: '21.000 L', label: 'al día para quesos: 7 lotes en 3 tinas' },
  { value: '4.935', label: 'piezas de 500 g al día por la termoformadora E16' },
  { value: '22', label: 'estaciones diseñadas en la línea de quesos' }
];

const offerStats = [
  { value: 'COP 820,5 M', label: 'valor presente neto' },
  { value: '19,4 %', label: 'tasa interna de retorno, frente a 12 % exigido' },
  { value: '4,5 años', label: 'para recuperar la inversión' },
  { value: 'COP 882,3 M', label: 'de beneficio anual en régimen' }
];

export default function Home() {
  return (
    <div className="v-home">
      <Hero />
      <Overview />
      <PlantStepper />
      <StatsBand
        title="El proyecto de Lácteos Fúquene en cifras"
        stats={caseStats}
      />
      <RoboticsBand />
      <Services />
      <StatsBand
        title="Resultados proyectados de la oferta"
        stats={offerStats}
        note="Proyección del modelo financiero a 10 años, con tasa de descuento del 12 % y pesos constantes de 2026. No son resultados medidos en planta."
      />
      <PyramidExplorer />
      <FeaturedProject />
      <VideoBand />
      <ContactBand />
    </div>
  );
}
