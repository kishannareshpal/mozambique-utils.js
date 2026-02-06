import { describe, expect, it } from "bun:test";
import * as mu from "../../src/index";

describe("#isLandlineNumberValid", () => {
    it("should throw if the first argument (number) is not of type string", () => {
        expect(() => mu.isLandlineNumberValid([21123456] as any)).toThrow();
        expect(() => mu.isLandlineNumberValid({} as any)).toThrow();
        expect(() => mu.isLandlineNumberValid(-21123456 as any)).toThrow();
        expect(() => mu.isLandlineNumberValid(function () { } as any)).toThrow();
        expect(() => mu.isLandlineNumberValid(2.123456 as any)).toThrow();
        expect(() => mu.isLandlineNumberValid(21123456 as any)).toThrow();
    });


    it("should return true for valid landline number from Maputo", () => {
        expect(mu.isLandlineNumberValid("+25821123456")).toBe(true);
        expect(mu.isLandlineNumberValid("0025821123456")).toBe(true);
        expect(mu.isLandlineNumberValid("25821123456")).toBe(true);
        expect(mu.isLandlineNumberValid("21123456")).toBe(true);
    });

    it("should return true for valid landline number from Beira", () => {
        expect(mu.isLandlineNumberValid("+25823123456")).toBe(true);
        expect(mu.isLandlineNumberValid("0025823123456")).toBe(true);
        expect(mu.isLandlineNumberValid("25823123456")).toBe(true);
        expect(mu.isLandlineNumberValid("23123456")).toBe(true);
    });

    it("should return true for valid landline number from Quelimane", () => {
        expect(mu.isLandlineNumberValid("+25824123456")).toBe(true);
        expect(mu.isLandlineNumberValid("0025824123456")).toBe(true);
        expect(mu.isLandlineNumberValid("25824123456")).toBe(true);
        expect(mu.isLandlineNumberValid("24123456")).toBe(true);
    });

    it("should return true for valid landline number from Nampula", () => {
        expect(mu.isLandlineNumberValid("+25826123456")).toBe(true);
        expect(mu.isLandlineNumberValid("0025826123456")).toBe(true);
        expect(mu.isLandlineNumberValid("25826123456")).toBe(true);
        expect(mu.isLandlineNumberValid("26123456")).toBe(true);
    });

    it("should return true for valid landline number from Manica", () => {
        expect(mu.isLandlineNumberValid("+25825112345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025825112345")).toBe(true);
        expect(mu.isLandlineNumberValid("25825112345")).toBe(true);
        expect(mu.isLandlineNumberValid("25112345")).toBe(true);
    });


    it("should return true for valid landline number from Tete", () => {
        expect(mu.isLandlineNumberValid("+25825212345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025825212345")).toBe(true);
        expect(mu.isLandlineNumberValid("25825212345")).toBe(true);
        expect(mu.isLandlineNumberValid("25212345")).toBe(true);
    });

    it("should return true for valid landline number from Vilanculos", () => {
        expect(mu.isLandlineNumberValid("+25825812345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025825812345")).toBe(true);
        expect(mu.isLandlineNumberValid("25825812345")).toBe(true);
        expect(mu.isLandlineNumberValid("25812345")).toBe(true);
    });

    it("should return true for valid landline number from Lichinga", () => {
        expect(mu.isLandlineNumberValid("+25827112345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025827112345")).toBe(true);
        expect(mu.isLandlineNumberValid("25827112345")).toBe(true);
        expect(mu.isLandlineNumberValid("27112345")).toBe(true);
    });

    it("should return true for valid landline number from Pemba", () => {
        expect(mu.isLandlineNumberValid("+25827212345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025827212345")).toBe(true);
        expect(mu.isLandlineNumberValid("25827212345")).toBe(true);
        expect(mu.isLandlineNumberValid("27212345")).toBe(true);
    });

    it("should return true for valid landline number from Chokwe", () => {
        expect(mu.isLandlineNumberValid("+25828112345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025828112345")).toBe(true);
        expect(mu.isLandlineNumberValid("25828112345")).toBe(true);
        expect(mu.isLandlineNumberValid("28112345")).toBe(true);
    });

    it("should return true for valid landline number from Xai-Xai", () => {
        expect(mu.isLandlineNumberValid("+25828212345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025828212345")).toBe(true);
        expect(mu.isLandlineNumberValid("25828212345")).toBe(true);
        expect(mu.isLandlineNumberValid("28212345")).toBe(true);
    });

    it("should return true for valid landline number from Inhambane", () => {
        expect(mu.isLandlineNumberValid("+25829312345")).toBe(true);
        expect(mu.isLandlineNumberValid("0025829312345")).toBe(true);
        expect(mu.isLandlineNumberValid("25829312345")).toBe(true);
        expect(mu.isLandlineNumberValid("29312345")).toBe(true);
    });




    it("should return false for any invalid mozambican landline mobile number", () => {
        expect(mu.isLandlineNumberValid("20123456")).toBe(false);
        expect(mu.isLandlineNumberValid("240")).toBe(false);
        expect(mu.isLandlineNumberValid("13435")).toBe(false);
        expect(mu.isLandlineNumberValid("32554062")).toBe(false);
        expect(mu.isLandlineNumberValid("3423@wex")).toBe(false);
        expect(mu.isLandlineNumberValid("21424a23")).toBe(false);
    });

    it("should return true for a valid number even if it contains whitespace", () => {
        expect(mu.isLandlineNumberValid("00 258 21123456")).toBe(true);
        expect(mu.isLandlineNumberValid("+258 21 123 456")).toBe(true);
        expect(mu.isLandlineNumberValid(" 2 1 1 2 3 4 5 6 ")).toBe(true);
    });

    it("should return true for a valid number even if it contains dashes", () => {
        expect(mu.isLandlineNumberValid("00-258-29312345")).toBe(true);
        expect(mu.isLandlineNumberValid("+258-293-123-45")).toBe(true);
        expect(mu.isLandlineNumberValid("2-5-8-293-12-3-45")).toBe(true);
    });

    it("should return true when the number matches one of options.allowedRegions", () => {
        expect(mu.isLandlineNumberValid("271 209-45", {
            allowedRegions: ["inhambane", "lichinga"]
        })).toBe(true);

        expect(mu.isLandlineNumberValid("29320123", {
            allowedRegions: ["inhambane", "lichinga"]
        })).toBe(true);

        expect(mu.isLandlineNumberValid("23-234-244", {
            allowedRegions: ["beira"]
        })).toBe(true);
    });

    it("should return false when the number does not match any of the options.allowedRegions", () => {
        expect(mu.isLandlineNumberValid("21-201-320", {
            allowedRegions: ["inhambane", "chokwe"]
        })).toBe(false);

        expect(mu.isLandlineNumberValid("29320324", {
            allowedRegions: ["manica"]
        })).toBe(false);
    });


    it("should return true when options.countryCode is 'optional' and number either includes or not the country code", () => {
        expect(mu.isLandlineNumberValid("+25825120324", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isLandlineNumberValid("0025825120324", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isLandlineNumberValid("25825120324", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isLandlineNumberValid("25120324", {
            countryCode: "optional"
        })).toBe(true);
    });

    it("should return true when options.countryCode is 'off' and number does not include the country code", () => {
        expect(mu.isLandlineNumberValid("25120324", {
            countryCode: "off"
        })).toBe(true);
    });

    it("should return false when options.countryCode is 'off' and number includes the country code", () => {
        expect(mu.isLandlineNumberValid("+25825120324", {
            countryCode: "off"
        })).toBe(false);

        expect(mu.isLandlineNumberValid("0025825120324", {
            countryCode: "off"
        })).toBe(false);

        expect(mu.isLandlineNumberValid("25825120324", {
            countryCode: "off"
        })).toBe(false);
    });


    it("should return true when options.countryCode is 'required' and number includes the country code", () => {
        expect(mu.isLandlineNumberValid("+25825120324", {
            countryCode: "required"
        })).toBe(true);

        expect(mu.isLandlineNumberValid("0025825120324", {
            countryCode: "required"
        })).toBe(true);

        expect(mu.isLandlineNumberValid("25825120324", {
            countryCode: "required"
        })).toBe(true);
    });

    it("should return false when options.countryCode is 'required' and number does not include the country code", () => {
        expect(mu.isLandlineNumberValid("25120324", {
            countryCode: "required"
        })).toBe(false);
    });
});
