export class WithImmutability {
  #immutable: boolean;

  constructor() {
    this.#immutable = false;
  }

  throwIfImmutable(): void {
    if (this.#immutable) {
      throw new Error(`${this.constructor.name} is immutable.`);
    }
  }

  get immutable(): boolean {
    return this.#immutable;
  }

  makeImmutable(): this {
    this.#immutable = true;

    return this;
  }
}
