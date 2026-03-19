export const PRODUCT_TYPE_LABELS: Record<string, string> = {
  '01': 'Starter',
  '02': 'Business',
  '03': 'Professional',
  '04': 'Enterprise'
}

export function getProductTypeLabel(code?: string): string {
  if (!code) return ''
  return PRODUCT_TYPE_LABELS[code] || code
}
