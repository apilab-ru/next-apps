export type Language = 'ru' | 'en';
type Translation = { ru: string; en: string };
type TranslationNode =
  | Translation
  | TranslationNode[]
  | { [key: string]: TranslationNode | undefined };
export type TranslationMessages = {
  [key: string]: TranslationNode | undefined;
};

export const LANGUAGE_PATHS: Record<Language, string> = {
  ru: '/',
  en: '/en',
};

function isTranslation(node: TranslationNode): node is Translation {
  return (
    typeof (node as Translation).ru === 'string' &&
    typeof (node as Translation).en === 'string'
  );
}

function getTranslationNode(
  messages: TranslationMessages,
  path: string,
): TranslationNode | undefined {
  return path.split('.').reduce<TranslationNode | undefined>((current, key) => {
    if (!current || isTranslation(current)) return undefined;
    if (Array.isArray(current)) return current[Number(key)];
    return current[key];
  }, messages);
}

/**
 * Resolves translations for one language. Works in server components:
 * only the resolved strings reach the client, not the translation files.
 */
export function getTranslator(
  messages: TranslationMessages,
  language: Language,
) {
  const has = (key: string) => {
    const node = getTranslationNode(messages, key);
    return Boolean(node && isTranslation(node));
  };

  const t = (key: string, variables: Record<string, string> = {}) => {
    const node = getTranslationNode(messages, key);
    const message = node && isTranslation(node) ? node[language] : key;
    return Object.entries(variables).reduce(
      (result, [name, value]) => result.replaceAll(`{${name}}`, value),
      message,
    );
  };

  const list = (path: string) => {
    const node = getTranslationNode(messages, path);
    if (!Array.isArray(node)) return [];
    return node.flatMap((item) =>
      isTranslation(item) ? [item[language]] : [],
    );
  };

  return { t, list, has };
}
