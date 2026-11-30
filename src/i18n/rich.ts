import type {Locale} from './locales';
/** Whole phrases keep emphasis and grammatical order together across scripts. */
export const richCopy: Record<string, Partial<Record<Locale,string>>> = {
 'For brands with Stories to tell.': {
 fr:'Pour les marques qui ont <em>des histoires à raconter.</em>',
 de:'Für Marken mit <em>Geschichten zu erzählen.</em>',
 es:'Para marcas con <em>historias que contar.</em>',
 nl:'Voor merken met <em>verhalen om te vertellen.</em>',
 pt:'Para marcas com <em>histórias para contar.</em>',
 it:'Per i marchi con <em>storie da raccontare.</em>',
 zh:'为品牌讲述<em>值得分享的故事。</em>',
 ja:'ブランドが持つ<em>伝えたい物語を。</em>',
 ar:'لعلامات لديها <em>قصص تُروى.</em>',
 },
 'A studio built around one idea .': {
 fr:'Un studio construit autour d’<em>une idée.</em>', de:'Ein Studio rund um <em>eine Idee.</em>', es:'Un estudio construido en torno a <em>una idea.</em>', nl:'Een studio gebouwd rond <em>één idee.</em>', pt:'Um estúdio construído em torno de <em>uma ideia.</em>', it:'Uno studio costruito attorno a <em>un’idea.</em>', zh:'围绕<em>一个理念</em>建立的工作室。', ja:'<em>ひとつの考え</em>を軸にしたスタジオ。', ar:'استوديو بُني حول <em>فكرة واحدة.</em>',
 },
};
