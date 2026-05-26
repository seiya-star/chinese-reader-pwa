export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 'outside' | 'unknown';
export type CardStatus = 'new' | 'reviewing' | 'weak' | 'remembered';
export type ReviewMode = 'zhToJa' | 'jaToZh';
export type ReviewRating = 'remembered' | 'uncertain' | 'weak';
export type DictionarySource = 'builtIn' | 'user' | 'unknown';
export type PatternType = 'yinwei_suoyi' | 'suiran_danshi' | 'ruguo_jiu' | 'budan_erqie' | 'yibian_yibian' | 'shi_de' | 'ba' | 'bei' | 'bi' | 'yue_yue';
export type MaxInputLength = 500 | 1000 | 2000 | 3000;
