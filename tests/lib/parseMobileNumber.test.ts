import { describe, expect, it } from "bun:test";
import * as mu from "../../src/index";

describe("#parseMobileNumber", () => {

    it("should throw if the first argument (number) is not of type string", () => {
        expect(() => mu.parseMobileNumber([1234567] as any)).toThrow();
        expect(() => mu.parseMobileNumber({} as any)).toThrow();
        expect(() => mu.parseMobileNumber(-1 as any)).toThrow();
        expect(() => mu.parseMobileNumber(function () { } as any)).toThrow();
        expect(() => mu.parseMobileNumber(0.1234 as any)).toThrow();
        expect(() => mu.parseMobileNumber(1234567 as any)).toThrow();
    });

    it("should parse any valid mobile number and return its data", () => {
        expect(mu.parseMobileNumber("841234567")).toEqual({
            valid: true,
            data: {
                number: "841234567",
                localFormat: "841234567",
                internationalFormat: "+258841234567",
                includesCountryCode: false,
                nationalDestinationCode: "84",
                operator: {
                    name: "Vodacom Moçambique",
                    shortName: "Vodacom"
                },
                lineType: "mobile"
            }
        });

        expect(mu.parseMobileNumber("+258822340193")).toEqual({
            valid: true,
            data: {
                number: "+258822340193",
                localFormat: "822340193",
                internationalFormat: "+258822340193",
                includesCountryCode: true,
                nationalDestinationCode: "82",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                lineType: "mobile"
            }
        });

        expect(mu.parseMobileNumber("258872493849")).toEqual({
            valid: true,
            data: {
                number: "258872493849",
                localFormat: "872493849",
                internationalFormat: "+258872493849",
                includesCountryCode: true,
                nationalDestinationCode: "87",
                operator: {
                    name: "Movitel, S.A.",
                    shortName: "Movitel"
                },
                lineType: "mobile"
            }
        });

        expect(mu.parseMobileNumber("00258832304393")).toEqual({
            valid: true,
            data: {
                number: "00258832304393",
                localFormat: "832304393",
                internationalFormat: "+258832304393",
                includesCountryCode: true,
                nationalDestinationCode: "83",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                lineType: "mobile"
            }
        });
    });


    it("should return not valid for any invalid mobile number", () => {
        expect(mu.parseMobileNumber("29343023")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseMobileNumber("+258010320392")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseMobileNumber("sr258843492301")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseMobileNumber("123")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseMobileNumber("abc")).toEqual({
            valid: false,
            data: null
        });
    });


    it("should parse a valid mobile number even if it contains whitespace", () => {
        expect(mu.parseMobileNumber("+258 84 123 4567").valid).toBe(true);
        expect(mu.parseMobileNumber("00 258 87 20 123 23").valid).toBe(true);
        expect(mu.parseMobileNumber("2 5 8 82 932 0123").valid).toBe(true);
        expect(mu.parseMobileNumber("8 5 3 2 0 1 2 3 2").valid).toBe(true);
    });


    it("should parse a valid mobile number even if it contains dashes", () => {
        expect(mu.parseMobileNumber("+258-84-2320123").valid).toBe(true);
        expect(mu.parseMobileNumber("00-258-84-234-20-12").valid).toBe(true);
    });


    it("should parse a valid vodacom number", () => {
        // 84
        const result1 = mu.parseMobileNumber("+258841234567");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("84");
        expect(result1.data?.lineType).toBe("mobile");
        expect(result1.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result1.data?.operator.shortName).toBe("Vodacom");

        const result2 = mu.parseMobileNumber("00258841234567");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("84");
        expect(result2.data?.lineType).toBe("mobile");
        expect(result2.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result2.data?.operator.shortName).toBe("Vodacom");

        const result3 = mu.parseMobileNumber("258841234567");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("84");
        expect(result3.data?.lineType).toBe("mobile");
        expect(result3.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result3.data?.operator.shortName).toBe("Vodacom");

        const result4 = mu.parseMobileNumber("841234567");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("84");
        expect(result4.data?.lineType).toBe("mobile");
        expect(result4.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result4.data?.operator.shortName).toBe("Vodacom");

        // 85
        const result5 = mu.parseMobileNumber("+258851234567");
        expect(result5.valid).toBe(true);
        expect(result5.data?.nationalDestinationCode).toBe("85");
        expect(result5.data?.lineType).toBe("mobile");
        expect(result5.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result5.data?.operator.shortName).toBe("Vodacom");

        const result6 = mu.parseMobileNumber("00258851234567");
        expect(result6.valid).toBe(true);
        expect(result6.data?.nationalDestinationCode).toBe("85");
        expect(result6.data?.lineType).toBe("mobile");
        expect(result6.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result6.data?.operator.shortName).toBe("Vodacom");

        const result7 = mu.parseMobileNumber("258851234567");
        expect(result7.valid).toBe(true);
        expect(result7.data?.nationalDestinationCode).toBe("85");
        expect(result7.data?.lineType).toBe("mobile");
        expect(result7.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result7.data?.operator.shortName).toBe("Vodacom");

        const result8 = mu.parseMobileNumber("851234567");
        expect(result8.valid).toBe(true);
        expect(result8.data?.nationalDestinationCode).toBe("85");
        expect(result8.data?.lineType).toBe("mobile");
        expect(result8.data?.operator.name).toBe("Vodacom Moçambique");
        expect(result8.data?.operator.shortName).toBe("Vodacom");
    });

    it("should return true for valid mcel number format", () => {
        // 82
        const result1 = mu.parseMobileNumber("+258821234567");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("82");
        expect(result1.data?.lineType).toBe("mobile");
        expect(result1.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result1.data?.operator.shortName).toBe("Tmcel");

        const result2 = mu.parseMobileNumber("00258821234567");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("82");
        expect(result2.data?.lineType).toBe("mobile");
        expect(result2.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result2.data?.operator.shortName).toBe("Tmcel");

        const result3 = mu.parseMobileNumber("258821234567");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("82");
        expect(result3.data?.lineType).toBe("mobile");
        expect(result3.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result3.data?.operator.shortName).toBe("Tmcel");

        const result4 = mu.parseMobileNumber("821234567");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("82");
        expect(result4.data?.lineType).toBe("mobile");
        expect(result4.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result4.data?.operator.shortName).toBe("Tmcel");

        // 83
        const result5 = mu.parseMobileNumber("+258831234567");
        expect(result5.valid).toBe(true);
        expect(result5.data?.nationalDestinationCode).toBe("83");
        expect(result5.data?.lineType).toBe("mobile");
        expect(result5.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result5.data?.operator.shortName).toBe("Tmcel");

        const result6 = mu.parseMobileNumber("00258831234567");
        expect(result6.valid).toBe(true);
        expect(result6.data?.nationalDestinationCode).toBe("83");
        expect(result6.data?.lineType).toBe("mobile");
        expect(result6.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result6.data?.operator.shortName).toBe("Tmcel");

        const result7 = mu.parseMobileNumber("258831234567");
        expect(result7.valid).toBe(true);
        expect(result7.data?.nationalDestinationCode).toBe("83");
        expect(result7.data?.lineType).toBe("mobile");
        expect(result7.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result7.data?.operator.shortName).toBe("Tmcel");

        const result8 = mu.parseMobileNumber("831234567");
        expect(result8.valid).toBe(true);
        expect(result8.data?.nationalDestinationCode).toBe("83");
        expect(result8.data?.lineType).toBe("mobile");
        expect(result8.data?.operator.name).toBe("Moçambique Telecom, S.A.");
        expect(result8.data?.operator.shortName).toBe("Tmcel");
    });

    it("should return true for valid movitel number format", () => {
        // 86
        const result1 = mu.parseMobileNumber("+258861234567");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("86");
        expect(result1.data?.lineType).toBe("mobile");
        expect(result1.data?.operator.name).toBe("Movitel, S.A.");
        expect(result1.data?.operator.shortName).toBe("Movitel");

        const result2 = mu.parseMobileNumber("00258861234567");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("86");
        expect(result2.data?.lineType).toBe("mobile");
        expect(result2.data?.operator.name).toBe("Movitel, S.A.");
        expect(result2.data?.operator.shortName).toBe("Movitel");

        const result3 = mu.parseMobileNumber("258861234567");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("86");
        expect(result3.data?.lineType).toBe("mobile");
        expect(result3.data?.operator.name).toBe("Movitel, S.A.");
        expect(result3.data?.operator.shortName).toBe("Movitel");

        const result4 = mu.parseMobileNumber("861234567");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("86");
        expect(result4.data?.lineType).toBe("mobile");
        expect(result4.data?.operator.name).toBe("Movitel, S.A.");
        expect(result4.data?.operator.shortName).toBe("Movitel");

        // 87
        const result5 = mu.parseMobileNumber("+258871234567");
        expect(result5.valid).toBe(true);
        expect(result5.data?.nationalDestinationCode).toBe("87");
        expect(result5.data?.lineType).toBe("mobile");
        expect(result5.data?.operator.name).toBe("Movitel, S.A.");
        expect(result5.data?.operator.shortName).toBe("Movitel");

        const result6 = mu.parseMobileNumber("00258871234567");
        expect(result6.valid).toBe(true);
        expect(result6.data?.nationalDestinationCode).toBe("87");
        expect(result6.data?.lineType).toBe("mobile");
        expect(result6.data?.operator.name).toBe("Movitel, S.A.");
        expect(result6.data?.operator.shortName).toBe("Movitel");

        const result7 = mu.parseMobileNumber("258871234567");
        expect(result7.valid).toBe(true);
        expect(result7.data?.nationalDestinationCode).toBe("87");
        expect(result7.data?.lineType).toBe("mobile");
        expect(result7.data?.operator.name).toBe("Movitel, S.A.");
        expect(result7.data?.operator.shortName).toBe("Movitel");

        const result8 = mu.parseMobileNumber("871234567");
        expect(result8.valid).toBe(true);
        expect(result8.data?.nationalDestinationCode).toBe("87");
        expect(result8.data?.lineType).toBe("mobile");
        expect(result8.data?.operator.name).toBe("Movitel, S.A.");
        expect(result8.data?.operator.shortName).toBe("Movitel");
    });
});
