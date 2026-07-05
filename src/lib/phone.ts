/** Normalize Ghana/local input to E.164 (+233…) for Supabase phone OTP. */
export function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, "");

  if (!digits) return "";

  if (digits.startsWith("233")) {
    return `+${digits}`;
  }

  if (digits.startsWith("0")) {
    return `+233${digits.slice(1)}`;
  }

  if (digits.length === 9) {
    return `+233${digits}`;
  }

  return `+${digits}`;
}

export function isValidPhone(input: string): boolean {
  const normalized = normalizePhone(input);
  return /^\+233\d{9}$/.test(normalized);
}
