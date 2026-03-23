import { Button } from "~/components/Button/Button";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("<Button />", () => {
  it("should render and click to button:", async () => {
    // Tạo một cái user instance
    const user = userEvent.setup();
    // Tạo mock function onClick bằng Jest
    const onClick = jest.fn();
    // Mount component <Button /> vào DOM ảo trong môi trường test
    render(<Button content="Click Me" onClick={onClick} />);

    // dùng screen để truy vấn DOM tìm cái button có nội dung "Click Me"

    const button = screen.getByRole("button", { name: /click me/i });
    // Kiểm tra button vẫn đang nằm trong DOM (không bị unmount)
    expect(button).toBeInTheDocument();
    // Click vào button
    await user.click(button);
    // Kiểm tra function onClick đã được gọi đúng 1 lần khi click hay chưa
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
