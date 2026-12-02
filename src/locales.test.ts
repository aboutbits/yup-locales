import { describe, expect, it } from 'vitest'
import { defaultLocale, number, object, setLocale, string } from 'yup'
import de from './de'
import en from './en'
import itLocale from './it'
import ru from './ru'
import root, { mixed as rootMixed } from './index'

const locales = { de, en, it: itLocale, ru }

describe.each(Object.entries(locales))('%s', (_, locale) => {
  it('defines every key of the yup default locale', () => {
    for (const [group, messages] of Object.entries(defaultLocale)) {
      expect(Object.keys(locale[group as keyof typeof locale]).sort()).toEqual(
        Object.keys(messages as object).sort(),
      )
    }
  })

  it('is used by yup after setLocale', async () => {
    setLocale(locale)

    await expect(string().required().validate(undefined)).rejects.toThrow(
      locale.mixed.required as string,
    )
    await expect(number().min(5).validate(3)).rejects.toThrow(
      (locale.number.min as string).replace('${min}', '5'),
    )
    await expect(
      object({ a: string() }).exact().validate({ a: 'x', b: 'y' }),
    ).rejects.toThrow(
      (locale.object.exact as string).replace('${properties}', 'b'),
    )
  })
})

describe('package root', () => {
  it('re-exports the English locale', () => {
    expect(root).toBe(en)
    expect(rootMixed).toBe(en.mixed)
  })
})
