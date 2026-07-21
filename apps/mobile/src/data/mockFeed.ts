export type FeedTag = 'Evento general' | 'Reunión' | 'Jóvenes';

export type FeedPost = {
  id: string;
  title: string;
  description: string;
  date: string;
  tag: FeedTag;
};

export const mockFeed: FeedPost[] = [
  {
    id: '1',
    title: 'Noche de Adoración y Oración',
    description: 'Te esperamos para una noche especial para buscar a Dios juntos.',
    date: '25 MAY',
    tag: 'Evento general',
  },
  {
    id: '2',
    title: 'Servicio Dominical',
    description: 'Este domingo 10:00 hs en nuestra sede. ¡Sumate en familia!',
    date: '26 MAY',
    tag: 'Reunión',
  },
  {
    id: '3',
    title: 'OTW: Noche de amigos',
    description: 'Una noche para compartir, jugar y conectar. ¡Traé a alguien nuevo!',
    date: '24 MAY',
    tag: 'Jóvenes',
  },
];
