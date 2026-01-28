import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";
describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"],
    },
    {
        input: "one two    three",
        expected: ["one", "two", "three"],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: "   ",
        expected: [],
    },
    {
        input: "\tfoo\tbar baz ",
        expected: ["foo", "bar", "baz"],
    },
    {
        input: "a    b   c",
        expected: ["a", "b", "c"],
    },
    {
        input: "hello",
        expected: ["hello"],
    },
    {
        input: "  singleWord  ",
        expected: ["singleword"],
    },
    {
        input: " word1  word2 word3 ",
        expected: ["word1", "word2", "word3"],
    }
    // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            expect(actual[i]).toBe(expected[i]);
        }
    });
});
