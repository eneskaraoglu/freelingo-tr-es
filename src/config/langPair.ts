import pair from '../../lang-pair.config.json';
import { isLangCode, type LangCode, type LangPair } from '../lang';

// The one place the app reads language-pair parameters from
// (lang-pair.config.json). Everything else imports these constants instead
// of writing a language code, locale, name or ID itself.

function code(value: string, field: string): LangCode {
  if (!isLangCode(value)) throw new Error(`lang-pair.config.json: ${field} "${value}" has no language module in src/lang`);
  return value;
}

export const SOURCE_LANG: LangCode = code(pair.sourceLang, 'sourceLang'); // interface and explanations
export const TARGET_LANG: LangCode = code(pair.targetLang, 'targetLang'); // the language taught
export const LANG_PAIR: LangPair = { source: SOURCE_LANG, target: TARGET_LANG };
export const TTS_LOCALE: string = pair.ttsLocale;
export const COURSE_ID: string = pair.courseId;
export const APP_NAME: string = pair.appName;
export const PRIVACY_POLICY_URL: string = pair.privacyPolicyUrl;
export const DATABASE_NAME: string = pair.databaseName;
