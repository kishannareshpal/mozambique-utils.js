import { describe, expect, it } from "bun:test";
import * as mu from "../../src/index";

describe("#isMobileNumberValid", () => {
    it("should throw if the first argument (number) is not of type string", () => {
        expect(() => mu.isMobileNumberValid([841234567] as any)).toThrow();
        expect(() => mu.isMobileNumberValid({} as any)).toThrow();
        expect(() => mu.isMobileNumberValid(-1 as any)).toThrow();
        expect(() => mu.isMobileNumberValid(function () { } as any)).toThrow();
        expect(() => mu.isMobileNumberValid(0.1234 as any)).toThrow();
        expect(() => mu.isMobileNumberValid(841234567 as any)).toThrow();
    });


    it("should return true for valid vodacom number format", () => {
        // 84
        expect(mu.isMobileNumberValid("+258841234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258841234567")).toBe(true);
        expect(mu.isMobileNumberValid("258841234567")).toBe(true);
        expect(mu.isMobileNumberValid("841234567")).toBe(true);

        // 85
        expect(mu.isMobileNumberValid("+258851234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258851234567")).toBe(true);
        expect(mu.isMobileNumberValid("258851234567")).toBe(true);
        expect(mu.isMobileNumberValid("851234567")).toBe(true);
    });

    it("should return true for valid mcel number format", () => {
        // 82
        expect(mu.isMobileNumberValid("+258821234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258821234567")).toBe(true);
        expect(mu.isMobileNumberValid("258821234567")).toBe(true);
        expect(mu.isMobileNumberValid("821234567")).toBe(true);

        // 83
        expect(mu.isMobileNumberValid("+258831234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258831234567")).toBe(true);
        expect(mu.isMobileNumberValid("258831234567")).toBe(true);
        expect(mu.isMobileNumberValid("831234567")).toBe(true);
    });

    it("should return true for valid movitel number format", () => {
        // 86
        expect(mu.isMobileNumberValid("+258861234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258861234567")).toBe(true);
        expect(mu.isMobileNumberValid("258861234567")).toBe(true);
        expect(mu.isMobileNumberValid("861234567")).toBe(true);

        // 87
        expect(mu.isMobileNumberValid("+258871234567")).toBe(true);
        expect(mu.isMobileNumberValid("00258871234567")).toBe(true);
        expect(mu.isMobileNumberValid("258871234567")).toBe(true);
        expect(mu.isMobileNumberValid("871234567")).toBe(true);
    });


    it("should return false for any invalid mozambican mobile number", () => {
        expect(mu.isMobileNumberValid("801234567")).toBe(false);
        expect(mu.isMobileNumberValid("811234567")).toBe(false);
        expect(mu.isMobileNumberValid("881234567")).toBe(false);
        expect(mu.isMobileNumberValid("891234567")).toBe(false);

        expect(mu.isMobileNumberValid("123456789")).toBe(false);
        expect(mu.isMobileNumberValid("0258841234567")).toBe(false);
        expect(mu.isMobileNumberValid("8")).toBe(false);
        expect(mu.isMobileNumberValid("84")).toBe(false);
        expect(mu.isMobileNumberValid("841")).toBe(false);
        expect(mu.isMobileNumberValid("8412")).toBe(false);
        expect(mu.isMobileNumberValid("84123")).toBe(false);
        expect(mu.isMobileNumberValid("841234")).toBe(false);
        expect(mu.isMobileNumberValid("8412345")).toBe(false);
        expect(mu.isMobileNumberValid("84123456")).toBe(false);
        expect(mu.isMobileNumberValid("8412345678")).toBe(false);
        expect(mu.isMobileNumberValid("84123456789")).toBe(false);
    });

    it("should return true for a valid number even if it contains whitespace", () => {
        expect(mu.isMobileNumberValid("00 258 821234567")).toBe(true);
        expect(mu.isMobileNumberValid("+258 84 123 456 7")).toBe(true);
        expect(mu.isMobileNumberValid("2 5    886 12 3 456  7")).toBe(true);
        expect(mu.isMobileNumberValid("8 6 1 2 3 4 5 6 7")).toBe(true);
    });

    it("should return true for a valid number even if it contains dashes", () => {
        expect(mu.isMobileNumberValid("00-258-821234567")).toBe(true);
        expect(mu.isMobileNumberValid("+258-84-123-456-7")).toBe(true);
        expect(mu.isMobileNumberValid("2-5-886-12-3-456--7")).toBe(true);
        expect(mu.isMobileNumberValid("8-6-1-2-3-4-5-6-7")).toBe(true);
    });

    it("should return true when the number matches one of options.allowedOperators", () => {
        expect(mu.isMobileNumberValid("841234567", {
            allowedOperators: ["vodacom", "tmcel"]
        })).toBe(true);

        expect(mu.isMobileNumberValid("831234567", {
            allowedOperators: ["vodacom", "tmcel"]
        })).toBe(true);

        expect(mu.isMobileNumberValid("871234567", {
            allowedOperators: ["movitel"]
        })).toBe(true);
    });

    it("should return false when the number does not match any of the options.allowedOperators", () => {
        expect(mu.isMobileNumberValid("861234567", {
            allowedOperators: ["vodacom", "tmcel"]
        })).toBe(false);

        expect(mu.isMobileNumberValid("841234567", {
            allowedOperators: ["tmcel"]
        })).toBe(false);

        expect(mu.isMobileNumberValid("821234567", {
            allowedOperators: ["movitel"]
        })).toBe(false);
    });


    it("should return true when options.countryCode is 'optional' and number either includes or not the country code", () => {
        expect(mu.isMobileNumberValid("+258821234567", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isMobileNumberValid("00258841234567", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isMobileNumberValid("258841234567", {
            countryCode: "optional"
        })).toBe(true);

        expect(mu.isMobileNumberValid("841234567", {
            countryCode: "optional"
        })).toBe(true);
    });

    it("should return true when options.countryCode is 'off' and number does not include the country code", () => {
        expect(mu.isMobileNumberValid("821234567", {
            countryCode: "off"
        })).toBe(true);

        expect(mu.isMobileNumberValid("841234567", {
            countryCode: "off"
        })).toBe(true);
    });

    it("should return false when options.countryCode is 'off' and number includes the country code", () => {
        expect(mu.isMobileNumberValid("+258821234567", {
            countryCode: "off"
        })).toBe(false);

        expect(mu.isMobileNumberValid("00258841234567", {
            countryCode: "off"
        })).toBe(false);

        expect(mu.isMobileNumberValid("258841234567", {
            countryCode: "off"
        })).toBe(false);
    });


    it("should return true when options.countryCode is 'required' and number includes the country code", () => {
        expect(mu.isMobileNumberValid("+258821234567", {
            countryCode: "required"
        })).toBe(true);

        expect(mu.isMobileNumberValid("00258841234567", {
            countryCode: "required"
        })).toBe(true);

        expect(mu.isMobileNumberValid("258841234567", {
            countryCode: "required"
        })).toBe(true);
    });

    it("should return false when options.countryCode is 'required' and number does not include the country code", () => {
        expect(mu.isMobileNumberValid("821234567", {
            countryCode: "required"
        })).toBe(false);

        expect(mu.isMobileNumberValid("841234567", {
            countryCode: "required"
        })).toBe(false);

        expect(mu.isMobileNumberValid("861234567", {
            countryCode: "required"
        })).toBe(false);
    });
});
