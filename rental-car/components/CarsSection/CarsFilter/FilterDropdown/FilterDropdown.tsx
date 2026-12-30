"use client";

import { useEffect, useRef, useState } from "react";
import css from "./FilterDropdown.module.css";

interface FilterDropdownProps {
  id: string;
  name: string;
  value: string;
  placeholder: string;
  options: string[];
  formatValue?: (value: string) => string;
  onChange: (value: string) => void;
}

export default function FilterDropdown({
  id,
  name,
  value,
  placeholder,
  options,
  formatValue,
  onChange,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  return (
    <div
      className={css.dropdown}
      ref={dropdownRef}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
    >
      <input type="hidden" name={name} value={value} id={id} />
      <button
        className={css.dropdownButton}
        type="button"
        aria-labelledby={`${id}-label`}
        aria-expanded={isOpen}
        aria-controls={`${id}-options`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{value ? (formatValue?.(value) ?? value) : placeholder}</span>
        <svg
          className={isOpen ? css.selectArrowOpen : css.selectArrow}
          width={16}
          height={16}
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <use href="/icons.svg#arrow-down" />
        </svg>
      </button>
      {isOpen && (
        <div className={css.dropdownOptions}>
          <ul className={css.optionsList} id={`${id}-options`} role="listbox">
            {options.map((option) => (
              <li key={option}>
                <button
                  className={
                    value === option
                      ? css.dropdownOptionSelected
                      : css.dropdownOption
                  }
                  type="button"
                  role="option"
                  aria-selected={value === option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
