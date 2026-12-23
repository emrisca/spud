import { Modal } from "@/components/interior/modal";
import { PressDepth } from "@/components/interior/press-depth";
import { DEFAULT_LOOK, SKINS, useTheme } from "@/theme/ThemeProvider";

const SLIDERS = [
  { key: "glass", label: "Panel solidity", min: 20, max: 100, unit: "%" },
  { key: "art", label: "Artwork strength", min: 0, max: 100, unit: "%" },
  { key: "blur", label: "Artwork blur", min: 0, max: 30, unit: "px" },
  { key: "corners", label: "Corner rounding", min: 0, max: 22, unit: "px" },
] as const;

/** "" keeps the skin's own accent. */
const ACCENTS = ["", "#8fe32c", "#3fa0ff", "#c49bff", "#ff7ab6", "#ff8a3d", "#fbca04"];

type AppearanceDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function AppearanceDialog({ open, onClose }: AppearanceDialogProps) {
  const { skin, setSkin, look, setLook } = useTheme();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Appearance"
      description="Pick the look of the console. It changes at once."
      maxWidth={760}
      maxHeight="min(90vh, 720px)"
      footer={
        <PressDepth depth={3} tilt={5} onClick={onClose}>
          Done
        </PressDepth>
      }
    >
      <div className="skins">
        {SKINS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className="skins__card"
            aria-pressed={skin === entry.id}
            onClick={() => setSkin(entry.id)}
          >
            <span className={`skins__preview skins__preview--${entry.id}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="skins__name">{entry.name}</span>
            <span className="skins__note">{entry.note}</span>
          </button>
        ))}
      </div>
      <div className="tune">
        {SLIDERS.map(({ key, label, min, max, unit }) => (
          <label key={key} className="tune__row">
            <span>{label}</span>
            <input
              type="range"
              className="param__range"
              min={min}
              max={max}
              value={look[key]}
              onChange={(event) => setLook({ ...look, [key]: Number(event.target.value) })}
            />
            <output>
              {look[key]}
              {unit}
            </output>
          </label>
        ))}
        <div className="tune__row">
          <span>Accent colour</span>
          <span className="tune__swatches">
            {ACCENTS.map((accent) => (
              <button
                key={accent || "own"}
                type="button"
                className="tune__swatch"
                style={accent ? { background: accent } : undefined}
                aria-label={accent ? `Accent ${accent}` : "Theme's own accent"}
                aria-pressed={look.accent === accent}
                onClick={() => setLook({ ...look, accent })}
              />
            ))}
          </span>
        </div>
        <label className="tune__row">
          <span>Moving artwork</span>
          <input
            type="checkbox"
            checked={look.motion}
            onChange={(event) => setLook({ ...look, motion: event.target.checked })}
          />
        </label>
        <button type="button" className="chip tune__reset" onClick={() => setLook(DEFAULT_LOOK)}>
          Reset to defaults
        </button>
      </div>
    </Modal>
  );
}
