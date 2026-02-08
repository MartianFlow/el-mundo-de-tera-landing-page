import type { ArtistInfo, PhaseCaption } from '../types/content.types.js';

export const ARTIST_INFO: ArtistInfo = {
  name: 'Wendy',
  brand: 'El Mundo de Tera',
  tagline: 'Libretas artesanales 100% hechas a mano',
  bio: 'Cada libreta es una pieza única, hecha a mano con amor y dedicación. La encuadernación copta es una técnica milenaria que permite que las páginas se abran completamente, creando una experiencia de escritura sin igual.',
  instagram: '@el_mundo_de_tera',
  email: 'contacto@elmundodetera.com',
};

export const PHASE_CAPTIONS: PhaseCaption[] = [
  {
    phaseId: 'scattered',
    title: 'Los Materiales',
    description: 'Todo comienza con la selección cuidadosa de cada material.',
  },
  {
    phaseId: 'folding',
    title: 'Plegado de Pliegos',
    description: 'Las hojas se agrupan y pliegan para formar los cuadernillos.',
  },
  {
    phaseId: 'covers',
    title: 'Preparación de Tapas',
    description: 'Las tapas se forran con papel decorativo escogido a mano.',
  },
  {
    phaseId: 'punching',
    title: 'Perforación',
    description: 'Cada agujero se perfora con precisión para guiar la costura.',
  },
  {
    phaseId: 'building',
    title: 'La Costura Copta',
    description: 'Puntada a puntada, los cuadernillos se unen con el patrón de cadena característico.',
  },
  {
    phaseId: 'completion',
    title: 'Encuadernación Completa',
    description: 'El último nudo sella una pieza única, lista para contar historias.',
  },
  {
    phaseId: 'presentation',
    title: 'Tu Próxima Libreta',
    description: 'Hecha a mano, con amor, para ti.',
  },
];
