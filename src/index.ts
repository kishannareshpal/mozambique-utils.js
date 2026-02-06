import { version } from "../package.json";
import parseMobileNumber from "./lib/parse-mobile-number";
import parseLandlineNumber from "./lib/parse-landline-number";
import isMobileNumberValid from "./lib/is-mobile-number-valid";
import isNUITValid from "./lib/is-nuit-valid";
import isIBANValid from "./lib/is-iban-valid";
import isLandlineNumberValid from "./lib/is-landline-number-valid";


export {
    version,
    parseMobileNumber,
    parseLandlineNumber,
    isMobileNumberValid,
    isLandlineNumberValid,
    isNUITValid,
    isIBANValid
};