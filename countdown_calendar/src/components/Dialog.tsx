import { Settings } from "lucide-react";
import React from "react";

interface DialogProps {
  settingsDialog: React.RefObject<HTMLDialogElement | null>;
  saveSettings: (event: React.SubmitEvent<HTMLFormElement>) => void;
  setSettingsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  durations: {
    work: number;
    shortBreak: number;
    longBreak: number;
  };
  setDurations: React.Dispatch<
    React.SetStateAction<{
      work: number;
      shortBreak: number;
      longBreak: number;
    }>
  >;
}

export function Dialog({
  settingsDialog,
  saveSettings,
  setSettingsOpen,
  durations,
  setDurations,
}: DialogProps) {
  return (
    <dialog
      ref={settingsDialog}
      className="timer-settings-dialog"
      aria-labelledby="timer-settings-title"
      onClose={() => setSettingsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          settingsDialog.current?.close();
        }
      }}
    >
      <form className="timer-settings-form" onSubmit={saveSettings}>
        <div className="settings-heading">
          <div className="settings-icon">
            <Settings size={19} aria-hidden="true" />
          </div>
          <div>
            <p className="settings-eyebrow">PERSONALIZE YOUR FLOW</p>
            <h2 id="timer-settings-title">Timer settings</h2>
          </div>
        </div>
        <p className="settings-description">
          Set the length of each session. Changes take effect right away.
        </p>
        <div className="duration-fields">
          <label className="duration-field">
            <span>Work</span>
            <span className="duration-input">
              <input
                type="number"
                min="1"
                max="180"
                required
                value={durations.work}
                onChange={(event) =>
                  setDurations((current) => ({
                    ...current,
                    work: event.target.valueAsNumber,
                  }))
                }
              />
              <span>min</span>
            </span>
          </label>
          <label className="duration-field">
            <span>Short break</span>
            <span className="duration-input">
              <input
                type="number"
                min="1"
                max="60"
                required
                value={durations.shortBreak}
                onChange={(event) =>
                  setDurations((current) => ({
                    ...current,
                    shortBreak: event.target.valueAsNumber,
                  }))
                }
              />
              <span>min</span>
            </span>
          </label>
          <label className="duration-field">
            <span>Long break</span>
            <span className="duration-input">
              <input
                type="number"
                min="1"
                max="120"
                required
                value={durations.longBreak}
                onChange={(event) =>
                  setDurations((current) => ({
                    ...current,
                    longBreak: event.target.valueAsNumber,
                  }))
                }
              />
              <span>min</span>
            </span>
          </label>
        </div>
        <div className="settings-actions">
          <button
            type="button"
            className="settings-cancel"
            onClick={() => settingsDialog.current?.close()}
          >
            Cancel
          </button>
          <button type="submit" className="settings-save">
            Save changes
          </button>
        </div>
      </form>
    </dialog>
  );
}
