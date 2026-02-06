import { LineType, NetworkOperatorInfo } from "../types";
import { assertString } from "../utils/assert-string";
import { convertNdcToLandlineRegion } from "../utils/convert-ndc-to-landline-region";
import { convertNdcToOperator } from "../utils/convert-ndc-to-operator";
import ResultInterface from "../utils/interface/ResultInterface";
import { LandlinePattern } from "../utils/patterns";
import { sanitiseString } from "../utils/sanitise-string";


/**
 * Response type for this validation
 */
type LandlineNumberInfo = {
    number: string,
    localFormat: string,
    internationalFormat: string,
    includesCountryCode: boolean,
    nationalDestinationCode: string,
    operator: NetworkOperatorInfo | null,
    region: string | null,
    lineType: LineType,
}


/**
 * Validates any mozambican landline number 
 * (in pt we call telefone fixo)
 * 
 * @param num The landline number to check.
 * 
 * @returns a result object containing if the requested `num` is valid or not and some extra information.
 * @throws if the provided argument is not of type string.
 */
const parseLandlineNumber = (num: string): ResultInterface<LandlineNumberInfo> => {
    // Assert string
    assertString(num);

    // Sanitise the number
    num = sanitiseString(num);

    /**
     * Is the landline number a valid mozambican one?
     * @type {boolean}
     */
    let valid = false;

    /**
     * More information related to the landline number when it is valid.
     */
    let data: LandlineNumberInfo | null = null;

    // The check through regex of the provided number.
    const matched = num.match(LandlinePattern);
    if (matched) {
        // Is valid.
        valid = true;

        /**
         * The requested number
         * @type {string}
         */
        const number: string = num;

        /**
         * Does the requested number include the country code with or without the international access prefix?
         * Does it include either 258, +258, 00258
         * @type {boolean}
         */
        const includesCountryCode: boolean = matched[1] !== undefined;

        /**
         * The provided number in local format.
         * This is also refered as the National (Significant) Number or NSN for short.
         * 
         * It the 8 digit phone number (including the NDC) that people can use to call others locally, 
         * without the need of using the international access prefix (+|00) and/or the country code (258).
         * @type {string}
         */
        const localFormat: string = matched[3];

        /**
         * The provided number formatted to use for international calls.
         * This is the `localFormat` with the country code prefixed to it.
         * @type {string}
         */
        const internationalFormat = `+258${localFormat}`;

        /**
         * Also refered as the Area code. E.g: 21, 293, etc..
         * These are the leading digits of the National (Significant) Number.
         * @type {string}
         */
        // Note: matched[4] is returned when the ndc has 3 digits, otherwise the 2 digit one can be found on matched[7]
        const nationalDestinationCode: string = matched[4] ? matched[4] : matched[7];

        /**
         * The city where the `nationalDestinationCode` aka Area code, is of.
         */
        const region: string | null = convertNdcToLandlineRegion(nationalDestinationCode);

        /**
         * The incumbent fixed operator (Tmcel)
         */
        const operator = convertNdcToOperator(nationalDestinationCode); // the network operator.

        /**
         * The type of line the phone number is of.
         * Will always be landline for this method.
         * @constant
         * @type {LineType}
         */
        const lineType: LineType = "landline";

        data = {
            number,
            localFormat,
            internationalFormat,
            includesCountryCode,
            nationalDestinationCode,
            operator,
            region,
            lineType,
        };
    }

    return {
        valid,
        data
    };
};

export default parseLandlineNumber;