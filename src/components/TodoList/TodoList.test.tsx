import { TodoList } from "~/components/TodoList/TodoList";
import { render, screen } from "@testing-library/react";

const mockTodos = [
  {
    id: 1,
    todo: "Learn Unit Test",
    completed: false,
    userId: 1,
  },
  {
    id: 2,
    todo: "Buy groceries",
    completed: false,
    userId: 1,
  },
];

describe("<TodoList />", () => {
  it("fetch and display todo list:", async () => {
    // globalThis là một object đại diện cho global scope (phạm vi toàn cục) trong JavaScript — bất kể bạn đang chạy code ở môi trường nào.
    // globalThis đại diện cho window(browser) hoặc global(nodejs) hoặc self(web worker)

    // jest.spyOn: tạo một mock function cho object: ở đây là globalThis.fetch
    // mockResolvedValueOnce: giả lập trả về kết quả của hàm fetch
    jest.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      json: async () => Promise.resolve({ todos: mockTodos }),
    } as any);

    render(<TodoList />);
    // getByText: chạy đồng bộ (synchronous) dùng khi chúng ta chắc chắn element đã có trong DOM
    // Kiểm tra chữ loading phải có trên màn hình
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    // Kiểm tra từng item trong mockTodos phải có trên màn hình
    // findByText: chạy bất đồng bộ (asynchronous) trả về Promise, sẽ chờ tới khi element xuất hiện trong DOM, thường dùng khi element xuất hiện sau một số hành động asyn như callAPI, setTimeOut,...
    for (const t of mockTodos) {
      expect(await screen.findByText(t.todo)).toBeInTheDocument();
    }
  });

  it("display error message when fetch failed:", async () => {
    // mockRejectedValueOnce: giả lập trả về lỗi khi fetch
    jest
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new Error("Fetch failed"));
    render(<TodoList />);
    expect(await screen.findByText(/No result/i)).toBeInTheDocument();
  });
});
