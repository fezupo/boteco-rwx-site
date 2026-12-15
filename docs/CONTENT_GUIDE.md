# Boteco RWX Site | Guia rápido de conteúdo

Tudo que muda de semana em semana mora em `src/conteudo/` e aparece no painel do Pages CMS (https://app.pagescms.org). Salvar no painel = commit na `main` = o Cloudflare republica sozinho em uns 2 minutos.

| Arquivo | Tela no painel | O que controla |
| --- | --- | --- |
| `casa.json` | Casa | Textos do topo, links do YouTube e do painel, card da Ayame |
| `proxima-rodada.json` | Próxima rodada (manual) | Tema escrito na mão. **Vazio = automático** |
| `agenda.json` | Agenda | Os dias da semana, temporada da Jogatina e link do episódio |
| `cortes.json` | Cortes e Shorts | Os cortes e Shorts em destaque, com thumb |
| `bancada.json` | A Mesa | Quem senta à mesa: nome, papel e avatar |
| `placar.json` | (não aparece) | Números de reserva, caso o painel de analytics esteja fora |

## Próxima live automática

O quadro "Próxima rodada" se preenche sozinho:

1. O workflow `Próxima live` do repositório `boteco-rwx-analytics` roda no Mac a cada 2 horas.
2. Ele pergunta ao YouTube se tem live agendada ou no ar e grava `data/proxima_live.json` no `boteco-painel`.
3. Quando alguém abre o site, a página lê esse arquivo e mostra título, dia, hora e o link da sala de espera.

Regras:

- A live precisa estar **pública** no YouTube.
- Sem live agendada, aparece "Tema saindo do forno" com a data da próxima sexta.
- Live que já passou há mais de 4 horas é ignorada.
- Se `proxima-rodada.json` tiver um tema, ele vale mais que o automático.

## Placar

Os números (inscritos, lives, horas) também vêm do `boteco-painel` quando a página abre. O `placar.json` só entra se o painel não responder.
