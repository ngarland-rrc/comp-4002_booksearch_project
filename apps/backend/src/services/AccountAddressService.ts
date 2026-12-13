import { AccountAddressRepository } from '../repositories/AccountAddressRepository';

const accountAddressRepo = new AccountAddressRepository();

export class AccountAddressService {
  
  /**
   * Retrieves all account address records
   * Business logic layer for fetching address data
   */
  async getAllAccountAddressItems(userId: string) {
    if (!userId) {
      throw new Error('Unauthorized');
    }

    return await accountAddressRepo.findAll(userId);
  }

  /**
   * Creates a new account address record
   * Business logic layer for handling address form submission
   */
  async createAccountAddressItem(
    userId: string,
    data: { 
    name: string; 
    phone: string; 
    address: string
  }) {
    if (!userId) {
      throw new Error('Unauthorized');
    }
    // Basic validation: Ensure core fields are not all empty
    if (!data.name?.trim() && !data.phone?.trim() && !data.address?.trim()) {
      throw new Error('Please provide valid address details.');
    }

    return await accountAddressRepo.create(userId, data);
  }
}