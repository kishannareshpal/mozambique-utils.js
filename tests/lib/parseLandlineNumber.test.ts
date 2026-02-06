import { describe, expect, it } from "bun:test";
import * as mu from "../../src/index";

describe("#parseLandlineNumber", () => {

    it("should throw if the first argument (number) is not of type string", () => {
        expect(() => mu.parseLandlineNumber([1234567] as any)).toThrow();
        expect(() => mu.parseLandlineNumber({} as any)).toThrow();
        expect(() => mu.parseLandlineNumber(-1 as any)).toThrow();
        expect(() => mu.parseLandlineNumber(function () { } as any)).toThrow();
        expect(() => mu.parseLandlineNumber(0.1234 as any)).toThrow();
        expect(() => mu.parseLandlineNumber(1234567 as any)).toThrow();
    });

    it("should parse any valid landline number and return its data", () => {
        expect(mu.parseLandlineNumber("29320123")).toEqual({
            valid: true,
            data: {
                number: "29320123",
                localFormat: "29320123",
                internationalFormat: "+25829320123",
                includesCountryCode: false,
                nationalDestinationCode: "293",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                region: "inhambane",
                lineType: "landline"
            }
        });

        expect(mu.parseLandlineNumber("+25829320123")).toEqual({
            valid: true,
            data: {
                number: "+25829320123",
                localFormat: "29320123",
                internationalFormat: "+25829320123",
                includesCountryCode: true,
                nationalDestinationCode: "293",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                region: "inhambane",
                lineType: "landline"
            }
        });

        expect(mu.parseLandlineNumber("25821020123")).toEqual({
            valid: true,
            data: {
                number: "25821020123",
                localFormat: "21020123",
                internationalFormat: "+25821020123",
                includesCountryCode: true,
                nationalDestinationCode: "21",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                region: "maputo",
                lineType: "landline"
            }
        });

        expect(mu.parseLandlineNumber("0025825110123")).toEqual({
            valid: true,
            data: {
                number: "0025825110123",
                localFormat: "25110123",
                internationalFormat: "+25825110123",
                includesCountryCode: true,
                nationalDestinationCode: "251",
                operator: {
                    name: "Moçambique Telecom, S.A.",
                    shortName: "Tmcel"
                },
                region: "manica",
                lineType: "landline"
            }
        });
    });


    it("should return not valid for any invalid landline number", () => {
        expect(mu.parseLandlineNumber("841234567")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseLandlineNumber("+25810320392")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseLandlineNumber("sr25824020392")).toEqual({
            valid: false,
            data: null
        });

        expect(mu.parseLandlineNumber("123")).toEqual({
            valid: false,
            data: null
        });
    });


    it("should parse a valid landline number even if it contains whitespace", () => {
        expect(mu.parseLandlineNumber("+258 293 20123").valid).toBe(true);
        expect(mu.parseLandlineNumber("00 258 293 20 123").valid).toBe(true);
        expect(mu.parseLandlineNumber("2 5    8 2 932   0123").valid).toBe(true);
        expect(mu.parseLandlineNumber("2 9 3 2 0 1 2 3").valid).toBe(true);
    });


    it("should parse a valid landline number even if it contains dashes", () => {
        expect(mu.parseLandlineNumber("+258-293-20123").valid).toBe(true);
        expect(mu.parseLandlineNumber("00-258-293-20-123").valid).toBe(true);
        expect(mu.parseLandlineNumber("2-5-8-2-932--0123").valid).toBe(true);
        expect(mu.parseLandlineNumber("2-9-3- 2-0-1-2-3").valid).toBe(true);
    });


    it("should parse a valid inhambane landline number", () => {
        const result1 = mu.parseLandlineNumber("29320123");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("293");
        expect(result1.data?.region).toBe("inhambane");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025829320123");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("293");
        expect(result2.data?.region).toBe("inhambane");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25829320123");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("293");
        expect(result3.data?.region).toBe("inhambane");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25829320123");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("293");
        expect(result4.data?.region).toBe("inhambane");
        expect(result4.data?.lineType).toBe("landline");
    });


    it("should parse a valid maputo landline number", () => {
        const result1 = mu.parseLandlineNumber("21201230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("21");
        expect(result1.data?.region).toBe("maputo");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025821201230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("21");
        expect(result2.data?.region).toBe("maputo");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25821201230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("21");
        expect(result3.data?.region).toBe("maputo");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25821201230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("21");
        expect(result4.data?.region).toBe("maputo");
        expect(result4.data?.lineType).toBe("landline");
    });


    it("should parse a valid beira landline number", () => {
        const result1 = mu.parseLandlineNumber("23201230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("23");
        expect(result1.data?.region).toBe("beira");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025823201230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("23");
        expect(result2.data?.region).toBe("beira");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25823201230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("23");
        expect(result3.data?.region).toBe("beira");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25823201230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("23");
        expect(result4.data?.region).toBe("beira");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid quelimane landline number", () => {
        const result1 = mu.parseLandlineNumber("24201230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("24");
        expect(result1.data?.region).toBe("quelimane");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025824201230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("24");
        expect(result2.data?.region).toBe("quelimane");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25824201230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("24");
        expect(result3.data?.region).toBe("quelimane");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25824201230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("24");
        expect(result4.data?.region).toBe("quelimane");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid nampula landline number", () => {
        const result1 = mu.parseLandlineNumber("26201230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("26");
        expect(result1.data?.region).toBe("nampula");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025826201230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("26");
        expect(result2.data?.region).toBe("nampula");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25826201230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("26");
        expect(result3.data?.region).toBe("nampula");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25826201230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("26");
        expect(result4.data?.region).toBe("nampula");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid vilanculos landline number", () => {
        const result1 = mu.parseLandlineNumber("25821230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("258");
        expect(result1.data?.region).toBe("vilanculos");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025825812345");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("258");
        expect(result2.data?.region).toBe("vilanculos");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25825820123");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("258");
        expect(result3.data?.region).toBe("vilanculos");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25825801230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("258");
        expect(result4.data?.region).toBe("vilanculos");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid manica landline number", () => {
        const result1 = mu.parseLandlineNumber("25121230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("251");
        expect(result1.data?.region).toBe("manica");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025825121230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("251");
        expect(result2.data?.region).toBe("manica");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25825121230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("251");
        expect(result3.data?.region).toBe("manica");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25825121230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("251");
        expect(result4.data?.region).toBe("manica");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid tete landline number", () => {
        const result1 = mu.parseLandlineNumber("25211230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("252");
        expect(result1.data?.region).toBe("tete");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025825211230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("252");
        expect(result2.data?.region).toBe("tete");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25825211230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("252");
        expect(result3.data?.region).toBe("tete");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25825211230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("252");
        expect(result4.data?.region).toBe("tete");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid lichinga landline number", () => {
        const result1 = mu.parseLandlineNumber("27111230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("271");
        expect(result1.data?.region).toBe("lichinga");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025827111230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("271");
        expect(result2.data?.region).toBe("lichinga");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25827111230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("271");
        expect(result3.data?.region).toBe("lichinga");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25827111230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("271");
        expect(result4.data?.region).toBe("lichinga");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid pemba landline number", () => {
        const result1 = mu.parseLandlineNumber("27211230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("272");
        expect(result1.data?.region).toBe("pemba");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025827211230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("272");
        expect(result2.data?.region).toBe("pemba");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25827211230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("272");
        expect(result3.data?.region).toBe("pemba");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25827211230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("272");
        expect(result4.data?.region).toBe("pemba");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid chokwe landline number", () => {
        const result1 = mu.parseLandlineNumber("28111230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("281");
        expect(result1.data?.region).toBe("chokwe");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025828111230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("281");
        expect(result2.data?.region).toBe("chokwe");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25828111230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("281");
        expect(result3.data?.region).toBe("chokwe");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25828111230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("281");
        expect(result4.data?.region).toBe("chokwe");
        expect(result4.data?.lineType).toBe("landline");
    });

    it("should parse a valid xai-xai landline number", () => {
        const result1 = mu.parseLandlineNumber("28211230");
        expect(result1.valid).toBe(true);
        expect(result1.data?.nationalDestinationCode).toBe("282");
        expect(result1.data?.region).toBe("xai-xai");
        expect(result1.data?.lineType).toBe("landline");

        const result2 = mu.parseLandlineNumber("0025828211230");
        expect(result2.valid).toBe(true);
        expect(result2.data?.nationalDestinationCode).toBe("282");
        expect(result2.data?.region).toBe("xai-xai");
        expect(result2.data?.lineType).toBe("landline");

        const result3 = mu.parseLandlineNumber("+25828211230");
        expect(result3.valid).toBe(true);
        expect(result3.data?.nationalDestinationCode).toBe("282");
        expect(result3.data?.region).toBe("xai-xai");
        expect(result3.data?.lineType).toBe("landline");

        const result4 = mu.parseLandlineNumber("25828211230");
        expect(result4.valid).toBe(true);
        expect(result4.data?.nationalDestinationCode).toBe("282");
        expect(result4.data?.region).toBe("xai-xai");
        expect(result4.data?.lineType).toBe("landline");
    });
});
