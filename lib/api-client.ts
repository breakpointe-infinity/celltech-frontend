const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export const apiClient = {
  async fetch<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  },

  // Catalog
  getHierarchy: () => apiClient.fetch('/api/hierarchy'),
  getBrands: () => apiClient.fetch('/api/brands'),
  getModels: (brandId?: string) => apiClient.fetch(`/api/models${brandId ? `?brandId=${brandId}` : ''}`),
  
  // Inventory
  getInventory: (page = 1, limit = 50) => apiClient.fetch(`/api/inventory?page=${page}&limit=${limit}`),
  getInventoryBySku: (skuId: string) => apiClient.fetch(`/api/inventory/${skuId}`),
  searchParts: (query: string) => apiClient.fetch(`/api/parts?device=${encodeURIComponent(query)}`),
  
  // Cart
  getCart: (token: string) => apiClient.fetch('/api/cart', {}, token),
  addToCart: (skuId: string, quantity: number, token: string) => 
    apiClient.fetch('/api/cart/items', { method: 'POST', body: JSON.stringify({ skuId, quantity }) }, token),
};
