export class HttpError extends Error {
  readonly status: number;
  readonly url: string;

  constructor(status: number, url: string) {
    super(`Request failed with status ${String(status)}: ${url}`);
    this.name = 'HttpError';
    this.status = status;
    this.url = url;
  }
}
