import type { Recipient } from '../mockData/mockRecipient';
import { accountAddressRepository } from '../repositories/AccountAddressRepository';

export const recipientService = {
  /**
   * Fetch the list of recipients from the backend.
   */
  async getRecipients(token?: string | null): Promise<Recipient[]> {
    return await accountAddressRepository.getRecipients(token);
  },

  /**
   * Add a new recipient via the backend repository and return the newly created record.
   */
  async addRecipient(newRecipientData: Omit<Recipient, 'id'>, token?: string | null): Promise<Recipient> {
    return await accountAddressRepository.createRecipient(newRecipientData, token);
  }
};