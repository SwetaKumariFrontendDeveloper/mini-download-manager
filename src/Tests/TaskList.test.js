import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TaskList from "../TaskList";

jest.mock("../TaskCard", () => ({ task }) => <div>{task.name}</div>);

test("renders 'No tasks found' when there are no tasks", () => {
  render(<TaskList tasks={[]} onAction={() => {}} onOpen={() => {}} />);
  expect(screen.getByText(/no tasks found/i)).toBeInTheDocument();
});

test("renders a task when provided", () => {
  const tasks = [{ id: 1, name: "Sample Task", state: "Queued", progress: 0 }];
  render(<TaskList tasks={tasks} onAction={() => {}} onOpen={() => {}} />);
  expect(screen.getByText("Sample Task")).toBeInTheDocument();
});
