type ContactMailtoField = {
  label: string
  value: FormDataEntryValue | null
}

type ContactMailtoOptions = {
  email: string
  fields: readonly ContactMailtoField[]
  subject: string
}

function getFieldValue(value: FormDataEntryValue | null): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function buildContactMailtoUrl({
  email,
  fields,
  subject,
}: ContactMailtoOptions): string {
  const body = fields
    .map(({ label, value }) => `${label}: ${getFieldValue(value)}`)
    .join('\n\n')

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
