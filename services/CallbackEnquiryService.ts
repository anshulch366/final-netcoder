export interface CallbackEnquiryInput {
  name: string;
  phone: string;
  program: string;
}

export function sanitizeNameInput(value: string): string {
  return value.replace(/[^\p{L}\p{M} ]/gu, "");
}

export function sanitizePhoneInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 10);
}

export function validateCallbackEnquiry(input: CallbackEnquiryInput): boolean {
  return input.name.trim().length > 0 && /^\d{10}$/.test(input.phone) && input.program.trim().length > 0;
}
