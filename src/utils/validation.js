import * as Yup from 'yup'
import { GENRES, STATUSES } from './constants'

export const FormValidationSchema = Yup.object({
    title: Yup.string().min(2).required('Title is required'),
    author: Yup.string().min(2).required('Author is required'),
    genre: Yup.string().oneOf(GENRES).required('Genre is required'),
    year: Yup.number().typeError('Year must be a number').integer().min(1000).max(2100).required('Year is required'),
    status: Yup.string().oneOf(STATUSES).required('Status is required'),
  })