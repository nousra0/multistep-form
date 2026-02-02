import * as yup from 'yup'

export const personalSchema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().required('Email is required').email('Please enter a valid email'),
  phone: yup
    .string()
    .required('Phone is required')
    .matches(/^\+?\d+$/, 'Phone must contain only numbers'),
})

export const addressSchema = yup.object({
  street: yup.string().required('Street address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP / Postal code is required'),
  country: yup.string().required('Country is required'),
})
