import { env } from "./env";

interface ApiOptions {
  path: string;
  method?: string;
  headers?: HeadersInit;
  body?: BodyInit | null;
}

class Api {
  private baseUrl: string;
  private apiKey: string;
  constructor() {
    this.apiKey = env.NEXT_PUBLIC_ACCU_WEATHER_KEY;
    this.baseUrl = env.NEXT_PUBLIC_ACCU_WEATHER_API_URL;
  }

  async get<T>(options: ApiOptions): Promise<T | null> {
    const newUrl = new URL(`${this.baseUrl}${options.path}`);
    newUrl.searchParams.set("format", "json");
    newUrl.searchParams.set("metric", "true");
    newUrl.searchParams.set("details", "true");
    newUrl.searchParams.set("language", "es-es");

    return await fetch(newUrl, {
      method: options.method || "GET",
      headers: {
        "Accept-Encoding": "gzip",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: options.body,
    }).then((res) => res.json());
  }
}

export const api = new Api();
