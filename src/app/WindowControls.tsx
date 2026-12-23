import { getCurrentWindow } from "@tauri-apps/api/window";
import { isPreview } from "@/engine/bridge";

/** Minimise, maximise and close, standing in for the title bar the window no longer has. */
export function WindowControls() {
  const act = (run: (window: ReturnType<typeof getCurrentWindow>) => Promise<void>) => () => {
    // The browser preview has no window to move.
    if (!isPreview) void run(getCurrentWindow());
  };

  return (
    <div className="winctl">
      <button type="button" aria-label="Minimise" title="Minimise" onClick={act((w) => w.minimize())}>
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" /></svg>
      </button>
      <button type="button" aria-label="Maximise or restore" title="Maximise" onClick={act((w) => w.toggleMaximize())}>
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5h7v7h-7z" /></svg>
      </button>
      {/* Close hides to the tray, as the native button did. */}
      <button type="button" className="winctl__close" aria-label="Close" title="Close" onClick={act((w) => w.close())}>
        <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" /></svg>
      </button>
    </div>
  );
}
