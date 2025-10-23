import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TaskCard from "../components/TaskCard";

describe("TaskCard Component", () => {
  const baseTask = {
    id: 1,
    name: "File 01",
    progress: 50,
    speed: 2.5,
    state: "Downloading",
  };

  const renderComponent = (overrides = {}) => {
    const onAction = jest.fn();
    const onOpen = jest.fn();
    const task = { ...baseTask, ...overrides };

    render(<TaskCard task={task} onAction={onAction} onOpen={onOpen} />);

    return { onAction, onOpen, task };
  };

  test("renders task name and progress", () => {
    renderComponent();
    expect(screen.getByText("File 01")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  test("displays correct badge color for Downloading", () => {
    renderComponent();
    const badge = screen.getByText("Downloading");
    expect(badge).toHaveClass("bg-blue-500");
  });

  test("displays correct badge color for Error", () => {
    renderComponent({ state: "Error" });
    const badge = screen.getByText("Error");
    expect(badge).toHaveClass("bg-red-500");
  });

  test("shows correct action label for each state", () => {
    const stateMap = {
      Downloading: "Pause",
      Paused: "Resume",
      Error: "Retry",
      Done: "Open",
      Queued: "Start",
    };

    Object.entries(stateMap).forEach(([state, label]) => {
      renderComponent({ state });
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  test("calls onOpen when drawer button clicked", () => {
    const { onOpen, task } = renderComponent();
    const drawerButton = screen.getByText("Slide-in drawer →");

    fireEvent.click(drawerButton);
    expect(onOpen).toHaveBeenCalledWith(task);
  });

  test("calls onAction when main button clicked", () => {
    const { onAction, task } = renderComponent();
    const actionButton = screen.getByText("Pause");

    fireEvent.click(actionButton);
    expect(onAction).toHaveBeenCalledWith(task);
  });

  test("shows correct download speed", () => {
    renderComponent({ speed: 1.8 });
    expect(screen.getByText("1.8 MB/s")).toBeInTheDocument();
  });
});
