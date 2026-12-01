// قالب‌بندی اعداد فارسی با جداکنندهٔ هزارگان و ارقام هم‌عرض.
export const toFa = (value, options = {}) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return number.toLocaleString('fa-IR', options);
};

export const toFaDecimal = (value, digits = 1) =>
  toFa(value, { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const toFaMoney = (value) => `${toFa(value)} تومان`;
