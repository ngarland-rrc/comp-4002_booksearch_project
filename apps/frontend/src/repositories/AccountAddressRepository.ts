import type { Recipient } from '../mockData/mockRecipient';

const API_URL = '/api/addresses';

function buildHeaders(token?: string | null): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export const accountAddressRepository = {
  /**
   * Fetch all recipient records from the backend API.
   */
  async getRecipients(token?: string | null): Promise<Recipient[]> {
    const response = await fetch(API_URL, {
      headers: buildHeaders(token),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch addresses from backend');
    }

    return await response.json();
  },

  /**
   * Send a POST request to create a new recipient in the backend database.
   */
  async createRecipient(
    newRecipientData: Omit<Recipient, 'id'>,
    token?: string | null
  ): Promise<Recipient> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: buildHeaders(token),
      body: JSON.stringify(newRecipientData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to create recipient');
    }

    return await response.json();
  },
};