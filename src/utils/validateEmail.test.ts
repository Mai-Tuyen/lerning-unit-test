import { validateEmail } from "~/utils/validateEmail";

describe("Unit Test: validateEmail()", () => {
  const cases: [string, boolean][] = [
    ["test@example.com", true],
    ["ffff", false],
    ["tuyen@", false],
  ];

  it.each(cases)("%p should be ===> %p", (email: string, expected: boolean) => {
    expect(validateEmail(email)).toBe(expected);
  });
});
