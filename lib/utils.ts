/** "0300-9775877" → "+923009775877" (works for tel: links and wa.me). */
export function toDialable(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("92")) return `+${digits}`;
  if (digits.startsWith("0")) return `+92${digits.slice(1)}`;
  return `+${digits}`;
}

export const waLink = (phone: string, text?: string) =>
  `https://wa.me/${toDialable(phone).replace("+", "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
