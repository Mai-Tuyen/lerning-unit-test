import { Counter } from "~/components/Counter/Counter";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("<Counter />", () => {
  it("Tăng giảm giá trị (không bị âm):", async () => {
    // Tạo một cái user instance
    const user = userEvent.setup();
    // Mount component <Counter /> vào DOM ảo trong môi trường test
    render(<Counter />);
    // dùng screen để truy vấn DOM tìm cái button có nội dung "+"
    const increaseButton = screen.getByRole("button", { name: "+" });
    const decreaseButton = screen.getByRole("button", { name: "-" });

    // Tăng giá trị từ 0 lên 2
    await user.click(increaseButton);
    await user.click(increaseButton);

    // Giảm giá trị đi 3 lần (2 -3 = -1) nhưng cần giá trị nhỏ nhất là 0
    await user.click(decreaseButton);
    await user.click(decreaseButton);
    await user.click(decreaseButton);

    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  });
});
