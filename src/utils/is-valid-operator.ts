import { NETWORK_OPERATORS } from "./constants";


/**
 * Checks whether or not a network operator string is a valid mozambican one.
 * 
 * @param networkOp the network operator to check
 * @returns the network operator to check
 */
export const isValidOperator = (networkOp: string): boolean => {
    if (networkOp) {
        networkOp = networkOp.toLowerCase();
        return NETWORK_OPERATORS.includes(networkOp);
    }
    return false;
};