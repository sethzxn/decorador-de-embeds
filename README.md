# Decorador de embeds

Gerador de decorações para textos de embed do Discord. Escreva o texto simples, escolha um tema e copie o resultado.

## Site

Abra o `index.html` no navegador ou use o endereço do GitHub Pages deste repositório. Não precisa instalar nada. O que você guarda ou ensina fica salvo só no seu navegador.

## No bot

Copie `decorador.ts` para o projeto. Ele não tem dependências.

```ts
import { gerarKit, decorar } from './decorador';

const kit = gerarKit({ tema: 'arcano', ousadia: 2 });
embed.setColor(kit.cor).setDescription(decorar(texto, kit));
```

O botão "Copiar modelo para o bot" da página copia um kit em JSON, que pode ir direto em `decorar(texto, kit)`.

Temas: `celeste`, `sombrio`, `floral`, `fofo`, `arcano`, `arena`, `circuito`, `realeza`, `oceano`, `inverno`, `musica` e `oriental`.

`ousadia` vai de 0 (perto das referências) a 2 (só peças novas) e `densidade` de 0 (leve) a 2 (cheia).

## Como escrever o texto

| Você escreve | Vira |
| --- | --- |
| `# Título` | título |
| `## Seção` | seção |
| `Rótulo: valor` | item |
| `---` | divisória |
| `© Nome` | rodapé |

## Alterar

Mude `decorador.ts` (peças e regras) ou `fonte/pagina.html` (página) e rode `node fonte/montar.mjs` com Node 22.13 ou mais novo para refazer o `index.html`.
