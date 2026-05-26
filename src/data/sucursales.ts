export interface HorarioBloque {
  dias: string;
  horario: string;
}

export interface Sucursal {
  id: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  horarios: HorarioBloque[];
  horaFeliz: string;
  perfil: string;
  badge?: string;
  imagen: string;
}

export const sucursales: Sucursal[] = [
  {
    id: 'fabrica',
    nombre: 'Bar de Fábrica',
    direccion: 'Padre Vázquez 673',
    ciudad: 'Maipú',
    horarios: [
      { dias: 'Mar a Jue y Dom', horario: '20:00 a 01:00' },
      { dias: 'Vie y Sáb', horario: '20:00 a 02:30' },
    ],
    horaFeliz: 'Hasta las 21:00',
    perfil:
      'Bar insignia integrado a la planta de elaboración. Noches de música en vivo, eventos culturales y la mejor cerveza directo de los tanques.',
    badge: 'Origen',
    imagen: 'bar-maipu',
  },
  {
    id: 'il-mercato',
    nombre: 'Bar Il Mercato',
    direccion: 'Ozamis Sur y 25 de Mayo Oeste',
    ciudad: 'Maipú',
    horarios: [
      { dias: 'Lun, Vie, Sáb y Dom', horario: '12:00 a 01:00' },
      { dias: 'Mar a Jue', horario: '12:00 a 16:00 / 18:00 a 01:00' },
    ],
    horaFeliz: '17:00 a 21:00',
    perfil:
      'Dentro de un polo gastronómico. La única opción ideal tanto para el almuerzo como para el after office.',
    imagen: 'bar-il-mercato',
  },
  {
    id: 'bombal',
    nombre: 'Bar Bombal',
    direccion: 'Av. San Martín 2030',
    ciudad: 'Godoy Cruz',
    horarios: [
      { dias: 'Mar a Vie', horario: '18:00 a 02:00' },
      { dias: 'Sáb y Dom', horario: '20:00 a 02:00' },
    ],
    horaFeliz: 'Desde la apertura hasta las 21:00',
    perfil:
      'Sucursal urbana con excelente ambiente nocturno, terraza al aire libre y fuerte identidad rock.',
    imagen: 'bar-bombal',
  },
  {
    id: 'chacras',
    nombre: 'Bar Chacras',
    direccion: 'Calle Italia',
    ciudad: 'Chacras de Coria, Luján de Cuyo',
    horarios: [
      { dias: 'Mié y Jue', horario: '18:00 a 01:00' },
      { dias: 'Vie y Sáb', horario: '18:00 a 02:00' },
      { dias: 'Dom', horario: '19:00 a 01:00' },
    ],
    horaFeliz: 'Consultar en local',
    perfil:
      'Local muy concurrido en zona de bodegas. Cocina de alta gama, picadas, música en vivo y la famosa Pica Seso Strong Ale.',
    imagen: 'bar-chacras',
  },
];
