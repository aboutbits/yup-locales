Custom Yup Locales
====================

[![npm version](https://badge.fury.io/js/%40aboutbits%2Fyup-locales.svg)](https://badge.fury.io/js/%40aboutbits%2Fyup-locales)

This package includes simplified translations for yup error messages. The main difference lies in the exclusion of the field path.

## Table of content

- [Usage](#usage)
- [Build & Publish](#build--publish)
- [Information](#information)

## Usage

First, you have to install the package:

```bash
npm install @aboutbits/yup-locales
```

Second, you add the custom language packages to your project.

```js
import { setLocale } from 'yup'
import it from '@aboutbits/yup-locales/it'

// If you want that your app returns Italian error messages.
setLocale(it)
```

The available locales are `@aboutbits/yup-locales/de`, `@aboutbits/yup-locales/en`, `@aboutbits/yup-locales/it` and `@aboutbits/yup-locales/ru`. Each one also exports its message groups (`mixed`, `string`, `number`, …) as named exports.

Requirements:

- `yup` 1.7 or a later 1.x version
- The package is ESM only. It needs Node.js 26 or later. Bundlers resolve it through the package `exports`.
- TypeScript projects need `moduleResolution` set to `bundler`, `node16` or `nodenext`.
- Jest setups that run as CommonJS must transform the package. With `next/jest`, add it to `transpilePackages` in the Next.js config:

  ```js
  // next.config.mjs
  export default {
    transpilePackages: ['@aboutbits/yup-locales'],
  }
  ```

  Plain Jest needs a `transformIgnorePatterns` entry that leaves the package out, for example `['/node_modules/(?!@aboutbits/yup-locales)']`.

## Build & Publish

To build and publish the package, visit the GitHub Actions page of the repository.

You can choose between two workflows:
- `Release Package` to publish a new version of the package.
- `Pre-Release Package` to publish a new pre-release version of the package.

**Note:** Pre-releases need to be supplied with a pre-id.

**Note:** To increment a pre-release, you have to run the normal release workflow and select "prerelease". For this action you need to already be on a pre-release version.

## Information

About Bits is a company based in South Tyrol, Italy. You can find more information about us on [our website](https://aboutbits.it).

### Support

For support, please contact [info@aboutbits.it](mailto:info@aboutbits.it).

### Credits

- [All Contributors](../../contributors)

### License

The MIT License (MIT). Please see the [license file](LICENSE.md) for more information.
