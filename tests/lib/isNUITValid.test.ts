import { describe, expect, it } from "bun:test";
import * as mu from "../../src/index";

describe("#isNUITValid", () => {
    it("should throw if the argument (nuit) is not of type string", () => {
        expect(() => mu.isNUITValid([1234567] as any)).toThrow();
        expect(() => mu.isNUITValid({} as any)).toThrow();
        expect(() => mu.isNUITValid(-1 as any)).toThrow();
        expect(() => mu.isNUITValid(function () { } as any)).toThrow();
        expect(() => mu.isNUITValid(0.1234 as any)).toThrow();
        expect(() => mu.isNUITValid(false as any)).toThrow();
        expect(() => mu.isNUITValid(1234567 as any)).toThrow();
    });

    it("should return true if nuit format is valid even if it contains spaces or dashes as separators", () => {
        expect(mu.isNUITValid("123456789")).toBe(true);
        expect(mu.isNUITValid("310023432")).toBe(true);
        expect(mu.isNUITValid("310 023 432")).toBe(true);
        expect(mu.isNUITValid("310-023-432")).toBe(true);
    });

    it("should return false if nuit format is invalid", () => {
        expect(mu.isNUITValid("3001")).toBe(false);
        expect(mu.isNUITValid("1243")).toBe(false);
        expect(mu.isNUITValid("12345678")).toBe(false);
        expect(mu.isNUITValid("3100234390")).toBe(false);
        expect(mu.isNUITValid("310 023 3432")).toBe(false);
        expect(mu.isNUITValid("310-3023-432")).toBe(false);
    });
});
