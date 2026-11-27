export type BodySegmentKey = 'cuello' | 'tronco' | 'brazos' | 'munecas' | 'piernas';

export type ShiftType = 'Matutino' | 'Vespertino' | 'Nocturno';

export type EvaluationMethod = 'RULA' | 'REBA';

export type DiscomfortZoneKey = 'cuello' | 'hombros' | 'espalda_baja' | 'munecas' | 'rodillas';

export type DiscomfortIntensity = 'Leve' | 'Moderada' | 'Severa';

export type RiskLevel = 'Bajo' | 'Medio' | 'Alto' | 'Muy alto';

export type PostureSvgKey =
  | 'cuello_recto'
  | 'cuello_inclinado_adelante'
  | 'cuello_girado'
  | 'cuello_inclinado_lateral'
  | 'tronco_recto'
  | 'tronco_inclinado_adelante'
  | 'tronco_inclinado_atras'
  | 'tronco_girado'
  | 'tronco_inclinado_lateral'
  | 'brazos_abajo'
  | 'brazos_elevados'
  | 'brazos_extendidos_adelante'
  | 'brazos_separados'
  | 'brazos_sobre_hombros'
  | 'muneca_recta'
  | 'muneca_flexionada'
  | 'muneca_extendida'
  | 'muneca_desviada_lateral'
  | 'piernas_de_pie'
  | 'piernas_sentada'
  | 'piernas_cuclillas'
  | 'piernas_arrodillada'
  | 'piernas_una_pierna';

export interface PostureReference {
  id: PostureSvgKey;
  segment: BodySegmentKey;
  name: string;
  angleRange: string;
  description: string;
  biomechanicalNote: string;
  rulaPoints: number;
  rebaPoints: number;
  svgKey: PostureSvgKey;
}

export interface SegmentMeta {
  key: BodySegmentKey;
  label: string;
  zoneTitle: string;
  zoneCode: string;
}

export interface SegmentEvaluationValue {
  postureId: PostureSvgKey | '';
  points: number;
}

export interface RiskFactorsValue {
  movimientosRepetitivos: boolean;
  posturaEstaticaProlongada: boolean;
  levantamientoCarga: boolean;
  vibracion: boolean;
  iluminacionDeficiente: boolean;
}

export interface DiscomfortsValue {
  cuello: boolean;
  hombros: boolean;
  espalda_baja: boolean;
  munecas: boolean;
  rodillas: boolean;
}

export interface ErgonomicEvaluation {
  id: string;
  savedAt: string;
  workstation: string;
  evaluator: string;
  date: string;
  shift: ShiftType;
  method: EvaluationMethod;
  segments: Record<BodySegmentKey, SegmentEvaluationValue>;
  totalScore: number;
  riskFactors: RiskFactorsValue;
  loadWeightKg: number | null;
  frequencyPerHour: number | null;
  discomforts: DiscomfortsValue;
  discomfortIntensity: DiscomfortIntensity;
  riskLevel: RiskLevel;
  observations: string;
  evaluatorSignature: string;
  signatureDrawingDataUrl: string | null;
}

export const BODY_SEGMENTS: SegmentMeta[] = [
  { key: 'cuello', label: 'Cuello', zoneTitle: 'Posturas de Cuello', zoneCode: 'A' },
  { key: 'tronco', label: 'Tronco', zoneTitle: 'Posturas de Tronco', zoneCode: 'B' },
  { key: 'brazos', label: 'Brazos', zoneTitle: 'Posturas de Brazos', zoneCode: 'C' },
  { key: 'munecas', label: 'Muñecas', zoneTitle: 'Posturas de Muñecas', zoneCode: 'D' },
  { key: 'piernas', label: 'Piernas', zoneTitle: 'Posturas de Piernas', zoneCode: 'E' },
];

export const DISCOMFORT_OPTIONS: { key: DiscomfortZoneKey; label: string }[] = [
  { key: 'cuello', label: 'Cuello' },
  { key: 'hombros', label: 'Hombros' },
  { key: 'espalda_baja', label: 'Espalda baja' },
  { key: 'munecas', label: 'Muñecas' },
  { key: 'rodillas', label: 'Rodillas' },
];

export const RISK_FACTOR_OPTIONS: { key: keyof RiskFactorsValue; label: string }[] = [
  { key: 'movimientosRepetitivos', label: 'Movimientos repetitivos' },
  { key: 'posturaEstaticaProlongada', label: 'Postura estática prolongada' },
  { key: 'levantamientoCarga', label: 'Levantamiento de carga' },
  { key: 'vibracion', label: 'Vibración' },
  { key: 'iluminacionDeficiente', label: 'Iluminación deficiente' },
];

export const POSTURE_CATALOG: PostureReference[] = [
  // A) POSTURAS DE CUELLO
  {
    id: 'cuello_recto',
    segment: 'cuello',
    name: 'Cuello recto',
    angleRange: '0° – 10°',
    description: 'Cabeza alineada sobre la línea vertical de la columna cervical, mirada al frente.',
    biomechanicalNote: 'Carga mínima sobre discos cervicales C4–C7 y musculatura trapecio superior.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'cuello_recto',
  },
  {
    id: 'cuello_inclinado_adelante',
    segment: 'cuello',
    name: 'Cuello inclinado hacia adelante',
    angleRange: '> 20° flexión',
    description: 'Flexión cervical anterior sostenida para observar piezas o pantallas ubicadas por debajo de la línea visual.',
    biomechanicalNote: 'Incrementa exponencialmente el momento flexor cervical y la fatiga en extensores del cuello.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'cuello_inclinado_adelante',
  },
  {
    id: 'cuello_girado',
    segment: 'cuello',
    name: 'Cuello girado',
    angleRange: 'Rotación > 15°',
    description: 'Giro axial de la cabeza hacia izquierda o derecha respecto al plano frontal del tronco.',
    biomechanicalNote: 'Genera cizallamiento asimétrico en articulaciones facetarias cervicales y contractura del esternocleidomastoideo.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'cuello_girado',
  },
  {
    id: 'cuello_inclinado_lateral',
    segment: 'cuello',
    name: 'Cuello inclinado lateralmente',
    angleRange: 'Inclinación > 10°',
    description: 'Desviación lateral de la cabeza acercando la oreja hacia uno de los hombros.',
    biomechanicalNote: 'Compresión unilateral de raíces nerviosas cervicales y sobrecarga en elevador de la escápula.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'cuello_inclinado_lateral',
  },

  // B) POSTURAS DE TRONCO
  {
    id: 'tronco_recto',
    segment: 'tronco',
    name: 'Tronco recto',
    angleRange: '0° neutro',
    description: 'Columna lumbar y torácica en posición erguida neutral con curvaturas fisiológicas conservadas.',
    biomechanicalNote: 'Distribución axial equilibrada sobre los discos intervertebrales lumbares L4–L5 y L5–S1.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'tronco_recto',
  },
  {
    id: 'tronco_inclinado_adelante',
    segment: 'tronco',
    name: 'Tronco inclinado hacia adelante',
    angleRange: '20° – 60° flexión',
    description: 'Flexión anterior del torso respecto a la vertical para alcanzar planos de trabajo bajos o profundos.',
    biomechanicalNote: 'Eleva significativamente la presión intradiscal lumbar y demanda contracción continua de erectores espinales.',
    rulaPoints: 3,
    rebaPoints: 3,
    svgKey: 'tronco_inclinado_adelante',
  },
  {
    id: 'tronco_inclinado_atras',
    segment: 'tronco',
    name: 'Tronco inclinado hacia atrás',
    angleRange: 'Extensión > 10°',
    description: 'Hiperextensión del torso hacia posterior, habitual al manipular elementos elevados o sin respaldo adecuado.',
    biomechanicalNote: 'Aumenta la compresión sobre las facetas articulares lumbares y ligamento longitudinal anterior.',
    rulaPoints: 2,
    rebaPoints: 2,
    svgKey: 'tronco_inclinado_atras',
  },
  {
    id: 'tronco_girado',
    segment: 'tronco',
    name: 'Tronco girado',
    angleRange: 'Torsión axial > 15°',
    description: 'Rotación de la cintura escapular respecto a la pelvis sin acompañar con el movimiento de los pies.',
    biomechanicalNote: 'Combina tensión anular y cizallamiento discal; factor crítico en lesiones lumbares durante manejo de cargas.',
    rulaPoints: 3,
    rebaPoints: 3,
    svgKey: 'tronco_girado',
  },
  {
    id: 'tronco_inclinado_lateral',
    segment: 'tronco',
    name: 'Tronco inclinado lateralmente',
    angleRange: 'Flexión lateral > 10°',
    description: 'Desviación lateral de la columna hacia un costado para alcanzar herramientas o evadir obstáculos.',
    biomechanicalNote: 'Carga asimétrica en discos intervertebrales y fatiga en cuadrado lumbar del lado contralateral.',
    rulaPoints: 3,
    rebaPoints: 3,
    svgKey: 'tronco_inclinado_lateral',
  },

  // C) POSTURAS DE BRAZOS
  {
    id: 'brazos_abajo',
    segment: 'brazos',
    name: 'Brazos hacia abajo',
    angleRange: '0° – 20°',
    description: 'Brazos relajados cerca del costado del cuerpo con codos próximos al tronco.',
    biomechanicalNote: 'Torque mínimo en articulación glenohumeral y baja demanda del manguito rotador.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'brazos_abajo',
  },
  {
    id: 'brazos_elevados',
    segment: 'brazos',
    name: 'Brazos elevados',
    angleRange: '20° – 45°',
    description: 'Elevación moderada del brazo hacia adelante o ligeramente lateral en tareas de ensamblaje medio.',
    biomechanicalNote: 'Requiere activación sostenida del deltoides anterior y supraespinoso para estabilizar el húmero.',
    rulaPoints: 2,
    rebaPoints: 2,
    svgKey: 'brazos_elevados',
  },
  {
    id: 'brazos_extendidos_adelante',
    segment: 'brazos',
    name: 'Brazos extendidos hacia adelante',
    angleRange: '45° – 90°',
    description: 'Alcance frontal extendido con el codo alejado del centro de gravedad del trabajador.',
    biomechanicalNote: 'El brazo de palanca duplica el momento articular en el hombro y acelera la fatiga muscular local.',
    rulaPoints: 3,
    rebaPoints: 3,
    svgKey: 'brazos_extendidos_adelante',
  },
  {
    id: 'brazos_separados',
    segment: 'brazos',
    name: 'Brazos separados del cuerpo',
    angleRange: 'Abducción > 30°',
    description: 'Separación lateral de los brazos respecto al torso (codos abiertos hacia afuera).',
    biomechanicalNote: 'Reduce el espacio subacromial y aumenta el riesgo de tendinopatía del manguito rotador.',
    rulaPoints: 3,
    rebaPoints: 3,
    svgKey: 'brazos_separados',
  },
  {
    id: 'brazos_sobre_hombros',
    segment: 'brazos',
    name: 'Brazos trabajando por encima de los hombros',
    angleRange: '> 90° elevación',
    description: 'Manos y antebrazos operando por encima de la altura acromial del hombro.',
    biomechanicalNote: 'Isquemia relativa por compresión vascular y sobrecarga severa en deltoides y trapecio superior.',
    rulaPoints: 4,
    rebaPoints: 4,
    svgKey: 'brazos_sobre_hombros',
  },

  // D) POSTURAS DE MUÑECAS
  {
    id: 'muneca_recta',
    segment: 'munecas',
    name: 'Muñeca recta',
    angleRange: '0° – 15° neutra',
    description: 'Alineación continua entre eje longitudinal del antebrazo y tercer metacarpiano.',
    biomechanicalNote: 'Presión intracarpiana mínima y trayectoria óptima de tendones flexores dentro del túnel carpiano.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'muneca_recta',
  },
  {
    id: 'muneca_flexionada',
    segment: 'munecas',
    name: 'Muñeca flexionada',
    angleRange: '> 15° flexión palmar',
    description: 'Inclinación de la palma hacia la cara anterior del antebrazo durante agarres o uso de herramientas.',
    biomechanicalNote: 'Comprime el nervio mediano dentro del túnel del carpo y reduce la fuerza máxima de prensión.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'muneca_flexionada',
  },
  {
    id: 'muneca_extendida',
    segment: 'munecas',
    name: 'Muñeca extendida',
    angleRange: '> 15° extensión dorsal',
    description: 'Elevación dorsal de la mano hacia arriba respecto a la línea del antebrazo.',
    biomechanicalNote: 'Aumenta fricción sobre vainas tendinosas extensoras y eleva presión en canal carpiano.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'muneca_extendida',
  },
  {
    id: 'muneca_desviada_lateral',
    segment: 'munecas',
    name: 'Muñeca desviada lateralmente',
    angleRange: 'Desviación radial / cubital',
    description: 'Giro lateral de la mano hacia el pulgar (radial) o hacia el meñique (cubital) en el plano de la palma.',
    biomechanicalNote: 'Factor de riesgo directo para tenosinovitis de De Quervain y sobrecarga en complejo fibrocartilaginoso.',
    rulaPoints: 3,
    rebaPoints: 2,
    svgKey: 'muneca_desviada_lateral',
  },

  // E) POSTURAS DE PIERNAS
  {
    id: 'piernas_de_pie',
    segment: 'piernas',
    name: 'Persona de pie',
    angleRange: 'Soporte bilateral 0°',
    description: 'Bipedestación equilibrada con peso corporal distribuido uniformemente en ambos pies.',
    biomechanicalNote: 'Base de sustentación estable con menor demanda muscular postural si existe posibilidad de cambio de apoyo.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'piernas_de_pie',
  },
  {
    id: 'piernas_sentada',
    segment: 'piernas',
    name: 'Persona sentada',
    angleRange: 'Rodillas ~90° apoyadas',
    description: 'Trabajador sentado con pies firmemente apoyados en el piso o reposapiés y muslos horizontales.',
    biomechanicalNote: 'Descarga el peso corporal de extremidades inferiores, ideal para tareas de precisión con alcance frontal corto.',
    rulaPoints: 1,
    rebaPoints: 1,
    svgKey: 'piernas_sentada',
  },
  {
    id: 'piernas_cuclillas',
    segment: 'piernas',
    name: 'Persona en cuclillas',
    angleRange: 'Flexión rodilla > 60°',
    description: 'Flexión profunda de caderas y rodillas para trabajar a ras de suelo sin asiento.',
    biomechanicalNote: 'Alta compresión femoropatelar y meniscal, además de compromiso circulatorio en miembros inferiores.',
    rulaPoints: 2,
    rebaPoints: 3,
    svgKey: 'piernas_cuclillas',
  },
  {
    id: 'piernas_arrodillada',
    segment: 'piernas',
    name: 'Persona arrodillada',
    angleRange: 'Apoyo directo en rodillas',
    description: 'Contacto directo de una o ambas rodillas contra la superficie de trabajo o suelo.',
    biomechanicalNote: 'Presión localizada sobre bolsa prerrotuliana y tendón rotuliano; requiere protección y pausas frecuentes.',
    rulaPoints: 2,
    rebaPoints: 4,
    svgKey: 'piernas_arrodillada',
  },
  {
    id: 'piernas_una_pierna',
    segment: 'piernas',
    name: 'Persona apoyada sobre una sola pierna',
    angleRange: 'Soporte unilateral',
    description: 'Carga asimétrica del peso corporal sobre una extremidad mientras la otra acciona pedales o permanece suspendida.',
    biomechanicalNote: 'Inestabilidad pélvica y lumbar, fatiga acelerada en musculatura estabilizadora de cadera y tobillo.',
    rulaPoints: 2,
    rebaPoints: 3,
    svgKey: 'piernas_una_pierna',
  },
];
