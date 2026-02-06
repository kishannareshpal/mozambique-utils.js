/**
 * Sanitise a string by removing all whitespaces, dashes and commas.
 * @param str The string to sanitise
 * @returns {string} a sanitised string.
 */
export const sanitiseString = (str: string): string => {
    if (str) {
        str = str.replace(/[\s-]/g, ""); // remove all whitespaces, dash and commas
    }
    return str;
};