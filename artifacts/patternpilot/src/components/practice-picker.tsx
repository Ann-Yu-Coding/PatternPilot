import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import type { PracticeSet } from "@workspace/api-client-react";
import { PASSAGE_GROUPS, passageGroup } from "../lib/product-config";

// Matches the phone breakpoint in practice.css: full screen below it, a panel
// under the button above it.
const PHONE = "(max-width: 640px)";

export function PracticePicker({
  sets,
  selectedId,
  freeLeft,
  disabled,
  onSelect,
}: {
  sets: PracticeSet[];
  selectedId: string;
  freeLeft: number;
  disabled: boolean;
  onSelect: (id: string) => void;
}) {
  const menuId = useId();
  const current = passageGroup(selectedId);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(current);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const groups = PASSAGE_GROUPS.map((group) => ({
    name: group.name,
    sets: group.ids.flatMap((id) => sets.filter((set) => set.id === id)),
  })).filter((group) => group.sets.length);

  useEffect(() => {
    const dialog = menu.current;
    if (!open || !dialog) return;
    const phone = window.matchMedia(PHONE);
    // A modal dialog traps focus and covers the page; the panel does neither.
    if (phone.matches) dialog.showModal();
    else dialog.show();
    dialog
      .querySelector<HTMLElement>('.practice-picker-topic[aria-expanded="true"]')
      ?.focus();
    const close = () => setOpen(false);
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!dialog.contains(target) && !trigger.current?.contains(target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
      trigger.current?.focus();
    };
    phone.addEventListener("change", close);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      phone.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      dialog.close();
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="practice-picker-trigger"
        disabled={disabled}
        aria-label={`Choose a passage. Current topic: ${current ?? "none"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setOpenGroup(current ?? groups[0]?.name);
          setOpen(!open);
        }}
      >
        {current ?? "Passages"}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <dialog
        ref={menu}
        id={menuId}
        className="practice-picker-menu"
        aria-label="Choose a passage"
        onClose={() => setOpen(false)}
      >
        {open && (
          <>
            <div className="practice-picker-head">
              <h2>Choose a passage</h2>
              <button
                type="button"
                className="learner-icon-button"
                aria-label="Close"
                onClick={() => {
                  setOpen(false);
                  trigger.current?.focus();
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <p className="practice-picker-free">
              {freeLeft === Infinity
                ? "Every passage is open"
                : freeLeft > 0
                ? `${freeLeft} free ${freeLeft === 1 ? "passage" : "passages"} left`
                : "No free passages left. Choose one to see full access."}
            </p>
            <div className="practice-picker-topics">
              {groups.map((group, index) => {
                const expanded = group.name === openGroup;
                return (
                  <div className="practice-picker-group" key={group.name}>
                    <button
                      type="button"
                      className="practice-picker-topic"
                      aria-expanded={expanded}
                      aria-controls={`${menuId}-${index}`}
                      onClick={() => {
                        // The panel always shows one topic; on a phone it folds.
                        const fold = expanded && window.matchMedia(PHONE).matches;
                        setOpenGroup(fold ? undefined : group.name);
                      }}
                    >
                      <span>{group.name}</span>
                      <small>
                        {group.sets.length}
                        <span> passages</span>
                      </small>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                    <div
                      id={`${menuId}-${index}`}
                      className="practice-picker-passages"
                      hidden={!expanded}
                    >
                      {group.sets.map((set) => (
                        <button
                          type="button"
                          key={set.id}
                          aria-current={set.id === selectedId || undefined}
                          onClick={() => {
                            setOpen(false);
                            trigger.current?.focus();
                            if (set.id !== selectedId) onSelect(set.id);
                          }}
                        >
                          <span>{set.title}</span>
                          {set.id === selectedId && <small>Current</small>}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
