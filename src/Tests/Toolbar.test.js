import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Toolbar from "../Toolbar";

// Mock ThemeContext
jest.mock("../ThemeContext", () => ({
  useTheme: () => ({
    theme: "light",
    toggle: jest.fn(),
  }),
}));

describe("Toolbar Component", () => {
  test("renders title with current theme", () => {
    render(<Toolbar query="" setQuery={() => {}} />);
    expect(screen.getByText(/Mini Download Manager — Light/i)).toBeInTheDocument();
  });

  test("calls setQuery when typing in input", () => {
    const mockSetQuery = jest.fn();
    render(<Toolbar query="" setQuery={mockSetQuery} />);

    fireEvent.change(screen.getByPlaceholderText(/search by name/i), {
      target: { value: "test" },
    });

    expect(mockSetQuery).toHaveBeenCalledWith("test");
  });
});
