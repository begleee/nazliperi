import { ui, languages } from './ui';

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui['tm']) {
    return ui[lang][key] || ui['tm'][key];
  }
}