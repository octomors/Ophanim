import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import styles from "./TitleBar.module.css";

const appWindow = getCurrentWindow();

export function TitleBar() {
  const [maximized, setMaximized] = useState(false);
  const [focused, setFocused] = useState(true);

  useEffect(() => {
    let disposed = false;
    const unlisten: Array<() => void> = [];
    const keep = (p: Promise<() => void>) =>
      p.then((u) => (disposed ? u() : unlisten.push(u)));
    const sync = () =>
      appWindow.isMaximized().then((m) => !disposed && setMaximized(m));

    sync();
    keep(appWindow.onResized(sync));
    keep(appWindow.onFocusChanged(({ payload }) => {
      if (!disposed) setFocused(payload);
    }));

    return () => {
      disposed = true;
      unlisten.forEach((u) => u());
    };
  }, []);

  return (
    <div
      className={`${styles.bar} ${focused ? "" : styles.inactive}`}
      data-tauri-drag-region
    >
      <span className={styles.title}>Ophanim</span>

      <div className={styles.controls}>
        <button
          className={styles.btn}
          title="Minimize"
          aria-label="Minimize"
          onClick={() => appWindow.minimize()}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
            <path d="M0 5.5h10" />
          </svg>
        </button>

        <button
          className={styles.btn}
          title={maximized ? "Restore" : "Maximize"}
          aria-label={maximized ? "Restore" : "Maximize"}
          onClick={() => appWindow.toggleMaximize()}
        >
          {maximized ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
              <path d="M2.5 2.5V.5h7v7h-2" />
              <rect x=".5" y="2.5" width="7" height="7" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
              <rect x=".5" y=".5" width="9" height="9" />
            </svg>
          )}
        </button>

        <button
          className={`${styles.btn} ${styles.close}`}
          title="Close"
          aria-label="Close"
          onClick={() => appWindow.close()}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor">
            <path d="M0 0l10 10M10 0L0 10" />
          </svg>
        </button>
      </div>
    </div>
  );
}
