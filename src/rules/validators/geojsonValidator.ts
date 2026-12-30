import * as turf from '@turf/turf';
import { eudrRules } from '../rulesLoader';

export type GeoErrorCategory =
  | 'SYNTAX_OR_FORMAT'
  | 'PAYLOAD_TOO_LARGE'
  | 'DISALLOWED_GEOMETRY'
  | 'SELF_INTERSECTION'
  | 'POLYGON_HOLES'
  | 'UNCLOSED_RING'
  | 'PRECISION_LT_6'
  | 'PRECISION_GT_6'
  | 'AREA_THRESHOLD_VIOLATION'
  | 'PROPERTY_TYPE_OR_CASE'
  | 'INVALID_COORDS_OR_COUNTRY'
  | 'MULTI_COUNTRY_SPLIT_REQUIRED';

export interface GeoValidationIssue {
  id: string;
  featureIndex: number;
  category: GeoErrorCategory;
  severity: 'error' | 'warning';
  pinCoord?: [number, number]; // [lon, lat] for Spatial Contiguity vertex/point pinning
  messageEn: string;
  messageFr: string;
  messageEs?: string;
  autoFixable: boolean;
}

export interface GeoValidationResult {
  valid: boolean;
  payloadBytes: number;
  plotCount: number;
  totalAreaHa: number;
  countriesFound: string[];
  issues: GeoValidationIssue[];
}

function countDecimals(num: number): number {
  const str = num.toString();
  if (str.includes('e-')) {
    const [, exp] = str.split('e-');
    return Number(exp) || 0;
  }
  const parts = str.split('.');
  return parts[1] ? parts[1].length : 0;
}

export function validateGeoJson(rawInput: string | object): GeoValidationResult {
  const rules = eudrRules.geolocationRules;
  const maxBytes = rules.maxDdsPayloadMegabytes * 1024 * 1024;
  const rawStr = typeof rawInput === 'string' ? rawInput : JSON.stringify(rawInput);
  const payloadBytes = new Blob([rawStr]).size;
  const issues: GeoValidationIssue[] = [];

  let parsed: any;
  if (typeof rawInput === 'string') {
    try {
      parsed = JSON.parse(rawInput);
    } catch {
      return {
        valid: false,
        payloadBytes,
        plotCount: 0,
        totalAreaHa: 0,
        countriesFound: [],
        issues: [
          {
            id: 'syntax-err',
            featureIndex: -1,
            category: 'SYNTAX_OR_FORMAT',
            severity: 'error',
            messageEn: 'Invalid JSON syntax. Please provide valid RFC 7946 GeoJSON.',
            messageFr: 'Syntaxe JSON invalide. Veuillez fournir un fichier GeoJSON RFC 7946 valide.',
            autoFixable: false
          }
        ]
      };
    }
  } else {
    parsed = rawInput;
  }

  if (payloadBytes > maxBytes) {
    issues.push({
      id: 'payload-limit',
      featureIndex: -1,
      category: 'PAYLOAD_TOO_LARGE',
      severity: 'error',
      messageEn: `Payload ${(payloadBytes / (1024 * 1024)).toFixed(2)} MB exceeds the ${rules.maxDdsPayloadMegabytes} MB TRACES-NT cap.`,
      messageFr: `La taille ${(payloadBytes / (1024 * 1024)).toFixed(2)} Mo dépasse le plafond TRACES-NT de ${rules.maxDdsPayloadMegabytes} Mo.`,
      messageEs: `El archivo de ${(payloadBytes / (1024 * 1024)).toFixed(2)} MB supera el límite de ${rules.maxDdsPayloadMegabytes} MB de TRACES-NT.`,
      autoFixable: true
    });
  }

  const features: any[] =
    parsed?.type === 'FeatureCollection' && Array.isArray(parsed.features)
      ? parsed.features
      : parsed?.type === 'Feature'
        ? [parsed]
        : [];

  if (features.length === 0) {
    issues.push({
      id: 'empty-features',
      featureIndex: -1,
      category: 'SYNTAX_OR_FORMAT',
      severity: 'error',
      messageEn: 'No GeoJSON features found.',
      messageFr: 'Aucune entité GeoJSON trouvée.',
      messageEs: 'No se encontraron entidades GeoJSON.',
      autoFixable: false
    });
  }

  let totalAreaHa = 0;
  const countriesSet = new Set<string>();

  features.forEach((feat, idx) => {
    const geom = feat?.geometry;
    const props = feat?.properties ?? {};
    if (!geom || !geom.type) {
      issues.push({
        id: `no-geom-${idx}`,
        featureIndex: idx,
        category: 'SYNTAX_OR_FORMAT',
        severity: 'error',
        messageEn: `Plot #${idx + 1} is missing geometry.`,
        messageFr: `La parcelle #${idx + 1} n'a pas de géométrie.`,
        messageEs: `A la parcela #${idx + 1} le falta la geometría.`,
        autoFixable: false
      });
      return;
    }

    if (rules.disallowedGeometryTypes.includes(geom.type)) {
      issues.push({
        id: `disallowed-${idx}`,
        featureIndex: idx,
        category: 'DISALLOWED_GEOMETRY',
        severity: 'error',
        messageEn: `${geom.type} is rejected by TRACES-NT. Use a closed Polygon (>4 ha) or Point (<=4 ha).`,
        messageFr: `${geom.type} est rejeté par TRACES-NT. Utilisez un Polygone fermé (>4 ha) ou un Point (<=4 ha).`,
        messageEs: `TRACES-NT rechaza ${geom.type}. Use un Polígono cerrado (> 4 ha) o un Punto (<= 4 ha).`,
        autoFixable: false
      });
      return;
    }

    // Property casing and type checks
    for (const key of Object.keys(props)) {
      const lower = key.toLowerCase();
      const expected = rules.acceptedOptionalProperties.find((p) => p.toLowerCase() === lower);
      if (expected && expected !== key) {
        issues.push({
          id: `case-${idx}-${key}`,
          featureIndex: idx,
          category: 'PROPERTY_TYPE_OR_CASE',
          severity: 'error',
          messageEn: `Property "${key}" must use exact PascalCase "${expected}".`,
          messageFr: `La propriété « ${key} » doit utiliser la casse exacte « ${expected} ».`,
          messageEs: `La propiedad «${key}» debe usar exactamente PascalCase «${expected}».`,
          autoFixable: true
        });
      }
    }

    if (props.Area !== undefined && typeof props.Area !== 'number') {
      issues.push({
        id: `area-str-${idx}`,
        featureIndex: idx,
        category: 'PROPERTY_TYPE_OR_CASE',
        severity: 'error',
        messageEn: `Area "${props.Area}" is a text string; TRACES-NT requires a numeric value (string evaluates to 0).`,
        messageFr: `Area « ${props.Area} » est du texte ; TRACES-NT exige un nombre (une chaîne vaut 0).`,
        messageEs: `Area «${props.Area}» es texto; TRACES-NT exige un número (una cadena vale 0).`,
        autoFixable: true
      });
    }

    if (props.ProducerCountry) {
      const iso = String(props.ProducerCountry);
      if (!/^[A-Z]{2}$/.test(iso)) {
        issues.push({
          id: `iso-${idx}`,
          featureIndex: idx,
          category: 'INVALID_COORDS_OR_COUNTRY',
          severity: 'error',
          messageEn: `ProducerCountry "${iso}" must be a 2-letter ISO code (e.g. CM, CF, CG, GA).`,
          messageFr: `ProducerCountry « ${iso} » doit être un code ISO à 2 lettres (ex. CM, CF, CG, GA).`,
          messageEs: `ProducerCountry «${iso}» debe ser un código ISO de 2 letras (p. ej. CM, CF, CG, GA, GQ).`,
          autoFixable: false
        });
      } else {
        countriesSet.add(iso);
      }
    }

    // Coordinate checks
    const checkCoord = (coord: number[], ringIdx = 0, ptIdx = 0) => {
      const [lon, lat] = coord;
      if (coord.length > 2 && !issues.some((i) => i.id === `z-coord-${idx}`)) {
        issues.push({
          id: `z-coord-${idx}`,
          featureIndex: idx,
          category: 'SYNTAX_OR_FORMAT',
          severity: 'error',
          pinCoord: [typeof lon === 'number' ? lon : 0, typeof lat === 'number' ? lat : 0],
          messageEn: `Plot #${idx + 1} contains 3D elevation/Z values. TRACES-NT requires 2D [lon, lat] coordinates only.`,
          messageFr: `La parcelle #${idx + 1} contient des coordonnées 3D (altitude Z). TRACES-NT exige uniquement 2D [lon, lat].`,
          messageEs: `La parcela #${idx + 1} incluye elevación 3D (Z). TRACES-NT exige únicamente coordenadas 2D [lon, lat].`,
          autoFixable: true
        });
      }
      if (
        typeof lon !== 'number' ||
        typeof lat !== 'number' ||
        lat < -90 ||
        lat > 90 ||
        lon < -180 ||
        lon > 180
      ) {
        issues.push({
          id: `bounds-${idx}-${ringIdx}-${ptIdx}`,
          featureIndex: idx,
          category: 'INVALID_COORDS_OR_COUNTRY',
          severity: 'error',
          pinCoord: [lon || 0, lat || 0],
          messageEn: `Coordinates [${lon}, ${lat}] out of WGS84 bounds.`,
          messageFr: `Coordonnées [${lon}, ${lat}] hors limites WGS84.`,
          messageEs: `Coordenadas [${lon}, ${lat}] fuera de los límites WGS84.`,
          autoFixable: false
        });
        return;
      }

      const lonDec = countDecimals(lon);
      const latDec = countDecimals(lat);
      if (lonDec < rules.coordinateDecimalPlaces || latDec < rules.coordinateDecimalPlaces) {
        if (!issues.some((i) => i.id === `prec-lt-${idx}`)) {
          issues.push({
            id: `prec-lt-${idx}`,
            featureIndex: idx,
            category: 'PRECISION_LT_6',
            severity: 'error',
            pinCoord: [lon, lat],
            messageEn: `Coordinates need at least ${rules.coordinateDecimalPlaces} decimal places (found ${Math.min(lonDec, latDec)}).`,
            messageFr: `Les coordonnées exigent au moins ${rules.coordinateDecimalPlaces} décimales (${Math.min(lonDec, latDec)} trouvées).`,
            messageEs: `Las coordenadas exigen al menos ${rules.coordinateDecimalPlaces} decimales (solo hay ${Math.min(lonDec, latDec)}).`,
            autoFixable: true
          });
        }
      } else if (lonDec > rules.coordinateDecimalPlaces || latDec > rules.coordinateDecimalPlaces) {
        if (!issues.some((i) => i.id === `prec-gt-${idx}`)) {
          issues.push({
            id: `prec-gt-${idx}`,
            featureIndex: idx,
            category: 'PRECISION_GT_6',
            severity: 'warning',
            pinCoord: [lon, lat],
            messageEn: `TRACES-NT truncates coordinates beyond ${rules.coordinateDecimalPlaces} decimal places.`,
            messageFr: `TRACES-NT tronque les coordonnées au-delà de ${rules.coordinateDecimalPlaces} décimales.`,
            messageEs: `TRACES-NT trunca las coordenadas más allá de ${rules.coordinateDecimalPlaces} decimales.`,
            autoFixable: true
          });
        }
      }
    };

    const validatePolygonRings = (rings: number[][][], polySuffix = ''): number => {
      if (rings.length > 1) {
        const holePt = rings[1]?.[0];
        issues.push({
          id: `hole-${idx}${polySuffix}`,
          featureIndex: idx,
          category: 'POLYGON_HOLES',
          severity: 'error',
          pinCoord: holePt ? [holePt[0], holePt[1]] : undefined,
          messageEn: `Plot #${idx + 1} contains an interior hole (${rings.length - 1} inner ring). TRACES-NT rejects polygons with holes.`,
          messageFr: `La parcelle #${idx + 1} contient un trou intérieur. TRACES-NT rejette les polygones troués.`,
          messageEs: `La parcela #${idx + 1} contiene un hueco interior. TRACES-NT rechaza polígonos con huecos.`,
          autoFixable: true
        });
      }

      const outer = rings[0] ?? [];
      outer.forEach((pt, pIdx) => checkCoord(pt, 0, pIdx));

      const first = outer[0];
      const last = outer[outer.length - 1];
      const isClosed =
        outer.length >= 4 && first && last && first[0] === last[0] && first[1] === last[1];

      if (!isClosed) {
        issues.push({
          id: `unclosed-${idx}${polySuffix}`,
          featureIndex: idx,
          category: 'UNCLOSED_RING',
          severity: 'error',
          pinCoord: last ? [last[0], last[1]] : undefined,
          messageEn: `Plot #${idx + 1} ring is not closed (first point != last point or <4 vertices).`,
          messageFr: `Le contour de la parcelle #${idx + 1} n'est pas fermé (1er point != dernier point).`,
          messageEs: `El anillo de la parcela #${idx + 1} no está cerrado (primer punto != último punto).`,
          autoFixable: true
        });
        return 0;
      }

      try {
        const cleanPoly = turf.polygon([outer]);
        const kinks = turf.kinks(cleanPoly);
        if (kinks.features.length > 0) {
          const kinkCoord = kinks.features[0].geometry.coordinates as [number, number];
          issues.push({
            id: `kink-${idx}${polySuffix}`,
            featureIndex: idx,
            category: 'SELF_INTERSECTION',
            severity: 'error',
            pinCoord: kinkCoord,
            messageEn: `Lines cross here (figure-eight self-intersection). Drag vertex to untangle.`,
            messageFr: `Les lignes se croisent ici (auto-intersection en huit). Déplacez le sommet pour démêler.`,
            messageEs: `Las líneas se cruzan aquí (autointersección en 8). Desplace el vértice para desenredar.`,
            autoFixable: true
          });
        }
        return turf.area(cleanPoly) / 10000;
      } catch {
        return 0;
      }
    };

    const validateGeometry = (g: any, subSuffix = '') => {
      if (!g || !g.type) return;
      if (rules.disallowedGeometryTypes.includes(g.type)) {
        issues.push({
          id: `disallowed-${idx}${subSuffix}`,
          featureIndex: idx,
          category: 'DISALLOWED_GEOMETRY',
          severity: 'error',
          messageEn: `${g.type} is rejected by TRACES-NT. Use a closed Polygon (>4 ha) or Point (<=4 ha).`,
          messageFr: `${g.type} est rejeté par TRACES-NT. Utilisez un Polygone fermé (>4 ha) ou un Point (<=4 ha).`,
          messageEs: `TRACES-NT rechaza ${g.type}. Use un Polígono cerrado (> 4 ha) o un Punto (<= 4 ha).`,
          autoFixable: false
        });
        return;
      }
      if (g.type === 'Point') {
        checkCoord(g.coordinates);
        const declaredArea =
          typeof props.Area === 'number' ? props.Area : rules.defaultPointAreaIfOmittedHectares;
        if (declaredArea > rules.pointThresholdHectares) {
          issues.push({
            id: `point-gt4-${idx}${subSuffix}`,
            featureIndex: idx,
            category: 'AREA_THRESHOLD_VIOLATION',
            severity: 'error',
            pinCoord: g.coordinates,
            messageEn: `Plot #${idx + 1} is ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). A closed Polygon is mandatory—Points and circles are rejected.`,
            messageFr: `La parcelle #${idx + 1} fait ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). Un Polygone fermé est obligatoire (Point ou cercle refusé).`,
            messageEs: `La parcela #${idx + 1} mide ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). Se exige Polígono cerrado (se rechazan Puntos o círculos).`,
            autoFixable: false
          });
        }
        totalAreaHa += declaredArea;
      } else if (g.type === 'MultiPoint') {
        const pts: number[][] = Array.isArray(g.coordinates) ? g.coordinates : [];
        pts.forEach((pt, pIdx) => checkCoord(pt, 0, pIdx));
        const declaredArea =
          typeof props.Area === 'number' ? props.Area : rules.defaultPointAreaIfOmittedHectares;
        if (declaredArea > rules.pointThresholdHectares) {
          issues.push({
            id: `multipoint-gt4-${idx}${subSuffix}`,
            featureIndex: idx,
            category: 'AREA_THRESHOLD_VIOLATION',
            severity: 'error',
            pinCoord: pts[0] ? [pts[0][0], pts[0][1]] : undefined,
            messageEn: `Plot #${idx + 1} MultiPoint is ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). A closed Polygon is mandatory.`,
            messageFr: `La parcelle #${idx + 1} MultiPoint fait ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). Un Polygone fermé est obligatoire.`,
            messageEs: `La parcela #${idx + 1} MultiPoint mide ${declaredArea} ha (> ${rules.pointThresholdHectares} ha). Se exige Polígono cerrado.`,
            autoFixable: false
          });
        }
        totalAreaHa += declaredArea;
      } else if (g.type === 'Polygon') {
        const areaHa = validatePolygonRings(g.coordinates ?? [], subSuffix);
        totalAreaHa += typeof props.Area === 'number' ? props.Area : areaHa;
      } else if (g.type === 'MultiPolygon') {
        const polys: number[][][][] = g.coordinates ?? [];
        let multiArea = 0;
        polys.forEach((rings, pIdx) => {
          multiArea += validatePolygonRings(rings, `${subSuffix}-mp-${pIdx}`);
        });
        totalAreaHa += typeof props.Area === 'number' ? props.Area : multiArea;
      } else if (g.type === 'GeometryCollection') {
        const geoms: any[] = Array.isArray(g.geometries) ? g.geometries : [];
        geoms.forEach((sub, gIdx) => validateGeometry(sub, `${subSuffix}-gc-${gIdx}`));
      }
    };

    validateGeometry(geom);
  });

  if (countriesSet.size > 1) {
    issues.push({
      id: 'multi-country',
      featureIndex: -1,
      category: 'MULTI_COUNTRY_SPLIT_REQUIRED',
      severity: 'error',
      messageEn: `Multiple countries detected (${Array.from(countriesSet).join(', ')}). Separate GeoJSON files are required per country of production.`,
      messageFr: `Plusieurs pays détectés (${Array.from(countriesSet).join(', ')}). Un fichier GeoJSON distinct est requis par pays de production.`,
      messageEs: `Se detectaron varios países (${Array.from(countriesSet).join(', ')}). Se requiere un GeoJSON separado por país de producción.`,
      autoFixable: false
    });
  }

  const hasErrors = issues.some((i) => i.severity === 'error');
  return {
    valid: !hasErrors,
    payloadBytes,
    plotCount: features.length,
    totalAreaHa: Number(totalAreaHa.toFixed(2)),
    countriesFound: Array.from(countriesSet),
    issues
  };
}
