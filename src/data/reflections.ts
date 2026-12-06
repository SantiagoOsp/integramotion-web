/*
 * Proceso de aprendizaje: reflexión grupal y una por integrante.
 * Textos finales del equipo (Reflexiones.md).
 */

export const groupReflection = [
  {
    title: 'Gestión del proyecto',
    text:
      'Organizar el trabajo con una EDT y un responsable por paquete nos permitió avanzar seis frentes en paralelo: proceso, control, simulación, robótica, MES y ERP, y finanzas. La lección más importante fue mantener una sola base de datos del proyecto (demanda, equipos, señales y cifras). Cada vez que cambiaba un dato, como el paso de 25.000 a 37.000 L/día, había que actualizarlo en todos los documentos a la vez.'
  },
  {
    title: 'Trabajo colaborativo',
    text:
      'La prueba de punta a punta, con tres portátiles conectados por MQTT, solo funcionó cuando cada uno entendió qué datos necesitaba el otro. Definir los tópicos y las señales antes de programar nos ahorró muchas horas de pruebas.'
  },
  {
    title: 'Qué haríamos distinto',
    text:
      'Cerraríamos antes las cifras base (demanda, recetas y tiempos de ciclo) y empezaríamos la integración más temprano en el semestre, para tener más tiempo de prueba con todos los equipos conectados.'
  },
  {
    title: 'Uso de la IA',
    text:
      'La usamos para organizar documentos, revisar cálculos, generar diagramas y depurar código. Aprendimos que siempre hay que verificar sus resultados contra los datos del proyecto: en varias ocasiones propuso cifras o configuraciones que no correspondían a nuestro caso.'
  }
];

export interface Reflection {
  id: string;
  name: string;
  position: string;
  learned: string;
  hardest: string;
  ai: string;
}

export const reflections: Reflection[] = [
  {
    id: 'santiago-ospina',
    name: 'Santiago Ospina',
    position: 'CEO',
    learned:
      'A ver el proyecto completo como lo ve el cliente: cómo se conectan el problema, la arquitectura ISA-95 y el valor para la empresa. Entendí el papel del ERP, por qué SAP Business One encaja en la planta y qué información debe subir y bajar entre el MES y el ERP.',
    hardest:
      'Coordinar a seis personas con entregas que dependían unas de otras, y mantener la página web y el repositorio al día con un proyecto que cambiaba de una semana a otra.',
    ai:
      'Para estructurar la página web, redactar contenidos y organizar el repositorio. Tuve que corregirla cuando generaba textos genéricos o cifras que no eran las del proyecto.'
  },
  {
    id: 'marco-morales',
    name: 'Marco Morales',
    position: 'CTO',
    learned:
      'A llevar una secuencia desde el Grafcet funcional hasta el tecnológico y de ahí al Ladder en Studio 5000. También a modelar las recetas bajo ISA-88 y a conectar un PLC emulado con un gemelo digital en NX por OPC y con Node-RED por EtherNet/IP. Ver la línea completa funcionando en tres equipos fue el mayor logro del semestre.',
    hardest:
      'La integración: lograr que NX, RSLinx, Logix Emulate y Node-RED se entendieran, con problemas de tipos de datos y de configuración que no estaban documentados. También mantener la coherencia entre recetas, Grafcet, programa y gemelo.',
    ai:
      'Para depurar la lógica Ladder, generar diagramas y documentación técnica, y diagnosticar errores de comunicación. Muchas veces sus propuestas no funcionaban tal cual en el software real, y había que probarlas y ajustarlas paso a paso.'
  },
  {
    id: 'dixon-cuesta',
    name: 'Dixon Cuesta',
    position: 'CFO',
    learned:
      'A construir un presupuesto y un modelo financiero de un proyecto de automatización: costos de equipos, horas de ingeniería, imprevistos, VPN, TIR y sensibilidades. Desarrollando el SCADA y el MES en Node-RED entendí cómo se calcula el OEE y cómo los datos de la máquina se convierten en información para decidir.',
    hardest:
      'Que el modelo financiero respondiera a cada cambio del alcance y del cronograma, y conectar el SCADA con el PLC y el robot por MQTT para que la información llegara completa y a tiempo.',
    ai:
      'Para revisar fórmulas del modelo financiero y para crear los flujos de Node-RED. Tuve que validar cada cifra y probar cada flujo, porque algunas sugerencias no se ajustaban a nuestros datos.'
  },
  {
    id: 'yesid-ojeda',
    name: 'Yesid Ojeda',
    position: 'COO',
    learned:
      'A levantar un VSM de las líneas y a encontrar los cuellos de botella con datos. También a construir un modelo de eventos discretos en Tecnomatix Plant Simulation para comparar la planta antes y después de la solución.',
    hardest:
      'Que la simulación representara bien la realidad de la planta: tiempos de ciclo, turnos, rechazos y el reparto de las tinas. También explicar por qué los resultados simulados difieren del cálculo del VSM.',
    ai:
      'Para entender funciones de Plant Simulation y organizar los resultados. Hubo que comprobar sus indicaciones dentro del software, porque no siempre correspondían a la versión que usamos.'
  },
  {
    id: 'juan-moreno',
    name: 'Juan Andrés Moreno',
    position: 'CDO',
    learned:
      'A analizar un problema industrial con árboles de problemas y de objetivos, y a entender que la transformación digital no es solo tecnología. También implica cambiar procesos y acompañar a las personas, como lo plantean las medidas organizacionales del proyecto.',
    hardest:
      'Llevar las causas del problema a medidas concretas y medibles, y apoyar la simulación en Tecnomatix con datos coherentes con el resto del proyecto.',
    ai:
      'Para estructurar el análisis del problema y redactar las medidas organizacionales. Tuve que adaptar sus propuestas al caso real de la planta, porque al principio eran muy generales.'
  },
  {
    id: 'carlos-guzman',
    name: 'Carlos Guzmán',
    position: 'CCO',
    learned:
      'A seleccionar un robot con una matriz ponderada según la tarea, la higiene y el ciclo, a diseñar una celda en ABB RobotStudio y a evaluar sus riesgos con la norma ISO 12100. También aprendí a definir la instrumentación de las tinas.',
    hardest:
      'Que la celda cumpliera el ciclo y la seguridad al mismo tiempo, y conectar la estación de RobotStudio con el resto de la línea.',
    ai:
      'Para comparar robots, preparar la matriz de selección y organizar el análisis de riesgos. Verifiqué los datos técnicos en los catálogos de los fabricantes, porque algunos valores que daba no eran correctos.'
  }
];
