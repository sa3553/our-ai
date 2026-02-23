export function lockTerms(text: string) {
  const pattern = /\b[A-Z]{2,}|\b[A-Z][a-z]+|\d+|[A-Za-z]+[_-][A-Za-z]+\b/g;
  const terms = text.match(pattern) || [];
  let locked = text;

  terms.forEach((t, i) => {
    locked = locked.replaceAll(t, `__TERM_${i}__`);
  });

  return { locked, terms };
}

export function unlockTerms(text: string, terms: string[]) {
  let result = text;
  terms.forEach((t, i) => {
    result = result.replaceAll(`__TERM_${i}__`, t);
  });
  return result;
}
