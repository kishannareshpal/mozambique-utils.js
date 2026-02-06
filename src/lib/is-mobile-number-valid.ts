import { CountryCodeOption, NetworkOperator } from "../types";
import { assertString } from "../utils/assert-string";
import { getMobileNumberPattern } from "../utils/get-mobile-number-pattern";
import { sanitiseString } from "../utils/sanitise-string";

interface MobileNumberOptions {
    allowedOperators?: NetworkOperator[],
    countryCode?: CountryCodeOption
}

/**
 * Returns whether the given mozambican mobile number is valid or not.
 * 
 * @param {string} num the number to check
 * @returns true if valid, otherwise false.
 */
const isMobileNumberValid = (num: string, options?: MobileNumberOptions) => {
    // Assert argument is string.
    assertString(num);

    // Sanitise the number:
    num = sanitiseString(num);

    // Parse the options
    options = options || {};
    // Defaults
    const allowedOperators = options.allowedOperators || [];
    const countryCode = options.countryCode || "optional";

    const patt = getMobileNumberPattern(countryCode, allowedOperators);
    return patt.test(num);
};

export default isMobileNumberValid;