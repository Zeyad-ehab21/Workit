import * as yup from 'yup'

export type AuthFormValues = {
  email: string
  password: string
}

export const authSchema = yup.object({
  email: yup
    .string()
    .transform((value) =>
      typeof value === 'string' ? value.trim().toLowerCase() : ''
    )
    .required('Enter your email')
    .email('Invalid email'),
  password: yup
    .string()
    .required('Enter your password')
    .min(6, 'Password must be at least 6 characters')
    .test(
      'not-only-spaces',
      'Password cannot be only spaces',
      (value) => !!value && value.trim().length > 0
    ),
})
