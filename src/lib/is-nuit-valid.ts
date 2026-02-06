import { assertString } from "../utils/assert-string";
import { NUITPattern } from "../utils/patterns";
import { sanitiseString } from "../utils/sanitise-string";

/**
 * Check if a mozambican Número Único de Identificação Tributária (NUIT)
 * is valid or not.
 * For it to be valid, it must include 9 digits.
 * 
 * @param {string} nuit the NUIT to check
 * @returns {boolean} true if valid, otherwise false.
 */
const isNUITValid = (nuit: string): boolean => {
    // Assert type string
    assertString(nuit);

    // Sanitise nuit
    nuit = sanitiseString(nuit);

    if (nuit) {
        return NUITPattern.test(nuit);
    }
    return false;
};

export default isNUITValid;