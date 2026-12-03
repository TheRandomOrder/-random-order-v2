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
 'A studio built around one idea.': {
 fr:'Un studio construit<br class="about-hero-desktop-break"> autour d’<em>une idée.</em>',
 de:'Ein Studio<br class="about-hero-desktop-break"> rund um <em>eine Idee.</em>',
 es:'Un estudio construido<br class="about-hero-desktop-break"> en torno a <em>una idea.</em>',
 nl:'Een studio gebouwd<br class="about-hero-desktop-break"> rond <em>één idee.</em>',
 pt:'Um estúdio construído<br class="about-hero-desktop-break"> em torno de <em>uma ideia.</em>',
 it:'Uno studio costruito<br class="about-hero-desktop-break"> attorno a <em>un’idea.</em>',
 zh:'以<em>一个理念</em>为核心<br class="about-hero-desktop-break">建立的工作室。',
 ja:'<em>ひとつの考え</em>を軸にした<br class="about-hero-desktop-break">スタジオ。',
 ar:'استوديو بُني<br class="about-hero-desktop-break"> حول <em>فكرة واحدة.</em>',
 },
};
