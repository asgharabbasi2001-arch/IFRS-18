"use client"; // Runs in the browser, because the ticks are kept there.

import { useSyncExternalStore } from "react";
import { tasks } from "@/lib/content";

// The ticks are saved in the browser's own storage ("localStorage") under this
// name. They never leave the user's device.
const STORAGE_NAME = "ifrs18-checklist";
const CHANGED = "ifrs18-checklist-changed";

// Used only if the browser blocks storage: ticks then last until the page closes.
let fallback = "[]";

function readSaved(): string {
  try {
    return localStorage.getItem(STORAGE_NAME) ?? "[]";
  } catch {
    return fallback;
  }
}

function save(doneIds: string[]) {
  fallback = JSON.stringify(doneIds);
  try {
    localStorage.setItem(STORAGE_NAME, fallback);
  } catch {
    // Storage is blocked, so "fallback" is used instead.
  }
  window.dispatchEvent(new Event(CHANGED));
}

// Tells the page to refresh when a tick changes, here or in another tab.
function watchForChanges(refresh: () => void) {
  window.addEventListener(CHANGED, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(CHANGED, refresh);
    window.removeEventListener("storage", refresh);
  };
}

// Turns the saved text back into a list, ignoring anything unexpected.
function toDoneIds(saved: string): string[] {
  try {
    const list: unknown = JSON.parse(saved);
    if (!Array.isArray(list)) return [];
    return tasks.map((task) => task.id).filter((id) => list.includes(id));
  } catch {
    return [];
  }
}

export default function Checklist() {
  // The last part ("[]") is what the server shows before the browser takes over.
  const saved = useSyncExternalStore(watchForChanges, readSaved, () => "[]");
  const doneIds = toDoneIds(saved);

  function toggle(id: string) {
    save(
      doneIds.includes(id)
        ? doneIds.filter((doneId) => doneId !== id)
        : [...doneIds, id],
    );
  }

  return (
    <>
      <p className="count" role="status">
        {doneIds.length} of {tasks.length} tasks done
      </p>
      <ul className="tasks">
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={doneIds.includes(task.id)}
                onChange={() => toggle(task.id)}
              />
              <span>
                <strong>{task.title}</strong>
                <span className="task-detail">{task.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
