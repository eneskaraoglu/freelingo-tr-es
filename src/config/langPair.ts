import pair from '../../lang-pair.config.json';

// The one place the app reads language-pair parameters from
// (lang-pair.config.json). Everything else imports these constants instead
// of writing a language code, locale, name or ID itself.
export type LangCode = 'tr' | 'en' | 'es' | 'zh';

export const SOURCE_LANG = pair.sourceLang as LangCode; // interface and explanations
export const TARGET_LANG = pair.targetLang as LangCode; // the language taught
export const TTS_LOCALE: string = pair.ttsLocale;
export const COURSE_ID: string = pair.courseId;
export const APP_NAME: string = pair.appName;
export const PRIVACY_POLICY_URL: string = pair.privacyPolicyUrl;
export const DATABASE_NAME: string = pair.databaseName;
