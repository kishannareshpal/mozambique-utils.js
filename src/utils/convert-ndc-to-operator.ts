import { LandlineNDCPattern, TmcelNDCPattern, VodacomNDCPattern, MovitelNDCPattern } from "./patterns";
import { assertString } from "./assert-string";
import { NDC, NetworkOperatorInfo } from "../types";

/**
 * Get the network operator from any mozambican valid `ndc` (National Destination Code),
 * which can be, for example, 21, 293, 84, 85, 86, etc...
 * 
 * @param ndc The national destination code (E.g: 82, 84 or 293) to check for.
 * @throws if the provided ndc is not of type string
 * @returns {NetworkOperatorInfo} network operator information.
 */
export const convertNdcToOperator = (ndc: NDC | string): NetworkOperatorInfo | null => {
    assertString(ndc);

    if (VodacomNDCPattern.test(ndc)) {
        return {
            name: "Vodacom Moçambique",
            shortName: "Vodacom"
        };

    } else if (MovitelNDCPattern.test(ndc)) {
        return {
            name: "Movitel, S.A.",
            shortName: "Movitel"
        };

    } else if (TmcelNDCPattern.test(ndc) || LandlineNDCPattern.test(ndc)) {
        return {
            name: "Moçambique Telecom, S.A.",
            shortName: "Tmcel"
        };

    } else {
        return null;
    }
};