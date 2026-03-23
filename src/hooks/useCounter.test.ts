import { useCounter } from "~/hooks/useCounter";
import { renderHook, act } from "@testing-library/react";

// Buổi này có 2 nhân vật chính
// 1.renderHook: render một custom hook trong môi trường test mà không cần render component thật
// 2.act: Đảm bảo mọi setState và side effect trong scope của nó dù là sync hay async đều dc xử lý xong hết trước khi chúng ta test kiểm tra kết quả

describe("useCounter() hook:", () => {
  it("Khởi tạo giá trị mặc định", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });
  it("Khởi tạo với giá trị custom", () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });
  it("Tăng giá trị", () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(1);
  });
  it("Giảm giá trị", () => {
    const { result } = renderHook(() => useCounter(1));
    act(() => {
      result.current.decrement();
      result.current.decrement();
    });
    expect(result.current.count).toBe(0);
  });
  it("Reset giá trị", () => {
    const { result } = renderHook(() => useCounter(30));
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });
    expect(result.current.count).toBe(30);
  });
});
