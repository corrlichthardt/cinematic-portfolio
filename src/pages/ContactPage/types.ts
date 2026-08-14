import type { ComponentProps } from 'react'

export type ContactFormSubmitHandler = NonNullable<
  ComponentProps<'form'>['onSubmit']
>

export type ContactMailtoField = {
  label: string
  value: FormDataEntryValue | null
}

export type ContactMailtoOptions = {
  email: string
  fields: readonly ContactMailtoField[]
  subject: string
}
