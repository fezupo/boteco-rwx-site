// O conteúdo mora em src/conteudo/live-destaque.json (editável pelo painel).
import liveDestaque from '../conteudo/live-destaque.json';

export type LiveStatus = 'upcoming' | 'live' | 'finished';

export type Live = {
  number: number;
  title: string;
  kicker: string;
  description: string;
  status: LiveStatus;
  youtubeUrl: string | null;
  tags: string[];
};

export const featuredLive = liveDestaque as Live;
