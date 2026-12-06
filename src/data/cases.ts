import type { ProjectCase } from '../types/ProjectCase';

/*
 * Casos detallados de los proyectos.
 * Fuente del caso de la quesería: documentos D01 a D07 del
 * equipo y el repositorio IntegraMotion---Soluciones-industriales.
 */

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}images/proyectos/planta-lacteos/${name}`;
const doc = (name: string) => `${base}docs/planta-lacteos/${name}`;

const all = ['santiago', 'marco', 'dixon', 'yesid', 'juan', 'carlos'];

export const cases: ProjectCase[] = [
  {
    slug: 'planta-lacteos',
    heroImage: img('simulacion-planta.jpg'),
    client: 'Lácteos Fúquene S.A.S.',
    location: 'Ubaté, Cundinamarca',
    period: 'Semestre 2026-2',
    team: 'Seis ingenieros',
    role: 'Ingeniería, integración y gerencia',
    headline:
      'Diseñamos cómo la quesería puede cumplir una demanda de 37.000 L/día en dos turnos, con información en tiempo real desde el ERP hasta la máquina.',

    metrics: [
      {
        label: 'Piezas empacadas cada día',
        before: '67 %',
        after: '100 %',
        note: 'Hoy faltan 1.611 piezas al día; con la solución quedan 1.491 de holgura.'
      },
      {
        label: 'Ciclo de la termoformadora',
        before: '9,4 s',
        after: '6,0 s',
        note: 'La celda robotizada R-01 carga los moldes al ritmo de diseño de la máquina.'
      },
      {
        label: 'OEE de la termoformadora',
        before: '62 %',
        after: '76,5 %',
        note: 'Disponibilidad, rendimiento y calidad de la estación E16.'
      },
      {
        label: 'Uso de la ventana de hilado',
        before: '158 %',
        after: '41 %',
        note: 'La marmita de 70 kg/h se reemplaza por una hiladora continua de 300 kg/h.'
      }
    ],

    trees: {
      problem:
        'La planta no alcanza a cumplir la demanda de 37.000 L/día en dos turnos y decide sin información confiable.',
      goal:
        'Cumplir la demanda de 37.000 L/día en dos turnos con información en tiempo real del ERP a la máquina.',
      changes: [
        {
          area: 'Empaque',
          problem: 'Carga manual de la termoformadora: 9,4 s por pieza y OEE de 62 %.',
          solution: 'Celda robotizada R-01: 6,0 s por pieza y OEE de 76,5 %.'
        },
        {
          area: 'Hilado',
          problem: 'Hilado en marmita de 70 kg/h, que ocupa el 158 % de su ventana.',
          solution: 'Hiladora continua de 300 kg/h, que ocupa el 41 % de su ventana.'
        },
        {
          area: 'Programación',
          problem: 'Programa de producción en papel y a voz, sin MES.',
          solution: 'MES con órdenes, recetas y lotes, enlazado al ERP.'
        },
        {
          area: 'Mantenimiento',
          problem: 'Mantenimiento correctivo y paros sin registrar.',
          solution: 'Mantenimiento preventivo y paros con su causa en el MES.'
        },
        {
          area: 'Calidad',
          problem: 'Sin control de peso ni trazabilidad por lote.',
          solution: 'Controladora de peso E18 y cada lote trazado.'
        }
      ],
      effects: [
        { problem: 'Solo se empaca el 67 %: faltan 1.611 piezas al día.', goal: 'Se empaca el 100 % y quedan 1.491 piezas de holgura.' },
        { problem: 'Pedidos de exportación y de la cadena en riesgo.', goal: 'Contratos de exportación y de la cadena cumplidos.' },
        { problem: 'Sobrepeso y riesgo de inocuidad sin detectar.', goal: 'Peso y metales controlados en cada pieza.' },
        { problem: 'Ventas promete sin saber qué equipos fallan.', goal: 'Ventas promete con la capacidad real del MES.' }
      ]
    },

    people: [
      { id: 'santiago', name: 'Santiago Ospina', role: 'CEO' },
      { id: 'marco', name: 'Marco Morales', role: 'CTO' },
      { id: 'dixon', name: 'Dixon Cuesta', role: 'CFO' },
      { id: 'yesid', name: 'Yesid Ojeda', role: 'COO' },
      { id: 'juan', name: 'Juan Andrés Moreno', role: 'CDO' },
      { id: 'carlos', name: 'Carlos Guzmán', role: 'CCO' }
    ],

    work: [
      {
        code: '1',
        name: 'Gestión del proyecto',
        packages: [
          { code: '1.1', name: 'Inicio y planeación', owners: all },
          { code: '1.2', name: 'Seguimiento y aprobaciones del cliente', owners: ['santiago'] },
          { code: '1.3', name: 'Informe final y sustentación', owners: all }
        ]
      },
      {
        code: '2',
        name: 'Ingeniería de proceso',
        packages: [
          { code: '2.1', name: 'Análisis del problema', owners: ['juan', 'santiago'], output: 'Árboles de problemas y de objetivos' },
          { code: '2.2', name: 'Recetas ISA-88 y balance de masa', owners: ['marco'], output: 'Recetas maestras RM-Q1, RM-Q2 y RM-Q3' },
          { code: '2.3', name: 'VSM de las líneas', owners: ['yesid', 'juan'], output: 'VSM de hoy y con la solución' },
          { code: '2.4', name: 'Medidas organizacionales', owners: ['juan', 'santiago'], output: 'Matriz de competencias y reubicación' },
          { code: '2.5', name: 'Arquitectura ISA-95', owners: ['marco', 'santiago'], output: '27 casos de decisión del PLC a la gerencia' }
        ]
      },
      {
        code: '3',
        name: 'Automatización y control',
        packages: [
          { code: '3.1', name: 'Instrumentación', owners: ['marco', 'carlos'], output: 'P&ID según ANSI/ISA-5.1' },
          { code: '3.2', name: 'PLC, Grafcet y Ladder', owners: ['marco'], output: 'Programa en Studio 5000 con Logix Emulate' },
          { code: '3.3', name: 'SCADA ISA-101', owners: ['marco', 'dixon'], output: 'Pantallas de operación en Node-RED' }
        ]
      },
      {
        code: '4',
        name: 'Robótica y simulación',
        packages: [
          { code: '4.1', name: 'Plant Simulation', owners: ['yesid', 'juan'], output: 'Modelo de eventos discretos de la línea' },
          { code: '4.2', name: 'Celda en RobotStudio', owners: ['carlos'], output: 'Estación del ABB IRB 360' },
          { code: '4.3', name: 'Gemelo digital en NX', owners: ['marco', 'yesid'], output: 'Gemelo mecatrónico con PLC virtual' }
        ]
      },
      {
        code: '5',
        name: 'MES y ERP',
        packages: [
          { code: '5.1', name: 'MES ligero', owners: ['marco', 'dixon'], output: 'Órdenes, lotes, OEE y avisos en Node-RED' },
          { code: '5.2', name: 'Selección y configuración del ERP', owners: ['santiago', 'marco'], output: 'SAP Business One' },
          { code: '5.3', name: 'Integración MES–ERP', owners: ['marco', 'dixon'], output: 'Intercambio por API REST' }
        ]
      },
      {
        code: '6',
        name: 'Finanzas y oferta',
        packages: [
          { code: '6.1', name: 'Modelo financiero y oferta', owners: ['dixon'], output: 'VPN, TIR y compuertas por etapa' },
          { code: '6.2', name: 'Presupuesto y financiación', owners: ['dixon', 'santiago'], output: 'Crédito de fomento y beneficio tributario' }
        ]
      }
    ],

    architecture: {
      groups: [
        { id: 'p1', label: 'Portátil 1', detail: 'PLC virtual, su pasarela y el gemelo digital' },
        { id: 'p2', label: 'Portátil 2', detail: 'Celda robotizada y su control' },
        { id: 'p3', label: 'Portátil 3', detail: 'SCADA y MES ligero' }
      ],
      nodes: [
        { id: 'erp', name: 'SAP Business One', tool: 'ERP', layer: 'ERP', x: 500, y: 72, role: 'Recibe los pedidos, publica las órdenes de producción y lleva inventario, compras, ventas, lotes y vencimientos.' },
        { id: 'mes', name: 'MES ligero', tool: 'Node-RED', layer: 'MES', group: 'p3', x: 500, y: 200, role: 'Convierte la orden en receta y lote, registra producción y paros, calcula el OEE y programa el mantenimiento preventivo.' },
        { id: 'mail', name: 'Correo', tool: 'Avisos y reportes', layer: 'MES', x: 805, y: 200, role: 'Lleva los avisos de mantenimiento y los reportes de turno a las personas que deciden.', external: true },
        { id: 'scada', name: 'SCADA', tool: 'Node-RED · ISA-101', layer: 'Control', group: 'p3', x: 500, y: 320, role: 'Pantallas del operador: estados, alarmas según ISA-18.2, tendencias, carga de receta y arranque de la línea.' },
        { id: 'broker', name: 'Broker MQTT', tool: 'HiveMQ', layer: 'Control', x: 500, y: 438, role: 'Punto de encuentro de los datos de planta: el PLC, la celda y el SCADA publican y se suscriben a los mismos temas.' },
        { id: 'gateway', name: 'Pasarela', tool: 'Node-RED', layer: 'Control', group: 'p1', x: 190, y: 320, role: 'Lee y escribe las etiquetas del PLC y las publica en el broker MQTT.' },
        { id: 'plc', name: 'PLC CompactLogix', tool: 'Logix Emulate', layer: 'Control', group: 'p1', x: 190, y: 438, role: 'Ejecuta la secuencia de la línea, los permisos y los interbloqueos. Corre como PLC virtual en Studio 5000.' },
        { id: 'twin', name: 'Gemelo digital', tool: 'Siemens NX MCD', layer: 'Campo', group: 'p1', x: 190, y: 560, role: 'Modelo mecatrónico de la línea que el PLC virtual mueve como si fuera la planta real.' },
        { id: 'cellctl', name: 'Control celda', tool: 'Node-RED', layer: 'Control', group: 'p2', x: 810, y: 320, role: 'Traduce las señales del robot al broker: pieza tomada, cavidad llena, receta y fallas.' },
        { id: 'cell', name: 'Celda robotizada', tool: 'ABB RobotStudio', layer: 'Campo', group: 'p2', x: 810, y: 560, role: 'Estación del IRB 360 que carga los moldes de la termoformadora, con su controlador virtual.' }
      ],
      links: [
        { from: 'erp', to: 'mes', protocol: 'API REST', network: 'IT', carries: 'Baja la orden de producción; suben la producción por lote y los consumos. Cruza el firewall entre la red de gestión y la industrial.' },
        { from: 'mes', to: 'mail', protocol: 'SMTP', network: 'IT', carries: 'Avisos de mantenimiento y reportes de turno.' },
        { from: 'mes', to: 'scada', protocol: 'Interno', network: 'IT', carries: 'Receta y lote hacia el operador; producción, paros y causas hacia el MES. Ambos corren en el mismo equipo.' },
        { from: 'scada', to: 'broker', protocol: 'MQTT', network: 'OT', carries: 'El SCADA lee contadores, estados y alarmas, y envía la receta y el arranque.' },
        { from: 'gateway', to: 'broker', protocol: 'MQTT', network: 'OT', carries: 'Las etiquetas del PLC publicadas como temas MQTT.' },
        { from: 'cellctl', to: 'broker', protocol: 'MQTT', network: 'OT', carries: 'Estado del robot, piezas tomadas y fallas de la celda.' },
        { from: 'gateway', to: 'plc', protocol: 'EtherNet/IP', network: 'OT', carries: 'Lectura y escritura de las etiquetas del controlador.' },
        { from: 'plc', to: 'twin', protocol: 'OPC DA', network: 'OT', carries: 'Salidas del PLC hacia los actuadores del gemelo y sensores de vuelta.' },
        { from: 'cellctl', to: 'cell', protocol: 'OPC UA', network: 'OT', carries: 'Señales entre la estación de RobotStudio y su control.' }
      ]
    },

    levels: [
      { level: 'Nivel 4', name: 'ERP · gestión empresarial', system: 'SAP Business One', equipment: 'Pedidos, inventario, compras, ventas, lotes y vencimientos.', rhythm: 'Días a meses' },
      { level: 'Nivel 3', name: 'MES · operaciones', system: 'MES ligero en Node-RED', equipment: 'Órdenes, lotes y recetas ISA-88, OEE, mantenimiento preventivo y reportes de turno.', rhythm: 'Minutos a horas' },
      { level: 'Nivel 2', name: 'Supervisión', system: 'SCADA ISA-101 en Node-RED', equipment: 'Estados, alarmas ISA-18.2, tendencias y operación de la línea.', rhythm: 'Segundos' },
      { level: 'Nivel 1', name: 'Control', system: 'PLC y controladores', equipment: 'PLC CompactLogix 5380, variadores PowerFlex, controlador del robot OmniCore y controladora de peso E18.', rhythm: 'Milisegundos' },
      { level: 'Nivel 0', name: 'Proceso', system: 'Sensores y actuadores', equipment: 'Caudalímetros, radares de nivel, RTD, fotoceldas PE-01 a PE-04, válvulas, bandas BT-01 a BT-03 y cilindro de rechazo CY-01.', rhythm: 'Milisegundos' }
    ],

    showOrderFlow: true,

    schedule: {
      quarters: [
        { year: '2026', quarters: ['T3', 'T4'] },
        { year: '2027', quarters: ['T1', 'T2', 'T3', 'T4'] },
        { year: '2028', quarters: ['T1', 'T2', 'T3', 'T4'] }
      ],
      phases: [
        { name: 'Contrato principal: ingeniería y validación virtual', start: 1, end: 2, main: true },
        { name: 'Otrosí 1: montaje y puesta en marcha de la etapa 1', start: 2, end: 4 },
        { name: 'Otrosí 2: ingeniería de detalle e implementación de la etapa 2', start: 6, end: 8 },
        { name: 'Otrosí 3: celda robotizada', start: 8, end: 10 }
      ],
      weeks: 12,
      tasks: [
        { name: 'Visita a planta, diagnóstico y línea base', start: 0, end: 3 },
        { name: 'Ingeniería básica: procesos, recetas, arquitectura, VSM y finanzas', start: 1, end: 4 },
        { name: 'Frente OT: instrumentos, PLC y SCADA', start: 3, end: 9 },
        { name: 'Frente OT: simulación, gemelo digital y celda robotizada', start: 3, end: 9 },
        { name: 'Frente IT: MES y conexión con el ERP', start: 4, end: 10 },
        { name: 'Pedido de los equipos de mayor plazo de entrega', start: 7, end: 8 },
        { name: 'Cotizaciones y oferta de implementación', start: 8, end: 11 },
        { name: 'Pruebas en fábrica (FAT) con el gemelo digital', start: 9, end: 11 },
        { name: 'Entrega de documentos y cierre', start: 11, end: 12 }
      ],
      milestones: [
        { name: 'Firma del contrato y pago 1', week: 1, payment: true },
        { name: 'Compuerta 1: diagnóstico y línea base aprobados', week: 4 },
        { name: 'Diseño aprobado y pago 2', week: 8, payment: true },
        { name: 'Entrega final y pago 3', week: 12, payment: true }
      ]
    },

    figures: [
      {
        src: img('simulacion-planta.jpg'),
        alt: 'Vista 3D del modelo de la planta en Plant Simulation, con el carrotanque de leche, los tanques de recepción y las estaciones de las tres líneas de queso.',
        caption: 'Modelo 3D de la planta en Tecnomatix Plant Simulation: recepción de leche, tinas y las estaciones de las tres referencias.'
      },
      {
        src: img('lineas-q1-q2-q3.jpg'),
        alt: 'Vista 2D del modelo de simulación con las tres líneas de queso, sus tinas, moldeadoras, bandas y la salida común.',
        caption: 'Las líneas Q1, Q2 y Q3 en el modelo de eventos discretos, con sus bandas y la salida común hacia empaque.'
      },
      {
        src: img('estadisticas-recursos.jpg'),
        alt: 'Gráfica de barras de Plant Simulation con el porcentaje de tiempo de cada estación trabajando, esperando, bloqueada, en falla y sin planear.',
        caption: 'Estados de cada estación en la simulación. Las moldeadoras de Q1 y Q2 y la termoformadora son las que más trabajan: ahí está el cuello de botella.'
      }
    ],

    finance: [
      { label: 'Inversión total, etapas 0 a 2', value: '$1.590 M', note: 'Con imprevistos, sin IVA' },
      { label: 'Valor presente neto a 10 años', value: '$824 M' },
      { label: 'Tasa interna de retorno', value: '24,3 %', note: 'Frente a un costo de capital de 12,8 %' },
      { label: 'Relación beneficio/costo', value: '1,46' },
      { label: 'Recuperación de la inversión', value: '4,7 años' },
      { label: 'Celda robotizada, etapa 3', value: '$298 M de VPN', note: 'Se compra solo con el contrato de exportación firmado' }
    ],

    video: {
      id: 'j7CUE-bATSY',
      title: 'Demostración de la integración en tres portátiles',
      caption: 'El PLC virtual, la celda robotizada, el SCADA y el MES conectados por MQTT, cada uno en su portátil.'
    },

    documents: [
      { code: 'D01', title: 'Arquitectura de comunicaciones', description: 'Equipos, protocolos y redes OT e IT de la solución.', file: doc('D01_Arquitectura_Comunicaciones.pdf') },
      { code: 'D02', title: 'Cronograma', description: 'El proyecto por trimestres y el contrato principal semana a semana.', file: doc('D02_Cronograma_Gantt.pdf') },
      { code: 'D03', title: 'Pirámide ISA-95', description: 'Los equipos de la solución en cada nivel y su ritmo de decisión.', file: doc('D03_Piramide_ISA95.pdf') },
      { code: 'D04', title: 'Recorrido de una orden', description: 'Cómo baja la orden del ERP a la máquina y suben los resultados.', file: doc('D04_Secuencia_Orden.pdf') },
      { code: 'D06', title: 'Árboles de problemas y de objetivos', description: 'Causas, efectos y la solución que responde a cada una.', file: doc('D06_Arboles_Problemas_Objetivos.pdf') },
      { code: 'D07', title: 'EDT con responsables', description: 'Los 19 paquetes de trabajo del contrato principal y quién los hizo.', file: doc('D07_EDT_Responsables.pdf') }
    ],

    repository: 'https://github.com/SantiagoOsp/IntegraMotion---Soluciones-industriales'
  }
];

export function getCaseBySlug(slug: string): ProjectCase | undefined {
  return cases.find(item => item.slug === slug);
}
