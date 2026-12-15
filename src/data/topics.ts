// O conteúdo mora em src/conteudo/assuntos.json (editável pelo painel).
import conteudo from '../conteudo/assuntos.json';

export type Topic = {
  title: string;
  icon: string;
  text: string;
};

export const topics = conteudo.assuntos as Topic[];
