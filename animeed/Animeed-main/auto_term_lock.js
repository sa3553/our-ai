const TECH_PATTERN = /[A-Z][a-zA-Z]+|[A-Z]{2,}|[0-9]+|[A-Za-z]+[-_][A-Za-z]+/g;

export function lockTerms(text) {
  const terms = text.match(TECH_PATTERN) || [];
  let lockedText = text;

  terms.forEach((term, i) => {
    lockedText = lockedText.replaceAll(
      term,
      `__TERM_${i}__`
    );
  });

  return { lockedText, terms };
}

export function unlockTerms(text, terms) {
  let finalText = text;

  terms.forEach((term, i) => {
    finalText = finalText.replaceAll(
      `__TERM_${i}__`,
      term
    );
  });

  return finalText;
}
