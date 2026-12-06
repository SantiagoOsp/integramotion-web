import type { Project } from '../types/Project';

export const projects: Project[] = [
  {
    id: 'PRJ-001',

    slug: 'planta-lacteos',

    title: 'Automatización y transformación digital de una quesería',

    subtitle:
      'Lácteos Fúquene S.A.S. · Ubaté, Cundinamarca',

    summary:
      'Diseño de la arquitectura de automatización e información ' +
      'para una planta láctea de 25.000 L/día, con desarrollo ' +
      'detallado de la línea de quesos (campesino, doble crema ' +
      'y mozzarella) bajo ISA-88 e ISA-95, simulación de la ' +
      'planta y evaluación económica de la oferta.',

    category: 'digital-transformation',

    status: 'in-development',

    projectType: 'academic',

    industry: 'Industria alimentaria · Lácteos',

    problem:
      'La planta procesa 25.000 L de leche al día en tres líneas ' +
      '(yogur, quesos y UHT). Producción y calidad se registran ' +
      'en papel y Excel, no hay trazabilidad de lote a proveedor, ' +
      'el hilado del doble crema y la mozzarella es manual y es ' +
      'el cuello de botella de los quesos, y la información vive ' +
      'en islas: Ventas promete sin saber qué equipos fallan.',

    objective:
      'Diseñar la arquitectura de automatización e información ' +
      'de la planta, aplicando ISA-88 a la línea de quesos ' +
      '(9.000 L/día) e ISA-95 a la integración entre operación ' +
      'y gestión, con una oferta por etapas que se decide con ' +
      'datos medidos en cada compuerta.',

    technologies: [
      { name: 'ISA-88', status: 'confirmed' },
      { name: 'ISA-95', status: 'confirmed' },
      { name: 'ANSI/ISA-5.1 (P&ID)', status: 'confirmed' },
      { name: 'AutoCAD Plant 3D', status: 'confirmed' },
      { name: 'Studio 5000 / Logix Emulate', status: 'confirmed' },
      { name: 'CompactLogix', status: 'confirmed' },
      { name: 'Node-RED', status: 'confirmed' },
      { name: 'MQTT · HiveMQ', status: 'confirmed' },
      { name: 'PostgreSQL', status: 'confirmed' },
      { name: 'SAP Business One', status: 'confirmed' },
      { name: 'Tecnomatix Plant Simulation', status: 'confirmed' },
      { name: 'ABB RobotStudio', status: 'confirmed' },
      { name: 'Siemens NX MCD', status: 'confirmed' }
    ],

    architecture:
      'Pirámide ISA-95 de cinco niveles: el PLC CompactLogix ' +
      'ejecuta fases, permisos e interbloqueos; una pasarela ' +
      'Node-RED lo conecta por EtherNet/IP a un broker MQTT ' +
      '(HiveMQ); el SCADA ISA-101 y el MES ligero corren en ' +
      'Node-RED, y el MES intercambia órdenes y producción con ' +
      'SAP Business One por API REST.',

    methodology:
      'Diagnóstico y línea base, EDT del proceso productivo, VSM ' +
      'de las líneas, modelo físico y procedimental ISA-88 con ' +
      'recetas maestras, P&ID, arquitectura ISA-95 con 27 casos ' +
      'de decisión, simulación de eventos discretos, diseño de ' +
      'una celda robotizada y modelo financiero con compuertas.',

    results: [
      'Distribución de diseño de 67 × 30 m con 22 estaciones para las tres referencias de queso.',
      'Modelo ISA-88 de la celda de quesos: unidades, módulos, fases, interbloqueos y recetas maestras RM-Q1/Q2/Q3.',
      'P&ID de la planta y de la quesería según ANSI/ISA-5.1, con la hoja de las tinas dibujada en AutoCAD Plant 3D.',
      '27 casos de decisión recorridos del PLC a la gerencia: 8 flujos normales y 19 excepciones.',
      'Modelo de la línea en Tecnomatix Plant Simulation con análisis de estados (BottleneckAnalyzer).',
      'Celda robotizada de carga de la termoformadora con un ABB IRB 360, diseñada en RobotStudio.',
      'Evaluación financiera proyectada de la oferta: VPN de $824 M y TIR de 24,3 % a 2037 (escenario de diseño).'
    ],

    limitations: [
      'Lácteos Fúquene es una empresa de caso; sus cifras se construyeron con datos públicos de 2026.',
      'Los indicadores financieros y de OEE son proyecciones o resultados de simulación, no mediciones de una planta en operación.',
      'La integración PLC–SCADA–MES–ERP funciona en un montaje de tres portátiles con el PLC emulado y el gemelo digital; falta probarla con los equipos reales de la planta.'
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
