import { v4 as uuid } from "uuid";

export const initialTasks = [
  { id: uuid(), name: "Ubuntu.iso", state: "Downloading", progress: 35, speed: 2.3, history: [] },
  { id: uuid(), name: "Report.pdf", state: "Paused", progress: 60, speed: 0.0, history: [] },
  { id: uuid(), name: "Video.mov", state: "Error", progress: 12, speed: 0.0, history: [] },
  { id: uuid(), name: "Archive.zip", state: "Queued", progress: 0, speed: 0.0, history: [] },
  { id: uuid(), name: "Photos.tar.gz", state: "Done", progress: 100, speed: 0.0, history: [] },
];
