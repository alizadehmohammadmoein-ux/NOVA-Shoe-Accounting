// نمایش اعداد با ارقام فارسی و جداکنندهٔ هزارگان
export const toFa = (value, options = {}) =>
  Number(value).toLocaleString('fa-IR', options);

// مثال: 48.2 → «۴۸٫۲»
export const toFaDecimal = (value, digits = 1) =>
  toFa(value, { minimumFractionDigits: digits, maximumFractionDigits: digits });
