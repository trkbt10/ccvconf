import { useState, useRef, useCallback, useEffect, useMemo, type KeyboardEvent, type ReactNode } from "react";
import styles from "./RichSelect.module.css";

/**
 * A single option with label and optional description
 */
export type RichSelectOption<T extends string = string> = {
  readonly value: T;
  readonly label: string;
  readonly description?: string;
  readonly disabled?: boolean;
};

type RichSelectProps<T extends string = string> = {
  /** Unique ID for accessibility */
  id: string;
  /** Currently selected value */
  value: T;
  /** Options to display */
  options: readonly RichSelectOption<T>[];
  /** Called when selection changes */
  onChange: (value: T) => void;
  /** Placeholder when no value selected */
  placeholder?: string;
  /** Disable the control */
  disabled?: boolean;
  /** Width style */
  width?: "auto" | "full" | number;
  /** Optional className for container */
  className?: string;
  /** ARIA label for screen readers */
  "aria-label"?: string;
};

function ChevronIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function useClickOutside(
  refs: readonly React.RefObject<HTMLElement | null>[],
  onClickOutside: () => void,
  isActive: boolean
): void {
  useEffect(() => {
    if (!isActive) {
      return;
    }

    const handleClick = (e: MouseEvent): void => {
      const target = e.target as Node;
      const isOutside = refs.every((ref) => ref.current === null || !ref.current.contains(target));
      if (isOutside) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [refs, onClickOutside, isActive]);
}

export function RichSelect<T extends string = string>({
  id,
  value,
  options,
  onChange,
  placeholder = "Select...",
  disabled = false,
  width = "auto",
  className,
  "aria-label": ariaLabel,
}: RichSelectProps<T>): ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLUListElement>(null);

  // Find selected option for display
  const selectedOption = useMemo(() => options.find((opt) => opt.value === value), [options, value]);

  // Get only enabled options for keyboard navigation
  const enabledIndices = useMemo(
    () => options.map((opt, i) => (opt.disabled ? -1 : i)).filter((i) => i !== -1),
    [options]
  );

  // Open dropdown with position calculation
  const openDropdown = useCallback((): void => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
      });
    }
    setIsOpen(true);
  }, []);

  // Close dropdown and reset highlight
  const closeDropdown = useCallback((): void => {
    setIsOpen(false);
    setHighlightedIndex(-1);
  }, []);

  // Click outside detection
  useClickOutside([triggerRef, dropdownRef], closeDropdown, isOpen);

  const handleSelect = useCallback(
    (optionValue: T): void => {
      onChange(optionValue);
      closeDropdown();
      triggerRef.current?.focus();
    },
    [onChange, closeDropdown]
  );

  const navigateHighlight = useCallback(
    (direction: "next" | "prev"): void => {
      if (enabledIndices.length === 0) {
        return;
      }

      const currentEnabledPos = enabledIndices.indexOf(highlightedIndex);

      const computeNewPos = (): number => {
        if (currentEnabledPos === -1) {
          return direction === "next" ? 0 : enabledIndices.length - 1;
        }
        switch (direction) {
          case "next":
            return (currentEnabledPos + 1) % enabledIndices.length;
          case "prev":
            return currentEnabledPos === 0 ? enabledIndices.length - 1 : currentEnabledPos - 1;
        }
      };

      const newIndex = enabledIndices[computeNewPos()];
      if (newIndex !== undefined) {
        setHighlightedIndex(newIndex);
      }
    },
    [enabledIndices, highlightedIndex]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>): void => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else {
            navigateHighlight("next");
          }
          break;

        case "ArrowUp":
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else {
            navigateHighlight("prev");
          }
          break;

        case "Enter":
        case " ": {
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
            break;
          }
          if (highlightedIndex >= 0) {
            const selected = options[highlightedIndex];
            if (selected && !selected.disabled) {
              handleSelect(selected.value);
            }
          } else {
            closeDropdown();
          }
          break;
        }

        case "Escape":
          if (isOpen) {
            e.preventDefault();
            closeDropdown();
          }
          break;

        case "Home":
          if (isOpen && enabledIndices.length > 0) {
            e.preventDefault();
            const firstIndex = enabledIndices[0];
            if (firstIndex !== undefined) {
              setHighlightedIndex(firstIndex);
            }
          }
          break;

        case "End":
          if (isOpen && enabledIndices.length > 0) {
            e.preventDefault();
            const lastIndex = enabledIndices[enabledIndices.length - 1];
            if (lastIndex !== undefined) {
              setHighlightedIndex(lastIndex);
            }
          }
          break;

        case "Tab":
          closeDropdown();
          break;
      }
    },
    [isOpen, highlightedIndex, options, enabledIndices, navigateHighlight, handleSelect, openDropdown, closeDropdown]
  );

  const containerClassName = [styles.container, width === "full" ? styles.fullWidth : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  const triggerClassName = [styles.trigger, isOpen ? styles.open : ""].filter(Boolean).join(" ");

  return (
    <div className={containerClassName} style={typeof width === "number" ? { width } : undefined}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={highlightedIndex >= 0 ? `${id}-option-${highlightedIndex}` : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        className={triggerClassName}
        onClick={() => {
          if (isOpen) {
            closeDropdown();
          } else {
            openDropdown();
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={`${styles.triggerLabel} ${!selectedOption ? styles.triggerPlaceholder : ""}`}>
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronIcon className={`${styles.triggerChevron} ${isOpen ? styles.chevronOpen : ""}`} />
      </button>

      {isOpen && (
        <ul
          ref={dropdownRef}
          id={`${id}-listbox`}
          role="listbox"
          className={`${styles.dropdown} ${styles.visible}`}
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
            minWidth: dropdownPosition.width,
          }}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;
            const isDisabled = option.disabled === true;

            const optionClassName = [
              styles.option,
              isSelected ? styles.selected : "",
              isHighlighted ? styles.highlighted : "",
              isDisabled ? styles.optionDisabled : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={isDisabled}
                className={optionClassName}
                onClick={() => {
                  if (!isDisabled) {
                    handleSelect(option.value);
                  }
                }}
                onMouseEnter={() => {
                  if (!isDisabled) {
                    setHighlightedIndex(index);
                  }
                }}
              >
                <span className={styles.optionLabel}>{option.label}</span>
                {option.description && <span className={styles.optionDescription}>{option.description}</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
