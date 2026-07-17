/** Persistence layer for OAuth2 tokens. */
interface TokenStore {
  /** Retrieve a stored token, or null if none exists / expired. */
  get(): Promise<string | null>;

  /** Store a token with its expiry time in seconds from now. */
  set(token: string, expiresIn: number): Promise<void>;
}

/** Default in-memory token store (one per client instance). */
class MemoryTokenStore implements TokenStore {
  private token: string | null = null;
  private expiresAt: number = 0;

  async get(): Promise<string | null> {
    if (this.token && Date.now() < this.expiresAt) {
      return this.token;
    }
    return null;
  }

  async set(token: string, expiresIn: number): Promise<void> {
    this.token = token;
    // Refresh 60 seconds before expiry to avoid race conditions
    this.expiresAt = Date.now() + (expiresIn - 60) * 1000;
  }
}

export { MemoryTokenStore };
export type { TokenStore };
