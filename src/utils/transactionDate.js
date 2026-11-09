export function getTransactionMonth(date) {
  if (typeof date !== 'string') {
    return null;
  }

  const normalizedDate = date
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[\u200e\u200f\u061c]/g, '')
    .trim();

  const match = normalizedDate.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);

  if (!match) {
    return null;
  }

  const [, year, month, day] = match;

  if (
    Number(month) < 1 ||
    Number(month) > 12 ||
    Number(day) < 1 ||
    Number(day) > 31
  ) {
    return null;
  }

  return `${year}/${month.padStart(2, '0')}`;
}
