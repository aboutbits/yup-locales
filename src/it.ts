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
  default: 'Valore non valido',
  required: 'Campo obbligatorio',
  defined: 'Campo obbligatorio',
  oneOf: 'Valori validi: ${values}',
  notOneOf: 'Valori non validi: ${values}',
  notNull: 'Campo obbligatorio',
  notType: 'Tipo non valido',
}

export const string: StringLocale = {
  length: 'Caratteri esatti: ${length}',
  min: 'Min ${min} caratteri',
  max: 'Max ${max} caratteri',
  matches: 'Formato non valido: "${regex}"',
  email: 'Email non valida',
  url: 'URL non valido',
  uuid: 'UUID non valido',
  datetime: 'Data e ora non valide',
  datetime_offset: 'Data e ora in UTC richieste',
  datetime_precision:
    'I secondi devono avere esattamente ${precision} decimali',
  trim: "Senza spazi all'inizio e alla fine",
  lowercase: 'Solo minuscolo',
  uppercase: 'Solo maiuscole',
}

export const number: NumberLocale = {
  min: 'Min: ${min}',
  max: 'Max: ${max}',
  lessThan: 'Meno di ${less}',
  moreThan: 'Più di ${more}',
  positive: 'Solo numeri positivi',
  negative: 'Solo numeri negativi',
  integer: 'Solo numeri',
}

export const date: DateLocale = {
  min: 'Data dopo ${min}',
  max: 'Data precedente a ${max}',
}

export const boolean: BooleanLocale = {
  isValue: 'Deve essere ${value}',
}

export const object: ObjectLocale = {
  noUnknown: 'Valore sconosciuto',
  exact: 'Proprietà sconosciute: ${properties}',
}

export const tuple: TupleLocale = {
  notType: 'Tipo non valido',
}

export const array: ArrayLocale = {
  min: 'Inserimenti minimi ${min}',
  max: 'Massimo di voci ${max}',
  length: 'Esattamente ${length} voci',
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
