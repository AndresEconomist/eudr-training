import type { ModuleLesson } from './lessonTypes';

interface SpanishChapterOverlay {
  shortTitleEs: string;
  titleEs: string;
  paragraphsEs: string[];
  keyPointsEs?: string[];
  chart?: {
    titleEs: string;
    bars: Array<{ labelEs: string; noteEs?: string }>;
  };
  table?: {
    captionEs?: string;
    headersEs: string[];
    rowsEs: string[][];
  };
  voice?: {
    roleEs: string;
    quoteEs: string;
    takeawayEs: string;
  };
  explorable?: {
    titleEs: string;
    promptEs: string;
    states: Array<{
      id: string;
      labelEs: string;
      headlineEs: string;
      explanationEs: string;
    }>;
  };
  deepDive?: {
    titleEs: string;
    paragraphsEs: string[];
    table?: {
      headersEs: string[];
      rowsEs: string[][];
    };
  };
  callout?: {
    titleEs: string;
    bodyEs: string;
  };
  quickCheck?: {
    personaEs: string;
    questionEs: string;
    options: Array<{ id: string; labelEs: string }>;
    explanationEs: string;
  };
}

export interface SpanishLessonOverlay {
  subtitleEs: string;
  executiveSummaryEs: string;
  storyBridgeEs: string;
  learningGoalsEs: string[];
  chapters: Record<string, SpanishChapterOverlay>;
  takeawaysEs: string[];
}

export const SPANISH_LESSON_OVERLAY: Record<number, SpanishLessonOverlay> = {
  1: {
    subtitleEs:
      'Guía operativa completa: elegibilidad Anexo I, plazos 2026, prohibición CEMAC 2028, CITES y niveles de riesgo país',
    executiveSummaryEs:
      'Las importaciones de madera de la Unión Europea procedentes de los seis países de la Cuenca del Congo sumaron 772,6 millones USD en 2023. Este módulo explica por qué las PYME madereras no tienen prórroga más allá del {{deadline_eutr}} para la madera ex-EUTR, cómo funcionan los 3 candados acumulativos del artículo 3 y los 8 pilares de legalidad (art. 2(40)), y cómo evitar la «trampa del bajo riesgo».',
    storyBridgeEs:
      'Capítulo 1: Antes de abrir un formulario o mapa GPS, entendamos por qué el mercado europeo aplica hoy el EUDR y qué cambia en la práctica para tu empresa en la Cuenca del Congo.',
    learningGoalsEs: [
      'Comprender la exposición comercial de la Cuenca del Congo (772,6 M USD) y la regla de cero prórroga PYME ({{deadline_eutr}})',
      'Dominar los 3 pilares acumulativos (art. 3) y distinguir deforestación, degradación forestal y legalidad',
      'Cubrir los 8 ámbitos legales (art. 2(40)), el alcance Anexo I (vs. Cap. 49 / reciclado) y los permisos CITES',
      'Aplicar la hoja de ruta en 5 pasos y evitar la Trampa del Bajo Riesgo (RCA, Gabón, Congo)'
    ],
    chapters: {
      'm1-ch1': {
        shortTitleEs: 'Urgencia 2026',
        titleEs: 'Por qué las PYME de la Cuenca del Congo no pueden esperar a 2027',
        paragraphsEs: [
          'Para aserraderos y exportadores de Camerún, RCA, República del Congo, Gabón, RDC y Guinea Ecuatorial, el EUDR ya es un filtro comercial inmediato. En 2023, la UE importó madera de la región por 772,6 millones USD. Aunque Camerún (306,7 M USD) y Gabón (268,0 M USD) concentran tres cuartas partes del valor, la vulnerabilidad alcanza su máximo en RCA: 19,8 M USD, pero el 63,55 % de todas sus exportaciones a la UE.',
          'Cuidado con el rumor de prórroga a mediados de 2027: si exporta trozas, madera aserrada, chapas, contrachapado o muebles 9403 ya cubiertos por el antiguo EUTR, NO hay prórroga adicional para micro/pequeñas empresas — rige el {{deadline_eutr}}. Al mismo tiempo, la Decisión CEMAC 06/24 prohíbe exportar trozas en bruto desde el {{cemac_ban}}, impulsando el aserrado local.'
        ],
        chart: {
          titleEs: 'Importaciones UE de madera por país de la Cuenca del Congo (2023, millones USD)',
          bars: [
            { labelEs: 'Camerún (Riesgo Estándar)', noteEs: '39,7 % del total regional' },
            { labelEs: 'Gabón (Bajo Riesgo)', noteEs: 'Prohibición de trozas activa' },
            { labelEs: 'Rep. del Congo (Bajo Riesgo)', noteEs: '3,3 M ha PAFC' },
            { labelEs: 'RDC (Riesgo Estándar)' },
            { labelEs: 'RCA (Bajo Riesgo)', noteEs: '¡63,55 % de las exportaciones RCA a la UE!' },
            { labelEs: 'Guinea Ecuatorial (Riesgo Estándar)' }
          ]
        },
        voice: {
          roleEs: 'Representante de productores de madera tropical',
          quoteEs:
            'La madera hoy ya no es una materia prima neutra como hace décadas; es un producto regulado. Un lote sin documentación y un lote con expediente completo son dos productos totalmente distintos en el mercado.',
          takeawayEs: 'Sin expediente de trazabilidad completo, tu madera pierde acceso y valor en Europa.'
        },
        callout: {
          titleEs: 'Un solo envío, tres filtros obligatorios',
          bodyEs: 'La legalidad nacional por sí sola no basta. Incluso con permisos forestales vigentes, la madera de áreas deforestadas después del {{cutoff}} queda prohibida en la UE.'
        }
      },
      'm1-ch2': {
        shortTitleEs: 'Los 3 Candados',
        titleEs: 'Los 3 candados acumulativos (Art. 3) y deforestación vs. degradación',
        paragraphsEs: [
          'Imagina la entrada al mercado europeo como una puerta con tres cerraduras que deben abrirse JUNTAS: (1) Libre de deforestación Y degradación forestal desde el {{cutoff}} (art. 3(a)); (2) Producida legalmente en el país de aprovechamiento (art. 3(b)); y (3) Cubierta por una Declaración de Diligencia Debida electrónica en TRACES-NT (art. 3(c)).',
          'La madera afronta una prueba más estricta que el cacao o la soja: además de cero deforestación (conversión agrícola), debe superar la prueba de degradación forestal (sin conversión de bosque primario o regenerado naturalmente en plantación u otra tierra boscosa). La tala selectiva sostenible bajo plan de manejo aprobado sigue siendo plenamente conforme.'
        ],
        explorable: {
          titleEs: 'Simulador interactivo: Prueba los 3 candados del Artículo 3',
          promptEs: 'Selecciona un escenario de campo para ver si la puerta del mercado UE se abre o se bloquea:',
          states: [
            {
              id: 'legal_clearing',
              labelEs: 'Permiso nacional legal de desmonte agrícola (2022)',
              headlineEs: 'BLOQUEADO — Falla el Candado 1 (Deforestación post-2020)',
              explanationEs:
                'Incluso siendo 100 % legal según la ley nacional, la madera procedente de bosque convertido a agricultura después del {{cutoff}} queda prohibida en la UE. Nunca confunda legalidad con libre de deforestación.'
            },
            {
              id: 'monoculture',
              labelEs: 'Bosque natural convertido en plantación de monocultivo (2023)',
              headlineEs: 'BLOQUEADO — Falla el Candado 1 (Degradación Art. 2(7))',
              explanationEs:
                'Convertir bosque primario o regenerado naturalmente en plantación forestal después del {{cutoff}} constituye degradación forestal prohibida.'
            },
            {
              id: 'selective_logging',
              labelEs: 'Tala selectiva (AAC) + plan de regeneración + 8 pilares',
              headlineEs: 'AUTORIZADO — Pasan los 3 candados (con GeoJSON + DDS)',
              explanationEs:
                'La tala selectiva bajo plan de manejo y regeneración aprobado no genera deforestación ni degradación. Con pruebas legales y GeoJSON de parcela, accede a la UE.'
            }
          ]
        },
        table: {
          headersEs: ['Término (Artículo)', 'Umbral exacto EUDR', 'Realidad en la Cuenca del Congo'],
          rowsEs: [
            ['Bosque (Art. 2(4))', '> 0,5 ha, árboles > 5 m, cobertura > 10 % (excl. agrícola/urbano)', 'Cubre concesiones (UFA/CFAD), bosques comunitarios y plantaciones forestales.'],
            ['Deforestación (Art. 2(3))', 'Conversión de bosque a uso agrícola después del {{cutoff}}', 'Sin excepción aunque exista permiso nacional de desmonte.'],
            ['Degradación (Art. 2(7))', 'Bosque primario/natural → plantación u otra tierra boscosa', 'La tala selectiva sostenible cumple; la conversión a monocultivo está prohibida.'],
            ['Perturbación natural (FAQ 4.7)', 'Incendio, clima o plaga ajenos al aprovechamiento', 'Sigue conforme si la propia tala no induce degradación.']
          ]
        }
      },
      'm1-ch3': {
        shortTitleEs: 'Alcance y CITES',
        titleEs: 'Los 8 ámbitos legales (Art. 2(40)), Anexo I y control CITES',
        paragraphsEs: [
          'El EUDR amplía la legalidad mucho más allá de los permisos forestales: el artículo 2(40) exige pruebas verificables en 8 ámbitos legales del país de cosecha (uso de tierra, medio ambiente, reglas forestales/regeneración, derechos de terceros, trabajo, derechos humanos, CLPI/FPIC y fiscalidad/aduanas).',
          'En paralelo, ejecuta dos filtros inmediatos: (1) código SA (capítulo 44 incl. carbón 4402, madera perfilada 4409, tableros 4410–4411, marcos 4414, carpintería 4418, construcciones prefabricadas de madera 9406 10, pasta/papel 47–48, asientos de madera ex 9401 y muebles 9403 están DENTRO; libros impresos Cap. 49, envases usados solo para transportar otra mercancía ex 4415 y madera 100 % reciclada están EXCLUIDOS), y (2) nombre comercial y científico en latín validado en EPPO (art. 9(1)(a) y FAQ 7.29) para detectar especies CITES Apéndice II (#15: tope 10 kg/envío; #17: exclusión de muebles acabados; el ébano africano Diospyros crassiflora no es CITES).'
        ],
        table: {
          headersEs: ['Categoría', 'Códigos SA / Especies exactas', 'Consecuencia operativa'],
          rowsEs: [
            ['Madera incluida (Anexo I)', 'SA 44 (4402–4418 incl. 4409, 4410–4411, 4414, 4418), SA 47–48, ex NC 9401, SA 9403, 9406 10', 'Separar Cap. 44 de Cap. 47–48. Construcciones 9406 10, carbón 4402 y asientos ex 9401 incluidos.'],
            ['Exclusiones (2025/2650)', 'SA 49 (libros impresos), envases ex 4415 usados solo para otra mercancía, 100 % reciclado (Consid. 40)', 'Fuera del EUDR. Si hay mezcla virgen + reciclado, la fracción virgen exige DDS.'],
            ['CITES Apéndice II', 'Afzelia (Doussié), Pterocarpus (Padouk), Khaya (Caoba), Pericopsis elata (Assamela), Guibourtia spp.', 'Permiso Export + Permiso Import UE + DENP (NDF) obligatorios (#15: 10 kg/envío; #17: muebles acabados excluidos).'],
            ['No CITES / Vigilancia', 'Entandrophragma spp. (Sapelli, Sipo, Tiama, Kosipo), Okoumé, Ébano (Diospyros crassiflora)', 'Ébano no es CITES (aplica EUDR); vigilancia ATIBT/CoP21 sobre Entandrophragma.']
          ]
        },
        voice: {
          roleEs: 'Alto funcionario forestal, Ministerio de país productor',
          quoteEs:
            'En nuestra región los operadores son concesionarios, pero la tierra pertenece siempre al Estado. ¿Y qué pasa con nuestros pequeños productores sin sistemas de gestión como los grandes exportadores — no corren el riesgo de quedar excluidos?',
          takeawayEs: 'Dominar los 8 pilares y los puentes documentales nacionales protege a las PYME frente a la exclusión de la UE.'
        }
      },
      'm1-ch4': {
        shortTitleEs: 'Riesgo y Quiz',
        titleEs: 'Niveles de riesgo país, la «Trampa del Bajo Riesgo» y hoja de ruta en 5 pasos',
        paragraphsEs: [
          'Según el Reglamento de Ejecución (UE) 2025/1093 y SWD(2025) 129 final, tres países de la Cuenca del Congo son de Bajo Riesgo (RCA, Gabón, Rep. del Congo — 1 % de operadores/año), tres de Riesgo Estándar (Camerún, RDC, Guinea Ecuatorial — 3 %/año) y el nivel Alto Riesgo exige 9 % de operadores Y 9 % de cantidad anual (Art. 16). Cuidado con la «Trampa del Bajo Riesgo»: el artículo 13 solo exime de los trámites Art. 10–11 cuando no hay alertas — NUNCA exime del GeoJSON de parcela, los 8 pilares legales ni los controles de tránsito (ej. RCA → Camerún → Duala).',
          'Incluso concesiones bien equipadas fracasan por enviar archivos sin ordenar: como señaló una federación europea, enviar 500 MB con 100 documentos desordenados paraliza al importador.'
        ],
        deepDive: {
          titleEs: 'Hoja de ruta inmediata en 5 pasos y Dos casos prácticos (Camerún y RCA)',
          paragraphsEs: [
            'Caso A — Aserradero camerunés (Sapelli SA 4407 FOB Duala): Camerún = Riesgo Estándar. El importador belga presenta la DDD (DDS); el aserradero camerunés NO abre cuenta TRACES-NT, pero entrega registros SIGIF 2 + GeoJSON de 6 decimales + 8 pilares.',
            'Caso B — Exportador de RCA (Padouk vía Duala): Aunque RCA es Bajo Riesgo, el Padouk activa CITES Apéndice II (Export + Import UE + NDF) y el tránsito por Camerún exige precintos de corredor CEMAC bajo el Art. 13(1).'
          ],
          table: {
            headersEs: ['Paso', 'Acción concreta hoy'],
            rowsEs: [
              ['1. Rol', 'Confirmar FOB/CIF (proveedor de paquete de datos) vs. DDP (EORI UE + TRACES-NT).'],
              ['2. GPS', 'Capturar WGS84 con 6 decimales (<= 4 ha punto, > 4 ha polígono cerrado).'],
              ['3. Legalidad', 'Indexar los 8 pilares Art. 2(40) + permisos CITES cuando corresponda.'],
              ['4. Patio de trozas', 'Separar físicamente madera UE vs. mercado local (cero balance de masas).'],
              ['5. Paquete de datos', 'Comprimir PDF (< 2 MB) y GeoJSON (< 25 MB) antes del embarque.']
            ]
          }
        },
        quickCheck: {
          personaEs: 'Mensaje de tu transitario en Duala',
          questionEs:
            '«¡Buenas noticias! La RCA está clasificada como Bajo Riesgo por la UE. Podemos embarcar tu contenedor de Padouk sin polígonos GPS ni permiso de importación CITES UE, ¿verdad?»',
          options: [
            { id: 'A', labelEs: 'Sí: el Bajo Riesgo exime del GPS y agiliza la aduana.' },
            {
              id: 'B',
              labelEs:
                '¡No! El Bajo Riesgo NUNCA exime del GeoJSON, ni de los 8 pilares legales, ni de permisos CITES Apéndice II ni de precintos de tránsito en Camerún.'
            }
          ],
          explanationEs:
            'Acaba de evitar una retención segura en Amberes. El estatus de Bajo Riesgo (Art. 13) solo aligera los trámites de los Arts. 10–11 si no hay señales de alerta.'
        }
      }
    },
    takeawaysEs: [
      '772,6 M USD en exportaciones de madera de la Cuenca del Congo afrontan la fecha vinculante {{deadline_eutr}} (sin prórroga PYME 2027 para madera EUTR).',
      'Tres candados acumulativos: cero deforestación/degradación post-{{cutoff}}, 8 pilares legales (Art. 2(40)) y DDS previa a aduana.',
      'Abre ahora el taller práctico para inicializar tu perfil compartido de envío en 60 segundos.'
    ]
  },

  2: {
    subtitleEs:
      'Desmontar hábitos heredados del EUTR: expansión ×6,5, existencias transitorias (99EU9999999999) y 5 trampas en frontera',
    executiveSummaryEs:
      'Aproximadamente la mitad del trabajo del EUTR (2013–2023) sigue siendo útil, pero el EUDR multiplica por más de 6,5 el volumen de madera regulado (de 132 M a >860 M m³ RWE/año; Köthke et al., 2023) y sustituye los expedientes en papel a posteriori por DDS electrónicas preaduana vinculadas al Código Aduanero de la Unión (CAU).',
    storyBridgeEs:
      'Capítulo 2: Tu perfil de envío está listo. Paradójicamente, los exportadores con experiencia sufren las trampas más duras al asumir que sus viejos hábitos EUTR o FSC bastan. Separemos lo que continúa de lo que cambia.',
    learningGoalsEs: [
      'Separar las 3 bases reutilizables del EUTR de los 7 cambios estructurales del EUDR',
      'Comprender el salto ×6,5 en volumen regulado (132 M → 860 M m³ RWE, 87 % → 93 %)',
      'Aplicar las reglas de existencias transitorias (cosecha pre-29 jun 2023, código {{transitional_ref}}, prohibición de mezcla)',
      'Reconocer la fase inicial de «pedagogía» de las autoridades y los 5 hábitos que fallan en aduana'
    ],
    chapters: {
      'm2-ch1': {
        shortTitleEs: 'Cambio ×6,5',
        titleEs: 'La mitad del trabajo se conserva — la otra mitad crece 6,5 veces',
        paragraphsEs: [
          'Buena noticia para empresas familiarizadas con el antiguo EUTR: cerca de la mitad de tus archivos de legalidad siguen sirviendo (prohibición de madera ilegal, control de país de cosecha, archivo de permisos).',
          'Sin embargo, la escala cambia drásticamente: al sumar el comercio intra-UE, las exportaciones desde la UE y nuevos productos (carbón vegetal 4402, asientos 9401), el EUDR multiplica por más de 6,5 el volumen regulado — ¡de 132 millones a más de 860 millones de m³ RWE al año!'
        ],
        chart: {
          titleEs: 'Comercio anual de madera sujeto a diligencia debida (Millones m³ RWE)',
          bars: [
            { labelEs: 'Antiguo EUTR (Importaciones terceros — 87 %)' },
            { labelEs: 'Nuevo EUDR (Imports + Intra-UE + Exports — 93 %)', noteEs: 'Expansión ×6,5' }
          ]
        },
        voice: {
          roleEs: 'Representante de importadores europeos de madera',
          quoteEs:
            'En un Estado miembro de la UE, la diligencia de un proveedor tropical ocupaba 700 a 750 páginas. En otro Estado miembro, para el mismo proveedor y producto, bastaba un solo papel aduanero. La aplicación desigual desvía los flujos comerciales.',
          takeawayEs: 'El EUDR sustituye ese mosaico por una ventanilla digital única (TRACES-NT) y cuotas de inspección armonizadas.'
        }
      },
      'm2-ch2': {
        shortTitleEs: '7 Cambios clave',
        titleEs: 'Los 7 cambios estructurales y el alcance actualizado (2025/2650)',
        paragraphsEs: [
          'Retirar los libros impresos y periódicos (Capítulo 49) bajo el Reg. 2025/2650 evitó cargar a ~772.000 PYME editoriales. Nota logística práctica: los palés y cajas de madera usados únicamente para transportar otra mercancía están excluidos, salvo que se vendan nuevos como producto autónomo.'
        ],
        table: {
          headersEs: ['Dimensión', 'Antiguo EUTR (995/2010)', 'Nuevo EUDR (2023/1115 + 2025/2650)'],
          rowsEs: [
            ['Prueba central', 'Solo legalidad', 'Doble prueba: cero deforestación/degradación post-2020 + legalidad'],
            ['Trazabilidad', 'Nombre proveedor / concesión', 'GeoJSON por parcela WGS84 con 6 decimales (<= 4 ha punto / > 4 ha polígono)'],
            ['Legalidad', '5 ámbitos forestales/fiscales', '8 pilares Art. 2(40) incluyendo ambiente, trabajo, derechos humanos y CLPI'],
            ['Alcance productos', 'Excluía carbón (4402) y asientos (9401)', 'Cubre SA 44 (incl. 4402), 47–48, ex 9401, 9403, 9406 10; excluye Cap. 49 y reciclado'],
            ['Aduanas UE', 'Expedientes en papel a posteriori', 'N.º referencia DDS en CAU/TARIC (nunca N.º verificación en aduana; sin casilla 44)']
          ]
        }
      },
      'm2-ch3': {
        shortTitleEs: 'Stock transitorio',
        titleEs: 'Existencias transitorias: gestión de trozas cortadas antes del 29 de junio de 2023',
        paragraphsEs: [
          'Dos fechas rigen cada lote antiguo: la fecha de aprovechamiento y la fecha de introducción en el mercado UE. El operador soporta la carga de la prueba (partes de corta, conocimientos de embarque, CMR, aduanas). Al reexportar stock transitorio exento, declara la referencia convencional {{transitional_ref}} (FAQ 9.2).',
          'Trampa de mezcla (FAQ 9.3–9.4): mezclar trozas de 2022 sin geolocalización con trozas nuevas de 2027 sin separación verificable por lote anula la exención transitoria de todo el envío.'
        ],
        explorable: {
          titleEs: 'Explorador de stock transitorio: ¿Qué ley rige tu lote?',
          promptEs: 'Elige fecha de cosecha y fecha de entrada en la UE para un lote de madera aserrada (SA 4407):',
          states: [
            {
              id: 'pre2023_in_2027',
              labelEs: 'Cosechada antes del 29 jun 2023 → Introducida en 2027',
              headlineEs: 'Aplica EUTR (Exenta de DDD hasta {{transitional_end}})',
              explanationEs:
                'Conserva pruebas fechadas (partes de corta / conocimiento de embarque). En reexportación, declara el código convencional {{transitional_ref}}.'
            },
            {
              id: '2024_in_2027',
              labelEs: 'Cosechada en 2024 → Introducida en febrero de 2027',
              headlineEs: 'EUDR COMPLETO OBLIGATORIO (Cero prórroga PYME)',
              explanationEs:
                'Toda madera cortada desde el 29 de junio de 2023 e introducida en la UE desde el {{deadline_eutr}} exige DDD completa, GeoJSON de parcela y 8 pilares legales.'
            },
            {
              id: 'mixed_yard',
              labelEs: 'Mezcla sin segregar: trozas 2022 + trozas 2027',
              headlineEs: 'EXENCIÓN ANULADA — Lote bloqueado (FAQ 9.3–9.4)',
              explanationEs:
                'Sin separación verificable por lote, mezclar trozas pre-2023 y post-2026 invalida la exención transitoria para todo el contenedor.'
            }
          ]
        },
        voice: {
          roleEs: 'Representante de Autoridad Competente de Estado miembro UE',
          quoteEs:
            'Adoptaremos una actitud de «pedagogía» en nuestros controles iniciales. Nuestro objetivo no es castigar a quien se esfuerza de buena fe, sino acompañar a los sectores para que a medio plazo los controles sean más estrictos y eficaces.',
          takeawayEs: 'Las autoridades priorizan la orientación inicial («pedagogía»), pero la falta de GeoJSON o datos falsos bloquean el despacho.'
        },
        deepDive: {
          titleEs: 'Matriz de continuidad EUTR → EUDR: qué se reutiliza y qué se construye nuevo',
          paragraphsEs: [
            'La investigación comparada (Köthke et al., 2023) y la Guía UE §3 confirman que ~50 % del trabajo EUTR se reutiliza: registros de especies, permisos de corta legal, cribado de riesgo país y archivo de 5 años.',
            'Cinco elementos son totalmente nuevos bajo el EUDR: (1) verificación de corte {{cutoff}} contra deforestación y degradación, (2) GeoJSON por parcela con 6 decimales (Polígonos > 4 ha; Punto <= 4 ha), (3) presentación electrónica preaduana en TRACES-NT (N.º de referencia DDS en CAU, sin casilla 44 DUA; N.º de verificación nunca exigido en aduana), (4) fin del balance de masas en aserradero y (5) cuotas obligatorias de inspección (1 % / 3 % / 9 % operadores + 9 % cantidad).'
          ]
        },
        callout: {
          titleEs: 'Sin prórroga PYME 2027 para madera cubierta por el EUTR',
          bodyEs: 'Si tu aserradero exporta trozas, madera aserrada, tableros o muebles ya cubiertos por el EUTR, la fecha límite del {{deadline_eutr}} aplica aunque sea una pequeña empresa.'
        },
        quickCheck: {
          personaEs: 'Gerente de aserradero en Camerún',
          questionEs: 'Tu aserradero tiene 18 empleados y exporta madera aserrada de Sapelli (código SA 4407) a Amberes. ¿Cuál es tu fecha límite vinculante bajo el EUDR?',
          options: [
            { id: 'sme_2027', labelEs: '{{deadline_non_eutr}} (por ser pequeña empresa)' },
            { id: 'eutr_2026', labelEs: '{{deadline_eutr}} (sin prórroga PYME para madera ya cubierta por EUTR)' },
            { id: 'no_deadline', labelEs: 'Sin fecha límite porque Camerún exporta madera certificada' }
          ],
          explanationEs: 'Los productos madereros ya cubiertos por el EUTR (SA 4407) nunca reciben la prórroga PYME de 2027. La regla vinculante aplica desde {{deadline_eutr}}.'
        }
      }
    },
    takeawaysEs: [
      'Aproximadamente el 50 % del trabajo EUTR se reutiliza, pero el volumen regulado se multiplica por 6,5 (860 M+ m³ RWE).',
      'Abandone 5 hábitos obsoletos: prórroga PYME 2027 para madera EUTR, mapa global de concesión, DUA casilla 44, vía verde y mezcla de stocks antiguos.',
      'En el taller práctico, pon a prueba tus reflejos con 5 tarjetas trampa y el asistente de stock transitorio.'
    ]
  },

  3: {
    subtitleEs:
      'Quién presenta qué, quién asume la responsabilidad legal, los 3 actores tras 2025/2650, Incoterms FOB vs. DDP y plantilla bilingüe',
    executiveSummaryEs:
      'El error portuario más frecuente es creer que todo aserradero de la Cuenca del Congo debe abrir una cuenta TRACES-NT. Siguiendo la responsabilidad hacia atrás desde la aduana UE (art. 26), los exportadores FOB/CIF fuera de la UE no necesitan EORI ni acceso TRACES-NT: el importador europeo es el Operador Aguas Arriba. Este módulo explica también los Dobles Operadores DDP (art. 7), Representantes Autorizados en la UE (art. 6), los 4 criterios MSPO y los hubs de terceros países.',
    storyBridgeEs:
      'Capítulo 3: Ya conoce reglas y plazos. Tracemos ahora la frontera legal exacta: quién abre cuenta TRACES-NT, quién necesita número EORI y cómo responder si un comprador europeo le pide lo imposible.',
    learningGoalsEs: [
      'Rastrear la presión de cumplimiento desde la aduana UE hasta la parcela forestal (5 nodos)',
      'Dominar los 3 actores legales tras el Reg. 2025/2650 (Operador Aguas Arriba, MSPO, Operador Aguas Abajo/Comerciante)',
      'Distinguir FOB/CIF, DDP (Art. 7), Representante Autorizado establecido en la UE (Art. 6) y Doble Rol (FAQ 3.8)',
      'Evitar las trampas de Declaración Simplificada MSPO y hubs China/India con una plantilla de respuesta lista'
    ],
    chapters: {
      'm3-ch1': {
        shortTitleEs: '¿Quién declara?',
        titleEs: 'Leer la cadena hacia atrás: los 3 actores tras diciembre de 2025',
        paragraphsEs: [
          'Según el artículo 26, la aduana UE detiene cualquier contenedor cuya declaración carezca de un Número de Referencia DDS válido. Por tanto, la responsabilidad recae primero en el Operador Aguas Arriba que introduce la madera por primera vez en la UE — a menudo una pequeña empresa familiar importadora.',
          'El Reglamento (UE) 2025/2650 (23 dic. 2025) eliminó la antigua distinción entre comerciantes PYME y no-PYME y suprimió TRADER y TRADE de la API V3, dejando tres categorías claras. Los simples transitarios o agentes de aduanas sin propiedad sobre la madera no son operadores ni comerciantes (Guía §3).'
        ],
        table: {
          headersEs: ['Actor legal', 'Deber y declaración', 'Registro en TRACES-NT'],
          rowsEs: [
            ['1. Operador Aguas Arriba (Art. 4)', 'Primer introductor en mercado UE o exportador UE. Diligencia completa + DDS preaduana + pasa N.º Ref. al 1.er cliente.', 'Obligatorio (requiere EORI UE o «XI»).'],
            ['2. MSPO (Art. 2(15a) y 4a)', 'Micro/pequeño productor primario en país Bajo Riesgo que introduce ÉL MISMO su propia cosecha (4 criterios acumulativos).', 'Declaración Simplificada (SD) única; se admite dirección postal.'],
            ['3. Operador Aguas Abajo / Comerciante (Art. 5)', 'Usa/revende madera ya cubierta por DDS/SD. Cero nueva DDS. El 1.er actor aguas abajo guarda el N.º Ref. 5 años.', 'Obligatorio SOLO para no-PYME (Art. 5(2)); opcional para PYME.']
          ]
        },
        voice: {
          roleEs: 'Representante del comercio europeo de madera',
          quoteEs:
            'Con las simplificaciones del EUDR, los únicos que ahora cargan con toda la responsabilidad son los importadores — y nuestros miembros importadores son casi todos pequeñas empresas, no grandes multinacionales.',
          takeawayEs: 'Por eso los compradores europeos exigen paquetes de datos impecables: su pequeña empresa asume el 100 % del riesgo legal.'
        }
      },
      'm3-ch2': {
        shortTitleEs: 'FOB vs. DDP',
        titleEs: 'Incoterms (FOB/CIF vs. DDP), puerta EORI y llevar «dos sombreros»',
        paragraphsEs: [
          'Una empresa fuera de la UE solo puede acceder a TRACES-NT si posee un número EORI emitido por un Estado miembro UE (o prefijo «XI» de Irlanda del Norte), lo cual solo ocurre cuando despacha en aduana UE por sí misma (típicamente en venta DDP).',
          'En DDP se activa la regla de Doble Operador del Art. 7: el exportador no-UE presenta una DDD (DDS) con su EORI Y el primer comprador establecido en la UE que revende madera Anexo I también se considera Operador. Los Representantes Autorizados (Art. 6) deben estar establecidos en la UE, y el operador mandante conserva la responsabilidad legal íntegra.'
        ],
        explorable: {
          titleEs: 'Enrutador de rol interactivo: Cambia el Incoterm o el centro de proceso',
          promptEs: 'Observa cómo cambian al instante las obligaciones de EORI y TRACES-NT:',
          states: [
            {
              id: 'fob',
              labelEs: 'Aserradero CEMAC → FOB Duala / CIF Amberes',
              headlineEs: 'No necesita cuenta TRACES-NT ni número EORI',
              explanationEs:
                'Tu comprador UE es el Operador Aguas Arriba. Tu trabajo: entregar un paquete de datos completo (GeoJSON < 25 MB, especie en latín, netWeight kg, legalidad en 8 pilares y tránsito).'
            },
            {
              id: 'ddp',
              labelEs: 'Exportador CEMAC que despacha aduana en la UE (DDP)',
              headlineEs: 'Operador No-UE (Art. 7): EORI UE/XI + DDS obligatorios',
              explanationEs:
                'Debes presentar la DDD (DDS) en TRACES-NT antes de aduana. Además, tu primer cliente UE que revenda madera Anexo I también se considera Operador.'
            },
            {
              id: 'third_country',
              labelEs: 'Trozas Gabón → Fábrica en China → Muebles en Róterdam',
              headlineEs: 'Trampa 2: El comprador UE es Operador AGUAS ARRIBA (¡no aguas abajo!)',
              explanationEs:
                'Ninguna DDD (DDS) previa cubre muebles fabricados en un tercer país: el importador europeo debe recopilar los polígonos GeoJSON y pruebas legales originales de Gabón.'
            }
          ]
        },
        voice: {
          roleEs: 'Concesionario y exportador de madera tropical (grupo integrado)',
          quoteEs:
            'Llevamos dos sombreros. Nuestras empresas en países productores están fuera de la UE: solo entregan datos. Luego nuestra pequeña oficina comercial en un Estado miembro importa de nuestras propias empresas y lleva el sombrero de Operador UE.',
          takeawayEs: 'Separa claramente la preparación de datos en el aserradero africano del envío en TRACES-NT por la filial europea.'
        },
        callout: {
          titleEs: 'FOB/CIF frente a DDP: una línea legal nítida',
          bodyEs: 'Si vendes FOB Duala o CIF Amberes, tu comprador UE presenta la Declaración en TRACES-NT. Tú solo abre cuenta TRACES-NT si vende DDP y despacha aduana dentro de Europa.'
        }
      },
      'm3-ch3': {
        shortTitleEs: 'Respuesta comprador',
        titleEs: 'Reglas aguas abajo (Art. 5), Doble Rol (FAQ 3.8) y Plantilla de respuesta',
        paragraphsEs: [
          'Dentro de la UE, un operador aguas abajo (p. ej., taller que transforma madera aserrada 4407 ya cubierta por DDS en muebles 9403) goza de presunción de buena fe (FAQ 3.5) y conserva el N.º de Referencia recibido durante 5 años. Bajo la regla de Doble Rol (FAQ 3.8), una empresa UE que importa trozas (4403) y las asierra (4407) dentro de la misma entidad jurídica no necesita transmitir su N.º de Referencia de importación.',
          'Entretanto, los 4 criterios acumulativos de MSPO (Art. 2(15a): micro/pequeña + país Bajo Riesgo + introducción directa en UE con EORI + cosecha propia) excluyen tanto a exportadores FOB africanos como a importadores PYME europeos.'
        ],
        deepDive: {
          titleEs: 'Respuesta lista para usar ante un comprador UE mal informado',
          paragraphsEs: [
            'Usa o descarga este texto listo siempre que un comprador europeo exige erróneamente un acceso TRACES-NT o ID de Declaración Simplificada en un contrato FOB/CIF:'
          ],
          table: {
            headersEs: ['Paso', 'Modelo en Francés (Exportador FOB/CIF)', 'English Model (FOB/CIF Exporter)'],
            rowsEs: [
              [
                '1. Estatus',
                'En tant qu’exportateur hors UE vendant FOB/CIF, nous ne disposons pas d’EORI UE et ne pouvons ni ouvrir de compte TRACES-NT ni déposer de Déclaration Simplifiée (Art. 2(15a) & FAQ 3.7).',
                'As a non-EU exporter shipping FOB/CIF, we hold no EU EORI and cannot open a TRACES-NT Operator account or file a Simplified Declaration (Art. 2(15a) & FAQ 3.7).'
              ],
              [
                '2. Deber UE',
                'Votre société, premier metteur sur le marché UE, est l’Opérateur Amont chargé de soumettre la DDR avant dédouanement (Art. 2(15)).',
                'Your company, as first placer on the EU market, is the Upstream Operator responsible for submitting the DDS prior to customs (Art. 2(15)).'
              ],
              [
                '3. Paquete de datos',
                'Ci-joint notre Data Pack complet : GeoJSON WGS84 (<25 Mo), nom latin & CITES, netWeight (kg) et preuves indexées des 8 piliers Art. 2(40).',
                'Attached is our complete Buyer-Ready Data Pack: validated WGS84 GeoJSON (<25 MB), Latin species & CITES, netWeight (kg), and indexed 8-pillar legality & transit proofs.'
              ]
            ]
          }
        },
        quickCheck: {
          personaEs: 'Director comercial en Bata',
          questionEs: 'Vende un contenedor de madera aserrada CIF Valencia (España). Su comprador exige que tú abra una cuenta TRACES-NT y presente la Declaración antes del embarque. ¿Quién es el Operador legal?',
          options: [
            { id: 'fob_mill', labelEs: 'Tu aserradero, porque la madera procede de fuera de la UE.' },
            { id: 'eu_buyer', labelEs: 'Su comprador español, porque él despacha la aduana en la UE.' },
            { id: 'both_file', labelEs: 'Ambos deben presentar Declaraciones separadas para el mismo contenedor.' }
          ],
          explanationEs: 'Bajo FOB o CIF, el importador UE que despacha aduana en Europa es el Operador que presenta en TRACES-NT. Tú entrega un paquete de datos completo.'
        }
      }
    },
    takeawaysEs: [
      'El cumplimiento fluye hacia atrás desde la aduana UE (N.º Ref. DDS) hasta la parcela forestal.',
      'FOB/CIF = sin cuenta TRACES-NT ni EORI; DDP = Operador No-UE (Art. 7) con EORI UE/XI obligatorio.',
      'En el taller práctico, responde al correo del comprador mal informado y fije tu rol compartido.'
    ]
  },

  4: {
    subtitleEs:
      'Cartografía GPS por parcela, umbral de 4 ha, 8 errores GeoJSON en TRACES-NT, declaración en exceso y Observatorio Forestal de la UE',
    executiveSummaryEs:
      'La confusión sobre la geolocalización provoca dos fallos opuestos y costosos: los pequeños productores temen etiquetar árbol por árbol mientras las concesiones envían archivos de 500 MB rechazados al instante por TRACES-NT. Este módulo explica el formato WGS84 con 6 decimales, los 8 errores técnicos de TRACES-NT, la trampa de truncamiento, la privacidad geoLocationConfidential y el carácter meramente indicativo del Observatorio UE.',
    storyBridgeEs:
      'Bloque 2 · Capítulo 4: Sigamos ahora la madera físicamente desde la parcela. Antes de evacuar las trozas, aprenda a capturar coordenadas limpias sin conexión ni topógrafos costosos.',
    learningGoalsEs: [
      'Conectar las coordenadas con dos controles (no deforestación post-2020 y plausibilidad de volumen)',
      'Aplicar la regla de 4 hectáreas (<= 4 ha Punto, > 4 ha Polígono cerrado, círculos prohibidos) y desmontar 5 mitos',
      'Corregir los 8 errores GeoJSON en TRACES-NT (cruces, huecos, truncamiento a 6 decimales, Area en texto, > 25 MB)',
      'Distinguir el mapa OSM de TRACES-NT de las capas indicativas GFC/GFT 2020 del Observatorio UE (FAQ 9.10)'
    ],
    chapters: {
      'm4-ch1': {
        shortTitleEs: 'Regla 4 ha y Mitos',
        titleEs: 'Por qué las coordenadas sustituyen el nombre de concesión — y 5 mitos de campo',
        paragraphsEs: [
          'Las coordenadas sirven para dos comprobaciones concretas: verificación satelital de cero deforestación o degradación tras el {{cutoff}}, y control de plausibilidad cruzando hectáreas declaradas contra metros cúbicos facturados.',
          'Tranquilidad clave para bosques comunitarios y zonas rurales: la falta de título de propiedad registrado no impide declarar la parcela cuando el aprovechamiento es legal de facto bajo la ley nacional (FAQ 1.6 y 1.10), y no se exigen documentos de identidad personales de pequeños productores salvo si son proveedores directos.'
        ],
        table: {
          headersEs: ['Mito frecuente', 'Realidad verificada EUDR', 'Base legal'],
          rowsEs: [
            ['1. Marcar con GPS cada árbol talado', 'Falso: mapear solo la parcela de aprovechamiento (assiette de coupe).', 'Art. 2(28); FAQ 1.1'],
            ['2. Un punto GPS o círculo sirve para todo tamaño', 'Falso: Punto válido solo <= 4 ha; > 4 ha exige Polígono cerrado; círculos prohibidos.', 'FAQ 1.8, 1.16'],
            ['3. Hace falta señal móvil 4G en el bosque', 'Falso: teléfonos y GPS portátiles graban sin conexión vía satélite.', 'FAQ 1.1'],
            ['4. Enviar un shapefile de 500 MB de toda la concesión', 'Falso: límite de 25 MB por DDS + riesgo de declaración en exceso indebida.', 'FAQ 1.18, 7.16'],
            ['5. Las coordenadas exponen proveedores a rivales', 'Falso: geoLocationConfidential = true oculta coordenadas aguas abajo.', 'FAQ 7.15; API v1.2']
          ]
        },
        voice: {
          roleEs: 'Representante de una federación europea de comercio de madera',
          quoteEs:
            'Las concesiones tropicales tienen toda la información y un SIG con tus coordenadas. Todo está ahí, pero no saben exactamente qué entregar y envían 500 megabytes y 100 documentos que desbordan a los equipos europeos.',
          takeawayEs: 'Exporte solo las parcelas activas aprovechadas (assiettes de coupe), nunca archivos de toda la concesión.'
        }
      },
      'm4-ch2': {
        shortTitleEs: '8 Errores GeoJSON',
        titleEs: 'Los 8 errores GeoJSON rechazados por TRACES-NT y la trampa de truncamiento',
        paragraphsEs: [
          'TRACES-NT exige estrictamente RFC 7946 GeoJSON en WGS84 (EPSG:4326), en orden [longitud, latitud] con 6 decimales (~10 cm). Para la Cuenca del Congo, invertir a [latitud, longitud] ¡desplaza tu bosque al océano Índico frente a Somalia!',
          'Trampa sutil de truncamiento (§9.5): TRACES-NT trunca los dígitos más allá del 6.º decimal. Dos puntos demasiado próximos (-5.8227391234 y -5.8227394567) colapsan en un solo punto (-5.822739) y generan una autointersección fatal. En bordes rectos, 7 vértices limpios superan a 168 puntos redundantes (FAQ 7.16) para mantenerse muy por debajo de 25 MB.'
        ],
        table: {
          headersEs: ['Rechazo TRACES-NT', 'Causa técnica', 'Corrección en cliente'],
          rowsEs: [
            ['1. Autointersección (en 8)', 'Líneas que se cruzan o colapsan tras truncar a 6 decimales.', 'Detectar con turf.kinks() y desenredar vértices.'],
            ['2. Hueco interior (dona)', 'Enclave o anillo interior no soportado por TRACES-NT.', 'Dividir en dos polígonos adyacentes sin huecos.'],
            ['3. Anillo abierto', 'Primer par de coordenadas != último par, o < 4 pares.', 'Añadir el vértice inicial al final para cerrar el anillo.'],
            ['4. LineString prohibido', 'Traza GPS exportada como línea en lugar de área cerrada.', 'Rechazar LineString; usar Polígono cerrado o Punto (<= 4 ha).'],
            ['5. Precisión < 6 o > 6 dec.', '4 decimales ≈ 11 m de error; > 6 se truncan al subir.', 'Recapturar o ajustar limpiamente a 6 decimales.'],
            ['6. Mayúsculas / Area como texto', '"Area": "3" (texto) equivale a Area = 0 en TRACES-NT.', 'Imponer claves PascalCase y Area numérico.']
          ]
        },
        explorable: {
          titleEs: 'Probador de geometría TRACES-NT: ¿Pasa este archivo?',
          promptEs: 'Haz clic en una geometría habitual de la Cuenca del Congo para ver el veredicto del validador:',
          states: [
            {
              id: 'point_5ha',
              labelEs: 'Punto GPS único para una parcela de 5,2 ha',
              headlineEs: 'RECHAZADO — Polígono cerrado obligatorio por encima de 4,0 ha',
              explanationEs:
                'Los puntos GPS únicos solo se admiten hasta 4 ha inclusive (<= 4 ha, Art. 2(28)). Una parcela de 5,2 ha exige un polígono cerrado WGS84 de 6 decimales.'
            },
            {
              id: 'swapped_latlon',
              labelEs: 'Polígono de 6 decimales con orden [latitud, longitud]',
              headlineEs: 'RECHAZADO — ¡Bosque ubicado en el océano Índico!',
              explanationEs:
                'RFC 7946 exige estrictamente [longitud, latitud]. Invertir los ejes en África Central sitúa la parcela en medio del océano.'
            },
            {
              id: 'clean_aac_poly',
              labelEs: 'Polígono AAC cerrado · [lon, lat] · 6 dec. · Area numérico',
              headlineEs: 'VALIDADO — Listo para subir a TRACES-NT (< 25 MB)',
              explanationEs:
                'Cero cruces (turf.kinks = 0), anillo exterior cerrado, 6 decimales limpios y Area numérico: listo para adjuntar a la DDD (DDS).'
            }
          ]
        },
        callout: {
          titleEs: 'Trunque a 6 decimales — nunca redondee ni envía toda la concesión',
          bodyEs: 'TRACES-NT limita cada carga a 25 MB. Envía solo las parcelas activas aprovechadas con coordenadas truncadas a 6 decimales y sin huecos.'
        }
      },
      'm4-ch3': {
        shortTitleEs: 'Observatorio UE',
        titleEs: 'Observatorio Forestal de la UE: brújula útil, sin valor jurídico vinculante',
        paragraphsEs: [
          'Sorpresa frecuente: TRACES-NT muestra mapas base de OpenStreetMap (OSM) SIN imágenes satelitales (FAQ 7.5). Para el cribado previo frente al {{cutoff}}, el JRC ofrece capas gratuitas a 10 m: Global Forest Cover 2020 (GFC 2020 v3, >92 % de precisión) y Global Forest Types 2020 (GFT 2020).',
          'Regla obligatoria (FAQ 9.10): los mapas del Observatorio UE son no obligatorios, no exclusivos y carecen de valor legal. Coincidir con bosque en 2020 NO prueba incumplimiento (la tala selectiva bajo plan de manejo es legal), y una pantalla verde nunca exime de la verificación en campo ni de los 8 pilares legales.'
        ],
        chart: {
          titleEs: 'Precisión global indicativa de mapas forestales (FAQ 9.10)',
          bars: [
            { labelEs: 'Mapas forestales globales genéricos' },
            { labelEs: 'Mapas forestales nacionales' },
            { labelEs: 'Observatorio UE — GFC 2020 v3 (10 m)', noteEs: 'No vinculante jurídicamente' }
          ]
        },
        deepDive: {
          titleEs: 'Procedimiento de campo en 5 pasos (del bloque de corta al comprador UE)',
          paragraphsEs: ['Aplica este protocolo 100 % sin conexión en cada parcela anual de corta (assiette de coupe):'],
          table: {
            headersEs: ['Paso', 'Acción en campo / aserradero', 'Objetivo de verificación'],
            rowsEs: [
              ['1. Captura', 'Recorrer la parcela activa sin conexión (móvil / GNSS).', 'WGS84, >= 6 decimales.'],
              ['2. Regla 4 ha', 'Punto <= 4 ha; Polígono cerrado > 4 ha (sin círculos).', 'Parcelas separadas mapeadas aparte.'],
              ['3. Limpieza', 'Cerrar anillo, corregir cruces/huecos, quitar vértices redundantes.', 'Area numérico, PascalCase, <= 25 MB.'],
              ['4. Alcance', 'Incluir solo parcelas que aportan madera al lote.', 'GeoJSON separado por país de cosecha.'],
              ['5. Privacidad', 'Solicitar geoLocationConfidential = true + archivar 5 años.', 'Acompañar de plan de manejo y fotos.']
            ]
          }
        },
        quickCheck: {
          personaEs: 'Técnico SIG forestal',
          questionEs: 'Tu equipo midió un bloque de corta de 6 hectáreas (6 ha) que rodea un pequeño enclave agrícola. ¿Cómo debe exportar el GeoJSON para TRACES-NT?',
          options: [
            { id: 'center_point', labelEs: 'Un único punto GPS en el centro de la parcela de 6 ha.' },
            { id: 'polygon_hole', labelEs: 'Un polígono único con un agujero interior para el enclave.' },
            { id: 'split_two', labelEs: 'Dos polígonos cerrados separados alrededor del enclave (sin agujeros ni cruces).' }
          ],
          explanationEs: 'Por encima de 4 hectáreas (> 4 ha) es obligatorio un polígono cerrado, pero TRACES-NT rechaza los agujeros interiores. Divida la parcela alrededor del enclave en dos polígonos.'
        }
      }
    },
    takeawaysEs: [
      'Mapee solo las parcelas activas aprovechadas (no cada árbol ni toda la concesión) en WGS84 con 6 decimales.',
      '<= 4 ha = Punto o Polígono; > 4 ha = Polígono cerrado sin huecos ni cruces, <= 25 MB.',
      'En el taller práctico, repara un GeoJSON dañado sin conexión en el lienzo esquemático.'
    ]
  },

  5: {
    subtitleEs:
      'Segregación física en aserradero, declaración en exceso (FIFO 200 %), rendimientos antiblanqueo y corredor RCA–Camerún–Duala',
    executiveSummaryEs:
      'Un GeoJSON impecable fracasa al instante si trozas sin GPS se mezclan en la puerta del aserradero. Este módulo explica por qué el EUDR prohíbe el balance de masas (incluido FSC Mix Credit), cómo la «declaración en exceso» permite aserrar por lotes sin etiquetar cada tabla a un árbol, cómo la tolerancia FAO ±15 % detecta el blanqueo y cómo documentar los 5 puestos exclusivos CEMAC del corredor RCA–Duala.',
    storyBridgeEs:
      'Capítulo 5: Sus parcelas están validadas. Ahora las trozas entran al patio del aserradero y viajan hacia el puerto. Veamos cómo evitar que un solo camión sin verificar descalifique todo tu envío.',
    learningGoalsEs: [
      'Entender por qué los aserraderos usan segregación por lotes (y no trazabilidad tabla por árbol)',
      'Aplicar la prohibición del balance de masas y la «declaración en exceso» acotada (FIFO 200 %)',
      'Conciliar rendimientos troza→aserrada (42 % típico, tope FAO ±15 %, netWeight kg)',
      'Preservar el origen en hubs asiáticos y asegurar el corredor RCA → Camerún → Duala (Orden 00135)'
    ],
    chapters: {
      'm5-ch1': {
        shortTitleEs: 'Triaje en patio',
        titleEs: 'Segregación física, cero balance de masas y «declaración en exceso»',
        paragraphsEs: [
          'El EUDR no exige grabar las coordenadas de un árbol concreto en cada tabla, pero PROHÍBE estrictamente el balance de masas (mezclar trozas verificadas y no verificadas incluso bajo créditos FSC/PEFC Mix). Si entra madera sin GPS en un lote UE de forma inseparable, el 100 % del lote queda descalificado (FAQ 1.5).',
          'Para aserraderos industriales, la solución legal es la segregación física por turno/patio combinada con «declaración en exceso» (FAQ 1.17–1.18): declare TODAS las parcelas 100 % verificadas que entraron al patio desde el último vaciado completo (o hasta el 200 % de capacidad bajo FIFO continuo). Elegir «x parcelas para x volumen» es ilegal, y una sola parcela defectuosa descalifica todo el lote.'
        ],
        voice: {
          roleEs: 'Concesionario y exportador de madera tropical',
          quoteEs:
            'Un paquete de madera tiene unas 40 piezas que pueden venir de 40 árboles distintos. Podemos decirle qué árboles se aserraron entre las 8:00 y las 12:00 hoy, pero no de qué árbol concreto salió esa tabla concreta.',
          takeawayEs: 'Turnos dedicados UE + declarar en exceso todas las parcelas verificadas resuelve la realidad industrial.'
        },
        callout: {
          titleEs: 'La mezcla de un solo camión descalifica el 100 % del lote',
          bodyEs: 'El EUDR prohíbe el balance de masas y el porcentaje mixto. Incluso un 20 % de trozas sin GPS invalida todo el contenedor exportado.'
        }
      },
      'm5-ch2': {
        shortTitleEs: 'Rendimiento ±15 %',
        titleEs: 'Conciliación volumétrica (FAO ±15 %): detectar el blanqueo por puerta lateral',
        paragraphsEs: [
          'Para detectar trozas ilegales coladas por la «puerta lateral», las autoridades comparan m³ de troza verificada entrante frente a madera aserrada exportada. En frondosas tropicales (p. ej., Sapelli ~650 kg/m³), la recuperación típica es del 42 % (banda 35–48 %). Los sistemas nacionales admiten ~±15 % de tolerancia de medición, limitando 100 m³ de trozas a ~48,3 m³ aserrados. Declarar 60 m³ dispara una alerta roja de blanqueo.',
          'Recuerde: TRACES-NT (API v1.2) exige el peso neto pesado netWeight (kg, sin palés) más la unidad suplementaria (m³).'
        ],
        chart: {
          titleEs: 'Ejemplo ilustrativo sobre 100 m³ de Sapelli verificado (Rendimiento y zona de alerta)',
          bars: [
            { labelEs: 'Madera aserrada esperada (42 % rendimiento)' },
            { labelEs: 'Tope de tolerancia FAO (+15 %)', noteEs: 'Requiere respaldos de cubicación' },
            { labelEs: 'Exceso inexplicable (60 % rendimiento)', noteEs: 'ALERTA ROJA DE BLANQUEO' }
          ]
        },
        explorable: {
          titleEs: 'Prueba de estrés de Cadena de Custodia: Mezcla y Rendimiento',
          promptEs: 'Selecciona un escenario de aserradero para ver si el contenedor supera la auditoría aduanera:',
          states: [
            {
              id: 'mix_20pct',
              labelEs: '80 % trozas GPS + 20 % trozas sin GPS (balance de masas)',
              headlineEs: 'CONTENEDOR COMPLETO DESCALIFICADO (Cero balance de masas)',
              explanationEs:
                'Según la Nota al pie 17 de la Guía UE, los créditos de balance de masas están prohibidos: el 20 % sin geolocalización invalida el 100 % del lote.'
            },
            {
              id: 'yield_44pct',
              labelEs: '100 % trozas GPS · 100 m³ trozas → 44 m³ aserrada',
              headlineEs: 'CONFORME — 44 % dentro de la banda de frondosas',
              explanationEs:
                'Se mantiene la segregación física y la recuperación entra limpiamente en el rango tropical 35–48 %.'
            },
            {
              id: 'yield_62pct',
              labelEs: '100 m³ trozas GPS → 62 m³ aserrada exportada',
              headlineEs: 'ALERTA DE BLANQUEO — Supera el tope FAO +15 %',
              explanationEs:
                'Un rendimiento del 62 % en frondosas tropicales activa una investigación inmediata por posible blanqueo de madera no trazada.'
            }
          ]
        }
      },
      'm5-ch3': {
        shortTitleEs: 'Tránsito Duala',
        titleEs: 'Hubs en terceros países (China/India) y el corredor RCA → Camerún → Duala',
        paragraphsEs: [
          'Los datos WITS 2024 confirman importantes flujos de la Cuenca del Congo procesados en China e India antes de entrar en Bélgica, Chequia y Austria. Regla estricta: el nivel de riesgo sigue siempre al país de COSECHA (p. ej., Gabón Bajo Riesgo), nunca al centro de transformación, y el GeoJSON debe llegar intacto al importador UE.',
          'En RCA (sin salida al mar; ~11 % del PIB y ~13 % de exportaciones; TRAFFIC, 2023), la madera cruza Camerún (Riesgo Estándar) hacia Duala. Bajo la Orden camerunesa N.º 00135/MINFOF/CAB (22 oct. 2020), 5 de sus 19 puestos son de tránsito CEMAC exclusivo obligatorio. Para cumplir el Art. 13(1), reúne carta de porte RCA, visados de los 5 puestos CEMAC, registro continuo de precintos y manifiesto de Duala.'
        ],
        table: {
          headersEs: ['Etapa corredor RCA–Duala', 'Regla regulatoria', 'Prueba para el paquete de datos'],
          rowsEs: [
            ['1. Punto carga RCA', 'Segregación física + carta de porte en papel LAS/AVA RCA', 'Carta de porte firmada, ID lote, precinto inicial'],
            ['2. Puestos CEMAC Camerún', 'Orden 00135: 5 puestos exclusivos de 19 + códigos de barras SIGIF 2', 'Sello de entrada fronteriza + registro puesto CEMAC'],
            ['3. Corredor carretera/ferrocarril', 'Prueba de no sustitución ni mezcla (Art. 13(1))', 'Registro continuo de precintos intactos + marcas horarias'],
            ['4. Exportación Puerto Duala', 'Contenerización y cuadre de volumen salida = puerto', 'Manifiesto portuario, conocimiento de embarque (B/L), netWeight kg']
          ]
        },
        voice: {
          roleEs: 'Comerciante internacional de madera',
          quoteEs:
            'En algunos grandes centros de transformación de terceros países, cuando preguntas qué diligencia debida se hizo sobre la madera africana, te responden: «¿Qué casilla quieres que marquemos?». Por eso preferimos comprar en orígenes con rastros digitales verificables.',
          takeawayEs: 'Los aserraderos de la Cuenca del Congo con expedientes verificables ganan contratos directos en Europa frente a hubs opacos.'
        },
        deepDive: {
          titleEs: 'Protocolo de planta en 4 pasos: Segregación física en aserradero PYME',
          paragraphsEs: [
            '1. Patio dedicado: delimite físicamente una zona «LOTE UE — GPS VERIFICADO» con código de pintura vinculado a números de tala SIGIF/SIVL.',
            '2. Turno de aserrado dedicado: limpie la línea antes de cortar un lote UE; registra hora inicio/fin, entrada de trozas (m³), salida aserrada (m³) y netWeight pesado (kg, sin palés).',
            '3. Puerta de cuarentena inmediata: cualquier camión sin polígonos validados o con precinto roto pasa al patio «NO-UE» — jamás se mezcla.',
            '4. Dosier tránsito RCA → Duala: escanee y agrupe carta de porte RCA, visados de los 5 puestos CEMAC (Orden 00135), registro de precintos y B/L de Duala.'
          ]
        },
        quickCheck: {
          personaEs: 'Jefe de aserradero en Camerún',
          questionEs: 'Tu aserradero recibe 100 m³ de trozas de Sapelli y reporta 72 m³ de madera aserrada (72 % de rendimiento). ¿Qué sucede en el control volumétrico?',
          options: [
            { id: 'pass_72', labelEs: 'Pasa sin problema: mayor rendimiento significa mayor eficiencia.' },
            { id: 'flag_72', labelEs: 'Alerta antiblanqueo: supera el margen FAO (±15 % sobre ~42 %) y sugiere entrada oculta de trozas sin GPS.' },
            { id: 'mass_balance', labelEs: 'Se compensa mezclando madera nacional mediante balance de masas.' }
          ],
          explanationEs: 'El rendimiento típico de Sapelli aserrado es ~42 %. Declarar 72 % supera ampliamente el tope +15 % de la FAO y activa una inspección de blanqueo.'
        }
      }
    },
    takeawaysEs: [
      'Cero balance de masas: pon en cuarentena inmediata cualquier camión con madera sin geolocalizar.',
      'Concilie los rendimientos (35–48 %, tope FAO +15 %) y el peso neto pesado (netWeight kg).',
      'En el taller práctico, supera la simulación de 72 h en aserradero y tránsito y exporta tu ficha de pruebas.'
    ]
  },

  6: {
    subtitleEs:
      'Los 8 pilares Art. 2(40), portales nacionales y Puente Papel-Digital, incentivos Camerún 2026, AVA vs. FLEGT y retrasos CITES UE',
    executiveSummaryEs:
      'Incluso con GeoJSON perfecto de 6 decimales y cero deforestación, los envíos se bloquean si falta alguno de los 8 pilares legales del Art. 2(40) o un permiso CITES. Este módulo explica por qué los seis orígenes de la Cuenca del Congo (IPC <=30/100) afrontan controles documentales estrictos incluso bajo Bajo Riesgo, cómo operar un Puente Papel-Digital, por qué AVA ≠ FLEGT y cómo prever retrasos CITES en la UE (hasta 26–30 meses en Bélgica).',
    storyBridgeEs:
      'Bloque 3 · Capítulo 6: Su madera está mapeada y segregada. Construyamos ahora pruebas de legalidad sólidas en el país de cosecha y desmontemos los tres mitos que detienen contenedores.',
    learningGoalsEs: [
      'Cubrir los 8 pilares exactos del Artículo 2(40) (incluidos planes de regeneración y actas CLPI/FPIC firmadas)',
      'Conectar cada país con su portal (SIGIF 2, SIVL, SNTBG, SIGEF) o Puente Papel-Digital',
      'Desmitificar AVA vs. FLEGT (solo Indonesia y Ghana oct. 2025; solo legalidad, nunca GeoJSON)',
      'Anticipar retrasos CITES Apéndice II (Doussié, Padouk, Caoba, Assamela) y la caída del Art. 13(2)'
    ],
    chapters: {
      'm6-ch1': {
        shortTitleEs: '8 Pilares legales',
        titleEs: 'Los 8 ámbitos legales del Artículo 2(40) — y las 3 pruebas más olvidadas',
        paragraphsEs: [
          'Bajo el EUTR, la legalidad se centraba en 5 áreas forestales y fiscales. El artículo 2(40) del EUDR la amplía exactamente a 8 ámbitos vigentes en el país de aprovechamiento (nunca en el país de tránsito).',
          'En auditorías a proveedores de la Cuenca del Congo, los tres documentos más omitidos no son los permisos de corta, sino: (1) planes de regeneración postcosecha (Pilar 3, que prueban cero degradación), (2) actas firmadas de Consentimiento Libre, Previo e Informado / CLPI (Pilar 7) y (3) recibos fiscales completos y cartas de porte (Pilar 8).'
        ],
        table: {
          headersEs: ['#', 'Pilar Art. 2(40)', 'Evidencia concreta en la Cuenca del Congo'],
          rowsEs: [
            ['1', 'Derechos de uso del suelo', 'Concesión (UFA, CFAD), Vente de Coupe, bosque comunitario o título de propiedad.'],
            ['2', 'Protección ambiental', 'Estudio de Impacto Ambiental y Social (EIAS) aprobado y certificado de conformidad.'],
            ['3', 'Reglas forestales y biodiversidad', 'Plan de Manejo Forestal, permiso AAC y plan de regeneración postcosecha.'],
            ['4', 'Derechos de terceros', 'Registros consuetudinarios y acuerdos de reparto de beneficios (cahier des charges).'],
            ['5', 'Derechos laborales', 'Contratos escritos, altas de seguridad social CNSS/CNPS, seguridad laboral.'],
            ['6', 'Derechos humanos internacionales', 'Ausencia de trabajo forzoso/infantil y resolución de conflictos de tierras.'],
            ['7', 'CLPI / FPIC (DNUDPI)', 'Actas firmadas de consulta y consentimiento previo con comunidades locales e indígenas.'],
            ['8', 'Fiscalidad, anticorrupción y aduanas', 'Recibos de tasas de tala/superficie, cartas de porte, documentos aduaneros, CITES.']
          ]
        }
      },
      'm6-ch2': {
        shortTitleEs: 'Portales y FLEGT',
        titleEs: 'Portales nacionales, Puente Papel-Digital y por qué AVA ≠ FLEGT',
        paragraphsEs: [
          '¿Por qué los compradores UE revisan con tanto rigor los documentos incluso de países de Bajo Riesgo? Porque los seis países puntuaron 30/100 o menos en el IPC de Transparencia Internacional (TRAFFIC, 2023), un criterio expresamente señalado en la Guía UE §6. Donde no hay portal digital activo (RCA, Guinea Ecuatorial) o existen puntos de control sin conexión (Camerún: conserva siempre los documentos en papel junto a SIGIF 2), las PYME operan un Puente Papel-Digital. En Gabón, usa el sistema nacional SNTBG: TRACER-Nkok volvió a ser suspendido por sus operadores en diciembre de 2025. Nota fiscal en Camerún (Ley de Finanzas 2026): las empresas certificadas pagan tasa de tala del 2,5 % (vs. 5 % sin certificar) más 20 % de rebaja en derechos de exportación.',
          'Regla estricta AVA vs. FLEGT: República del Congo y RCA mantienen un AVA activo (el AVA de Camerún fue rescindido el 30 nov. 2025 por Decisión (UE) 2025/1976), pero NINGÚN país de la Cuenca del Congo emite licencias FLEGT (en el mundo solo Indonesia y Ghana — desde el 8 oct. 2025 — las emiten). Incluso una licencia FLEGT solo prueba legalidad (Art. 10(3)), nunca GeoJSON ni cero deforestación.'
        ],
        voice: {
          roleEs: 'Representante del comercio europeo de madera',
          quoteEs:
            'Con una licencia FLEGT, la parte de legalidad está cubierta, pero aun así tiene que recopilar los datos de geolocalización e introducirlo todo en el sistema.',
          takeawayEs: 'Reusa las matrices de legalidad AVA como prueba Art. 2(40), pero nunca prometas una licencia FLEGT.'
        },
        explorable: {
          titleEs: 'Detector de trampas legales: Bajo Riesgo, AVA y CITES II',
          promptEs: 'Haz clic en una afirmación habitual para verificar qué exigen exactamente el EUDR y CITES:',
          states: [
            {
              id: 'low_risk_no_geo',
              labelEs: '«Gabón es Bajo Riesgo, así que no hace falta GeoJSON»',
              headlineEs: 'FALSO — El Art. 13 NUNCA exime del GeoJSON ni de los 8 pilares',
              explanationEs:
                'El estatus de Bajo Riesgo aligera solo los Arts. 10–11 (sin alertas Art. 13(2)/Art. 31). El GeoJSON de parcela (Art. 9) y la legalidad Art. 2(40) siguen 100 % obligatorios.'
            },
            {
              id: 'cameroon_vpa_flegt',
              labelEs: '«El AVA de Congo o RCA equivale a una licencia FLEGT»',
              headlineEs: 'FALSO — Ningún país de la Cuenca del Congo emite licencias FLEGT',
              explanationEs:
                'Solo Indonesia y Ghana (desde oct. 2025) emiten licencias FLEGT; el AVA de Camerún terminó el 30 nov. 2025. Los AVA restantes no activan el Art. 10(3).'
            },
            {
              id: 'cites_doussie_wait',
              labelEs: '«Cargamos Doussié (Afzelia) ahora y sacamos el CITES UE en ruta»',
              headlineEs: 'INCAUTACIÓN ADUANERA — ¡CITES UE tarda hasta 26–30 meses!',
              explanationEs:
                'Afzelia, Pterocarpus, Khaya y Pericopsis elata son CITES Apéndice II: obtén Permiso Export + NDF + Permiso Import UE ANTES de embarcar.'
            }
          ]
        },
        callout: {
          titleEs: 'Ningún país de la Cuenca del Congo emite licencias FLEGT',
          bodyEs: 'Incluso con un AVA firmado, nunca prometas una licencia FLEGT al comprador UE. Usa las matrices AVA para ordenar los 8 pilares y adjunta siempre tu GeoJSON.'
        }
      },
      'm6-ch3': {
        shortTitleEs: 'Retrasos CITES',
        titleEs: 'Retrasos CITES en la UE (¡hasta 30 meses!) y Plantilla bilingüe de requerimiento',
        paragraphsEs: [
          'CITES opera por una vía jurídica totalmente separada del EUDR. Según el Informe ATIBT 2025, los plazos de permisos de importación CITES en Estados miembros UE varían enormemente: hasta 26 meses en Bélgica (y más de 30 meses en expedientes multipaís), frente a ~4 meses en Francia y menos de 1 mes en España. El Padouk ha sufrido bloqueos de hasta 10 meses.',
          'NUNCA carga un contenedor de especies CITES Apéndice II hasta tener en mano el Permiso de Exportación, el dictamen de extracción no perjudicial (DENP/NDF) y el Permiso de Importación UE emitido.'
        ],
        chart: {
          titleEs: 'Plazos documentados de permisos de importación CITES en la UE (ATIBT 2025)',
          bars: [
            { labelEs: 'España' },
            { labelEs: 'Francia' },
            { labelEs: 'Bélgica (casos largos / multipaís)', noteEs: 'Riesgo de caducidad del permiso export' }
          ]
        },
        deepDive: {
          titleEs: 'Plantilla bilingüe lista para solicitar documentos faltantes',
          paragraphsEs: [
            'Usa estas fórmulas exactas para cerrar brechas de legalidad, CITES o tránsito de forma clara:'
          ],
          table: {
            headersEs: ['Documento faltante', 'Solicitud en Francés', 'English Request'],
            rowsEs: [
              [
                'Pilar 3: Regeneración',
                'Veuillez fournir le plan de régénération post-récolte approuvé confirmant l’absence de dégradation après le {{cutoff}}.',
                'Please provide the approved post-harvest regeneration plan confirming no forest degradation after {{cutoff}}.'
              ],
              [
                'Pilar 7: CLPI / FPIC',
                'Veuillez joindre les procès-verbaux signés de Consentement Libre, Informé et Préalable (CLIP/FPIC).',
                'Please attach signed Free, Prior and Informed Consent (FPIC) consultation minutes.'
              ],
              [
                'CITES Apéndice II',
                'Merci de transmettre Permis d’Exportation CITES, ACNP et confirmation du Permis d’Importation UE avant embarquement.',
                'Please share CITES Export Permit, NDF, and EU Import Permit confirmation prior to loading.'
              ]
            ]
          }
        },
        quickCheck: {
          personaEs: 'Responsable de cumplimiento en aserradero',
          questionEs: 'Un comprador propone embarcar Doussié (Afzelia) en Duala mientras el permiso de importación CITES belga sigue «en trámite». ¿Cuál es tu decisión?',
          options: [
            { id: 'load_now', labelEs: 'Embarcar el contenedor: el Bajo Riesgo o la DDD (DDS) bastan en aduana.' },
            { id: 'hold_loading', labelEs: 'Detener el embarque: esperar el Permiso de Exportación, DENP (NDF) y Permiso de Importación UE.' },
            { id: 'flegt_instead', labelEs: 'Adjuntar una carta AVA-FLEGT para sustituir el permiso CITES.' }
          ],
          explanationEs: 'CITES es una ley aduanera independiente del EUDR y los AVA. En Bélgica los permisos tardan 26–30 meses: embarcar sin el permiso UE conlleva incautación.'
        }
      }
    },
    takeawaysEs: [
      'Los 8 pilares Art. 2(40) siguen siendo obligatorios incluso para RCA, Gabón y Congo (Bajo Riesgo).',
      'Ningún país de la Cuenca del Congo emite licencias FLEGT; CITES Apéndice II corre por una vía aduanera independiente.',
      'En el taller práctico, audita un expediente de legalidad y exporta tu solicitud de documentos.'
    ]
  },

  7: {
    subtitleEs:
      'Cerrar la brecha hacia «riesgo despreciable»: auditoría piloto NVWA (4/20), 5 bloques Art. 10(2), mitigación Art. 11, alertas Art. 31 y plazo BLE de 2 semanas',
    executiveSummaryEs:
      'En auditorías piloto de la autoridad neerlandesa (NVWA) a 20 empresas madereras, 12 presentaron una DDD (DDS) pero solo 4 de 20 (20 %) cumplieron plenamente — cayendo bruscamente en el Art. 10 (3/14 suficientes) y el Art. 11 (5/20). Este módulo explica cómo responder a alertas Art. 31 (que anulan la exención de Bajo Riesgo bajo el Art. 13(2)) con pruebas específicas en lugar de volcados de 450 MB.',
    storyBridgeEs:
      'Capítulo 7: Sus 8 pilares legales están mapeados. Aprenda ahora a demostrar «riesgo despreciable» ante inspectores europeos (BLE, NVWA) — incluso cuando una ONG presenta una preocupación fundada del Art. 31.',
    learningGoalsEs: [
      'Interpretar la caída en la auditoría piloto NVWA (20 auditadas → solo 4 conformes)',
      'Evaluar lotes según los 5 bloques de criterios del Art. 10(2) y el estándar de «riesgo despreciable» (Art. 2(26))',
      'Aplicar las 3 herramientas específicas del Art. 11(1) (documentos extra, auditoría, apoyo al proveedor) sin envíos masivos sin clasificar',
      'Gestionar los 3 detonantes de auditoría (Art. 16, 31, 17), retenciones de 3 días hábiles y ventana BLE de 2 semanas'
    ],
    chapters: {
      'm7-ch1': {
        shortTitleEs: 'Tasa 20 % NVWA',
        titleEs: 'Por qué el 80 % de empresas madereras suspendió la auditoría piloto UE (NVWA)',
        paragraphsEs: [
          'Muchas empresas creen que lo más difícil es entrar en TRACES-NT. Las auditorías piloto de la NVWA sobre 20 operadores madereros demuestran lo contrario: el 60 % (12/20) envió una DDD (DDS), pero solo 3 de 14 superaron la evaluación de riesgo Art. 10, 5 de 20 mitigaron bien bajo el Art. 11 y solo 4 de 20 (20 %) fueron plenamente conformes.',
          'Escribir «riesgo bajo porque conocemos bien al proveedor» fracasa de inmediato: el artículo 10(2) exige análisis documentado de 14 criterios legales (5 bloques operativos), revisado al menos una vez al año.'
        ],
        chart: {
          titleEs: 'Embudo de resultados de la auditoría piloto NVWA (20 operadores madereros)',
          bars: [
            { labelEs: 'Total de empresas auditadas' },
            { labelEs: 'Realizaron evaluación Art. 10' },
            { labelEs: 'Enviaron DDS en TRACES-NT' },
            { labelEs: 'Información Art. 9 suficiente' },
            { labelEs: 'Mitigación Art. 11 suficiente' },
            { labelEs: 'Evaluación Art. 10 suficiente' },
            { labelEs: 'PLENAMENTE CONFORMES (Global)' }
          ]
        },
        callout: {
          titleEs: 'La confianza no sustituye la evaluación de riesgos',
          bodyEs: 'En las auditorías piloto NVWA, el 80 % de empresas madereras suspendieron por falta de puntuación escrita Art. 10 y pruebas específicas Art. 11.'
        }
      },
      'm7-ch2': {
        shortTitleEs: 'Retención 72 h',
        titleEs: 'Prueba específica Art. 11 vs. «envíos masivos sin clasificar» — y defensa de una alerta RCA → Duala',
        paragraphsEs: [
          'Las auditorías UE se activan por 3 vías: (1) planes anuales (1 % Bajo, 3 % Estándar, 9 % operadores Y 9 % cantidad anual en Alto riesgo), (2) preocupaciones fundadas Art. 31 de ONG o terceros, y (3) alertas fronterizas Art. 17 (interconexión Ventanilla Única Aduanera UE prevista el 30 jun. 2028 bajo Art. 28(1)). En controles de escritorio (práctica BLE en Alemania), los operadores tienen 2 semanas estrictas para subir archivos; en frontera, la aduana puede suspender el levante 3 días hábiles (72 h perecederos).',
          'Cuando una alerta Art. 31 alega que camiones en la ruta RCA–Duala añadieron trozas camerunesas, enviar un archivo genérico de 450 MB fracasa. Tres pruebas específicas liberan la carga: (a) carta de porte RCA + visados CEMAC (Orden 00135), (b) registro continuo de precintos y (c) conciliación de rendimiento (120 m³ trozas → 48,5 m³ aserrada al 40,4 %).'
        ],
        voice: {
          roleEs: 'Representante de Autoridad Competente UE',
          quoteEs:
            'A las empresas les preocupa no tener una lista fija única. El problema es que cada situación es demasiado específica: corresponde al operador demostrar cómo tu diligencia debida aborda los riesgos concretos.',
          takeawayEs: 'Asocia cada bandera roja Art. 10(2) con 1 prueba Art. 11 específica, y conserva todo 5 años (Art. 12(5)).'
        },
        table: {
          captionEs: 'Respuesta de auditoría: kit dirigido de 3 pruebas frente a envío masivo de 450 MB',
          headersEs: ['Enfoque de respuesta', 'Tamaño y estructura', 'Decisión del inspector UE'],
          rowsEs: [
            ['Envío masivo sin indexar', 'ZIP de 450 MB con mapas generales de la concesión', 'Retención prolongada: no vincula este lote concreto con precintos ni rendimiento'],
            ['Alegar exención de «Riesgo Bajo»', 'Carta citando el art. 13 para RCA', 'Rechazado: una preocupación fundada (art. 31) anula de inmediato el art. 13(2)'],
            ['Kit dirigido de 3 pruebas', '< 6 MB: carta de porte + visados CEMAC + registro de precintos y rendimiento', 'Levante concedido: riesgo residual reducido a despreciable (art. 11)']
          ]
        },
        explorable: {
          titleEs: 'Simulador de retención Art. 31: Cómo responder en 3 días hábiles',
          promptEs: 'Una ONG alerta sobre posible mezcla en la carretera RCA → Duala. ¿Qué respuesta libera el envío?',
          states: [
            {
              id: 'file_dump',
              labelEs: 'Enviar un ZIP de 450 MB con todos los documentos de la concesión',
              headlineEs: 'FALLO — Penalización por «envío masivo sin clasificar» y retención prolongada',
              explanationEs:
                'Las autoridades rechazan volcados sin indexar: sin pruebas dirigidas que vinculen ese lote exacto con precintos y rendimiento, la retención se prolonga.'
            },
            {
              id: 'low_risk_excuse',
              labelEs: 'Responder que RCA es «Bajo Riesgo» bajo el Artículo 13',
              headlineEs: 'RECHAZADO — ¡Una alerta Art. 31 anula el Art. 13 al instante!',
              explanationEs:
                'En cuanto surge una preocupación fundada (Art. 13(2)), decae la diligencia simplificada y aplican íntegramente los Arts. 10–11.'
            },
            {
              id: 'targeted_3_proofs',
              labelEs: 'Enviar 3 pruebas indexadas (< 6 MB): Carta porte + Visados CEMAC + Precintos/Rendimiento',
              headlineEs: 'LEVANTE CONCEDIDO — Riesgo mitigado a despreciable (Art. 11)',
              explanationEs:
                'Tres pruebas de tránsito específicas refutan directamente la acusación de mezcla y liberan el contenedor en horas.'
            }
          ]
        },
        deepDive: {
          titleEs: 'Los 14 criterios legales del Artículo 10(2) en 5 bloques operativos',
          paragraphsEs: [
            'Para no suspender como 17 de 20 empresas en las pruebas NVWA, organice tu matriz Art. 10(2) en 5 bloques documentados (revisados al menos cada año):',
            '1. Riesgo país y bosque (a–c): nivel de riesgo UE y prevalencia de deforestación/degradación local. 2. Derechos y gobernanza (d–f): cumplimiento CLPI indígena, riesgo de corrupción (IPC <= 30), fiabilidad documental. 3. Complejidad de cadena (g–j): intermediarios, riesgo de mezcla en aserradero o tránsito (corredor Camerún). 4. Señales externas (k–l): alertas ONG Art. 31, sanciones previas. 5. Verificación cruzada (m–n): coherencia entre permisos, masa/volumen, rendimiento y GeoJSON.'
          ]
        },
        quickCheck: {
          personaEs: 'Director de exportación en Duala',
          questionEs: 'Una ONG presenta una preocupación fundada Art. 31 contra tu lote de Sapelli de RCA (país de Bajo Riesgo). ¿Qué cambia de inmediato?',
          options: [
            { id: 'skip_art10', labelEs: 'Nada: RCA sigue siendo Bajo Riesgo y los Arts. 10 y 11 continúan exentos.' },
            { id: 'collapse_art13', labelEs: 'Cae la exención Art. 13: son obligatorios el análisis Art. 10 y pruebas específicas Art. 11.' },
            { id: 'dump_450', labelEs: 'Enviar todo el archivo SIG de 450 MB para mostrar buena fe.' }
          ],
          explanationEs: 'Bajo el Art. 13(2), una preocupación fundada anula la simplificación de Bajo Riesgo. Responde con 3 pruebas específicas que vinculen ese lote exacto con precintos y rendimiento.'
        }
      }
    },
    takeawaysEs: [
      'Solo 4 de 20 operadores madereros aprobaron las auditorías piloto NVWA: el rigor en Arts. 10–11 marca la diferencia.',
      'Tres pruebas indexadas específicas liberan una retención de 3 días hábiles más rápido que 450 MB de escaneos genéricos.',
      'En el taller práctico, resuelva una alerta ONG Art. 31 sin caer en la penalización de «envío masivo sin clasificar».'
    ]
  },

  8: {
    subtitleEs:
      'Convertir permisos en papel, GeoJSON y cartas de porte en un paquete de datos estándar de 5 carpetas (< 8 MB) auditable en 5 minutos',
    executiveSummaryEs:
      'Entrevistas con grandes importadores europeos revelan que los envíos rara vez se detienen por falta de leyes forestales: se detienen por formatos incoherentes, fotos borrosas al revés y volcados de 500 MB. Este módulo detalla los 8 campos del Anexo II, la estructura de 5 carpetas + doble Hoja de Portada (.pdf/.json), escaneos < 2 MB para redes 3G y un correo de envío bilingüe.',
    storyBridgeEs:
      'Capítulo 8: Tus registros de geolocalización, segregación, legalidad y mitigación están listos. Empaquetémoslos de forma limpia para que el comprador europeo aprueba tu envío en minutos.',
    learningGoalsEs: [
      'Eliminar los 4 defectos de envío señalados por importadores UE',
      'Suministrar los 8 campos obligatorios Anexo II (especie en latín, netWeight kg sin palés, fechas de cosecha)',
      'Construir el árbol estándar de 5 carpetas con nombres limpios y PDF < 2 MB para redes 3G',
      'Proteger la privacidad comercial (geoLocationConfidential = TRUE) y registrar variaciones de peso 5 años (FAQ 5.8)'
    ],
    chapters: {
      'm8-ch1': {
        shortTitleEs: 'Paquete en 5 carpetas',
        titleEs: 'Por qué los archivos desordenados — y no la falta de leyes — detienen madera conforme',
        paragraphsEs: [
          'Los grandes mayoristas europeos confirman que los permisos casi siempre existen en papel en el aserradero, pero la falta de estandarización obliga a sus equipos a descifrar adjuntos dispersos.',
          'Sustituir correos sueltos por un único archivo EUDR_DataPack_<ISO>_<BatchID>_<YYYYMMDD>.zip con doble Hoja de Portada (00_Batch_Cover_Sheet.pdf para auditoría humana + .json para ERP del comprador) reduce un volcado caótico de 500 MB a menos de 8 MB auditables en 5 minutos.'
        ],
        voice: {
          roleEs: 'Representante de mayorista europeo de madera',
          quoteEs:
            'Los proveedores envían la información en formatos muy dispares: documentos escaneados, formularios manuscritos, hojas de cálculo, archivos SIG. Esta falta de estandarización crea una carga enorme para los importadores.',
          takeawayEs: 'Un paquete limpio en 5 carpetas indexadas sin espacios diferencia de inmediato a tu aserradero.'
        },
        callout: {
          titleEs: 'La regla de los 5 minutos del comprador',
          bodyEs: 'Los compradores UE revisan decenas de lotes por semana. Un ZIP < 8 MB con doble Hoja de Portada (.pdf + .json) y nombres sin espacios pasa al frente de la cola.'
        }
      },
      'm8-ch2': {
        shortTitleEs: 'Caso RCA → Amberes',
        titleEs: 'Reparar un expediente RCA → Amberes en 48 h y Correo de transmisión',
        paragraphsEs: [
          'Vigila dos detalles tras el envío: (1) marcar «geoLocationConfidential = TRUE» en tu Hoja de Portada indica al comprador UE que oculte coordenadas a competidores aguas abajo (FAQ 3.6); (2) bajo la FAQ 5.8, si la masa final entregada difiere de la declarada (secado, cepillado, rotura), documenta y archiva esa explicación de variación durante 5 años.'
        ],
        table: {
          captionEs: 'Caso práctico: 5 defectos corregidos antes del corte de buque (500 MB → < 8 MB)',
          headersEs: ['Defecto del borrador', 'Corrección exacta en el paquete de datos'],
          rowsEs: [
            ['1. IMG_4921.jpg (foto al revés)', 'Enderezar, comprimir a PDF (< 2 MB) → CAR_2026_01_Waybill_Segregation.pdf (Carpeta 03).'],
            ['2. Concession_500MB.zip', 'Extraer solo parcelas reales aprovechadas → CAR_2026_01_CF_plots.geojson (1,42 MB, Carpeta 01).'],
            ['3. Peso bruto 24.100 kg (con palés)', 'Restar 1.700 kg de palés → 22.400 kg netWeight + 28,0 MTQ (Portada 00).'],
            ['4. Especie indicada solo como «Sapelli»', 'Añadir nombre científico completo: Entandrophragma cylindricum.'],
            ['5. scan01.pdf sin indexar + sin tránsito', 'Renombrar CAR_2026_01_Pillar03_HarvestPermit.pdf (Carpeta 02) + precintos Duala (Carpeta 03).']
          ]
        },
        explorable: {
          titleEs: 'Inspector de paquete de datos: ¿Frenará este archivo a tu comprador UE?',
          promptEs: 'Prueba 3 errores habituales de empaquetado antes de comprimir tu dossier:',
          states: [
            {
              id: 'gross_weight',
              labelEs: 'Declarar 24.100 kg brutos (incluyendo palés y flejes)',
              headlineEs: 'ERROR DE PESO — TRACES-NT exige masa neta sin embalaje',
              explanationEs:
                'Descuente siempre la tara de palés y flejes, y archiva cualquier nota de variación de humedad por secado (FAQ 5.8).'
            },
            {
              id: 'oversized_scan',
              labelEs: 'Adjuntar foto de 14 MB llamada «permis été n°1.jpg»',
              headlineEs: 'ALERTA DE PORTAL — Supera 2 MB y lleva tildes/espacios',
              explanationEs:
                'Comprima en PDF <= 2 MB y normalice a ASCII limpio: CAR_2026_01_Pillar03_HarvestPermit.pdf.'
            },
            {
              id: 'clean_zip',
              labelEs: 'ZIP < 8 MB · 5 carpetas · Doble Portada (.pdf + .json) · Privacidad TRUE',
              headlineEs: 'LISTO PARA COMPRADOR — Ingestión sin fricción en la UE',
              explanationEs:
                'El importador UE sube tu GeoJSON (< 25 MB), marca geoLocationConfidential = TRUE y te devuelve el N.º de Referencia DDD (DDS).'
            }
          ]
        },
        deepDive: {
          titleEs: 'Correo bilingüe listo para enviar y Solicitud de privacidad',
          paragraphsEs: [
            'ES/EN — «Adjuntamos nuestro EUDR paquete de datos estandarizado (.zip) para el lote [BatchID] ([NetWeight] kg / [Volume] m³), con Hoja de Portada Anexo II, GeoJSON WGS84 de 6 decimales validado (< 25 MB), archivos indexados de los 8 pilares Art. 2(40) y registros volumétricos/de tránsito. Según la FAQ EUDR 3.6, solicitamos activar geoLocationConfidential = TRUE en TRACES-NT y compartir el N.º de Referencia DDS para nuestro archivo de 5 años.»',
            'FR — « Veuillez trouver ci-joint notre dossier EUDR standardisé (.zip) pour le lot [BatchID] ([PoidsNet] kg / [Volume] m³), comprenant la fiche Annexe II, le GeoJSON WGS84 à 6 décimales (< 25 Mo), les preuves indexées des 8 piliers Art. 2(40) et les registres de rendement/transit. Conformément à la FAQ EUDR 3.6, nous vous prions d’activer geoLocationConfidential = TRUE dans TRACES-NT et de nous communiquer le N° de référence DDS pour notre archivage de 5 ans. »'
          ]
        },
        quickCheck: {
          personaEs: 'Coordinador de exportación en aserradero',
          questionEs: 'Su contenedor pesa 24.100 kg brutos, incluidos 1.700 kg de palés y flejes. ¿Qué netWeight declara en la Hoja de Portada Anexo II?',
          options: [
            { id: 'gross_24100', labelEs: '24.100 kg (peso bruto del conocimiento de embarque)' },
            { id: 'net_22400', labelEs: '22.400 kg (masa neta de madera excluyendo palés y flejes)' },
            { id: 'round_25000', labelEs: '25.000 kg como margen de seguridad' }
          ],
          explanationEs: 'TRACES-NT exige la masa neta real de la madera (netWeight) sin embalaje. Si el secado reduce ligeramente el peso, guarde una nota explicativa 5 años (FAQ 5.8).'
        }
      }
    },
    takeawaysEs: [
      '5 carpetas indexadas + doble Hoja de Portada (.pdf + .json) + nombres de archivo ASCII sin espacios.',
      'Excluya siempre los palés del netWeight (kg) y mantén cada PDF escaneado bajo 2 MB.',
      'En el taller práctico, corrige los 5 defectos y genera tu archivo .ZIP sin conexión.'
    ]
  },

  9: {
    subtitleEs:
      'Promesa vinculante Art. 4(3), 7 bloques Anexo II, Multilote (1 año) vs. declaración principal (declaración principal (Group Head) > 25 MB), ciclo de 7 estados y 4 bloqueos de 72 horas',
    executiveSummaryEs:
      'Una DDS no es un trámite aduanero rutinario: es una declaración jurídica vinculante (Art. 4(3)) cuyo Número de Referencia debe obtenerse ANTES de presentar la declaración aduanera en la UE (Art. 26(4)). Este módulo contrasta estrategias Única, Multilote (12 meses) y declaración principal (Group Head) (>25 MB — que bloquea los miembros en GROUPED sin sumar pesos automáticamente) y detalla los 4 candados dentro de la ventana de 72 horas.',
    storyBridgeEs:
      'Bloque 4 · Capítulo 9: Tu paquete de datos llega al importador europeo (o tú despachas en DDP). Antes de hacer clic en TRACES-NT, dominemos la mecánica legal y el ciclo de vida de una Declaración de Diligencia Debida (DDS).',
    learningGoalsEs: [
      'Comprender la promesa legal en 3 partes del Art. 4(3) y las ventanas de presentación (post-cosecha, preaduana)',
      'Verificar los 7 bloques obligatorios Anexo II y la regla de no duplicar DDS (FAQ 5.19)',
      'Elegir con seguridad entre DDD única, Multilote (12 meses) y declaración principal (Group Head) (>25 MB, inmutabilidad GROUPED)',
      'Navegar los 7 estados del ciclo de vida, 4 bloqueos de 72 horas y diferencia entre N.º de Referencia y Verificación'
    ],
    chapters: {
      'm9-ch1': {
        shortTitleEs: 'Promesa Art. 4(3)',
        titleEs: 'Una promesa legal vinculante (Art. 4(3)) y los 7 bloques obligatorios del Anexo II',
        paragraphsEs: [
          'Presentar una DDD (DDS) vincula legalmente al operador en 3 puntos: diligencia debida completada (Art. 8), riesgo nulo o despreciable constatado (Art. 3a y 3b) y plena responsabilidad jurídica. Calendario estricto: los árboles ya deben estar cosechados antes de presentar (FAQ 5.21), y el Número de Referencia debe obtenerse ANTES de presentar la declaración aduanera UE (FAQ 5.20).',
          'Nota (FAQ 5.19): el mismo operador no puede cubrir la misma madera física con varias DDD, y los 7 bloques Anexo II (EORI, Actividad IMPORT/EXPORT/DOMESTIC sin TRADE, Código SA, Nombre común + latín EPPO, netWeight kg sin palés, GeoJSON <= 25 MB, geoLocationConfidential) deben coincidir con aduana.'
        ]
      },
      'm9-ch2': {
        shortTitleEs: 'Agrupación y 72 h',
        titleEs: 'Multilote (1 año) vs. declaración principal (declaración principal (Group Head) > 25 MB) y los 4 bloqueos duros de 72 horas',
        paragraphsEs: [
          'No confundas: (1) una DDD (DDS) Multilote cubre varios contenedores hasta 12 meses, pero cualquier medida oficial afecta a todos los lotes vinculados; (2) una declaración principal (declaración principal (Group Head)) agrupa hasta 1.000 DDS AVAILABLE (2.000 en API V3) cuando el GeoJSON supera 25 MB — pero los miembros pasan a estado GROUPED (inmutables) y TRACES-NT NO suma automáticamente los pesos netos en la declaración principal (declaración principal (Group Head)).',
          'Ciclo de vida: NEW → DRAFT → SUBMITTED → AVAILABLE (autoarchivado a los 6 meses). Una vez AVAILABLE, los operadores tienen 72 horas para enmendar o retirar — salvo que se active antes uno de los 4 bloqueos duros.'
        ],
        table: {
          captionEs: 'Comparativa: DDD única vs. multilote (12 meses) vs. declaración principal (declaración principal (Group Head) > 25 MB)',
          headersEs: ['Estructura', 'Cuándo usarla', 'Trampa principal a evitar'],
          rowsEs: [
            ['DDD única', '1 envío o conocimiento de embarque (< 25 MB GeoJSON)', 'No presentes nunca 2 DDD distintas para la misma madera física'],
            ['DDD multilote', 'Envíos repetidos del mismo origen y especie (máx. 12 meses)', 'Una alerta oficial sobre 1 contenedor bloquea toda la DDD'],
            ['Declaración principal (declaración principal (Group Head))', 'Polígonos > 25 MB divididos en DDD miembro', 'Las miembro quedan bloqueadas como GROUPED; introduce el netWeight total a mano']
          ]
        },
        explorable: {
          titleEs: 'Simulador del ciclo de vida DDD (DDS): ¿Aún puedes corregir este error?',
          promptEs: 'Haz clic en un escenario posterior a la presentación para ver la respuesta exacta de TRACES-NT:',
          states: [
            {
              id: 'pre_customs_24 h',
              labelEs: '24 h tras envío · Antes del despacho aduanero',
              headlineEs: 'ENMIENDA PERMITIDA (Conserva el mismo N.º de Referencia)',
              explanationEs:
                '24 h <= 72 h, estado AVAILABLE, sin bloqueo aduanero: netWeight se actualiza limpiamente en el acto.'
            },
            {
              id: 'customs_lock_29 h',
              labelEs: '29 h tras envío · Ya declarado en aduana',
              headlineEs: 'BLOQUEADO — Bloqueo Aduanero permanente (Customs Lock)',
              explanationEs:
                'Incluso a las 29 h (< 72 h), introducir el N.º de Referencia en una declaración aduanera UE activa un bloqueo irrevocable.'
            },
            {
              id: 'grouped_member',
              labelEs: '40 h tras envío · Miembro dentro de una declaración principal (declaración principal (Group Head))',
              headlineEs: 'BLOQUEADO — EUDR-GROUPING-NOT-ALLOWED-ON-AMEND (GROUPED)',
              explanationEs:
                'Una vez vinculado a una declaración principal (declaración principal (Group Head)), las declaraciones miembro pasan a GROUPED y no pueden editarse ni retirarse por separado.'
            }
          ]
        },
        deepDive: {
          titleEs: 'Referencia rápida: declaración principal (declaración principal (Group Head) > 25 MB) y N.º de Referencia vs. Verificación',
          paragraphsEs: [
            '1. Dos códigos distintos (FAQ 3.6.1): el Número de Referencia (p. ej., 26EU0019283746) es obligatorio en aduana y para el cliente aguas abajo. El Número de Verificación es un código de seguridad opcional que desbloquea la geometría oculta — compártalo solo si se exige expresamente.',
            '2. Regla dla declaración principal (declaración principal (Group Head)) (User Guide §7): cuando las parcelas superan 25 MB, divida en DDD miembro (< 25 MB cada una), vincúlelas bajo una declaración principal (declaración principal (Group Head)) y ESCRIBA MANUALMENTE el netWeight (kg) total en la declaración principal (declaración principal (Group Head)) — TRACES-NT nunca suma automáticamente los pesos de los miembros.'
          ]
        },
        callout: {
          titleEs: 'La declaración principal (declaración principal (Group Head)) nunca suma pesos automáticamente',
          bodyEs: 'Al vincular 3 declaraciones miembro en una declaración principal (declaración principal (Group Head)) (> 25 MB), debe escribir manualmente el netWeight (kg) total en la declaración principal (declaración principal (Group Head)) — y los miembros quedan bloqueados como GROUPED.'
        },
        quickCheck: {
          personaEs: 'Importador PYME en Róterdam',
          questionEs: 'Presentaste una DDD (DDS) hace 29 horas (dentro de la ventana de 72 h), pero tu agente aduanero ya incluyó el N.º de Referencia en la declaración de importación. ¿Aún puedes corregir el peso neto?',
          options: [
            { id: 'yes_72 h', labelEs: 'Sí, porque 29 horas sigue dentro de la ventana de 72 horas.' },
            { id: 'no_customs_lock', labelEs: 'No: introducir el N.º de Referencia en aduana activa un bloqueo aduanero permanente.' },
            { id: 'create_second', labelEs: 'Sí, presentando una segunda DDS duplicada para la misma madera.' }
          ],
          explanationEs: 'Introducir el N.º de Referencia en la declaración aduanera UE activa un bloqueo inmediato (Customs Lock), anulando la ventana de 72 h.'
        }
      }
    },
    takeawaysEs: [
      'Obtén el N.º de Referencia antes de aduana; compartir el N.º de Verificación es opcional (FAQ 3.6.1).',
      'En una declaración principal (declaración principal (Group Head)) (> 25 MB), introduce siempre manualmente los totales de netWeight.',
      'En el taller práctico, repara 3 expedientes DDS rotos y prueba la puerta del ciclo de vida de 72 h.'
    ]
  },

  10: {
    subtitleEs:
      'Portales Acceptance vs. Production, seguridad EU Login (sin SMS), formulario DDS en 7 partes, Copy As New, auditorías de 2 semanas y bucle +48 h',
    executiveSummaryEs:
      'Incluso con permisos y GeoJSON impecables, errores administrativos en TRACES-NT (correo genérico export@, 2FA por SMS, espacios en Referencia Interna o Lugar de Actividad erróneo) pueden congelar contenedores. Este módulo guía a importadores PYME UE y exportadores DDP (con vista previa sin EORI para vendedores FOB/CIF) por el entorno de pruebas Acceptance, el formulario V3 en 7 partes y el bucle de verificación/bloqueo a +48 h.',
    storyBridgeEs:
      'Capítulo 10: Entremos en el Sistema de Información UE (TRACES-NT) — en un simulador en Modo Seguro basado en el servidor oficial Acceptance para entrenar sin riesgo legal.',
    learningGoalsEs: [
      'Aplicar el filtro por rol (FOB/CIF = solo vista previa; Importador UE / DDP = ejecución completa)',
      'Separar los portales independientes Acceptance y Production y seguir las 4 reglas de EU Login',
      'Recorrer las 7 secciones del formulario V3, el límite de 50 borradores y «Copy As New»',
      'Ejecutar la Verificación de Declaración (PDF 5 años) y prepararse para auditorías de 2 semanas'
    ],
    chapters: {
      'm10-ch1': {
        shortTitleEs: 'Reglas EU Login',
        titleEs: 'Portales Acceptance vs. Production y las 4 reglas innegociables de EU Login',
        paragraphsEs: [
          'La Comisión Europea opera dos entornos sin conexión entre sí: el entorno de pruebas Acceptance (acceptance.eudr.webcloud.ec.europa.eu/tracesnt/) y Production real (eudr.webcloud.ec.europa.eu/tracesnt/). Las cuentas NO se sincronizan entre ambos.',
          'Cuatro reglas frenan el alta: (1) solo correo nominal personal (nunca info@ ni export@; enlace de contraseña caduca en 90 min); (2) 2FA por SMS está RECHAZADO (usa la app EU Login Mobile); (3) busca siempre en «Actors» antes de pulsar «+ Create a new operator»; (4) los exportadores DDP se registran como «Operator» (nunca Authorised Representative).'
        ],
        table: {
          captionEs: 'Servidor Acceptance (pruebas) vs. Production (real) y reglas de EU Login',
          headersEs: ['Parámetro', 'Acceptance (entorno de pruebas)', 'Production (real)'],
          rowsEs: [
            ['Finalidad', 'Prácticas seguras sin efecto legal', 'Despacho aduanero real en la UE y responsabilidad legal'],
            ['Sincronización', 'Sin enlace: las cuentas no se transfieren', 'Requiere perfil EORI / Operador verificado'],
            ['Correo y 2FA', 'Correo personal nominal + app EU Login (sin SMS)', 'Correo personal nominal + app EU Login (sin SMS)']
          ]
        },
        explorable: {
          titleEs: 'Probador EU Login y V3: ¿Funcionará esta configuración en TRACES-NT?',
          promptEs: 'Prueba 3 configuraciones típicas antes de crear tu cuenta real en Production:',
          states: [
            {
              id: 'generic_sms',
              labelEs: 'Buzón compartido export@aserradero.cm + 2FA por SMS',
              headlineEs: 'BLOQUEADO — Correo genérico y SMS rechazados por EU Login',
              explanationEs:
                'Registra un correo nominal por empleado y configure la app EU Login Mobile (o llave de seguridad FIDO2).'
            },
            {
              id: 'bad_ref_place',
              labelEs: 'Ref. Interna «Lot Duala 01» + Lugar de Actividad = Camerún',
              headlineEs: 'RECHAZADO — Espacios prohibidos y Lugar de Actividad erróneo',
              explanationEs:
                'Quita espacios (CM-SAP-2026-01, <= 35 car.) e indica el Estado miembro UE de entrada aduanera (p. ej., BE o NL) en el Campo 4.'
            },
            {
              id: 'clean_v3',
              labelEs: 'Correo nominal + App EU Login + Ref. sin espacios + Entrada BE',
              headlineEs: 'CONFORME — Listo para enviar y guardar PDF de verificación 5 años',
              explanationEs:
                'Nada más enviar, pulsa «Generate Pdf» y archiva el registro de verificación durante 5 años junto con tu paquete de datos.'
            }
          ]
        },
        callout: {
          titleEs: 'Vendedores FOB/CIF: no necesitan cuenta en TRACES-NT',
          bodyEs: 'Si vendes FOB Duala/Bata o CIF Amberes, tú no presentas en TRACES-NT. Tu tarea es entregar un paquete de datos limpio al comprador UE y archivar su N.º de Referencia.'
        }
      },
      'm10-ch2': {
        shortTitleEs: 'Formulario V3 y 2 sem.',
        titleEs: 'Anatomía del formulario V3 en 7 partes, Copy As New y auditorías en 2 semanas',
        paragraphsEs: [
          'Errores administrativos frecuentes: Referencia Interna (máx. 35 caracteres en V3) con CERO espacios (use CAR-SAPELLI-2026-01); Campo 4 (Lugar de Actividad) es el Estado miembro de entrada en la UE (p. ej. BE, NL), NO Camerún/RCA; máx. 50 borradores simultáneos; no hay carpeta de plantillas — pulsa «Copy As New» para clonar envíos recurrentes.',
          'El autoarchivado del portal a los 6 meses NO sustituye la retención legal: descarga el PDF de verificación y archiva localmente tu expediente completo al menos 5 años (Art. 12(5)).'
        ],
        voice: {
          roleEs: 'Representante de Autoridad Competente de Estado miembro UE',
          quoteEs:
            'Tendrán un plazo de dos semanas: primero reciben la orden de examen y luego los datos de acceso al Portal de Servicio. Recuerden que son controles ex-post tras la puesta en el mercado para evitar retenciones aduaneras.',
          takeawayEs: 'Archivar tu PDF de Verificación junto al paquete de datos del Módulo 8 convierte una auditoría de 2 semanas en una subida de 10 minutos.'
        },
        deepDive: {
          titleEs: 'Referencia de los 7 campos del formulario DDS V3 (TRACES-NT)',
          paragraphsEs: [
            '1. Tipo de actividad (Import / Domestic / Export) — 2. Referencia interna (<= 35 car., cero espacios) — 3. Datos del Operador (autocompletados desde EU Login/EORI) — 4. Lugar de actividad (Estado miembro de entrada aduanera UE, p. ej. BE/NL/FR/ES) — 5. Producto (código SA 4–6 dígitos, nombre común + científico en latín, netWeight kg + m³) — 6. Geolocalización (GeoJSON < 25 MB + geoLocationConfidential = TRUE si se solicita) — 7. Declaración legal y Envío (AVAILABLE → Generate Pdf).'
          ]
        },
        quickCheck: {
          personaEs: 'Declarante de exportación DDP',
          questionEs: 'Al rellenar una DDD (DDS) V3 para Sapelli camerunés que entra por Amberes, ¿qué país va en el Campo 4 (Lugar de Actividad)?',
          options: [
            { id: 'cameroon_harvest', labelEs: 'Camerún (país de corta y aserradero)' },
            { id: 'belgium_entry', labelEs: 'Bélgica (BE — Estado miembro UE de despacho aduanero)' },
            { id: 'car_transit', labelEs: 'Cualquier país de tránsito CEMAC' }
          ],
          explanationEs: 'En TRACES-NT, Lugar de Actividad es el Estado miembro UE donde se realiza el despacho aduanero (p. ej., BE, NL, FR, ES).'
        }
      }
    },
    takeawaysEs: [
      'FOB/CIF: no necesita cuenta TRACES-NT. DDP / Importador UE: primero Acceptance, correo personal, 2FA sin SMS.',
      'Ref. Interna sin espacios (<= 35 car.), Lugar de Actividad = puerto de entrada UE y verificar pesos ANTES de aduana.',
      'En el taller práctico, corrija un borrador fallido y ejecuta el bucle de Verificación y Bloqueo +48 h.'
    ]
  },

  11: {
    subtitleEs:
      'Proteger el flujo de caja sin prima automática de precio: 4 cláusulas contractuales bilingües, cofinanciación Art. 11(1) y financiación Banco Mundial SCBFE',
    executiveSummaryEs:
      'Los compradores europeos no pagan prima automática por EUDR (0–10 % histórico en FSC/PEFC) mientras temen multas del Art. 25 (>=4 % de facturación UE) y demoras portuarias diarias. Este módulo ofrece 4 cláusulas contractuales equilibradas, una guía de cofinanciación Art. 11(1) y los términos verificados de SCBFE Fase 1 (MPA de 1.020 M USD, aprobado el 31 de marzo de 2026) — sin prometer recortes ficticios de tasas de interés.',
    storyBridgeEs:
      'Capítulo 11: Ya sabe preparar y presentar expedientes impecables. Protejamos ahora la liquidez de tu aserradero frente a adendas unilaterales de compradores y desbloqueemos financiación SCBFE del Banco Mundial.',
    learningGoalsEs: [
      'Comprender la presión sobre márgenes (cero prima automática al consumidor) y el mínimo sancionador >= 4 % facturación UE (Art. 25)',
      'Negociar 4 cláusulas (plazo 5–7d, geoLocationConfidential = TRUE, reparto de demoras según culpa, Art. 11(1))',
      'Invocar el Art. 11(1) para lograr cofinanciación del comprador en mapeo GPS y auditorías independientes',
      'Ubicar las ventanillas verificadas SCBFE (PCG NGIF 60/70 % en RCA, Subvenciones 50 % Camerún/Congo) y salvaguardias ESF'
    ],
    chapters: {
      'm11-ch1': {
        shortTitleEs: '4 Cláusulas clave',
        titleEs: 'Presión de márgenes, multas >= 4 % y 4 cláusulas contractuales esenciales',
        paragraphsEs: [
          'La evidencia del mercado es clara: el consumidor europeo no paga una prima automática EUDR. Entretanto, el temor a multas del Art. 25 (>=4 % de la facturación anual en la UE) y a demoras portuarias diarias durante retenciones de 3 días hábiles impulsa anexos contractuales muy agresivos.',
          'Negocia 4 cláusulas equilibradas (tabla inferior) e invoque el último párrafo del Artículo 11(1) (FAQ 1.11), que reconoce formalmente el apoyo financiero y técnico del comprador a tus proveedores como medida oficial de mitigación de riesgos.'
        ],
        voice: {
          roleEs: 'Representante de una federación europea de comercio de madera',
          quoteEs:
            'Todo el mundo habla del 4 % de facturación. Una empresa europea mediana dijo públicamente: «Puedo soportarlo una vez; a la segunda nos borran del mapa». Y el barco parado cuesta dinero cada día mientras el consumidor paga cero prima.',
          takeawayEs: 'Separa tus obligaciones de paquete de datos aguas arriba de una responsabilidad ilimitada por demoras portuarias en la UE.'
        },
        table: {
          headersEs: ['Cláusula', 'Resumen modelo en Francés', 'Resumen modelo en Inglés'],
          rowsEs: [
            [
              '1. Plazo previo',
              'Remise du Data Pack 5–7j avant embarquement FOB/CIF ; l’Acheteur dépose la DDR.',
              'Seller delivers Data Pack 5–7 days pre-loading (FOB/CIF); Buyer files DDS.'
            ],
            [
              '2. Privacidad',
              'L’Acheteur active geoLocationConfidential = TRUE et ne divulgue ni parcelles ni N° Vérif.',
              'Buyer sets geoLocationConfidential = TRUE; no 3rd-party plot or token disclosure.'
            ],
            [
              '3. Reparto demoras',
              'Partage selon la faute : Vendeur si Data Pack défectueux ; Acheteur si DDR tardive ou contrôle de routine.',
              'Fault-based split: Seller if Data Pack defective; Buyer if late DDS or routine check.'
            ],
            [
              '4. Art. 11(1) y 5 años',
              'Archivage 5 ans par le Vendeur ; cofinancement GPS/audit par l’Acheteur (Art. 11(1)).',
              '5-year Seller record retrieval; Buyer co-funds initial GPS mapping/audit (Art. 11(1)).'
            ]
          ]
        },
        explorable: {
          titleEs: 'Prueba de estrés contractual: ¿Debe firmar tu aserradero esta adenda?',
          promptEs: 'Haz clic en un borrador de cláusula del comprador UE para ver su impacto en tu caja:',
          states: [
            {
              id: 'unlimited_demurrage',
              labelEs: '«El Vendeur paga el 100 % de demoras portuarias y multas Art. 25»',
              headlineEs: 'ALERTA DE RECHAZO — Responsabilidad ilimitada fuera de tu control',
              explanationEs:
                'Controles rutinarios aleatorios (1 %/3 %/9 %) o retrasos del comprador al presentar la DDD (DDS) no pueden trasladarse a un aserradero FOB/CIF.'
            },
            {
              id: 'public_coords',
              labelEs: '«El Comprador puede publicar libremente tus polígonos y N.º Verificación»',
              headlineEs: 'RIESGO COMERCIAL — Exige geoLocationConfidential = TRUE',
              explanationEs:
                'La FAQ 3.6 permite ocultar las coordenadas de origen a competidores aguas abajo sin ocultarlas a las autoridades.'
            },
            {
              id: 'balanced_art11',
              labelEs: 'Reparto según culpa + Plazo 5–7d + Cofinanciación Art. 11(1)',
              headlineEs: 'ACUERDO EQUILIBRADO — Protege flujo de caja y cumplimiento',
              explanationEs:
                'Cada parte responde por su propia falta, y la coinversión del comprador en GPS/auditoría cuenta formalmente como mitigación Art. 11(1).'
            }
          ]
        },
        quickCheck: {
          personaEs: 'Propietario de aserradero exportador',
          questionEs: 'Un comprador UE exige que tu aserradero pague el 100 % de las demoras portuarias, incluso si aduana retiene el buque por un control aleatorio (1 % / 3 % / 9 %). ¿Qué contracláusula es justa?',
          options: [
            { id: 'accept_100', labelEs: 'Aceptar el 100 % de las demoras para conservar el contrato.' },
            { id: 'fault_based', labelEs: 'Reparto según culpa: Vendedor paga si el paquete de datos es defectuoso; Comprador si la DDD (DDS) es tardía o hay control aleatorio.' },
            { id: 'double_price', labelEs: 'Exigir una prima obligatoria del 30 % al consumidor bajo el EUDR.' }
          ],
          explanationEs: 'Un aserradero FOB/CIF no controla la presentación tardía de la DDD (DDS) ni controles aleatorios en la UE. El reparto según culpa protege tu liquidez.'
        }
      },
      'm11-ch2': {
        shortTitleEs: 'Financiación SCBFE',
        titleEs: 'Financiación SCBFE Fase 1 del Banco Mundial (P505923) y Salvaguardias ESF',
        paragraphsEs: [
          'Aprobado el 31 de marzo de 2026 (MPA 1.020 M USD; 394,83 M USD Fase 1 en Camerún, RCA, Congo, CEMAC/COMIFAC; Gabón Fase 2; RDC Fase 3), SCBFE combina 26,25 M USD en trazabilidad nacional con más de 64 M USD de apoyo directo en el Componente 3.',
          'Regla de precisión: nunca prometas una reducción garantizada de tasas de interés bancarias por una garantía de crédito — apóyese únicamente en parámetros verificados del PAD (cobertura 60 %/70 % mujeres-jóvenes, comisión 2,0–2,5 %, 0 % comisión compromiso, stop-loss 12 %) y las 3 salvaguardias ESF.'
        ],
        chart: {
          titleEs: 'Asignaciones IDA clave de SCBFE Fase 1 del Banco Mundial (Millones USD)',
          bars: [
            { labelEs: 'Trazabilidad nacional y cert. (CM, CG, CF)' },
            { labelEs: 'Parques de Servicios de Madera — Camerún' },
            { labelEs: 'Parques de Servicios de Madera — Rep. del Congo' },
            { labelEs: 'Subvenciones compartidas 50 % (CM + CG)', noteEs: '+6 M USD capital privado movilizado' },
            { labelEs: 'Centros de Intercambio de Madera (Congo)' },
            { labelEs: 'Garantía de Crédito Madera NGIF (RCA)', noteEs: '60 % PYME / 70 % mujeres-jóvenes' }
          ]
        },
        deepDive: {
          titleEs: 'Las 3 salvaguardias ESF del Banco Mundial exigidas para acceder a SCBFE',
          paragraphsEs: [
            'Toda PYME que solicite Subvenciones del 50 % (Camerún/Congo) o Garantías NGIF (RCA) debe cumplir 3 reglas del Marco Ambiental y Social (ESF) del PAD P505923:',
            '1. Propiedad de datos de geolocalización: los polígonos financiados permanecen bajo propiedad transparente y accesible para la PYME/productor. 2. CLPI / ESS7: Consentimiento Libre, Previo e Informado documentado cuando las parcelas toquen territorios indígenas o locales. 3. Inclusión de pequeños productores: la financiación debe ampliar — nunca excluir — a pequeños aserraderos y bosques comunitarios conformes.'
          ]
        },
        callout: {
          titleEs: 'Nunca prometa recortes automáticos de tasas bancarias',
          bodyEs: 'Las garantías SCBFE/NGIF cubren el 60 % del principal (70 % mujeres/jóvenes) con 0 % de comisión de compromiso, pero el tipo de interés se negocia con cada banco local.'
        }
      }
    },
    takeawaysEs: [
      'El EUDR asegura acceso al mercado sin prima automática: proteja tus márgenes mediante contrato.',
      'Combina cofinanciación Art. 11(1) del comprador con instrumentos verificados SCBFE (PCG 60/70 % RCA; subvenciones 50 % CM/CG).',
      'En el taller práctico, negocia 4 rondas frente a un comprador UE y exporta tu resumen contractual.'
    ]
  },

  12: {
    subtitleEs:
      'Aprovechar FSC, PEFC/PAFC y OLB sin el mito de la «Vía Verde», Puntuación Final en 5 pilares y Parques de Servicios de Madera SCBFE',
    executiveSummaryEs:
      'La certificación de terceros (FSC / FSC Trace, PEFC / PAFC >4 M ha, Bureau Veritas OLB, TLV, PBN) aporta auditorías sociales/CLPI que los satélites no ven, pero NUNCA crea una «vía verde» que exima del GeoJSON de parcela (Art. 8). Este módulo final detalla los 5 filtros de la Guía UE, el Índice de Preparación en 5 pilares (bloqueo duro del 30 % en GeoJSON), tasas de superficie diferenciadas (300 vs. 900 FCFA/ha) y 50 M USD en infraestructura compartida SCBFE.',
    storyBridgeEs:
      'Capítulo 12 (Final): Has recorrido toda la cadena desde la parcela de corta hasta el contrato. Maximicemos tus certificaciones existentes sin caer en la «Trampa del Certificado» y aprovechemos la infraestructura pública.',
    learningGoalsEs: [
      'Aplicar los 5 criterios de la Guía UE (C(2026) 3896) y rechazar esquemas de autodeclaración',
      'Entender la ponderación del Índice de Preparación (40 % asistido por auditoría vs. 30 % bloqueo duro GeoJSON)',
      'Orientarse entre esquemas regionales (FSC Trace, PAFC/ATIBT GIZ TTT, OLB Duala) y repositorios UE',
      'Localizar Parques de Servicios de Madera SCBFE, Centros de Intercambio e incentivos fiscales (300 vs. 900 FCFA/ha)'
    ],
    chapters: {
      'm12-ch1': {
        shortTitleEs: 'Sin Vía Verde',
        titleEs: 'Por qué la certificación nunca crea una «Vía Verde» y los 5 filtros de la Guía UE',
        paragraphsEs: [
          'La Comisión Europea, la BLE alemana, las autoridades belgas y FSC International coinciden: los esquemas voluntarios auditan más de 70 requisitos de campo (sociales, biodiversidad, CLPI) invisibles por satélite y ayudan en el Art. 10 — pero NUNCA eximen de la responsabilidad del Art. 8 ni del GeoJSON de parcela. En junio de 2026, DG Environment confirmó dos próximos repositorios de referencia UE.',
          'Desconfíe de software genérico de «caja negra» creado sin experiencia forestal tropical: verifica que comprenda los títulos AAC/UFA/CFAD de la Cuenca del Congo y la segregación física.'
        ],
        voice: {
          roleEs: 'Auditor independiente de certificación y especialista en trazabilidad',
          quoteEs:
            'Hace cinco años solo dos o tres construíamos software de diligencia debida; hoy hay cientos — algunos creados por personas que nunca han pisado un bosque tropical y no entienden nada de falsificación documental local.',
          takeawayEs: 'Combina auditorías de campo creíbles (FSC, PAFC, OLB) con verificación estricta de GeoJSON por parcela.'
        },
        chart: {
          titleEs: 'Ponderación final de preparación (100 % — Bloqueo duro GeoJSON 30 %)',
          bars: [
            { labelEs: '2. GeoJSON de parcela (BLOQUEO DURO — nunca autocompletado)' },
            { labelEs: '3. Segregación y Tránsito (Asistido por CdC)' },
            { labelEs: '4. Legalidad Art. 2(40) y Mitigación (Asistido por auditoría)' },
            { labelEs: '1. Elegibilidad y Rol (M1–M3)' },
            { labelEs: '5. Preparación paquete de datos / DDD (M8–M10)' }
          ]
        },
        explorable: {
          titleEs: 'Detector de mitos de Certificación: ¿Hasta dónde le llevan FSC / PAFC / OLB?',
          promptEs: 'Haz clic en una combinación certificado + expediente para ver el veredicto del Panel Final:',
          states: [
            {
              id: 'fsc_no_geo',
              labelEs: 'FSC activo + Mapa global de concesión UFA (sin parcelas de corta)',
              headlineEs: 'BLOQUEADO (BLOQUEO DURO 30 %) — Cero «Vía Verde» FSC',
              explanationEs:
                'FSC agiliza las pruebas de legalidad y CdC (Ámbar), pero NUNCA desbloquea el requisito obligatorio de GeoJSON por parcela.'
            },
            {
              id: 'olb_70_30',
              labelEs: '70 % OLB verificado + 30 % madera local sin GPS',
              headlineEs: 'DESCALIFICADO — La mezcla por porcentaje o crédito está prohibida',
              explanationEs:
                'El 100 % de la madera física del envío debe contar con polígonos de parcela validados y legalidad Art. 2(40).'
            },
            {
              id: 'pafc_plus_geo',
              labelEs: 'Segregación física PAFC/FSC + GeoJSON AAC validado + paquete de datos completo',
              headlineEs: 'VERDE (>= 85 %) — Listo para comprador UE y auditoría BLE/NVWA',
              explanationEs:
                'La certificación refuerza la evaluación de riesgo Art. 10 mientras el GeoJSON validado despeja todos los bloqueos.'
            }
          ]
        },
        callout: {
          titleEs: 'Acelerador del 40 %, nunca «Vía Verde»',
          bodyEs: 'FSC, PAFC u OLB aceleran la segregación en aserradero (20 %) y la legalidad (20 %), pero el GeoJSON por parcela (30 %) sigue siendo un candado obligatorio.'
        },
        table: {
          captionEs: 'Esquemas activos en la Cuenca del Congo: qué cubren vs. qué sigue siendo obligatorio',
          headersEs: ['Esquema', 'Fortaleza en campo', 'Sigue siendo obligatorio para el EUDR'],
          rowsEs: [
            ['FSC / FSC Trace', 'Manejo sostenible + auditorías sociales/CLPI (>70 criterios)', 'GeoJSON por parcela AAC + DDS en TRACES-NT'],
            ['PEFC / PAFC (>4M ha)', 'Cadena de custodia regional y apoyo ATIBT', 'Polígonos GPS 6 decimales + segregación física 100 %'],
            ['OLB / TLV / PBN', 'Legalidad verificada y cadena de custodia en aserradero', 'Prueba cero deforestación post-2020 + GeoJSON por parcela']
          ]
        }
      },
      'm12-ch2': {
        shortTitleEs: 'Parques e Impuestos',
        titleEs: 'Infraestructura pública compartida SCBFE (50 M USD) e incentivos fiscales',
        paragraphsEs: [
          'Los pequeños aserraderos no tienen que financiar en solitario secaderos ni ventanillas de cumplimiento: SCBFE Fase 1 construye Parques de Servicios de Madera en Camerún (24 M USD, 2–3 parques) y Rep. del Congo (18,75 M USD) con secaderos colectivos, energía de biomasa, almacenamiento legal y ventanillas únicas — junto a 4 M USD para Centros de Intercambio en Congo y 3,25 M USD para el nuevo sistema forestal de RCA.',
          'Al mismo tiempo, las tasas nacionales de superficie diferenciadas — ~300 FCFA/ha para concesiones certificadas frente a hasta 900 FCFA/ha para no certificadas — ayudan a compensar el coste recurrente de las auditorías.'
        ],
        deepDive: {
          titleEs: 'Dos casos finales: «La Trampa del Certificado» (FSC Camerún) y «Mezcla Porcentual» (OLB Gabón)',
          paragraphsEs: [
            'Caso A (FSC Camerún → Hamburgo): Incluso con FSC válido cubriendo el 40 % del peso de preparación, enviar un shapefile de toda la concesión UFA en lugar de las parcelas AAC mantiene el GeoJSON (30 %) BLOQUEADO y provoca bloqueo BLE.',
            'Caso B (OLB Gabón): Un comprador propone «70 % certificado OLB / 30 % no certificado sin GPS». Dos errores fatales: Gabón (Bajo Riesgo) exige GeoJSON de parcela para el 100 % del lote, y el 30 % sin geolocalización descalifica todo el envío.'
          ]
        },
        quickCheck: {
          personaEs: 'Director de operaciones en Gabón',
          questionEs: 'Su concesión tiene certificado FSC activo. El comprador pide solo el límite global de la concesión UFA en lugar de los polígonos de parcelas anuales de corta (AAC). ¿Qué hace?',
          options: [
            { id: 'send_ufa_fsc', labelEs: 'Enviar el límite global UFA: el FSC exime del GeoJSON por parcela.' },
            { id: 'send_aac_plots', labelEs: 'Extraer y enviar los polígonos exactos de parcelas AAC aprovechadas: el GeoJSON sigue siendo obligatorio.' },
            { id: 'mix_70_30', labelEs: 'Declarar «70 % FSC / 30 % sin GPS» en la misma DDS.' }
          ],
          explanationEs: 'La certificación nunca crea una «vía verde»: exporta siempre polígonos exactos de parcelas aprovechadas cubriendo el 100 % de la madera física.'
        }
      }
    },
    takeawaysEs: [
      'FSC, PEFC/PAFC y OLB aceleran hasta el 40 % de la preparación (Ámbar), nunca el bloqueo duro del 30 % de GeoJSON.',
      'Solo los envíos con >= 85 % y cero bloqueos críticos logran estado Verde «Listo para comprador UE».',
      'En el taller práctico, prueba tus certificados y exporta tu plan de acción final en PDF.'
    ]
  }
};

export function applySpanishLessonOverlay(lesson: ModuleLesson): ModuleLesson {
  const overlay = SPANISH_LESSON_OVERLAY[lesson.moduleId];
  if (!overlay) return lesson;

  return {
    ...lesson,
    subtitleEn: overlay.subtitleEs,
    executiveSummaryEn: overlay.executiveSummaryEs,
    storyBridgeEn: overlay.storyBridgeEs,
    learningGoalsEn: overlay.learningGoalsEs,
    takeawaysEn: overlay.takeawaysEs,
    chapters: lesson.chapters.map((ch) => {
      const chOverlay = overlay.chapters[ch.id];
      if (!chOverlay) return ch;
      return {
        ...ch,
        shortTitleEn: chOverlay.shortTitleEs,
        titleEn: chOverlay.titleEs,
        paragraphsEn: chOverlay.paragraphsEs,
        keyPointsEn: chOverlay.keyPointsEs ?? ch.keyPointsEn,
        chart:
          ch.chart && chOverlay.chart
            ? {
                ...ch.chart,
                titleEn: chOverlay.chart.titleEs,
                bars: ch.chart.bars.map((bar, idx) => ({
                  ...bar,
                  labelEn: chOverlay.chart?.bars[idx]?.labelEs ?? bar.labelEn,
                  noteEn: chOverlay.chart?.bars[idx]?.noteEs ?? bar.noteEn
                }))
              }
            : ch.chart,
        table:
          ch.table && chOverlay.table
            ? {
                ...ch.table,
                captionEn: chOverlay.table.captionEs ?? ch.table.captionEn,
                headersEn: chOverlay.table.headersEs,
                rowsEn: chOverlay.table.rowsEs
              }
            : ch.table,
        voice:
          ch.voice && chOverlay.voice
            ? {
                ...ch.voice,
                roleEn: chOverlay.voice.roleEs,
                quoteEn: chOverlay.voice.quoteEs,
                takeawayEn: chOverlay.voice.takeawayEs
              }
            : ch.voice,
        explorable:
          ch.explorable && chOverlay.explorable
            ? {
                ...ch.explorable,
                titleEn: chOverlay.explorable.titleEs,
                promptEn: chOverlay.explorable.promptEs,
                states: ch.explorable.states.map((st) => {
                  const stOverlay = chOverlay.explorable?.states.find((s) => s.id === st.id);
                  return stOverlay
                    ? {
                        ...st,
                        labelEn: stOverlay.labelEs,
                        headlineEn: stOverlay.headlineEs,
                        explanationEn: stOverlay.explanationEs
                      }
                    : st;
                })
              }
            : ch.explorable,
        deepDive:
          ch.deepDive && chOverlay.deepDive
            ? {
                ...ch.deepDive,
                titleEn: chOverlay.deepDive.titleEs,
                paragraphsEn: chOverlay.deepDive.paragraphsEs,
                table:
                  ch.deepDive.table && chOverlay.deepDive.table
                    ? {
                        ...ch.deepDive.table,
                        headersEn: chOverlay.deepDive.table.headersEs,
                        rowsEn: chOverlay.deepDive.table.rowsEs
                      }
                    : ch.deepDive.table
              }
            : ch.deepDive,
        callout:
          ch.callout && chOverlay.callout
            ? {
                ...ch.callout,
                titleEn: chOverlay.callout.titleEs,
                bodyEn: chOverlay.callout.bodyEs
              }
            : ch.callout,
        quickCheck:
          ch.quickCheck && chOverlay.quickCheck
            ? {
                ...ch.quickCheck,
                personaEn: chOverlay.quickCheck.personaEs,
                questionEn: chOverlay.quickCheck.questionEs,
                explanationEn: chOverlay.quickCheck.explanationEs,
                options: ch.quickCheck.options.map((opt) => {
                  const optOverlay = chOverlay.quickCheck?.options.find((o) => o.id === opt.id);
                  return optOverlay ? { ...opt, labelEn: optOverlay.labelEs } : opt;
                })
              }
            : ch.quickCheck
      };
    })
  };
}
