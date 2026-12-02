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
  default: 'Ungültiger Wert',
  required: 'Pflichtfeld',
  defined: 'Pflichtfeld',
  oneOf: 'Gültige Werte: ${values}',
  notOneOf: 'Ungültige Werte: ${values}',
  notNull: 'Pflichtfeld',
  notType: 'Ungültiger Typ',
}

export const string: StringLocale = {
  length: 'Genau ${length} Zeichen',
  min: 'Min ${min} Zeichen',
  max: 'Max ${max} Zeichen',
  matches: 'Format ungültig: "${regex}"',
  email: 'Ungültige E-Mail',
  url: 'Ungültige URL',
  uuid: 'Ungültige UUID',
  datetime: 'Ungültiges Datum mit Uhrzeit',
  datetime_offset: 'Datum mit Uhrzeit in UTC erforderlich',
  datetime_precision:
    'Sekunden müssen genau ${precision} Nachkommastellen haben',
  trim: 'Keine Leerzeichen am Anfang und Ende',
  lowercase: 'Nur Kleinschreibung',
  uppercase: 'Nur Großschreibung',
}

export const number: NumberLocale = {
  min: 'Min: ${min}',
  max: 'Max: ${max}',
  lessThan: 'Kleiner als ${less}',
  moreThan: 'Größer als ${more}',
  positive: 'Nur positive Zahlen',
  negative: 'Nur negative Zahlen',
  integer: 'Nur Zahlen erlaubt',
}

export const date: DateLocale = {
  min: 'Datum nach ${min}',
  max: 'Datum vor ${max}',
}

export const boolean: BooleanLocale = {
  isValue: 'Muss ${value} sein',
}

export const object: ObjectLocale = {
  noUnknown: 'Unbekannter Wert',
  exact: 'Unbekannte Eigenschaften: ${properties}',
}

export const tuple: TupleLocale = {
  notType: 'Ungültiger Typ',
}

export const array: ArrayLocale = {
  min: 'Mindestens ${min} Einträge',
  max: 'Maximal ${max} Einträge',
  length: 'Genau ${length} Einträge',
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
