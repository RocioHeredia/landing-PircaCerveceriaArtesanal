export interface Cerveza {
  id: string;
  nombre: string;
  estilo: string;
  etiqueta: string;
  descripcion: string;
  featured: boolean;
  ibu: number;
  abv: number;
}

export const cervezas: Cerveza[] = [
  {
    id: 'mamba-negra',
    nombre: 'Mamba Negra',
    estilo: 'Black IPA',
    etiqueta: 'Intensa',
    descripcion:
      'Negra e intensamente lupulada. Combina el amargor cítrico y resinoso de una IPA con notas sutiles a maltas tostadas. Oscura por fuera, explosiva por dentro.',
    featured: true,
    ibu: 65,
    abv: 7.2,
  },
  {
    id: 'maipucindia',
    nombre: 'Maipucindia',
    estilo: 'IPA',
    etiqueta: 'Amarga',
    descripcion:
      'De color ámbar y fuerte perfil frutal. Notas cítricas intensas con un lúpulo muy marcado. Amargor persistente que queda en el paladar.',
    featured: false,
    ibu: 60,
    abv: 6.5,
  },
  {
    id: 'hormiga-roja',
    nombre: 'Hormiga Roja',
    estilo: 'Scotch',
    etiqueta: 'Maltosa',
    descripcion:
      'Roja, de perfil maltoso. Marcado sabor a maltas caramelo con notas a frutos secos y final seco. Un clásico robusto de la montaña.',
    featured: false,
    ibu: 25,
    abv: 6.0,
  },
  {
    id: 'romeripa',
    nombre: 'RomerIPA',
    estilo: 'Red IPA',
    etiqueta: 'Herbal',
    descripcion:
      'Lupulada con base rojiza, infusionada con romero fresco que aporta aromas herbales y un perfil silvestre único e inconfundible.',
    featured: false,
    ibu: 55,
    abv: 6.8,
  },
  {
    id: 'melena-de-leon',
    nombre: 'Melena de León',
    estilo: 'Kölsch',
    etiqueta: 'Suave',
    descripcion:
      'Rubia, ligera y de alta tomabilidad. Balance suave entre malta y un amargor muy sutil. La entrada perfecta al mundo Pirca.',
    featured: false,
    ibu: 18,
    abv: 4.5,
  },
];
