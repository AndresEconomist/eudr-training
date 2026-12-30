import enDict from './en.json';
import frDict from './fr.json';
import esDict from './es.json';
import { useAppState } from '../state/AppStateContext';
import { interpolateRuleTokens } from '../rules/rulesLoader';

export type AppLanguage = 'fr' | 'en' | 'es';

export function useI18n() {
  const { state } = useAppState();
  const lang: AppLanguage = state.preferences.language;
  const dict = lang === 'fr' ? frDict : lang === 'es' ? esDict : enDict;

  const t = (key: keyof typeof enDict): string => {
    const val = dict[key];
    return typeof val === 'string' ? interpolateRuleTokens(val) : String(key);
  };

  const tri = (fr: string, en: string, es: string): string => {
    return interpolateRuleTokens(lang === 'fr' ? fr : lang === 'es' ? es : en);
  };

  const bi = (fr: string, en: string, es?: string): string => {
    if (lang === 'fr') return interpolateRuleTokens(fr);
    if (lang === 'es' && es) return interpolateRuleTokens(es);
    return interpolateRuleTokens(en);
  };

  const moduleTitle = (id: number): string => {
    const key = String(id) as keyof typeof enDict.modules;
    return dict.modules[key] ?? `Module ${id}`;
  };

  return { lang, dict, t, bi, tri, moduleTitle };
}
