import { customAlphabet } from "nanoid";
import { AccountType } from "../entity/account.entity";

export const createError = (message: string, statusCode: number): Error => {
  return Object.assign(new Error(message), { statusCode });
};

const accountTypeMap = {
  [AccountType.SAVINGS]: '11',
  [AccountType.CURRENT]: '13'
};

/**
 * Returns 15 digit account number
 * @param accountType 
 * @param idLength 
 * @returns 
 */
export const generateAccountNumber = (
  accountType: AccountType,
  idLength: number = 7,
): string => {
  const date = new Date().toISOString().slice(0, 4).replace(/-/g, '');
  const uniqueId = customAlphabet('0123456789', idLength)();

  return `${accountTypeMap[accountType]}${date}${accountTypeMap[accountType]}${uniqueId}`;
}