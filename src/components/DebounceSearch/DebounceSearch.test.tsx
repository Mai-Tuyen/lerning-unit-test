import { DebounceSearch } from "~/components/DebounceSearch/DebounceSearch";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("DebounceSearch", () => {
  it("should fetch users after debounce", async () => {
    // Mock call api với query cụ thể hoặc không có query
    // mockImplementation: gán cùng một logic mock cho tất cả các lần gọi mock fetch
    jest.spyOn(globalThis, "fetch").mockImplementation(async (url: any) => {
      if (url.includes("maituyen")) {
        return {
          json: async () => [{ id: 1, name: "maituyen" }],
        };
      }
      return {
        json: async () => [],
      } as any;
    });
    render(<DebounceSearch />);
    // Test lần đầu gọi fetch khi mount component với query rỗng => trả về tất cả data
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining("users?q=")
    );

    // Tìm ô input có placeholder chứa chữ "search", sau đó giả lập hành động người dùng gõ từng ký tự "maituyen" vào ô input
    const searchInput = screen.getByPlaceholderText(/search/i);
    await userEvent.type(searchInput, "maituyen");

    // Lúc này khi gõ xong thì debounce vẫn chưa xong => fetch chưa được gọi lần 2, vẫn 1 lần (lúc mount)
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    // await findByText sẽ đợi debounce chạy và check kết quả render ra UI
    await screen.findByText("maituyen");
    // Lúc này debounce đã xong => fetch đã được gọi 2 lần
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining("users?q=maituyen")
    );
    // Lúc này UI đã render ra danh sách user
    expect(screen.getByText("maituyen")).toBeInTheDocument();
  });

  it("should show result when fetch failed", async () => {
    // mockRejectedValueOnce: giả lập trả về lỗi khi fetch
    jest
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new Error("Fetch failed"));
    render(<DebounceSearch />);
    expect(await screen.findByText(/No result/i)).toBeInTheDocument();
  });
});
