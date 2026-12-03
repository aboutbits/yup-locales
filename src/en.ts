import type {
  ArrayLocale,
  BooleanLocale,
  DateLocale,
  Locale,
  MixedLocale,
  NumberLocale,
  ObjectLocale,
  StringLocale,
  TupleLocale,
} from './types'

export const mixed: MixedLocale = {
  default: 'Invalid value',
  required: 'Required',
  defined: 'Required',
  oneOf: 'One of: ${values}',
  notOneOf: 'Not one of: ${values}',
  notNull: 'Required',
  notType: 'Invalid type',
}

export const string: StringLocale = {
  length: 'Must be exactly ${length} characters',
  min: 'Min ${min} characters',
  max: 'Max ${max} characters',
  matches: 'Must match: "${regex}"',
  email: 'Invalid email',
  url: 'Invalid URL',
  uuid: 'Invalid UUID',
  datetime: 'Invalid date and time',
  datetime_offset: 'Must be a UTC date and time',
  datetime_precision: 'Seconds must have exactly ${precision} decimal places',
  trim: 'Not trimmed',
  lowercase: 'Lowercase only',
  uppercase: 'Uppercase only',
}

export const number: NumberLocale = {
  min: 'Min: ${min}',
  max: 'Max: ${max}',
  lessThan: 'Less than ${less}',
  moreThan: 'Greater than ${more}',
  positive: 'Positive number',
  negative: 'Negative number',
  integer: 'Numbers only',
}

export const date: DateLocale = {
  min: 'Later than ${min}',
  max: 'Earlier than ${max}',
}

export const boolean: BooleanLocale = {
  isValue: 'Must be ${value}',
}

export const object: ObjectLocale = {
  noUnknown: 'Unknown value',
  exact: 'Unknown properties: ${properties}',
}

export const tuple: TupleLocale = {
  notType: 'Invalid type',
}

export const array: ArrayLocale = {
  min: 'At least ${min} items',
  max: 'Not more than ${max} items',
  length: 'Exactly ${length} items',
}

const locale: Locale = {
  mixed,
  string,
  number,
  date,
  object,
  array,
  boolean,
  tuple,
}

export default locale
