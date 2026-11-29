export const WHATSAPP_NUMBER = '5521970087746';
export const WHATSAPP_DISPLAY = '+55 21 97008-7746';
export const WHATSAPP_MESSAGE =
  'Olá! Conheci o site da Grillz Infinity e gostaria de saber mais sobre os modelos de Grillz e como funciona o atendimento.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const INSTAGRAM_HANDLE = '@grillzinfinity';
export const INSTAGRAM_URL = 'https://www.instagram.com/grillzinfinity/';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/image_63fd1144.png',
  heroPortrait: '/assets/aistudio/image_a3350274.png',
  presentationMold: '/assets/aistudio/image_dee8e9b3.png',
  aboutMoldGold: '/assets/aistudio/image_b20a7648.png',
  aboutMoldSilver: '/assets/aistudio/image_9ffa70f2.png',
  aboutMoldTrio: '/assets/aistudio/image_b463cbca.png',
};

export const CLIENT_AVATARS = [
  {
    src: '/assets/aistudio/image_16ea7bc4.png',
    alt: 'Cliente utilizando Grillz duplo dourado',
  },
  {
    src: '/assets/aistudio/image_bde939b2.png',
    alt: 'Cliente utilizando Grillz personalizado no sorriso',
  },
  {
    src: '/assets/aistudio/image_f9f0dee0.png',
    alt: 'Cliente com Grillz dourado e embalagem oficial',
  },
  {
    src: '/assets/aistudio/image_4707aded.png',
    alt: 'Cliente com Grillz na arcada inferior',
  },
];

export interface MoldToSmilePair {
  id: string;
  title: string;
  subtitle: string;
  moldSrc: string;
  moldAlt: string;
  smileSrc: string;
  smileAlt: string;
}

export const MOLD_TO_SMILE_PAIRS: MoldToSmilePair[] = [
  {
    id: 'pair-double',
    title: 'Duplo Vazado & Fechado',
    subtitle: 'Da precisão no molde odontológico ao encaixe perfeito no sorriso.',
    moldSrc: '/assets/aistudio/image_0cc8ed32.png',
    moldAlt: 'Grillz duplo dourado com dente vazado sobre molde odontológico',
    smileSrc: '/assets/aistudio/image_16ea7bc4.png',
    smileAlt: 'Cliente sorrindo com o Grillz duplo dourado encaixado',
  },
  {
    id: 'pair-arcada',
    title: 'Arcada Completa & Presença',
    subtitle: 'Acabamento espelhado desenvolvido sob medida para cada cliente.',
    moldSrc: '/assets/aistudio/image_b20a7648.png',
    moldAlt: 'Arcada superior dourada de seis dentes no molde',
    smileSrc: '/assets/aistudio/image_4707aded.png',
    smileAlt: 'Close-up do sorriso com arcada dourada sob medida',
  },
  {
    id: 'pair-entrega',
    title: 'Conjunto Sob Medida & Entrega',
    subtitle: 'Cada peça acompanha a experiência completa Grillz Infinity.',
    moldSrc: '/assets/aistudio/image_b463cbca.png',
    moldAlt: 'Trio dourado com detalhe vazado sobre molde odontológico',
    smileSrc: '/assets/aistudio/image_f9f0dee0.png',
    smileAlt: 'Cliente utilizando Grillz dourado e segurando a embalagem oficial Grillz Infinity',
  },
];

export type WorkCategory = 'todos' | 'moldes' | 'clientes';

export interface WorkItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<WorkCategory, 'todos'>;
  label: string;
  subtitle: string;
  layout?: 'tall' | 'wide' | 'standard';
  objectPosition?: string;
}

export const GALLERY_WORKS: WorkItem[] = [
  {
    id: 'mold-double-open',
    src: '/assets/aistudio/image_0cc8ed32.png',
    alt: 'Grillz duplo dourado com detalhe vazado sobre molde odontológico',
    category: 'moldes',
    label: 'Modelo Duplo Vazado',
    subtitle: 'No Molde · Acabamento espelhado',
    layout: 'tall',
    objectPosition: 'object-center',
  },
  {
    id: 'client-smile-double',
    src: '/assets/aistudio/image_16ea7bc4.png',
    alt: 'Cliente utilizando Grillz duplo dourado com dente vazado',
    category: 'clientes',
    label: 'Duplo Vazado em Uso',
    subtitle: 'Cliente · Encaixe sob medida',
    layout: 'standard',
    objectPosition: 'object-[center_32%]',
  },
  {
    id: 'client-packaging',
    src: '/assets/aistudio/image_f9f0dee0.png',
    alt: 'Cliente utilizando Grillz dourado e segurando embalagem oficial da Grillz Infinity',
    category: 'clientes',
    label: 'Entrega Oficial Grillz Infinity',
    subtitle: 'Cliente · Peça & Embalagem oficial',
    layout: 'wide',
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'mold-six-upper',
    src: '/assets/aistudio/image_b20a7648.png',
    alt: 'Grillz superior de seis dentes dourado sobre molde odontológico',
    category: 'moldes',
    label: 'Arcada Superior 6 Dentes',
    subtitle: 'No Molde · Cobertura frontal',
    layout: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'client-wink-double',
    src: '/assets/aistudio/image_bde939b2.png',
    alt: 'Cliente utilizando Grillz duplo com janela vazada no sorriso',
    category: 'clientes',
    label: 'Estilo Urbano & Atitude',
    subtitle: 'Cliente · Peça personalizada',
    layout: 'tall',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'mold-silver-open',
    src: '/assets/aistudio/image_9ffa70f2.png',
    alt: 'Grillz prata com dentes vazados e pontas fechadas sobre molde',
    category: 'moldes',
    label: 'Arcada Prata Vazada',
    subtitle: 'No Molde · Moldura vazada',
    layout: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'client-lower-gold',
    src: '/assets/aistudio/image_4707aded.png',
    alt: 'Close-up do sorriso de cliente utilizando Grillz na arcada inferior',
    category: 'clientes',
    label: 'Arcada Inferior Dourada',
    subtitle: 'Cliente · Close-up no sorriso',
    layout: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'mold-triple-gold',
    src: '/assets/aistudio/image_b463cbca.png',
    alt: 'Grillz dourado de três dentes com um vazado sobre molde odontológico',
    category: 'moldes',
    label: 'Trio Assimétrico',
    subtitle: 'No Molde · Fechado e vazado',
    layout: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'mold-full-double',
    src: '/assets/aistudio/image_dee8e9b3.png',
    alt: 'Grillz dourado completo superior e inferior sobre molde odontológico',
    category: 'moldes',
    label: 'Conjunto Superior & Inferior',
    subtitle: 'No Molde · Dupla arcada',
    layout: 'wide',
    objectPosition: 'object-center',
  },
];
