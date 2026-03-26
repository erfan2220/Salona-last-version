export const farsiDigitsConverter = (str: string): string => {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  return str.replace(/[۰-۹]/g, (match) =>
    persianDigits.indexOf(match).toString(),
  );
};
export const numberOnInputHandler = (
  e: React.FormEvent<HTMLInputElement>,
): void => {
  const target = e.target as HTMLInputElement;
  const noWhitespaceValue = target.value.replace(/\s+/g, '');
  target.value = farsiDigitsConverter(noWhitespaceValue);
};
export const numberInTextOnInputHandler = (
  e: React.FormEvent<HTMLInputElement>,
): void => {
  const target = e.target as HTMLInputElement;
  target.value = farsiDigitsConverter(target.value);
};
