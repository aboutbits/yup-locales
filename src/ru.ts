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
  default: 'Недопустимое значение',
  required: 'Обязательное поле',
  defined: 'Обязательное поле',
  oneOf: 'Одно из: ${values}',
  notOneOf: 'Не одно из: ${values}',
  notNull: 'Обязательное поле',
  notType: 'Недопустимый тип',
}

export const string: StringLocale = {
  length: 'Должно содержать ровно ${length} символов',
  min: 'Минимум ${min} символов',
  max: 'Максимум ${max} символов',
  matches: 'Должно соответствовать: "${regex}"',
  email: 'Недопустимый email',
  url: 'Недопустимый URL',
  uuid: 'Недопустимый UUID',
  datetime: 'Недопустимые дата и время',
  datetime_offset: 'Должно быть датой и временем в UTC',
  datetime_precision:
    'Секунды должны иметь ровно ${precision} знаков после запятой',
  trim: 'Не обрезано',
  lowercase: 'Только строчные буквы',
  uppercase: 'Только заглавные буквы',
}

export const number: NumberLocale = {
  min: 'Минимум: ${min}',
  max: 'Максимум: ${max}',
  lessThan: 'Меньше ${less}',
  moreThan: 'Больше ${more}',
  positive: 'Положительное число',
  negative: 'Отрицательное число',
  integer: 'Только числа',
}

export const date: DateLocale = {
  min: 'Позже ${min}',
  max: 'Раньше ${max}',
}

export const boolean: BooleanLocale = {
  isValue: 'Должно быть ${value}',
}

export const object: ObjectLocale = {
  noUnknown: 'Неизвестное значение',
  exact: 'Неизвестные свойства: ${properties}',
}

export const tuple: TupleLocale = {
  notType: 'Недопустимый тип',
}

export const array: ArrayLocale = {
  min: 'Минимум ${min} элементов',
  max: 'Не более ${max} элементов',
  length: 'Ровно ${length} элементов',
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
