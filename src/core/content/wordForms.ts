import { langModule, type LangCode } from '../../lang';
import type { ContentItem } from './schema';

// The item's text and every other form of it in the target language
// (LangModule.wordForms); just the text when the language lists none.
export function formsOf(item: ContentItem, target: LangCode): string[] {
  const forms = langModule(target).wordForms?.(item) ?? [];
  return [...new Set([item.text, ...forms])];
}
