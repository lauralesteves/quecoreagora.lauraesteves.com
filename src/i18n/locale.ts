type Locale = 'pt' | 'en' | 'es';

interface AlternateSite {
  url: string;
  flag: string;
  label: string;
}

interface Translations {
  lang: string;
  siteTitle: string;
  logoText: string;
  displayTitle: string;
  footerTagline: string;
  footerText: string;
  footerAt: string;
  footerName: string;
  lauraUrl: string;
  escrevidaUrl: string;
  siteUrl: string;
  alternateSites: AlternateSite[];
  ogDescription: string;
  openMenu: string;
  closeMenu: string;
  backToClock: string;
  colorWheel: string;
  brightness: string;
  seeFullSpectrum: string;
  backToNormalClock: string;
}

const pt: Translations = {
  lang: 'pt-BR',
  siteTitle: 'Que cor é agora?',
  logoText: 'Que cor é agora?',
  displayTitle: 'Que cor é agora?',
  footerTagline: 'Mais um site de extrema utilidade pública',
  footerText: 'Feito com ❤️ e ☕️ por',
  footerAt: 'na',
  footerName: 'Laura Esteves',
  lauraUrl: 'https://lauraesteves.com',
  escrevidaUrl: 'https://escrevida.com',
  siteUrl: 'https://quecoreagora.lauraesteves.com',
  alternateSites: [
    { url: 'https://whatcolorisitnow.lauraesteves.com', flag: '/images/flags/en.svg', label: 'English' },
    { url: 'https://quecoloresahora.lauraesteves.com', flag: '/images/flags/es.svg', label: 'Español' },
  ],
  ogDescription:
    'Que cor é agora? A cada segundo, o horário atual (HH:MM:SS) vira um código hexadecimal (#HHMMSS) e pinta a tela inteira. De preto à meia-noite a azul-petróleo no fim da tarde; um relógio cromático em tempo real. Mais um site de extrema utilidade pública.',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  backToClock: 'Voltar ao relógio',
  colorWheel: 'Roda de cores',
  brightness: 'Brilho',
  seeFullSpectrum: 'Veja todo o espectro',
  backToNormalClock: 'Voltar ao relógio normal',
};

const en: Translations = {
  lang: 'en',
  siteTitle: 'What color is it now?',
  logoText: 'What color is it now?',
  displayTitle: 'What color is it now?',
  footerTagline: 'Yet another site of extreme public utility',
  footerText: 'Made with ❤️ and ☕️ by',
  footerAt: 'at',
  footerName: 'Laura Esteves',
  lauraUrl: 'https://lauraesteves.com/en',
  escrevidaUrl: 'https://escrevida.com/en/',
  siteUrl: 'https://whatcolorisitnow.lauraesteves.com',
  alternateSites: [
    { url: 'https://quecoreagora.lauraesteves.com', flag: '/images/flags/pt.svg', label: 'Português' },
    { url: 'https://quecoloresahora.lauraesteves.com', flag: '/images/flags/es.svg', label: 'Español' },
  ],
  ogDescription:
    'What color is it now? Every second, the current time (HH:MM:SS) becomes a hex color code (#HHMMSS) and fills the entire screen. From black at midnight to teal blue at dusk — a real-time chromatic clock. Yet another site of extreme public utility.',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  backToClock: 'Back to clock',
  colorWheel: 'Color wheel',
  brightness: 'Brightness',
  seeFullSpectrum: 'See full spectrum',
  backToNormalClock: 'Back to normal clock',
};

const es: Translations = {
  lang: 'es',
  siteTitle: '¿Qué color es ahora?',
  logoText: '¿Qué color es ahora?',
  displayTitle: '¿Qué color es ahora?',
  footerTagline: 'Otro sitio más de extrema utilidad pública',
  footerText: 'Hecho con ❤️ y ☕️ por',
  footerAt: 'en',
  footerName: 'Laura Esteves',
  lauraUrl: 'https://lauraesteves.com/es',
  escrevidaUrl: 'https://escrevida.com/en/',
  siteUrl: 'https://quecoloresahora.lauraesteves.com',
  alternateSites: [
    { url: 'https://quecoreagora.lauraesteves.com', flag: '/images/flags/pt.svg', label: 'Português' },
    { url: 'https://whatcolorisitnow.lauraesteves.com', flag: '/images/flags/en.svg', label: 'English' },
  ],
  ogDescription:
    '¿Qué color es ahora? Cada segundo, la hora actual (HH:MM:SS) se convierte en un código hexadecimal (#HHMMSS) y pinta toda la pantalla. De negro a medianoche a azul petróleo al atardecer; un reloj cromático en tiempo real. Otro sitio más de extrema utilidad pública.',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  backToClock: 'Volver al reloj',
  colorWheel: 'Rueda de colores',
  brightness: 'Brillo',
  seeFullSpectrum: 'Ver espectro completo',
  backToNormalClock: 'Volver al reloj normal',
};

const locales: Record<Locale, Translations> = { pt, en, es };

const currentLocale: Locale = (import.meta.env.VITE_LOCALE as Locale) || 'pt';

export const t = locales[currentLocale];
