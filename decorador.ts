/**
 * decorador.ts: gerador de decorações para textos de embed do Discord.
 * Sem dependências. Uso no bot:
 *
 *   import { gerarKit, decorar } from './decorador';
 *   const kit = gerarKit({ tema: 'arcano', ousadia: 1, semente: 'missao' });
 *   embed.setColor(kit.cor).setDescription(decorar(texto, kit));
 *
 * O kit é JSON puro: dá para salvar no banco ou colar o que a página copia.
 */

export type Tema = 'celeste' | 'sombrio' | 'floral' | 'fofo' | 'arcano' | 'arena' | 'circuito' | 'realeza' | 'oceano' | 'inverno' | 'musica' | 'oriental';
export type Tipo = 'abertura' | 'par' | 'juncao' | 'cauda' | 'onda' | 'nucleo' | 'selo';
/** ref: número do print de origem; 0 = peça nova; -1 = ensinada por você; -2 = achada em pesquisa */
export interface Peca { tipo: Tipo; g: string; g2?: string; temas: string; ref: number; nota?: string }
export type Letras = 'normal' | 'inicial' | 'palavras' | 'sublinhada' | 'cheia';
/** Família de letra usada nos destaques. */
export type Alfabeto = 'serifa' | 'italica' | 'cursiva' | 'gotica' | 'reta' | 'maquina';
export interface Kit {
  nome: string; tema: Tema; cor: number;
  titulo: string; texto: string; secao: string; item: string; divisor: string; rodape: string;
  ramo: [string, string, string]; ceu: string; chao: string;
  letras: Letras; alfabeto?: Alfabeto; italico: boolean; citacao: boolean;
}
export type Parte = 'titulo' | 'texto' | 'secao' | 'item' | 'divisor' | 'rodape';
export interface Opcoes {
  tema?: Tema | 'surpresa';
  /** 0 = perto das referências, 1 = mistura, 2 = só peças novas */
  ousadia?: 0 | 1 | 2;
  /** 0 = leve, 1 = média, 2 = cheia */
  densidade?: 0 | 1 | 2;
  semente?: string | number;
  extras?: Peca[];
  /** peças (texto exato) ou caracteres que não devem aparecer */
  bloquear?: Iterable<string>;
  /** linhas prontas das quais o resultado precisa ficar diferente */
  evitar?: string[];
}

/* ───────────── banco ───────────── */
export const TEMAS: Record<Tema, { nome: string; cor: number; emoji: string }> = {
  celeste: { nome: 'Celeste', cor: 0x7aa7ff, emoji: '🌙' },
  sombrio: { nome: 'Sombrio', cor: 0x8a1f3d, emoji: '🩸' },
  floral: { nome: 'Floral', cor: 0xf08fb0, emoji: '🌸' },
  fofo: { nome: 'Fofo', cor: 0xffb3c7, emoji: '🎀' },
  arcano: { nome: 'Arcano', cor: 0x9b59ff, emoji: '📖' },
  arena: { nome: 'Arena', cor: 0xff6a00, emoji: '🏐' },
  circuito: { nome: 'Circuito', cor: 0x1fd1b2, emoji: '💠' },
  realeza: { nome: 'Realeza', cor: 0xf1c40f, emoji: '👑' },
  oceano: { nome: 'Oceano', cor: 0x1e90c8, emoji: '🌊' },
  inverno: { nome: 'Inverno', cor: 0xbfe6ff, emoji: '❄️' },
  musica: { nome: 'Música', cor: 0xe0479e, emoji: '🎧' },
  oriental: { nome: 'Oriental', cor: 0xd7263d, emoji: '⛩️' },
};

const linhas = (tipo: Tipo, s: string): Peca[] => s.trim().split('\n').map(l => {
  const [g, temas, ref, nota] = l.split('|');
  const [a, b] = tipo === 'par' ? g.split(' ') : [g];
  return { tipo, g: a, ...(b ? { g2: b } : {}), temas, ref: +ref || 0, ...(nota ? { nota } : {}) };
});

export const BANCO: Peca[] = [
  ...linhas('abertura', `
河|celeste sombrio oceano|21|rio
台|arena circuito|18|base, palco
挨り|*|17|de 挨, aproximar
警|sombrio circuito|1|alerta
福|realeza fofo|1|sorte
金|realeza|6|ouro
谷|sombrio|6|vale
박|circuito arena|8|sobrenome Park
별|celeste|8|estrela
꿈|fofo celeste|8|sonho
カ|circuito arena|8|ka
〢|arena circuito|19
ᐟᐤ|arcano arena|11
ノ|*|21
ᨒ|sombrio floral|21
︶|fofo floral|21
⊹|celeste fofo|2
✦|celeste arcano|4
✿|floral fofo|4
ꕀ|circuito|0
月|celeste sombrio oriental|0|lua
星|celeste arcano|0|estrela
空|celeste|0|céu
달|celeste|0|lua
影|sombrio|0|sombra
闇|sombrio|0|escuridão
霧|sombrio|0|névoa
鬼|sombrio|0|demônio
花|floral|0|flor
桜|floral oriental|0|cerejeira
春|floral|0|primavera
꽃|floral|0|flor
夢|fofo celeste|0|sonho
猫|fofo|0|gato
愛|fofo|0|amor
ゆめ|fofo|0|sonho
魔|arcano sombrio|0|magia
術|arcano|0|técnica
書|arcano|0|livro
龍|arcano realeza oriental|0|dragão
勝|arena|0|vitória
闘|arena|0|luta
球|arena|0|bola
力|arena|0|força
승|arena|0|vitória
電|circuito|0|eletricidade
光|circuito celeste|0|luz
零|circuito|0|zero
機|circuito|0|máquina
王|realeza|0|rei
冠|realeza|0|coroa
城|realeza|0|castelo
帝|realeza|0|imperador
ᚠ|arcano|0|runa fehu
ᛟ|arcano realeza|0|runa othala
ᛉ|arcano sombrio|0|runa algiz
⟢|celeste arcano|0
⌬|circuito inverno|0
⌗|circuito arena|0
◢|arena circuito|0
❖|realeza arcano|0
꩜|arcano sombrio fofo oceano musica|0
⫘|sombrio circuito|0
宇宙|celeste|0|universo
銀河|celeste|0|galáxia
流星|celeste|0|estrela cadente
血|sombrio|0|sangue
獄|sombrio|0|prisão
蝶|floral|0|borboleta
葉|floral|0|folha
蓮|floral oriental|0|lótus
나비|floral fofo|0|borboleta
兎|fofo|0|coelho
苺|fofo|0|morango
熊|fofo|0|urso
神|arcano realeza|0|deus
霊|arcano sombrio|0|espírito
禁|arcano sombrio|0|proibido
封|arcano|0|selado
戦|arena|0|batalha
速|arena circuito|0|velocidade
跳|arena|0|salto
熱|arena|0|ardor
覇|arena realeza|0|supremacia
無|circuito sombrio|0|vazio
脳|circuito|0|cérebro
宝|realeza|0|tesouro
銀|realeza inverno|0|prata
玉|realeza oriental|0|joia
왕|realeza|0|rei
海|oceano|0|mar
波|oceano|0|onda
魚|oceano|0|peixe
潮|oceano|0|maré
深|oceano sombrio|0|profundo
바다|oceano|0|mar
雪|inverno|0|neve
氷|inverno|0|gelo
冬|inverno|0|inverno
白|inverno|0|branco
겨울|inverno|0|inverno
音|musica|0|som
歌|musica|0|canção
楽|musica|0|música
響|musica|0|eco
노래|musica|0|canção
風|oriental celeste|0|vento
竹|oriental|0|bambu
侍|oriental arena|0|samurai
刀|oriental arena|0|espada
虎|oriental arena|0|tigre
道|oriental|0|caminho
禅|oriental|0|zen
和|oriental|0|harmonia
ᕱ|fofo|-2
ᨦ|floral fofo|-2
⁀➷|fofo celeste|-2
༄|oceano celeste|-2
࿐|oceano floral|-2
≡|circuito musica|-2
⋘|arena circuito|-2
☩|sombrio realeza|-2
♬|musica|-2
♩|musica|-2
☽|celeste arcano sombrio|-2
⚹|inverno circuito|-2
𓆝|oceano|0
𓇼|oceano|-2
ᚱ|arcano oriental|0|runa raido
ᛞ|arcano|0|runa dagaz
ᛒ|arcano floral|0|runa berkana
⎈|oceano realeza|0
⏣|circuito inverno|0
⍟|arena realeza|0`),
  ...linhas('par', `
᧔ ᧓|*|19
ʊ ʀ|arena arcano|11
⊂ ⊃|circuito fofo|7
୨ ୧|fofo floral|3
ᑯ ᑲ|sombrio arcano|21
◖ ◗|arena circuito|16
ʚ ɞ|fofo floral|2
꒰ ꒱|fofo floral celeste|0
૮ ა|fofo|0
⟡ ⟡|celeste arcano|0
〔 〕|realeza arena circuito|0
「 」|arcano arena oriental|0
『 』|arcano realeza sombrio oriental|0
⟦ ⟧|circuito|0
⟬ ⟭|arcano sombrio|0
❨ ❩|floral celeste|0
⸢ ⸥|sombrio arena|0
⌜ ⌟|circuito celeste|0
⦅ ⦆|celeste arcano|0
╭ ╯|*|0
⊰ ⊱|realeza floral|0
⧼ ⧽|sombrio arcano|0
❲ ❳|sombrio arena|0
◤ ◢|arena circuito|0
⪻ ⪼|sombrio arena|0
《 》|realeza arcano|0
☾ ☽|celeste sombrio|0
⋐ ⋑|floral celeste|0
꒰ა ໒꒱|fofo celeste|-2
˗ˏˋ ˎˊ˗|fofo celeste musica|-2
༺ ༻|sombrio realeza arcano|-2
𓆩 𓆪|sombrio realeza|-2
𓊆 𓊇|realeza oriental|0
【 】|oriental arena circuito|-2
〖 〗|oriental realeza|-2
〘 〙|oriental oceano|-2
⸦ ⸧|floral oceano|-2
❪ ❫|floral musica|-2
⟨ ⟩|circuito inverno|-2
⌈ ⌋|circuito musica|0
⎡ ⎦|circuito inverno|-2
⋘ ⋙|arena circuito|-2
≼ ≽|floral realeza fofo|-2
⫷ ⫸|arena oriental|0
≪ ≫|musica circuito|0
⟪ ⟫|realeza oceano arcano|0
❮ ❯|arena musica|0
⧚ ⧛|sombrio oceano|0
⦑ ⦒|inverno celeste|0
◜ ◞|fofo oceano|-2
⟅ ⟆|arcano floral|0
⁅ ⁆|circuito musica|0
❴ ❵|arcano floral realeza|0
╔ ╝|realeza circuito|-2
╓ ╜|oriental sombrio|0
⊱ ⊰|floral inverno|-2
◐ ◑|celeste musica|-2
◁ ▷|arena musica|-2
❬ ❭|inverno oceano|0
ღ ღ|fofo oceano|-2
ʕ ʔ|fofo|-2
⩤ ⩥|circuito arena|0`),
  ...linhas('juncao', `
.|*|11
:|*|11
、|*|17
•|*|21
︰|*|0
﹒|fofo floral celeste|0
⁝|circuito sombrio|0
┊|celeste arcano floral|0
❘|realeza arena|0
⌁|circuito|0
›|arena circuito|0
⟶|arcano celeste|0
⋮|sombrio arcano|0
∷|circuito arena|5
᛫|arcano sombrio|0
᛬|arcano realeza|0
⸝⸝|fofo floral|0
⫽|arena circuito|0
◦|celeste floral fofo|0
・|*|-2
‧|celeste fofo inverno|-2
︱|*|-2
⸰|floral oceano fofo|-2
╎|circuito inverno musica|-2
┇|sombrio oriental|-2
∘|oceano celeste|-2
⤷|arena circuito|-2
↳|oriental musica|-2
⇢|celeste circuito|-2
➛|floral musica|-2
➳|fofo arcano|-2
⁘|arcano oriental inverno|-2
⁚|oriental musica|-2
⸬|realeza inverno|0
≀|oceano|0
≈|oceano|-2
⟡|celeste|0
»|arena musica|-2
₊|celeste fofo floral|-2
▸|arena circuito|0
⟩|circuito inverno|0
┃|sombrio realeza oriental|-2
✕|sombrio arena|-2`),
  ...linhas('cauda', `
!|arena *|11
! !|arena|21
3 3|*|17
๑ •|floral|21
⊹|celeste fofo|2
っ|fofo|19
౨ৎ|fofo floral|0
𐙚|fofo|0
⋆|celeste|0
⸸|sombrio|0
⟡|celeste arcano|0
❟|sombrio arcano|0
⌇|circuito arcano|0
❧|floral realeza|0
◣|arena circuito|0
⫸|arena|0
▚|circuito|0
☽|celeste sombrio|0
ᝰ|arcano floral|0
ꕥ|floral realeza|0
𖤐|sombrio|0
𓂃|floral oceano oriental|-2
𓂅|floral fofo|-2
ᵎᵎ|fofo arena|-2
੭|fofo|-2
ᥫ᭡|fofo floral|-2
𑁯|fofo|-2
𓍊𓋼|floral|-2
𓆸|floral|-2
ᘏ|fofo|-2
ஐ|floral realeza oriental|-2
ೃ࿔|oceano floral|-2
༄|oceano|-2
𓇼|oceano|-2
𓆟|oceano|0
≋|oceano|-2
❆|inverno|-2
⁂|inverno arcano|0
⚹|inverno|-2
♪|musica|-2
♫|musica|-2
♭|musica|-2
♯|musica circuito|-2
𝄞|musica|-2
𝄢|musica|-2
〻|oriental|0
々|oriental|0
〆|oriental sombrio|0
†|sombrio|-2
‡|sombrio realeza|-2
♰|sombrio|-2
𐰁|fofo celeste|-2
⌁|circuito|0
⏚|circuito|0
⊗|circuito arena|-2
⟁|arcano|0
☿|arcano|-2
♃|arcano celeste|-2
♄|arcano celeste|-2
♕|realeza|0
⁑|inverno celeste|0
✗|sombrio arena|-2
✩|celeste fofo|-2`),
  ...linhas('onda', `
⏜|*|19
︶|*|3
﹏|sombrio fofo oceano|0
︵|floral celeste|0
┈|celeste circuito fofo|0
╌|circuito arena|0
─|realeza sombrio|6
═|realeza|0
━|arena sombrio|0
⋯|celeste|0
꒷꒦|floral fofo|0
▰▱|circuito arena|0
⫘|sombrio circuito|0
⌒|celeste floral|0
‿|fofo floral oceano|0
⚊|arcano arena|0
╍|arena circuito|0
᚜᚛|arcano|0
⊶|circuito realeza|0
∿|celeste arcano|0
⟋⟍|arena sombrio|0
◜◝|celeste fofo|0
꒷|floral fofo|-2
꒷︶|fofo floral oceano|-2
︵‿|oceano floral|-2
≋|oceano|-2
≈|oceano|-2
∼|oceano musica|0
⌇|oceano sombrio|0
⁓|oceano oriental|0
┅|inverno arena|-2
┉|inverno circuito|-2
⋅|inverno celeste|-2
⁘|inverno arcano|-2
▬|musica circuito|-2
▂▃|musica|0
▁▂|musica circuito|0
▖▗|circuito arena|0
▚|circuito|0
◢◣|arena oriental|0
⩙|oriental oceano|0
⩘⩗|arena musica|0
〜|oriental oceano|-2
⌢|celeste oceano oriental|0
⎯|oriental circuito realeza|0
╼╾|realeza oriental|0
┄|inverno musica|-2
⊹⋅|celeste inverno|0
⏝|floral oriental|0
╱╲|arena oriental inverno|-2
⟆⟅|arcano|0
◇◆|realeza inverno|-2
∙|celeste inverno musica|-2
⎽⎼|musica circuito|0
༶|arcano oriental floral|0
⸙|floral|0`),
  ...linhas('nucleo', `
✦|celeste arcano realeza|2
✿|floral fofo|2
♡|fofo|1
⊹|*|2
✧|celeste fofo inverno|0
☾|celeste sombrio|0
⟡|celeste arcano|0
❀|floral|0
❁|floral|0
ꕤ|floral fofo|0
♱|sombrio|0
⛧|sombrio arcano|0
✟|sombrio|0
✶|arcano|0
✵|arcano realeza|0
❂|arcano realeza|0
◆|arena realeza|0
▲|arena|0
✕|arena circuito|0
◈|circuito realeza|0
⬡|circuito|0
⌖|circuito arena|0
♛|realeza|0
♔|realeza|0
❦|floral realeza|0
ᰔ|fofo|0
✺|floral arcano|0
𖥔|celeste arcano|0
⭒|celeste|-2
✩|celeste fofo|-2
★|arena celeste musica|-2
☆|fofo celeste musica|-2
◌|celeste oceano|-2
◐|celeste|-2
✾|floral oriental|-2
✽|floral|-2
❃|floral|-2
⚘|floral|-2
❥|fofo|-2
ღ|fofo oceano|-2
ஜ|floral arcano|0
✞|sombrio|-2
♰|sombrio|-2
†|sombrio|-2
⛥|sombrio arcano|-2
𖤐|sombrio arcano|0
☉|arcano celeste|-2
♆|arcano oceano|-2
⟁|arcano|0
⨂|circuito arena|0
⏣|circuito|0
⎔|circuito|0
⌾|circuito musica|0
✠|realeza sombrio|-2
❖|realeza oriental|0
◊|realeza inverno|-2
♕|realeza|0
𓇼|oceano|-2
◎|oceano oriental musica|-2
⦿|oceano circuito|0
❅|inverno|-2
❆|inverno|-2
✻|inverno|-2
✼|inverno floral|-2
⁂|inverno|0
♪|musica|-2
♫|musica|-2
♬|musica|-2
𝄞|musica|-2
〇|oriental|0
◉|oriental arena|-2`),
  ...linhas('selo', `
ıllı|*|11
ıll|*|16
{n}|*|0|número da seção
▞▞|circuito arena|0
◢◤|arena|0
∷∷|circuito|0
✦✦|celeste|0
ᛝᛟ|arcano|0
♰♰|sombrio|0
❀❀|floral|0
♡♡|fofo|0
♛|realeza|0
≡≡|circuito realeza|0
⋆˙|celeste fofo|0
▰▰▱|arena circuito|0
✧˖°|celeste fofo|0
♪♫|musica|0
▁▃▅|musica circuito|0
≋≋|oceano|0
༄|oceano|0
❆❆|inverno|0
⋅❆⋅|inverno|0
侍|oriental|0
◉◉|oriental arena|0
†††|sombrio|0
☾✦☽|celeste arcano|0
⟁⟁|arcano|0
✿˚|floral|0
ʚɞ|fofo floral|0
♕♕|realeza|0
╳╳|arena sombrio|0
<{n}/>|circuito|0|número da seção
第{n}|oriental|0|número da seção
Nº {n}|realeza arena|0|número da seção`),
];

/** Esqueleto das linhas dos prints: servem para o gerador FUGIR delas. */
export const REFERENCIAS: [number, string][] = [
  [2, 'ↂ•✿ʊ`{e}`•ల:•{t}•⊹'], [3, '’•ᨒ•✿`{e}`•{t}•✦'], [4, '✦•❏3:{t}๑˖°₊✿'],
  [5, '~⌇｡{t}⊹'], [7, '`{e}`•#•{t}•ల•︶⏝'], [7, 'ıllı•⊂`{e}`⊃,{t}:⁜•♡、'],
  [8, '.박.{e}{t}:`{v}`'], [9, '—{e}{t}:'],
  [11, '.ᐟᐤʊ`{e}`ʀ:`{t}`.!'], [11, '᧔`{e}`:{t}'], [11, '`ıllı`.{t}.`{e}`'], [11, '.ᐟᐤʊ`{e}`ʀ:{t}`{v}`'],
  [12, '⏜.✿.›`{t}`!੭'], [16, '◖`{e}`.{t}:`{v}`'], [16, '`ıll`.{t}.`{e}`:'],
  [17, '挨り、{t}.`{e}`3'], [17, '、台`{e}`33.{t}:`{v}`'], [17, '︶︶︶︶︶︶︶╭`{e}`╯︶︶︶︶︶︶︶'],
  [19, '.〢`{e}`.な:`{t}`!'], [19, 'ノ๑`{e}`っ.{t}.`{v}`!'], [19, '⏜⏜⏜⏜⏜⏜⏜╭`{e}`╯⏜⏜⏜⏜⏜⏜⏜'],
  [21, '河.︶ᑯ`{e}`ᑲ.`{t}`:๑•ᖘ'], [21, 'ᨒ.᧔`{e}`:{t}'], [21, 'ꓘ`{e}`!、{t}.!!.౨৪'], [21, 'ノ๑`{e}`◗.{t}.`{v}`'],
  [25, '‹ヤ。Ს`{e}`२.{t}.`{v}`!'],
];

/* ───────────── sorte com semente ───────────── */
function sorteador(semente: string | number) {
  let h = 2166136261;
  for (const c of String(semente)) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────────── espelho ───────────── */
const ESPELHO = new Map<string, string>();
for (const p of ['()', '[]', '{}', '<>', '‹›', '«»', '⟦⟧', '⟬⟭', '❨❩', '〔〕', '「」', '『』', '《》', '꒰꒱', '⊂⊃', '◖◗', '⊰⊱', '⧼⧽', '❲❳', '⪻⪼', '☾☽', '⋐⋑', '╭╮', '╰╯', '◜◝', '◟◞', '⟋⟍', '◢◣', '◤◥', '⟢⟣', '᚛᚜', '⊶⊷', 'ʚɞ', '୨୧', '⦅⦆', '⌜⌝', '⌞⌟', '⟵⟶', '₍₎', '❦❧', '⋘⋙', '≼≽', '⫷⫸', '≪≫', '⟪⟫', '❮❯', '❬❭', '【】', '〖〗', '〘〙', '⸦⸧', '❪❫', '⟨⟩', '⟅⟆', '╱╲', '╼╾', '▖▗', '◁▷', '◐◑', '༺༻', '𓆩𓆪', '꒷꒷', '⌈⌉', '⌊⌋', '┌┐', '└┘', '⟩⟨', '▸◂', '❴❵', '⁅⁆', 'ˋˊ', 'ˏˎ']) {
  const [a, b] = [...p]; ESPELHO.set(a, b); ESPELHO.set(b, a);
}
/** Inverte a linha e vira cada caractere que tem lado; o molde do emoji fica inteiro. */
export function espelhar(s: string): string {
  return (s.match(/`\{e\}`|ೃ࿔|./gsu) ?? []).reverse().map(c => ESPELHO.get(c) ?? c).join('');
}

/* ───────────── novidade ───────────── */
function pares(s: string): Set<string> {
  const c = s.replace(/[\s\u2800*_~]/g, '').replace(/\{(\w)\}/g, (_, x) => ({ e: 'Ⓔ', t: 'Ⓣ', v: 'Ⓥ', r: 'Ⓡ', n: 'Ⓝ' } as Record<string, string>)[x] ?? x).match(/./gsu) ?? [];
  const r = new Set<string>();
  // o que é comum a qualquer decoração (`emoji`, `valor`) não conta como cópia
  for (let i = 1; i < c.length; i++) if (!/^[`ⒺⓉⓋ.:]{2}$/u.test(c[i - 1] + c[i])) r.add(c[i - 1] + c[i]);
  return r;
}
/** 0 a 1: quanto a linha repete combinações de outra. */
export function semelhanca(a: string, b: string): number {
  const x = pares(a), y = pares(b);
  if (!x.size || !y.size) return 0;
  let n = 0; for (const p of x) if (y.has(p)) n++;
  return n / Math.max(3, Math.min(x.size, y.size));
}
/** A referência mais parecida com o kit. */
export function maisParecida(k: Kit): { valor: number; ref: number } {
  let m = { valor: 0, ref: 0 };
  for (const p of ['titulo', 'texto', 'secao', 'item', 'divisor'] as const)
    for (const [ref, l] of REFERENCIAS) { const valor = semelhanca(k[p], l); if (valor > m.valor) m = { valor, ref }; }
  return m;
}

/* ───────────── gerador ───────────── */
const V = '\u2800'; // espaço que o Discord não corta
const NOMES: Record<Tema, [string[], string[]]> = {
  celeste: [['Lua', 'Órbita', 'Estrela', 'Aurora', 'Maré'], ['de prata', 'do deserto', 'do norte', 'de vidro', 'do sul']],
  sombrio: [['Névoa', 'Cripta', 'Sombra', 'Corvo', 'Eclipse'], ['de ferro', 'sem nome', 'de cinzas', 'do abismo', 'da meia-noite']],
  floral: [['Pétala', 'Jardim', 'Cerejeira', 'Orvalho', 'Hera'], ['de abril', 'ao vento', 'em flor', 'da manhã', 'silvestre']],
  fofo: [['Laço', 'Nuvem', 'Mochi', 'Bilhete', 'Gatinho'], ['de açúcar', 'cor de rosa', 'de algodão', 'de bolso', 'do céu']],
  arcano: [['Runa', 'Grimório', 'Selo', 'Vela', 'Pacto'], ['do sétimo dia', 'de brasa', 'sem dono', 'de obsidiana', 'do dragão']],
  arena: [['Saque', 'Bloqueio', 'Rugido', 'Placar', 'Impacto'], ['da final', 'do campeão', 'em chamas', 'de ouro', 'de virada']],
  circuito: [['Pulso', 'Sinal', 'Módulo', 'Grade', 'Eco'], ['do zero', 'de neon', 'sem fio', 'de vidro', 'de cobre']],
  realeza: [['Coroa', 'Brasão', 'Trono', 'Decreto', 'Salão'], ['de marfim', 'do rei', 'de ouro', 'do norte', 'imperial']],
  oceano: [['Maré', 'Concha', 'Recife', 'Abismo', 'Farol'], ['de sal', 'do sul', 'de coral', 'em calmaria', 'da lua']],
  inverno: [['Geada', 'Cristal', 'Nevasca', 'Floco', 'Cachecol'], ['de gelo', 'do norte', 'de janeiro', 'em silêncio', 'da serra']],
  musica: [['Refrão', 'Acorde', 'Vinil', 'Batida', 'Eco'], ['de fundo', 'do lado B', 'em sol maior', 'da madrugada', 'sem fim']],
  oriental: [['Lanterna', 'Bambu', 'Katana', 'Templo', 'Leque'], ['do dragão', 'de papel', 'de jade', 'do vale', 'ao entardecer']],
};

export function gerarKit(o: Opcoes = {}): Kit {
  const base = o.semente ?? Math.floor(Math.random() * 2 ** 52);
  const lista = Object.keys(TEMAS) as Tema[];
  let melhor: Kit | undefined, menor = 9;
  for (let i = 0; i < 60; i++) {
    const r = sorteador(`${base}/${i}`);
    const surpresa = !o.tema || o.tema === 'surpresa';
    const tema = surpresa ? lista[Math.floor(sorteador(base)() * lista.length)] : o.tema as Tema;
    const k = montarKit(r, tema, surpresa ? lista[Math.floor(r() * lista.length)] : tema, o);
    let s = maisParecida(k).valor;
    for (const l of o.evitar ?? []) for (const p of ['titulo', 'item', 'divisor'] as const) s = Math.max(s, semelhanca(k[p], l) * .8);
    if (s < menor) { menor = s; melhor = k; }
    if (s <= [.5, .34, .2][o.ousadia ?? 1]) break;
  }
  return melhor!;
}

function montarKit(r: () => number, tema: Tema, tema2: Tema, o: Opcoes): Kit {
  const ous = o.ousadia ?? 1, den = o.densidade ?? 1;
  const bloq = new Set(o.bloquear ?? []);
  const ok = (p: Peca) => !bloq.has(p.g) && ![...p.g + (p.g2 ?? '')].some(c => bloq.has(c));
  const todas = [...BANCO, ...(o.extras ?? [])].filter(ok);
  const usadas = new Set<string>();
  const chance = (p: number) => r() < p;
  const um = <T>(a: T[]): T => a[Math.floor(r() * a.length)];
  const vivo = (a: string[], reserva: string) => { const b = a.filter(x => ![...x].some(c => bloq.has(c))); return b.length ? um(b) : reserva; };

  function peca(tipo: Tipo): Peca {
    const t = chance(.25) ? tema2 : tema;
    let c = todas.filter(p => p.tipo === tipo && (p.temas.includes(t) || p.temas.includes('*')));
    const querRef = r() < [.65, .3, 0][ous];
    const f = c.filter(p => (p.ref > 0 || p.ref === -1) === querRef);
    if (f.length) c = f;
    const n = c.filter(p => !usadas.has(p.g)); if (n.length) c = n;
    // peça do tema vale mais que a universal
    const peso = c.flatMap(p => p.temas.includes(t) || p.ref === -1 ? [p, p, p] : [p]);
    const p = um(peso) ?? { tipo, g: '·', g2: '·', temas: '*', ref: 0 };
    if (tipo !== 'juncao') usadas.add(p.g);
    return p;
  }

  /** Motivo inventado: um núcleo do tema com "poeira" em volta. */
  const po = () => vivo(['₊', '˚', '˖', '⁺', '·', '⋆', '°', '.'], '·');
  const motivo = () => {
    const n = peca('nucleo').g;
    return um([`${po()}${n}`, `${n}${po()}`, `${po()}${po()}${n}`, `${n} ${po()}`, `${po()}${n}${po()}`, `${n}${po()}${n}`, `${po()} ${n}${po()}${po()}`, `${n}${po()}${peca('nucleo').g}`]);
  };

  const p1 = peca('par'), p2 = chance(.55) ? p1 : peca('par');
  const j = peca('juncao').g, j2 = chance(.6) ? j : peca('juncao').g;
  const molde = (p: Peca) => `${p.g}\`{e}\`${p.g2 ?? espelhar(p.g)}`;
  const caixa = um(['`{t}`', '`{t}`', '**{t}**', '__**{t}**__', '__**`{t}`**__', '`"{t}"`']);
  const ab = peca('abertura').g, ab2 = peca('abertura').g, fim = peca('cauda').g;
  const onda = peca('onda').g;

  const titulo = um([
    () => `${ab} ${j} ${molde(p1)} ${j2} ${caixa} ${fim}`,
    () => `${motivo()} ${molde(p1)} ${j} ${caixa} ${j} ${ab}`,
    () => { const m = motivo(); return `${m} ${p1.g} ${caixa} ${p1.g2 ?? espelhar(p1.g)} ${espelhar(m)}`.replace(p1.g + ' ', `\`{e}\` ${p1.g} `); },
    () => `${ab}${motivo()} \`{e}\` ${j} ${caixa} ${fim}`,
    () => `${V}${onda.repeat(3)} ${motivo()}\n${ab} ${molde(p1)} ${j} ${caixa} ${fim}`,
    () => `${molde(p1)} ${j} ${caixa} ${j} ${motivo()}\n${V}${V}${onda.repeat(2)} ${ab} ${espelhar(onda).repeat(2)}`,
      // montagens que cabem em uma linha
    () => `˗ˏˋ \`{e}\` ${caixa} ˎˊ˗ ${ab}`,
    () => `≡ ${molde(p1)} ${caixa} ${j} ${ab}${po()}`,
    () => `${ab} ${j} ${p1.g} ${caixa} ${p1.g2 ?? espelhar(p1.g)} ${j} \`{e}\` ${fim}`,
    () => `${onda}${onda} ${molde(p1)} ${caixa} ${espelhar(onda + onda)}`,
    // montagens de duas ou três linhas
    () => `╭${onda.repeat(2)} ${motivo()} ${j} ${ab}\n╰╮ \`{e}\` ${j} ${caixa} ${fim}`,
    () => { const n = peca('nucleo').g, u = onda.repeat(2); return `╭${u} ${n} ${espelhar(u)}╮\n${V}${molde(p1)} ${caixa}\n╰${u} ${n} ${espelhar(u)}╯`; },
    () => `${ab} ${j} ${ab2} ${j} ${motivo()}\n${V}${molde(p1)} ${caixa}`,
    () => `${V}${V}${motivo()} ${ab} ${motivo()}\n${p1.g} \`{e}\` ${j} ${caixa} ${p1.g2 ?? espelhar(p1.g)}`,
    () => `${molde(p1)} ${caixa}\n${V}╰${onda.repeat(3)} ${peca('nucleo').g} ${j} ${ab}`,
  ].filter(f => den > 0 || !String(f).includes('\\n')))();

  const texto = um([
    () => `${molde(p2)} ${j} {t}`,
    () => `${ab2} \`{e}\` ${j} {t}`,
    () => `${motivo()} \`{e}\` ${j} {t}`,
    () => `${p2.g}\`{e}\` ${j} {t} ${peca('cauda').g}`,
    () => `⤷ ${molde(p2)} {t}`,
    () => `╰╮${molde(p2)} ${j} {t}`,
    () => `${onda} \`{e}\` ${peca('nucleo').g} {t}`,
  ])();

  const nomeSec = um(['**{t}**', '__**{t}**__', '**{t}**']);
  const selo = peca('selo').g;
  const secao = um([
    () => `${V}${V}\`${selo}\` ${j} ${nomeSec} ${j} \`{e}\``,
    () => `${V}${V}${molde(p1)} ${j} ${nomeSec} ${motivo()}`,
    () => { const m = motivo(); return `${V}${m} ${j} ${nomeSec} \`{e}\` ${j} ${espelhar(m)}`; },
    () => `${V}${V}${onda} \`{e}\` ${nomeSec} ${espelhar(onda)}`,
    () => `╭ \`{e}\` ${j} ${nomeSec} ${onda.repeat(2)} ${peca('nucleo').g}`,
    () => `${V}${p1.g} ${nomeSec} ${p1.g2 ?? espelhar(p1.g)} ${j} \`{e}\` ${motivo()}`,
    () => `˗ˏˋ \`{e}\` ${nomeSec} ˎˊ˗`,
    () => `${V}${peca('abertura').g} ${j} ${nomeSec} \`{e}\`\n${V}${onda.repeat(3)}${peca('nucleo').g}`,
    () => `\`{n}\` ${molde(p1)} ${nomeSec} ${fim}`,
  ])();

  const ramo = um<[string, string, string]>([['╭', '┊', '╰'], ['├', '├', '└'], ['┏', '┣', '┗'], ['┌', '┆', '└'], ['╓', '╟', '╙'], ['╔', '╠', '╚'], ['┍', '┝', '┕'], ['◜', '┆', '◟'], ['⎧', '⎨', '⎩'], ['⎡', '⎢', '⎣'], ['╭', '├', '╰']]);
  const ini = peca('abertura').g, cauda = den === 0 ? '' : ` ${chance(.5) ? fim : peca('cauda').g}`;
  const item = um([
    () => `${ini} ${molde(p2)} ${j2} {t} ${j} \`{v}\`${cauda}`,
    () => `{r} ${molde(p2)} ${j2} {t} ${j} \`{v}\``,
    () => `{r}${um(['─', '╌', ' '])} \`{e}\` ${j2} {t} ${j} \`{v}\`${cauda}`,
    () => `${V}${p2.g}\`{e}\` ${j2} {t} ${j} \`{v}\`${cauda}`,
    () => `${motivo()} \`{e}\` ${j2} {t} ${j} \`{v}\``,
    () => `≡\`{e}\` ${j2} {t} ${j} \`{v}\`${cauda}`,
    () => `${um(['⤷', '↳', '╰╮', '⌞'])} ${molde(p2)} {t} ${j} \`{v}\``,
    () => `{i} ${j2} \`{e}\` {t} ${j} \`{v}\`${cauda}`,
    () => `{r} \`{e}\` {t} ${um(['···', '⋯', '┈┈', '──', '﹒﹒'])} \`{v}\``,
    () => `${V}${peca('nucleo').g} \`{e}\` {t} ${j} ${p2.g} \`{v}\` ${p2.g2 ?? espelhar(p2.g)}`,
  ])();

  /* Divisória: inventa só a metade esquerda e espelha a direita. */
  const inventarMeia = () => {
    const u = onda, w = chance(.45) ? peca('onda').g : u, n = peca('nucleo').g, larg = [3, 4, 5][den];
    const x = Math.max(1, Math.round(larg / [...u].length));
    return um([
      () => u.repeat(x + 2),
      () => `${po()} ${u.repeat(x)} ${n} ${w.repeat(Math.max(1, x - 1))}`,
      () => Array.from({ length: 3 }, (_, i) => w.repeat(i + 1)).join(po()),
      () => `${n}${u.repeat(x)}${po()}${w.repeat(Math.max(1, x - 1))}`,
      () => `${u.repeat(x)} ${motivo()}`,
      () => Array.from({ length: Math.max(2, x - 1) }, (_, i) => i % 2 ? w : u).join(po()) + ` ${n}`,
      () => `${n}${po()}${n}${po()}${u.repeat(x)}`,
      () => `${p1.g}${u.repeat(x)}${p1.g2 ?? espelhar(p1.g)}${n}`,
      () => `${po()}${u}${po()}${w}${po()}${u}`,
      () => `${u} ${n} ${w} ${peca('nucleo').g}`,
      () => `◌◔◑◕`.slice(0, 4) + ` ${n}`,
      () => `${u.repeat(x)}╮${n}╭${w}`,
      () => `${[...'⋅∙•●'].join('')} ${u}${n}`,
    ])();
  };
  // até 8 sinais por lado: cabe em uma linha no Discord do celular
  let meia = inventarMeia();
  for (let i = 0; i < 12 && [...meia].length > 8; i++) meia = inventarMeia();
  if ([...meia].length > 8) meia = [...meia].slice(-8).join('').trim();
  const p3 = chance(.5) ? p1 : peca('par');
  const centro = molde(p3);
  const divisor = den > 0 && chance(.22) ? um([
    // duas linhas: arco em cima, pingentes embaixo
    () => { const n = peca('nucleo').g, u = onda.repeat([...onda].length > 1 ? 2 : 3); return `╭${u} ${centro} ${espelhar(u)}╮\n${V}${V}${po()}${V}${n}${V}${V}${po()}${V}${V}${n}${V}${po()}`; },
    () => { const u = onda.repeat([...onda].length > 1 ? 2 : 3), n = peca('nucleo').g; return `${V}${V}${po()}${V}${n}${V}${po()}${V}${n}${V}${po()}\n╰${u} ${centro} ${espelhar(u)}╯`; },
    () => { const n = peca('nucleo').g, u = onda; return `${u.repeat(2)}╮ ${n} ╭${espelhar(u).repeat(2)}\n${V}${V}╰ ${centro} ╯`; },
  ])() : `${meia} ${centro} ${espelhar(meia)}`;

  /* Céu e chão: pontinhos soltos acima e abaixo, só na densidade cheia. */
  const ceuzinho = () => {
    let s = ''; const g = [po(), peca('nucleo').g, po(), um(['.', '·']), po()];
    for (const c of g) s += V.repeat(1 + Math.floor(r() * 3)) + c;
    return s;
  };
  const [a, b] = NOMES[tema];
  return {
    nome: `${um(a)} ${um(b)}`, tema, cor: TEMAS[tema].cor,
    titulo, texto, secao, item, divisor,
    rodape: um([`-# © ${j} {t}`, `-# ${motivo()} {t}`, `-# ${p1.g} {t} ${p1.g2 ?? espelhar(p1.g)}`]),
    ramo, ceu: den === 2 ? ceuzinho() : '', chao: den === 2 ? ceuzinho() : '',
    alfabeto: chance(.5) ? 'serifa' : um<Alfabeto>(tema === 'sombrio' || tema === 'arcano' ? ['gotica', 'gotica', 'italica', 'cursiva'] : tema === 'circuito' || tema === 'arena' ? ['reta', 'maquina', 'reta'] : tema === 'realeza' ? ['cursiva', 'italica', 'gotica'] : ['italica', 'cursiva', 'reta']),
    letras: um<Letras>(['inicial', 'inicial', 'palavras', 'sublinhada', 'cheia']),
    italico: chance(.35), citacao: chance(.2),
  };
}

/** Sorteia de novo só uma parte e mantém o resto do kit. */
export function trocarParte(k: Kit, parte: Parte, o: Opcoes = {}): Kit {
  const n = gerarKit({ ...o, tema: k.tema, evitar: [...(o.evitar ?? []), k[parte]] });
  return { ...k, [parte]: n[parte], ...(parte === 'item' ? { ramo: n.ramo } : {}) };
}

/* ───────────── letras ───────────── */
const ALFABETOS: Record<Alfabeto, [maiuscula: number, minuscula: number, digito: number]> = {
  serifa: [0x1d400, 0x1d41a, 0x1d7ce], italica: [0x1d468, 0x1d482, 0x1d7ce], cursiva: [0x1d4d0, 0x1d4ea, 0],
  gotica: [0x1d56c, 0x1d586, 0], reta: [0x1d5d4, 0x1d5ee, 0x1d7ec], maquina: [0x1d670, 0x1d68a, 0x1d7f6],
};
function trocarLetra(c: string, a: Alfabeto): string {
  if (c.length > 1) return c;
  const n = c.charCodeAt(0), [M, m, d] = ALFABETOS[a] ?? ALFABETOS.serifa;
  if (n >= 65 && n <= 90) return String.fromCodePoint(M + n - 65);
  if (n >= 97 && n <= 122) return String.fromCodePoint(m + n - 97);
  return d && n >= 48 && n <= 57 ? String.fromCodePoint(d + n - 48) : c;
}
/** Links, menções, emojis e comandos passam intactos. */
const INTOCAVEL = /(<[^>\s]+>|\[[^\]]*\]\([^)]*\)|`[^`]*`|https?:\/\/\S+|[@#]\S+|\{[^}]*\})/;
export function vestir(s: string, modo: Letras, emCodigo = false, alfabeto: Alfabeto = 'serifa'): string {
  const negrito = (c: string) => trocarLetra(c, alfabeto);
  if (modo === 'normal') return s;
  let primeira = true;
  return s.split(INTOCAVEL).map((parte, i) => {
    if (i % 2) return parte;
    if (modo === 'cheia') return parte.replace(/[\p{L}\p{N}\p{M}]+/gu, w => /^[A-Za-z0-9]+$/.test(w) ? [...w].map(negrito).join('') : negrito(w[0]) + w.slice(1));
    return parte.replace(/\p{L}[\p{L}\p{M}]*/gu, w => {
      const vale = primeira || (modo !== 'inicial' && w.length > 3); primeira = false;
      if (!vale) return w;
      return modo === 'sublinhada' && !emCodigo && w.length > 3 ? `${negrito(w[0])}__${w.slice(1)}__` : negrito(w[0]) + w.slice(1);
    });
  }).join('');
}

/* ───────────── leitura do texto simples ───────────── */
export interface Bloco { tipo: 'titulo' | 'secao' | 'item' | 'texto' | 'divisor' | 'rodape' | 'vazio'; emoji?: string; texto: string; valor?: string }
const EMOJI = /^(<a?:\w+:\d+>|\p{RI}\p{RI}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}[\uFE0F\p{EMod}]*(?:\u200D\p{Extended_Pictographic}[\uFE0F\p{EMod}]*)*)\s*/u;
const PALPITES: [RegExp, string][] = [
  [/dado|sorteio/i, '🎲'], [/mvp|vit[óo]ria|venc|pr[êe]mi|ranque|p[óo]dio/i, '🏆'], [/mana|[áa]gua/i, '💧'], [/dano|corte|ataque|impacto/i, '💥'],
  [/defesa|bloqueio|barreira|resist/i, '🛡️'], [/erro|falha|proibid/i, '❌'], [/chance|alvo|objetivo|zona/i, '🎯'], [/atributo|energia/i, '🌀'],
  [/b[ôo]nus|buff/i, '💠'], [/tempo|recarga|dura[çc]|prazo/i, '⏳'], [/regra|aviso|aten/i, '📢'], [/nome|apelido|usu[áa]rio/i, '🏷️'],
  [/idade|anivers/i, '🎂'], [/recompensa|brinde/i, '🎁'], [/miss[ãa]o|mapa|destino|viagem/i, '🗺️'], [/magia|feiti|grim[óo]rio/i, '📖'],
  [/valor|total|placar|pontua|dados|relat/i, '📊'], [/time|grupo|equipe|clube/i, '👥'], [/rank|n[íi]vel|tier/i, '⭐'], [/link|canal/i, '🔗'], [/m[úu]sica|som|playlist/i, '🎵'], [/evento|festa/i, '🎉'], [/moeda|pre[çc]o|loja|custo|yuls/i, '💰'], [/data|dia|hor[áa]rio/i, '📅'], [/peixe|mar|praia/i, '🐚'],
];
const palpite = (s: string) => PALPITES.find(([re]) => re.test(s))?.[1];

export function ler(entrada: string): Bloco[] {
  return entrada.replace(/\r/g, '').split('\n').map(bruta => {
    let l = bruta.trim();
    if (!l) return { tipo: 'vazio', texto: '' };
    if (/^-{3,}$/.test(l)) return { tipo: 'divisor', texto: '' };
    const rod = l.match(/^(?:©|-#)\s*(.*)/); if (rod) return { tipo: 'rodape', texto: rod[1] };
    const cab = l.match(/^(#{1,2})\s+(.*)/); if (cab) l = cab[2];
    const lista = !cab && /^[-•]\s+/.test(l); if (lista) l = l.replace(/^[-•]\s+/, '');
    const em = l.match(EMOJI); if (em) l = l.slice(em[0].length);
    const emoji = em?.[1];
    if (cab) return { tipo: cab[1].length === 1 ? 'titulo' : 'secao', emoji, texto: l };
    const kv = l.match(/^([^:]{1,40}):(?:\s+(.*))?$/);
    if (kv && (kv[2] ?? '').length <= 60) return { tipo: 'item', emoji, texto: kv[1].trim(), valor: kv[2] ?? '' };
    return { tipo: lista || (emoji && l.length <= 60) ? 'item' : 'texto', emoji, texto: l };
  });
}

/* ───────────── montagem ───────────── */
const temMarca = (v: string) => /<[@#:a]|`|\]\(|https?:/.test(v);
function encher(molde: string, d: { e: string; t: string; v?: string; r?: string; n?: string; i?: string }): string {
  // menção, link e emoji do servidor não funcionam dentro de crase: nesse caso ela sai
  if (temMarca(d.e)) molde = molde.replaceAll('`{e}`', ' {e} ');
  if (temMarca(d.t)) molde = molde.replace(/`("?)\{t\}("?)`/g, '$1{t}$2');
  if (d.v !== undefined && temMarca(d.v)) molde = molde.replaceAll('`{v}`', '{v}');
  if (d.v === undefined) molde = molde.replace(/ \S+ `?\{v\}`?/, '');
  else if (d.v === '') molde = molde.replace(/`?\{v\}`?/, '');
  return molde.replace(/\{([etvrni])\}/g, (_, c: 'e' | 't' | 'v' | 'r' | 'n' | 'i') => d[c] ?? '');
}

export function montar(blocos: Bloco[], k: Kit): string {
  const pad = TEMAS[k.tema]?.emoji ?? '✨', sai: string[] = [];
  const cod = (m: string) => /`"?\{t\}/.test(m);
  let secoes = 0, itens = 0, ant: Bloco['tipo'] | '' = '', capa = pad;
  if (k.ceu) sai.push(k.ceu);
  blocos.forEach((b, i) => {
    if (b.tipo === 'vazio') { if (sai.length && sai.at(-1) !== '') sai.push(''); return; }
    if (sai.length && sai.at(-1) !== '' && ant && !(ant === 'item' && b.tipo === 'item') && !(ant === 'secao' && b.tipo === 'item')) sai.push('');
    let e = b.emoji ?? palpite(b.texto);
    if (b.tipo === 'titulo') capa = e = e ?? pad;
    e ??= b.tipo === 'secao' ? '⬇️' : b.tipo === 'texto' ? '📜' : b.tipo === 'divisor' ? capa : '▫️';
    if (b.tipo === 'secao') secoes++;
    itens = b.tipo === 'item' ? itens + 1 : 0;
    const m = k[b.tipo === 'item' && !k.item ? 'texto' : b.tipo];
    let t = b.texto;
    if (b.tipo === 'titulo' || b.tipo === 'secao') t = vestir(t, /__/.test(m) && k.letras === 'sublinhada' ? 'palavras' : k.letras, cod(m), k.alfabeto);
    else if (b.tipo === 'item') t = vestir(t, k.letras === 'cheia' ? 'inicial' : k.letras, false, k.alfabeto);
    else if (b.tipo === 'texto') { t = vestir(t, k.letras === 'normal' ? 'normal' : 'inicial', false, k.alfabeto); if (k.italico && !/[*_]/.test(t)) t = `*${t}*`; }
    const antes = blocos[i - 1]?.tipo === 'item', depois = blocos[i + 1]?.tipo === 'item';
    const rr = depois ? (antes ? k.ramo[1] : k.ramo[0]) : k.ramo[2];
    let l = encher(m, { e, t, v: b.tipo === 'item' ? b.valor : undefined, r: rr, n: String(Math.max(1, secoes)).padStart(2, '0'), i: itens < 21 ? String.fromCodePoint(0x245f + itens) : `${itens}.` });
    if (k.citacao && b.tipo !== 'titulo' && b.tipo !== 'rodape') l = l.split('\n').map(x => `> ${x}`).join('\n');
    sai.push(l.replace(/[ \t]+$/gm, '')); ant = b.tipo;
  });
  while (sai.at(-1) === '') sai.pop();
  if (k.chao) sai.push(k.chao);
  return sai.join('\n');
}
export const decorar = (texto: string, kit: Kit): string => montar(ler(texto), kit);

/* ───────────── aprender com texto colado ───────────── */
export function aprender(colado: string): { pecas: Peca[]; linhas: string[] } {
  const vistos = new Map<string, Peca>(), esq: string[] = [];
  const serve = (t: string) => t.length > 0 && [...t].length <= 4 && !/[\p{Script=Latin}\d`<>*_~|\\]|\p{Emoji_Presentation}|\uFE0F/u.test(t.normalize('NFKC')) && !/^[\x20-\x7e]+$/.test(t);
  const por = (tipo: Tipo, g: string, g2?: string) => {
    if (!serve(g) || (g2 !== undefined && !serve(g2)) || BANCO.some(p => p.tipo === tipo && p.g === g)) return;
    vistos.set(tipo + g, { tipo, g, ...(g2 ? { g2 } : {}), temas: '*', ref: -1 });
  };
  for (const crua of colado.split('\n')) {
    const l = crua.replace(/^>\s?/, '').replace(/\*\*|__|~~|\*/g, '').replace(/\u2800/g, ' ').trim();
    if (!l) continue;
    const m = l.match(/^(.*?)`([^`]*)`(.*)$/);
    const letras = /\p{Script=Latin}{2,}/u.test(l.replace(/`[^`]*`/g, '').normalize('NFKC'));
    const antes = m ? m[1] : letras ? l.split(/\p{Script=Latin}{2,}/u)[0] : l, depois = m ? m[3] : '';
    if (!letras) {
      const conta = new Map<string, number>();
      for (const c of l.replace(/`[^`]*`/g, '')) if (c.trim()) conta.set(c, (conta.get(c) ?? 0) + 1);
      for (const [c, n] of conta) if (n >= 3) por('onda', c);
    }
    const o = antes.match(/(\S+)$/)?.[1] ?? '', c = depois.match(/^(\S+)/)?.[1] ?? '';
    if (m && o && c) por('par', o, c);
    if (letras || m) for (const t of (m && o ? antes.slice(0, -o.length) : antes).split(/\s+/)) if ([...t].length < 3 || new Set(t).size > 1) por('abertura', t);
    if (letras) { const f = l.match(/(\S+)$/)?.[1] ?? ''; por('cauda', f); }
    esq.push(m ? `${antes}\`{e}\`${depois}`.replace(/[\p{Script=Latin}\d][^`]*[\p{Script=Latin}\d]/u, '{t}') : l);
  }
  return { pecas: [...vistos.values()], linhas: esq };
}
