
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TaskDrawer from "../components/TaskDrawer";

describe("TaskDrawer Component", () => {
  const baseTask = {
    name: "File A.zip",
    state: "Downloading",
    progress: 45.5,
    speed: 2.4,
    statusHistory: [
      { time: "10:00 AM", status: "Queued" },
      { time: "10:05 AM", status: "Started" },
      { time: "10:10 AM", status: "Downloading 45%" },
    ],
  };

  test("renders nothing when no task is passed", () => {
    const { container } = render(<TaskDrawer task={null} onClose={() => {}} />);
    expect(container.firstChild).toBeNull();
  });

  test("renders task details when a task is provided", () => {
    render(<TaskDrawer task={baseTask} onClose={() => {}} />);

    expect(screen.getByText("Details")).toBeInTheDocument();
    expect(screen.getByText("File A.zip")).toBeInTheDocument();
    expect(screen.getByText("45.50%")).toBeInTheDocument();
    expect(screen.getByText("Queued")).toBeInTheDocument();
    expect(screen.getByText("Started")).toBeInTheDocument();
    expect(screen.getByText("Downloading 45%")).toBeInTheDocument();
  });

  test("renders correct progress bar color based on state", () => {
    const { rerender } = render(
      <TaskDrawer task={{ ...baseTask, state: "Paused" }} onClose={() => {}} />
    );

    const bar = screen.getByRole("progressbar", { hidden: true });
    expect(bar.className).toContain("bg-gray-300");

    // Change to Done
    rerender(<TaskDrawer task={{ ...baseTask, state: "Done" }} onClose={() => {}} />);
    expect(screen.getByText("45.50%")).toBeInTheDocument();
  });

  test("calls onClose when clicking overlay", () => {
    const handleClose = jest.fn();
    render(<TaskDrawer task={baseTask} onClose={handleClose} />);
    const overlay = screen.getByRole("presentation");
    fireEvent.click(overlay);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  test("calls onClose when clicking Close button", () => {
    const handleClose = jest.fn();
    render(<TaskDrawer task={baseTask} onClose={handleClose} />);

    fireEvent.click(screen.getByText("Close"));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
