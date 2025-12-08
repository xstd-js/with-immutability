/**
 * The `WithImmutability` class provides a mechanism to enforce immutability, where certain changes to
 * an instance can be restricted after being marked as immutable. The class includes methods to set
 * the immutable state and to throw an error if a modification is attempted when immutable.
 */
export class WithImmutability {
  #immutable: boolean;

  constructor() {
    this.#immutable = false;
  }

  /**
   * Throws an error if the current instance is immutable.
   *
   * @throws {Error} An Error indicating that the instance is immutable.
   */
  throwIfImmutable(): void {
    if (this.#immutable) {
      throw new Error(`${this.constructor.name} is immutable.`);
    }
  }

  /**
   * Retrieves the immutable status of the instance.
   *
   * @returns {boolean} Returns `true` if the instance is immutable, otherwise `false`.
   */
  get immutable(): boolean {
    return this.#immutable;
  }

  /**
   * Marks the current instance as immutable, ensuring that subsequent modifications are restricted.
   *
   * @returns {this} The current instance with immutability enforced.
   */
  makeImmutable(): this {
    this.#immutable = true;

    return this;
  }
}
