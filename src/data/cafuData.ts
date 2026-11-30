export interface SphereIngredient {
  id: string;
  name: string;
  role: 'keep' | 'subtract';
  shortNote: string;
  detail: string;
}

export interface CafuFlavor {
  id: string;
  name: string;
  tagline: string;
  milkBase: string;
  essence: string;
  intensity: number; // 1-5
  temperature: string;
  tastingNotes: string;
  primaryColor: string;
  secondaryColor: string;
  highlightColor: string;
}

export interface CampaignMoment {
  id: string;
  tabLabel: string;
  segment: string;
  cities: string;
  headline: string;
  copy: string;
  routineScene: string;
  interruptionScene: string;
  transformationScene: string;
  reactionScene: string;
  commercialLine: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  prepTime: string;
  servingStyle: string;
  description: string;
  steps: string[];
}

export const SUBTRACTION_COMPONENTS: SphereIngredient[] = [
  {
    id: 'coffee',
    name: 'Café colombiano',
    role: 'keep',
    shortNote: 'Extracción en frío',
    detail: 'Granos seleccionados de origen colombiano, concentrados para liberar aroma limpio incluso a baja temperatura.',
  },
  {
    id: 'milk',
    name: 'Leche vegetal',
    role: 'keep',
    shortNote: 'Almendras o avena',
    detail: 'Base cremosa vegetal que envuelve el espresso y aporta textura sedosa sin opacar el carácter del café.',
  },
  {
    id: 'essences',
    name: 'Esencias naturales',
    role: 'keep',
    shortNote: 'Vainilla o cacao',
    detail: 'Aromas sutiles que equilibran el amargor natural y personalizan cada bocado frío.',
  },
  {
    id: 'cinnamon',
    name: 'Canela',
    role: 'keep',
    shortNote: 'Toque especiado',
    detail: 'Calidez aromática en contraste directo con el frío de la esfera.',
  },
  {
    id: 'ice',
    name: 'Hielo',
    role: 'keep',
    shortNote: 'Núcleo cristalino',
    detail: 'Mantiene la estructura helada desde adentro para disfrutar sin diluir la bebida.',
  },
  {
    id: 'cup',
    name: 'Vaso',
    role: 'subtract',
    shortNote: 'Elemento a sustraer',
    detail: 'Al eliminar el vaso, el café helado deja de depender de un recipiente y se vuelve portátil, compartible y memorable.',
  },
];

export const CAFU_FLAVORS: CafuFlavor[] = [
  {
    id: 'vainilla',
    name: 'Cafú de Vainilla',
    tagline: 'Suave, cremoso y equilibrado',
    milkBase: 'Leche de almendras tostadas',
    essence: 'Vainilla natural y canela',
    intensity: 3,
    temperature: '-4 °C',
    tastingNotes: 'Entrada dulce sutil, centro cremoso de almendras y final limpio de café colombiano.',
    primaryColor: '#5C3A24',
    secondaryColor: '#C58B55',
    highlightColor: '#F3DFC8',
  },
  {
    id: 'intenso',
    name: 'Cafú Intenso',
    tagline: 'Carácter puro de espresso frío',
    milkBase: 'Micro-emulsión vegetal ligera',
    essence: 'Tueste medio-oscuro y cacao',
    intensity: 5,
    temperature: '-5 °C',
    tastingNotes: 'Aroma profundo de grano tostado, hielo cristalino interior y amargor elegante sin azúcar añadida.',
    primaryColor: '#2B180E',
    secondaryColor: '#7A4C2E',
    highlightColor: '#DEC6AE',
  },
  {
    id: 'canela',
    name: 'Cafú Canela & Avena',
    tagline: 'Cálido en aroma, helado al centro',
    milkBase: 'Leche cremosa de avena',
    essence: 'Canela en rama y vainilla',
    intensity: 2,
    temperature: '-4 °C',
    tastingNotes: 'Textura aterciopelada con estela especiada de canela ideal para la pausa de la tarde.',
    primaryColor: '#73482B',
    secondaryColor: '#D09964',
    highlightColor: '#F7E7D5',
  },
  {
    id: 'origen',
    name: 'Cafú Cacao Origen',
    tagline: 'Indulgencia fría para compartir',
    milkBase: 'Leche de almendras y cacao',
    essence: 'Nibs de cacao colombiano',
    intensity: 4,
    temperature: '-4 °C',
    tastingNotes: 'Fusión entre postre frío y café de especialidad, pensado para cerrar reuniones o regalar.',
    primaryColor: '#3E2214',
    secondaryColor: '#985E37',
    highlightColor: '#EAD0B8',
  },
];

export const CAMPAIGN_MOMENTS: CampaignMoment[] = [
  {
    id: 'break',
    tabLabel: 'Tu break',
    segment: 'Jóvenes urbanos · Estudio y trabajo',
    cities: 'Bogotá · Medellín · Cali · Barranquilla',
    headline: 'Dale la vuelta al break.',
    copy: 'El break de siempre puede saber diferente. Dale la vuelta al momento.',
    routineScene: 'Jornada larga frente a la pantalla; la pausa se vuelve automática y predecible.',
    interruptionScene: 'Abres una caja Cafú sobre el escritorio. Nadie espera ver café en forma de esfera.',
    transformationScene: 'Sin preparar bebida ni buscar vasos: un bocado frío despierta la conversación.',
    reactionScene: 'Sorpresa inmediata entre amigos y colegas. No parece café. Es Cafú.',
    commercialLine: 'Hay pausas que pasan igual... hasta que decides darle la vuelta.',
  },
  {
    id: 'cafe',
    tabLabel: 'Tu café',
    segment: 'Profesionales amantes del café',
    cities: 'Pausa de oficina · Ritual diario',
    headline: 'Dale la vuelta al café.',
    copy: 'Si amas el café, también puedes disfrutarlo de otra manera. Cafú. Vive el café diferente.',
    routineScene: 'El mismo ritual de siempre: hervir, servir en taza y esperar mientras revisas pendientes.',
    interruptionScene: 'Sustraes el vaso de la ecuación y el café colombiano aparece encapsulado con hielo y almendras.',
    transformationScene: 'La esfera se funde lentamente liberando café helado, canela y crema vegetal.',
    reactionScene: 'Practicidad real en medio del día con todo el carácter sensorial del café.',
    commercialLine: 'El café de siempre, de una manera que no esperabas.',
  },
  {
    id: 'familia',
    tabLabel: 'Momento juntos',
    segment: 'Padres 30–40 · Tiempo en familia',
    cities: 'Tardes en casa · Fines de semana',
    headline: 'Dale la vuelta al momento juntos.',
    copy: 'Hay momentos que duran poco. Hazlos diferentes. Cafú. Vive el café diferente.',
    routineScene: 'Una tarde común en casa preparando algo rápido mientras cada quien sigue en lo suyo.',
    interruptionScene: 'Abren el congelador juntos y descubren las esferas Cafú listas para servir o probar.',
    transformationScene: 'Observan cómo la esfera gira en el vaso o se transforma en un postre helado compartido.',
    reactionScene: 'Curiosidad, risas y un recuerdo distinto alrededor de la mesa.',
    commercialLine: 'A veces no necesitas cambiar el plan, solo darle la vuelta.',
  },
  {
    id: 'tarde',
    tabLabel: 'Tu tarde',
    segment: 'Parejas y encuentros sociales',
    cities: 'Reuniones · Citas · Sobremesa',
    headline: 'Dale la vuelta a la tarde.',
    copy: 'Convierte la sobremesa o una visita espontánea en una experiencia gastronómica inesperada.',
    routineScene: 'Una charla de media tarde donde la bebida pasa a segundo plano.',
    interruptionScene: 'Llega Cafú al centro de la mesa: textura helada, aroma de canela y diseño limpio.',
    transformationScene: 'Funciona como snack frío, acompañamiento o postre gourmet sin preparación previa.',
    reactionScene: 'La conversación cambia de ritmo. Todos preguntan: ¿esto es café?',
    commercialLine: 'Pequeños encuentros que se sienten distintos desde el primer instante.',
  },
  {
    id: 'regalo',
    tabLabel: 'Tu regalo',
    segment: 'Abuelos, tíos, parejas · Detalles especiales',
    cities: 'Celebraciones · Visitas · Ocasiones',
    headline: 'Dale la vuelta al regalo.',
    copy: 'Hay regalos que se abren. Y otros que se disfrutan. Dale la vuelta al regalo.',
    routineScene: 'Los mismos detalles de siempre que se guardan rápido y se olvidan al día siguiente.',
    interruptionScene: 'Entregas una caja Cafú fría y minimalista. Al abrirla aparecen las esferas.',
    transformationScene: 'El regalo se convierte de inmediato en una degustación compartida.',
    reactionScene: 'Asombro genuino al descubrir una forma nueva de vivir el café colombiano.',
    commercialLine: 'Un detalle pensado para disfrutarse en el momento exacto en que se abre.',
  },
];

export const PACKAGING_RECIPES: RecipeItem[] = [
  {
    id: 'directo',
    title: 'Bocado helado directo',
    prepTime: '0 min',
    servingStyle: 'Sin vaso · Portátil',
    description: 'La esencia pura de la sustracción: disfrútala recién salida del frío para sentir el contraste entre crema de almendras y núcleo de café.',
    steps: [
      'Retira tu esfera Cafú del congelador y espera 60 segundos para templar la capa exterior.',
      'Disfrútala directamente sin vaso ni cuchara.',
      'Deja que la canela y el espresso colombiano se fundan en boca.',
    ],
  },
  {
    id: 'infusion',
    title: 'Esfera sobre leche fría',
    prepTime: '1 min',
    servingStyle: 'Transformación visual',
    description: 'Ideal para ver en acción la transformación de Cafú: la esfera gira y tiñe lentamente un vaso de leche vegetal bien fría.',
    steps: [
      'Sirve 120 ml de leche de almendras o avena muy fría.',
      'Deja caer una esfera Cafú Intenso o Vainilla en el centro.',
      'Gira suavemente para liberar el corazón helado de café.',
    ],
  },
  {
    id: 'afogato',
    title: 'Sobremesa Cafú & Cacao',
    prepTime: '2 min',
    servingStyle: 'Postre gourmet',
    description: 'Pensada para reuniones, sobremesas y regalos: textura cremosa con un toque tostado final.',
    steps: [
      'Coloca dos esferas Cafú Cacao Origen en copa fría.',
      'Espolvorea una pizca de canela o ralladura de cacao amargo.',
      'Comparte al centro de la mesa al cerrar la tarde.',
    ],
  },
];
