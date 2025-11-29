const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token");
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
      // Also set in cookie for middleware to access
      document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      // Also clear cookie
      document.cookie = "token=; path=/; max-age=0; SameSite=Lax";
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "An error occurred" }));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(data: any) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async login(data: { phoneOrEmail: string; password: string }) {
    const response = await this.request<{ access_token: string; user: any }>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    return response;
  }

  async getCurrentUser() {
    return this.request("/auth/me");
  }

  // Entry endpoints
  async createEntry(data: any) {
    return this.request("/entries", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getEntries(params?: {
    limit?: number;
    skip?: number;
    start_date?: string;
    end_date?: string;
    entry_type?: string;
    platform_id?: string;
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    const query = queryParams.toString();
    return this.request(`/entries${query ? `?${query}` : ""}`);
  }

  async getEntry(id: string) {
    return this.request(`/entries/${id}`);
  }

  async updateEntry(id: string, data: any) {
    return this.request(`/entries/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async deleteEntry(id: string) {
    return this.request(`/entries/${id}`, {
      method: "DELETE",
    });
  }

  // Dashboard endpoints
  async getDashboardStats() {
    return this.request("/dashboard/stats");
  }

  // Forecast endpoints
  async getForecast() {
    return this.request("/forecast");
  }

  // Platform endpoints
  async createPlatform(data: any) {
    return this.request("/platforms", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getPlatforms() {
    return this.request("/platforms");
  }

  async deletePlatform(id: string) {
    return this.request(`/platforms/${id}`, {
      method: "DELETE",
    });
  }

  // Savings endpoints
  async getSavingsRules() {
    return this.request("/savings/rules");
  }

  async getSavingsGoals() {
    return this.request("/savings/goals");
  }

  async createSavingsGoal(data: any) {
    return this.request("/savings/goals", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Tax endpoints
  async estimateTax(annualIncome: number, taxRegime: string = "new") {
    return this.request("/tax/estimate", {
      method: "POST",
      body: JSON.stringify({ annual_income: annualIncome, tax_regime: taxRegime }),
    });
  }

  // Chat endpoints
  async chat(message: string, conversationHistory?: Array<{ sender: string; text: string }>) {
    return this.request<{ response: string; success: boolean }>("/chat/chat", {
      method: "POST",
      body: JSON.stringify({
        message,
        conversation_history: conversationHistory || [],
      }),
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

