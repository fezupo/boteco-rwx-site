// O conteúdo mora em src/conteudo/bancada.json (editável pelo painel).
import conteudo from '../conteudo/bancada.json';

export type CrewMember = {
  name: string;
  role: string;
  initials: string;
  avatar: string;
};

export const crew = conteudo.bancada as CrewMember[];
