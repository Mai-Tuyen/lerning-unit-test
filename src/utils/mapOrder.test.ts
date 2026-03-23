import { mapOrder } from "~/utils/mapOrder";

describe("Unit Test: mapOrder()", () => {
  it("should return [] if originalArray is empty", () => {
    const result = mapOrder([], [1, 2, 3], "id");
    expect(result).toEqual([]);
  });
  //   it("should return [] if orderArray is empty", () => {
  //     const result = mapOrder(
  //       [
  //         { id: 1, name: "John" },
  //         { id: 2, name: "Jane" },
  //         { id: 3, name: "Jim" },
  //       ],
  //       [],
  //       "id"
  //     );
  //     expect(result).toEqual([]);
  //   });
  //   it("should return [] if key is falsy", () => {
  //     const result = mapOrder(
  //       [
  //         { id: 1, name: "John" },
  //         { id: 2, name: "Jane" },
  //         { id: 3, name: "Jim" },
  //       ],
  //       [1, 3, 2],
  //       ""
  //     );
  //     expect(result).toEqual([]);
  //   });
});
