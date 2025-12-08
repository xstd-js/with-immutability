[![npm (scoped)](https://img.shields.io/npm/v/@xstd/with-immutability.svg)](https://www.npmjs.com/package/@xstd/with-immutability)
![npm](https://img.shields.io/npm/dm/@xstd/with-immutability.svg)
![NPM](https://img.shields.io/npm/l/@xstd/with-immutability.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/with-immutability.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/with-immutability

Add immutability to any class.

## 📦 Installation

```shell
yarn add @xstd/with-immutability
# or
npm install @xstd/with-immutability --save
```

## 📜 Documentation

```ts
/**
 * The `WithImmutability` class provides a mechanism to enforce immutability, where certain changes to
 * an instance can be restricted after being marked as immutable. The class includes methods to set
 * the immutable state and to throw an error if a modification is attempted when immutable.
 */
declare class WithImmutability {
  /**
   * Throws an error if the current instance is immutable.
   *
   * @throws {Error} An Error indicating that the instance is immutable.
   */
  throwIfImmutable(): void;
  
  /**
   * Retrieves the immutable status of the instance.
   *
   * @returns {boolean} Returns `true` if the instance is immutable, otherwise `false`.
   */
  readonly immutable: boolean;
  
  /**
   * Marks the current instance as immutable, ensuring that subsequent modifications are restricted.
   *
   * @returns {this} The current instance with immutability enforced.
   */
  makeImmutable(): this;
}
```
