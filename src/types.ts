import type { LocaleObject } from 'yup'

// yup 1.x only exports LocaleObject, so the per-schema locale types are derived from it
export type MixedLocale = Required<NonNullable<LocaleObject['mixed']>>
export type StringLocale = Required<NonNullable<LocaleObject['string']>>
export type NumberLocale = Required<NonNullable<LocaleObject['number']>>
export type DateLocale = Required<NonNullable<LocaleObject['date']>>
export type BooleanLocale = Required<NonNullable<LocaleObject['boolean']>>
export type ObjectLocale = Required<NonNullable<LocaleObject['object']>>
export type ArrayLocale = Required<NonNullable<LocaleObject['array']>>
export type TupleLocale = Required<NonNullable<LocaleObject['tuple']>>
export type Locale = Required<LocaleObject>
