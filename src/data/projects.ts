import type { Project } from '../types/Project';

export const projects: Project[] = [
  {
    id: 'PRJ-001',

    slug: 'planta-lacteos',

    title: 'Automatización y transformación digital de una quesería',

    subtitle:
      'Lácteos Fúquene S.A.S. · Ubaté, Cundinamarca',

    summary:
      'Automatización e integración de la quesería de una planta ' +
      'láctea que pasa de 25.000 a 37.000 L/día: recetas ISA-88, ' +
      'PLC, SCADA ISA-101, MES en Node-RED y conexión con SAP ' +
      'Business One, hiladora continua y celda robotizada, ' +
      'validados en simulación y en un gemelo digital, con una ' +
      'oferta por fases que se aprueba en compuertas.',

    category: 'digital-transformation',

    status: 'completed',

    projectType: 'academic',

    industry: 'Industria alimentaria · Lácteos',

    problem:
      'Lácteos Fúquene necesita pasar de 25.000 a 37.000 L/día ' +
      'para atender la marca propia de una cadena y la exportación ' +
      'de campesino. La quesería debe procesar 21.000 L/día, pero ' +
      'el hilado en marmita (70 kg/h) y la carga manual de la ' +
      'termoformadora E16 (9,4 s por pieza) no dan abasto: en la ' +
      'simulación solo sale el 48 % de las piezas pedidas. El ' +
      'programa se maneja en papel y Ventas promete sin saber ' +
      'qué equipos fallan.',

    objective:
      'Cumplir la demanda de 37.000 L/día en dos turnos, con ' +
      'información en tiempo real del ERP a la máquina, mediante ' +
      'una solución por fases que el cliente aprueba con datos ' +
      'en cada compuerta.',

    technologies: [
      { name: 'ISA-88', status: 'confirmed' },
      { name: 'ISA-95', status: 'confirmed' },
      { name: 'ISA-101', status: 'confirmed' },
      { name: 'ANSI/ISA-5.1 (P&ID)', status: 'confirmed' },
      { name: 'AutoCAD Plant 3D', status: 'confirmed' },
      { name: 'Studio 5000 / Logix Emulate', status: 'confirmed' },
      { name: 'CompactLogix 5380', status: 'confirmed' },
      { name: 'RSLinx Classic', status: 'confirmed' },
      { name: 'Node-RED', status: 'confirmed' },
      { name: 'MQTT · HiveMQ', status: 'confirmed' },
      { name: 'SAP Business One', status: 'confirmed' },
      { name: 'Tecnomatix Plant Simulation', status: 'confirmed' },
      { name: 'ABB RobotStudio', status: 'confirmed' },
      { name: 'Siemens NX MCD', status: 'confirmed' }
    ],

    architecture:
      'Pirámide ISA-95 de cinco niveles: el PLC CompactLogix 5380 ' +
      'ejecuta la secuencia, las recetas y los interbloqueos; una ' +
      'pasarela Node-RED lo conecta por EtherNet/IP a un broker ' +
      'MQTT (HiveMQ); el SCADA ISA-101 y el MES ligero corren en ' +
      'Node-RED; y la conexión del MES con SAP Business One por ' +
      'API REST está diseñada.',

    methodology:
      'Diagnóstico con árbol de problemas y VSM, recetas ISA-88, ' +
      'arquitectura ISA-95, Grafcet funcional y tecnológico, ' +
      'programa Ladder en Studio 5000, SCADA y MES en Node-RED, ' +
      'gemelo digital en NX, celda en RobotStudio, simulación de ' +
      '26 días en Plant Simulation y modelo financiero por fases.',

    results: [
      'Recetas maestras RM-Q1, RM-Q2 y RM-Q3 bajo ISA-88: 21.000 L/día en 7 lotes y 3 tinas.',
      'Tres Grafcet en paralelo (celda R-01, termoformadora E16 e inspección E18) y programa Ladder de 48 peldaños en Studio 5000, con recetas y lotes.',
      'Gemelo digital del tramo de salida en NX MCD con 13 señales enlazadas al PLC por OPC.',
      'SCADA ISA-101 y MES ligero en Node-RED con órdenes, lotes, alarmas, OEE, mantenimiento y correo de cierre de turno.',
      'Celda robotizada con ABB IRB 360 (4,45/5 en la matriz), ciclo de 1,28 s y análisis de riesgos ISO 12100.',
      'Simulación de 26 días en Plant Simulation: piezas por la E16 de 2.377 a 4.526 al día (+90 %) y demanda cumplida del 48 % al 92 %.',
      'Oferta de COP 2.237,3 M sin IVA en 15 meses: VPN de COP 820,5 M, TIR de 19,4 % y recuperación en 4,5 años.'
    ],

    limitations: [
      'Lácteos Fúquene es una empresa de caso; sus cifras se construyeron con datos públicos de 2026.',
      'Los indicadores financieros y de OEE son proyecciones o resultados de simulación, no mediciones de una planta en operación.',
      'PLC, SCADA, MES, gemelo digital y robot funcionan juntos en un montaje de tres portátiles con el PLC emulado; la conexión con SAP Business One está diseñada, y falta probar todo con los equipos reales.'
    ],

    featured: true
  }
];

export function getProjectBySlug(
  slug: string
): Project | undefined {
  return projects.find(
    project => project.slug === slug
  );
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(
    project => project.featured
  );
}
