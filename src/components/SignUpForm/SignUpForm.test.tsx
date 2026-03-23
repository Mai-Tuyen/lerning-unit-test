import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignUpForm } from "~/components/SignUpForm/SignUpForm";

describe("SignUpForm", () => {
  it("should fill inputs with default values initially", () => {
    render(
      <SignUpForm
        onSubmit={jest.fn()}
        defaultValues={{ email: "maituyen@gmail.com", password: "123456" }}
      />
    );
    expect(screen.getByPlaceholderText(/enter email/i)).toHaveValue(
      "maituyen@gmail.com"
    );
    expect(screen.getByPlaceholderText(/enter password/i)).toHaveValue(
      "123456"
    );
  });

  it("should show error if fields are empty", async () => {
    const mockOnSubmit = jest.fn();
    render(<SignUpForm onSubmit={mockOnSubmit} />);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    await userEvent.click(submitButton);
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/password is required/i)
    ).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it("should show error if email is invalid", async () => {
    const mockOnSubmit = jest.fn();
    render(<SignUpForm onSubmit={mockOnSubmit} />);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    const emailInput = screen.getByPlaceholderText(/enter email/i);
    await userEvent.type(emailInput, "invalid-email@");
    await userEvent.click(submitButton);
    expect(await screen.findByText(/email is not valid/i)).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it("should show error if password is too short", async () => {
    const mockOnSubmit = jest.fn();
    render(<SignUpForm onSubmit={mockOnSubmit} />);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    const passwordInput = screen.getByPlaceholderText(/enter password/i);
    await userEvent.type(passwordInput, "12345");
    await userEvent.click(submitButton);
    expect(
      await screen.findByText(/password must be at least 6 characters/i)
    ).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it("should call onSubmit with the correct data when the form is submitted, the form should be reset", async () => {
    const mockOnSubmit = jest.fn();
    render(<SignUpForm onSubmit={mockOnSubmit} />);
    await userEvent.type(
      screen.getByPlaceholderText(/enter email/i),
      "maituyen@gmail.com"
    );
    await userEvent.type(
      screen.getByPlaceholderText(/enter password/i),
      "123456"
    );
    await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: "maituyen@gmail.com",
      password: "123456",
    });
    expect(screen.getByPlaceholderText(/enter email/i)).toHaveValue("");
    expect(screen.getByPlaceholderText(/enter password/i)).toHaveValue("");
  });
});
