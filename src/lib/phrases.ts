/**
 * 把中文标题切成换行时不该拆开的小段，避免“为什 / 么”和“4 道 / 题”。
 * 底子是系统自带的分词。词典不认识的技术词（写入、内核、加载）会被拆成单字，这里再拼回去。
 */
const words = new Intl.Segmenter('zh', { granularity: 'word' });
const HAN = /\p{Script=Han}$/u;
const SINGLE = /^\p{Script=Han}$/u;
/** 跟着后面走的单字：介词、副词、代词 */
const LEADING = /^[在和与把被对从让不为向给比按将而或再又也就都只才刚还该能会要可很更最没有无每各某第两几哪这那同先我你他它]$/;
/** 跟着前面走的单字：助词、量词、方位词和名词后缀 */
const TRAILING = /^[了的地得着过吗呢吧么们时后前里中次个份篇行步题类库器词级链段栈度]$/;
const PARTICLE = /[了的地着过]$/;
/** 会被词典拆成两半的整词 */
const COMPOUND = /^(无人值守|番茄钟|白名单)$/;
/** 两个词的产品名不断行，例如 Hao CLI */
const NAME = /(?<![A-Za-z] )\b([A-Z][a-z]+) ([A-Z][A-Za-z]+)\b(?! [A-Za-z])/g;
/** “第 10 次”里的空格不断行 */
const ORDINAL = /第 (?=\d)/g;

export function phrases(text: string) {
  const tokens = [...words.segment(text.replace(NAME, '$1\u00a0$2').replace(ORDINAL, '第\u00a0'))];
  const parts: string[] = [];
  let forward = false; // 上一个词要和下一个词连在一起
  tokens.forEach(({ segment, isWordLike }, i) => {
    const before = tokens[i - 1]?.segment ?? '';
    const after = tokens[i + 1]?.segment ?? '';
    const free = (char: string) => SINGLE.test(char) && !LEADING.test(char) && !TRAILING.test(char);
    const run = free(segment) && free(after); // 连续的单字当成一个词
    const attached = !isWordLike || forward || COMPOUND.test(before + segment)
      || /\d\s?$/.test(parts.at(-1) ?? '')
      || (TRAILING.test(segment) && /[\p{L}\d]\s?$/u.test(parts.at(-1) ?? ''))
      || (HAN.test(before) && !PARTICLE.test(before) && (
        (free(segment) && (SINGLE.test(before) || !run))
        || (/^[不得掉]/.test(segment) && SINGLE.test(before)) // 造不出、修不了、清掉
      ));
    if (parts.length && attached) parts[parts.length - 1] += segment;
    else parts.push(segment);
    forward = LEADING.test(segment) || /[“‘（《「(/\u00a0-]$/.test(segment)
      || (free(segment) && !attached && !run)
      || (forward && /^\s$/.test(segment));
  });
  return parts;
}

/** 再按句读分组：整句放得下就不拆开，换行优先落在逗号、冒号和问号后面。 */
export function clauses(text: string) {
  const groups: string[][] = [[]];
  for (const part of phrases(text)) {
    groups.at(-1)!.push(part);
    if (/[，。：；？！][”’」）]?\s*$/.test(part)) groups.push([]);
  }
  return groups.filter((group) => group.length > 0);
}
