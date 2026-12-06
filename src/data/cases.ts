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

const REPO = 'https://github.com/SantiagoOsp/IntegraMotion---Soluciones-industriales';
const gh = (path: string) => `${REPO}/blob/main/${path}`;
const ghTree = (path: string) => `${REPO}/tree/main/${path}`;
const readme = {
  caso: `${REPO}#1--caso-y-diagnóstico`,
  proceso: `${REPO}#2--proceso-de-quesos-e-isa-88`,
  arquitectura: `${REPO}#3--arquitectura-de-automatización-isa-95`,
  grafcet: `${REPO}#4--grafcet-y-lógica-ladder`,
  nx: `${REPO}#5--gemelo-digital-en-nx`,
  scada: `${REPO}#6--scada-mes-y-node-red`,
  celda: `${REPO}#7--celda-robotizada-r-01`,
  simulacion: `${REPO}#8--simulación-en-tecnomatix-plant-simulation`,
  gestion: `${REPO}#9--gestión-y-finanzas`
};

export const cases: ProjectCase[] = [
  {
    slug: 'planta-lacteos',
    heroImage: img('simulacion-planta.jpg'),
    client: 'Lácteos Fúquene S.A.S.',
    location: 'Ubaté, Cundinamarca',
    period: 'Semestre 2026-2 · finalizado',
    team: 'Seis ingenieros',
    role: 'Ingeniería, integración y gerencia',
    headline:
      'La planta pasa de 25.000 a 37.000 L/día. Diseñamos, programamos y validamos cómo la quesería cumple esa demanda en dos turnos, con información en tiempo real de la máquina al ERP.',

    simulation: [
      { label: 'Piezas al día por la E16', before: '2.377', after: '4.526', note: '+90 % de piezas buenas por la termoformadora.' },
      { label: 'Demanda cumplida', before: '48 %', after: '92 %', note: 'La mozzarella llega al 102 %.' },
      { label: 'OEE de la termoformadora E16', before: '28 %', after: '54 %', note: 'Con el ciclo de diseño de 6,0 s como ideal.' },
      { label: 'Tiempo entre piezas', before: '21,2 s', after: '11,1 s', note: 'Frente a un takt de 10,2 s.' },
      { label: 'Piezas por hora', before: '170', after: '323', note: 'Dos turnos de 14 h, 26 días simulados.' }
    ],
    simulationNote:
      'El OEE simulado (54 %) es menor que el del VSM (76,5 %) porque en la simulación la E16 ya no limita: pasa parte del turno esperando producto, y esa espera cuenta como pérdida.',
    diagnosis: [
      { label: 'Piezas empacadas cada día', before: '67 %', after: '100 %', note: 'Hoy faltan 1.611 piezas al día; con la solución quedan 1.491 de holgura.' },
      { label: 'Ciclo de la termoformadora', before: '9,4 s', after: '6,0 s', note: 'La celda robotizada R-01 carga los moldes al ritmo de diseño de la máquina.' },
      { label: 'OEE de la termoformadora', before: '62 %', after: '76,5 %', note: 'Supone la E16 siempre alimentada.' },
      { label: 'Uso de la ventana de hilado', before: '158 %', after: '41 %', note: 'Marmita de 70 kg/h frente a hiladora continua de 300 kg/h.' }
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
          { code: '6.1', name: 'Modelo financiero y oferta', owners: ['dixon'], output: 'VPN, TIR y compuertas por fase' },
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
      periodTitle: 'Mes',
      periods: [
        { year: '2026', labels: ['Oct', 'Nov', 'Dic'] },
        { year: '2027', labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'] }
      ],
      phases: [
        { name: 'Fase 0: ingeniería y validación virtual (12 semanas)', start: 0, end: 3, main: true },
        { name: 'Fase 1: instrumentación, PLC, SCADA y MES', start: 3, end: 7 },
        { name: 'Fase 2: hiladora continua y CIP', start: 6, end: 10 },
        { name: 'Fase 3: celda robotizada (con el contrato de exportación)', start: 10, end: 15 }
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
        caption: 'Estados de cada estación en la simulación: dónde se trabaja, dónde se espera y dónde se bloquea.'
      }
    ],

    modules: [
      {
        id: 'isa88',
        tag: 'TQ-301',
        title: 'Proceso y recetas ISA-88',
        text: 'Tres recetas maestras (RM-Q1, RM-Q2 y RM-Q3) para 21.000 L/día en 7 lotes y 3 tinas. Al día salen 3.283 piezas de campesino, 1.652 de doble crema y 54 bloques de mozzarella, sobre una línea de 22 estaciones.',
        facts: ['21.000 L/día', '7 lotes en 3 tinas', '4.935 piezas por la E16'],
        figures: [
          { src: img('flujo-estaciones-quesos.jpg'), alt: 'Diagrama de flujo de las 22 estaciones de la quesería, de la recepción de leche al despacho.', caption: 'Flujo de las 22 estaciones de la quesería, de la recepción de leche al despacho.' },
          { src: img('distribucion-planta-quesos.jpg'), alt: 'Distribución en planta de la quesería por zonas: leche, tinas, formado, empaque y despacho, con la lista de equipos.', caption: 'Distribución de la planta por zonas, con la lista de equipos y sus medidas.' }
        ],
        links: [
          { title: 'Imágenes del proceso', description: 'Carpeta en GitHub', github: ghTree('02_Proceso_e_ISA-88/imagenes') }
        ],
        readme: readme.proceso
      },
      {
        id: 'grafcet',
        tag: 'PLC-01',
        title: 'Grafcet y Ladder',
        text: 'Tres Grafcet en paralelo (celda R-01, termoformadora E16 e inspección E18), en nivel funcional y tecnológico. El programa de 48 peldaños en Studio 5000 maneja recetas y lotes, y corre en un CompactLogix 5380 emulado.',
        facts: ['3 Grafcet en paralelo', '48 peldaños', 'Recetas y lotes en el PLC'],
        figures: [
          { src: img('04-studio5000-ladder-en-linea.jpg'), alt: 'Programa Ladder del tramo de salida en línea en Studio 5000.', caption: 'Programa Ladder en línea en Studio 5000, con Logix Emulate.' }
        ],
        links: [
          { title: 'Grafcet de coordinación', description: 'PDF', file: doc('Grafcet_Coordinacion.pdf'), github: gh('04_Grafcet_y_Ladder/Grafcet_Coordinacion.pdf') },
          { title: 'D08 Grafcet funcional', description: 'PDF', file: doc('D08_Grafcet_Funcional.pdf'), github: gh('04_Grafcet_y_Ladder/D08_Grafcet_Funcional.pdf') },
          { title: 'D09 Grafcet tecnológico', description: 'PDF', file: doc('D09_Grafcet_Tecnologico.pdf'), github: gh('04_Grafcet_y_Ladder/D09_Grafcet_Tecnologico.pdf') },
          { title: 'Proyecto IM_Tramo.ACD', description: 'Studio 5000', github: gh('04_Grafcet_y_Ladder/IM_Tramo.ACD') }
        ],
        readme: readme.grafcet
      },
      {
        id: 'nx',
        tag: 'NX-MCD',
        title: 'Gemelo digital en NX',
        text: 'El tramo de salida modelado en NX Mechatronics Concept Designer, con 13 señales enlazadas al PLC por OPC a través de RSLinx Classic: 4 sensores y 9 actuadores. El PLC mueve el gemelo como si fuera la planta.',
        facts: ['13 señales por OPC', '4 sensores', '9 actuadores'],
        figures: [
          { src: img('08-nx-gemelo-tramo-completo.jpg'), alt: 'Gemelo digital del tramo de salida en NX MCD, con bandas, termoformadora, inspección y estiba.', caption: 'Tramo de salida completo en NX MCD.' },
          { src: img('10-nx-rechazo-cy01.jpg'), alt: 'Gemelo digital en NX con el cilindro CY-01 rechazando una pieza.', caption: 'El cilindro de rechazo CY-01 saca una pieza que no cumple.' },
          { src: img('gemelo-nx.jpg'), alt: 'Vista del gemelo digital en NX con la banda y la estiba de cajas.', caption: 'Banda de salida y estiba en el gemelo.' }
        ],
        links: [
          { title: 'Modelo NX (Tramo_MCD.prt)', description: 'Carpeta en GitHub', github: ghTree('05_Gemelo_digital_NX/modelo') }
        ],
        readme: readme.nx
      },
      {
        id: 'scada',
        tag: 'HMI-01',
        title: 'SCADA y MES',
        text: 'SCADA bajo ISA-101 y MES ligero en Node-RED: recetas y lotes, órdenes, alarmas, tendencias, OEE, fallas, mantenimiento por horas y correo automático de cierre de turno.',
        facts: ['ISA-101', 'OEE por turno', 'Correo de falla y de turno'],
        figures: [
          { src: img('scada.jpg'), alt: 'Pantalla de línea del SCADA con el estado del PLC, la celda IRB 360, la termoformadora E16 y la inspección E18 con la tendencia de peso.', caption: 'Pantalla de línea: PLC, robot, E16 y E18 con el peso de cada pieza.' },
          { src: img('01-lotes-y-ordenes-con-reposiciones.jpg'), alt: 'Pantalla de lotes y recetas del MES con las órdenes de producción y el historial de lotes.', caption: 'Órdenes, recetas maestras e historial de lotes.' },
          { src: img('06-resumen-oee-final.jpg'), alt: 'Pantalla de resumen con OEE, disponibilidad, rendimiento y calidad de la E16, y la vista general de la línea.', caption: 'Resumen del turno con OEE, disponibilidad, rendimiento y calidad.' },
          { src: img('08-correo-reporte-de-turno.jpg'), alt: 'Correo automático con el reporte de cierre de turno: indicadores, producción, lotes, rechazos y mantenimiento.', caption: 'Correo automático de cierre de turno.' }
        ],
        links: [
          { title: 'Flujo PC 1 (PLC y gemelo)', description: 'Node-RED', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC1.json') },
          { title: 'Flujo PC 2 (celda robotizada)', description: 'Node-RED', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC2.json') },
          { title: 'Flujo PC 3 (SCADA y MES)', description: 'Node-RED', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC3_v3_ISA101.json') },
          { title: 'Capturas', description: 'Carpeta en GitHub', github: ghTree('06_SCADA_MES_NodeRED/capturas') }
        ],
        readme: readme.scada
      },
      {
        id: 'celda',
        tag: 'R-01',
        title: 'Celda robotizada',
        text: 'Robot delta ABB IRB 360 con visión: ganó la matriz de selección con 4,45/5 frente a FANUC, KUKA y Yaskawa. Ciclo de 1,28 s por pieza. El análisis de riesgos ISO 12100 encontró 11 peligros (1 crítico, 3 altos y 7 medios) y definió vallas, cortinas de luz y relé de seguridad PL d.',
        facts: ['4,45/5 en la matriz', 'Ciclo de 1,28 s', '11 peligros ISO 12100'],
        figures: [
          { src: img('celda-robotstudio.jpg'), alt: 'Celda robotizada R-01 en ABB RobotStudio con el robot delta, vallas de seguridad y bandas.', caption: 'Celda R-01 en RobotStudio, con vallas y acceso protegido.' }
        ],
        links: [
          { title: '14 Selección del robot', description: 'PDF', file: doc('14_Seleccion_Robot_R01.pdf'), github: gh('07_Celda_robotizada/14_Seleccion_Robot_R01.pdf') },
          { title: 'Estación APM.rspag.zip', description: 'RobotStudio', github: gh('07_Celda_robotizada/APM.rspag.zip') }
        ],
        readme: readme.celda
      },
      {
        id: 'simulacion',
        tag: 'SIM-26d',
        title: 'Simulación en Plant Simulation',
        text: '26 días hábiles, dos turnos y 37.000 L/día, con la planta actual y con la solución. Las piezas por la E16 suben de 2.377 a 4.526 al día (+90 %) y la demanda cumplida pasa del 48 % al 92 %.',
        facts: ['26 días', '+90 % de piezas', '92 % de la demanda'],
        figures: [
          { src: img('simulacion-planta.jpg'), alt: 'Vista 3D del modelo de la planta en Plant Simulation.', caption: 'Modelo 3D de la planta.' },
          { src: img('lineas-q1-q2-q3.jpg'), alt: 'Vista 2D del modelo con las tres líneas de queso.', caption: 'Las líneas Q1, Q2 y Q3 en el modelo.' },
          { src: img('estadisticas-recursos.jpg'), alt: 'Gráfica de estados de cada estación en la simulación.', caption: 'Estados de cada estación.' }
        ],
        links: [
          { title: '19 Resultados de Tecnomatix', description: 'PDF', file: doc('19_Resultados_Tecnomatix_37000L.pdf'), github: gh('08_Simulacion_Tecnomatix/19_Resultados_Tecnomatix_37000L.pdf') },
          { title: 'Modelo SimulacionAPMJ.spp', description: 'Plant Simulation', github: gh('08_Simulacion_Tecnomatix/SimulacionAPMJ.spp') }
        ],
        readme: readme.simulacion
      }
    ],

    topics: [
      { topic: 'integramotion5/linea/estado', from: 'PC 1', to: 'PC 3', content: 'Tags del PLC: etapas, sensores, salidas y contadores' },
      { topic: 'integramotion5/linea/inspeccion', from: 'PC 1', to: 'PC 3', content: 'Resultado de cada pieza en E18: peso, resultado y causa' },
      { topic: 'integramotion5/linea/cmd', from: 'PC 3', to: 'PC 1', content: 'Órdenes a la línea: start, stop, reject' },
      { topic: 'integramotion5/linea/receta', from: 'PC 3', to: 'PC 1', content: 'Receta, lote, cantidad y peso mínimo' },
      { topic: 'integramotion5/robot/start', from: 'PC 1', to: 'PC 2', content: 'Inicio de un ciclo de carga del robot' },
      { topic: 'integramotion5/robot/done', from: 'PC 2', to: 'PC 1, PC 3', content: 'Fin del ciclo del robot' },
      { topic: 'integramotion5/robot/estado', from: 'PC 2', to: 'PC 1, PC 3', content: 'Estado del robot y de la puerta de la celda' },
      { topic: 'integramotion5/robot/cmd', from: 'PC 3', to: 'PC 2', content: 'Órdenes al robot: arranque y rearme' }
    ],

    finance: [
      { label: 'Inversión total', value: 'COP 2.237,3 M', note: 'Sin IVA, en 15 meses y 4 fases' },
      { label: 'Equipos', value: 'COP 1.432,3 M', note: 'Más 15 % de imprevistos' },
      { label: 'Ingeniería de IntegraMotion', value: 'COP 352,1 M', note: '4.243 horas' },
      { label: 'Valor presente neto', value: 'COP 820,5 M', note: '10 años, tasa del 12 %' },
      { label: 'Tasa interna de retorno', value: '19,4 %', note: 'Frente a 12 % exigido' },
      { label: 'Recuperación de la inversión', value: '4,5 años', note: 'Beneficio anual en régimen de COP 882,3 M' }
    ],
    sensitivity: [
      'Solo las fases 0 a 2, sin la celda: VPN de COP 355,9 M.',
      'Con la celda pero sin el contrato de exportación: el VPN baja a COP 151,7 M.',
      'El proyecto resiste beneficios 20 % menores o una inversión 20 % mayor.'
    ],

    conclusions: {
      points: [
        'La planta actual no procesa 37.000 L/día: en la simulación solo sale el 48 % de las piezas. Con la hiladora continua y la celda robotizada llega al 92 % de las piezas y al 100 % de la mozzarella.',
        'El proyecto es rentable (VPN de COP 820,5 M y TIR de 19,4 %) y se aprueba por fases, con compuertas: el cliente no compra equipos que no necesita.',
        'PLC, SCADA, MES, gemelo digital y robot funcionan juntos en un montaje de tres portátiles.'
      ],
      added: [
        'Recetas y lotes manejados en el PLC.',
        'Un MES funcional con OEE, fallas y mantenimiento por horas.',
        'Correos automáticos de falla y de cierre de turno.',
        'Los tres equipos comunicados por un broker MQTT en la nube.'
      ],
      proposal:
        'IntegraMotion lleva la información de la máquina al ERP para que Ventas prometa con la capacidad real de la planta, no con la que supone.'
    },

    video: {
      title: 'Video final del proyecto IntegraMotion',
      caption: 'El PLC, el gemelo digital, la celda robotizada, el SCADA y el MES funcionando juntos en tres portátiles.'
    },

    documents: [
      {
        module: 'Caso y diagnóstico',
        readme: readme.caso,
        folder: ghTree('01_Caso_y_diagnostico'),
        items: [
          { code: 'D06', title: 'Árboles de problemas y de objetivos', description: 'Causas, efectos y la medida que responde a cada una.', file: doc('D06_Arboles_Problemas_Objetivos.pdf'), github: gh('01_Caso_y_diagnostico/D06_Arboles_Problemas_Objetivos.pdf') },
          { code: 'D05', title: 'VSM antes y después a 37.000 L/día', description: 'Mapa de flujo de valor con el cálculo y la simulación.', file: doc('D05_VSM_Antes_Despues_37k.pdf'), github: gh('01_Caso_y_diagnostico/D05_VSM_Antes_Despues_37k.pdf') },
          { title: 'VSM de las líneas', description: 'Flujo de valor de las líneas de la planta.', file: doc('VSM_lineas.pdf'), github: gh('01_Caso_y_diagnostico/VSM_lineas.pdf') },
          { title: 'EDT del proceso productivo', description: 'Descomposición del proceso de la planta.', file: doc('EDT_proceso_productivo.pdf'), github: gh('01_Caso_y_diagnostico/EDT_proceso_productivo.pdf') },
          { title: 'Medidas organizacionales', description: 'Cambios en procesos y personas que acompañan la solución.', file: doc('Medidas_organizacionales.pdf'), github: gh('01_Caso_y_diagnostico/Medidas_organizacionales.pdf') }
        ]
      },
      {
        module: 'Arquitectura ISA-95',
        readme: readme.arquitectura,
        folder: ghTree('03_Arquitectura_ISA-95'),
        items: [
          { code: 'D01', title: 'Arquitectura de comunicaciones', description: 'Equipos, protocolos y redes OT e IT.', file: doc('D01_Arquitectura_Comunicaciones.pdf'), github: gh('03_Arquitectura_ISA-95/D01_Arquitectura_Comunicaciones.pdf') },
          { code: 'D03', title: 'Pirámide ISA-95', description: 'Los equipos de la solución en cada nivel.', file: doc('D03_Piramide_ISA95.pdf'), github: gh('03_Arquitectura_ISA-95/D03_Piramide_ISA95.pdf') },
          { code: 'D04', title: 'Recorrido de una orden', description: 'La orden baja del ERP a la máquina y los resultados suben.', file: doc('D04_Secuencia_Orden.pdf'), github: gh('03_Arquitectura_ISA-95/D04_Secuencia_Orden.pdf') }
        ]
      },
      {
        module: 'Grafcet y Ladder',
        readme: readme.grafcet,
        folder: ghTree('04_Grafcet_y_Ladder'),
        items: [
          { title: 'Grafcet de coordinación', description: 'Las tres secuencias en paralelo y cómo se coordinan.', file: doc('Grafcet_Coordinacion.pdf'), github: gh('04_Grafcet_y_Ladder/Grafcet_Coordinacion.pdf') },
          { code: 'D08', title: 'Grafcet funcional', description: 'La secuencia descrita por funciones.', file: doc('D08_Grafcet_Funcional.pdf'), github: gh('04_Grafcet_y_Ladder/D08_Grafcet_Funcional.pdf') },
          { code: 'D09', title: 'Grafcet tecnológico', description: 'La secuencia con las señales reales del PLC.', file: doc('D09_Grafcet_Tecnologico.pdf'), github: gh('04_Grafcet_y_Ladder/D09_Grafcet_Tecnologico.pdf') },
          { title: 'Proyecto IM_Tramo.ACD', description: 'Programa de Studio 5000.', github: gh('04_Grafcet_y_Ladder/IM_Tramo.ACD') }
        ]
      },
      {
        module: 'Gemelo digital en NX',
        readme: readme.nx,
        folder: ghTree('05_Gemelo_digital_NX'),
        items: [
          { title: 'Modelo NX', description: 'Piezas y ensamble Tramo_MCD.prt.', github: ghTree('05_Gemelo_digital_NX/modelo') }
        ]
      },
      {
        module: 'SCADA, MES y Node-RED',
        readme: readme.scada,
        folder: ghTree('06_SCADA_MES_NodeRED'),
        items: [
          { title: 'Flujo PC 1', description: 'PLC emulado, gemelo e inspección.', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC1.json') },
          { title: 'Flujo PC 2', description: 'Celda robotizada.', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC2.json') },
          { title: 'Flujo PC 3', description: 'SCADA ISA-101 y MES.', github: gh('06_SCADA_MES_NodeRED/flujos/IntegraMotion_PC3_v3_ISA101.json') },
          { title: 'Capturas', description: 'Pantallas del SCADA y del MES.', github: ghTree('06_SCADA_MES_NodeRED/capturas') }
        ]
      },
      {
        module: 'Celda robotizada',
        readme: readme.celda,
        folder: ghTree('07_Celda_robotizada'),
        items: [
          { code: '14', title: 'Selección del robot', description: 'Matriz ponderada de cuatro robots delta.', file: doc('14_Seleccion_Robot_R01.pdf'), github: gh('07_Celda_robotizada/14_Seleccion_Robot_R01.pdf') },
          { title: 'Estación de RobotStudio', description: 'Archivo APM.rspag.zip.', github: gh('07_Celda_robotizada/APM.rspag.zip') }
        ]
      },
      {
        module: 'Simulación',
        readme: readme.simulacion,
        folder: ghTree('08_Simulacion_Tecnomatix'),
        items: [
          { code: '19', title: 'Resultados de Tecnomatix', description: 'Antes y después a 37.000 L/día.', file: doc('19_Resultados_Tecnomatix_37000L.pdf'), github: gh('08_Simulacion_Tecnomatix/19_Resultados_Tecnomatix_37000L.pdf') },
          { title: 'Modelo SimulacionAPMJ.spp', description: 'Plant Simulation.', github: gh('08_Simulacion_Tecnomatix/SimulacionAPMJ.spp') }
        ]
      },
      {
        module: 'Gestión y finanzas',
        readme: readme.gestion,
        folder: ghTree('09_Gestion_y_finanzas'),
        items: [
          { code: '16', title: 'Oferta comercial', description: 'Alcance, fases, honorarios e inversión.', file: doc('16_Oferta_Comercial_IntegraMotion.pdf'), github: gh('09_Gestion_y_finanzas/16_Oferta_Comercial_IntegraMotion.pdf') },
          { code: 'D02', title: 'Cronograma', description: '15 meses en 4 fases y la fase 0 por semanas.', file: doc('D02_Cronograma_Gantt.pdf'), github: gh('09_Gestion_y_finanzas/D02_Cronograma_Gantt.pdf') },
          { code: 'D07', title: 'EDT con responsables', description: 'Los 19 paquetes de trabajo y quién los hizo.', file: doc('D07_EDT_Responsables.pdf'), github: gh('09_Gestion_y_finanzas/D07_EDT_Responsables.pdf') },
          { title: 'Modelo financiero', description: 'Excel con VPN, TIR y sensibilidades.', github: gh('09_Gestion_y_finanzas/Modelo_Financiero_IntegraMotion_37k.xlsx') },
          { title: 'Presupuesto', description: 'Excel con equipos y horas de ingeniería.', github: gh('09_Gestion_y_finanzas/Presupuesto_IntegraMotion_37k.xlsx') }
        ]
      }
    ],

    repository: REPO
  }
];

export function getCaseBySlug(slug: string): ProjectCase | undefined {
  return cases.find(item => item.slug === slug);
}
