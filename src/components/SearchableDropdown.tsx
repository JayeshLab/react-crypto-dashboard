import React, { useState, useRef, useEffect, ChangeEvent } from "react";
import useClickOutside from "@/hooks/useClickOutside";
import styles from "./SearchableDropdown.module.scss";

interface Option {
  [key: string]: unknown;
}

interface Props {
  options: (string | Option)[];
  labelKey?: string;
  valueKey?: string;
  placeholder?: string;
  value?: unknown;
  searchable?: boolean;
  onChange?: (value: unknown) => void;
}

const SearchableDropdown: React.FC<Props> = ({ options, labelKey = "label", valueKey = "value", placeholder = "Select an option", value, searchable = true, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | Option | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const getOptionLabel = (option: string | Option): string => {
    return typeof option === "string" ? option : String(option[labelKey] ?? "");
  };

  const getOptionValue = (option: string | Option): unknown => {
    return typeof option === "string" ? option : option[valueKey];
  };

  const filteredOptions = options.filter((option) => getOptionLabel(option).toLowerCase().includes(searchQuery.toLowerCase()));

  const selectOption = (option: string | Option) => {
    setSelectedOption(option);
    if (onChange) {
      onChange(getOptionValue(option));
    }
    setIsOpen(false);
    setSearchQuery("");
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setSearchQuery("");
    }
  };

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (value === undefined || value === null) {
      setSelectedOption(null);
      return;
    }
    const option = options.find((opt) => getOptionValue(opt) === value);
    setSelectedOption(option || null);
  }, [value, options, getOptionValue]);

  useClickOutside(dropdownRef, () => {
    if (isOpen) {
      setIsOpen(false);
      setSearchQuery("");
    }
  });

  return (
    <div className={styles.dropdownContainer} ref={dropdownRef}>
      <div className={styles.dropdownTrigger} onClick={toggleDropdown}>
        {selectedOption ? <span>{getOptionLabel(selectedOption)}</span> : <span className={styles.placeholder}>{placeholder}</span>}
        <span className={`${styles.arrow} ${isOpen ? styles.open : ""}`}>▼</span>
      </div>

      {isOpen && (
        <div className={styles.dropdownMenu}>
          {searchable && <input type="text" placeholder="Search..." ref={searchInputRef} className={styles.searchInput} value={searchQuery} onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)} onClick={(e) => e.stopPropagation()} />}
          <div className={styles.optionsContainer}>
            {filteredOptions.map((option, index) => (
              <div key={index} className={`${styles.option} ${selectedOption && getOptionValue(selectedOption) === getOptionValue(option) ? styles.selected : ""}`} onClick={() => selectOption(option)}>
                {getOptionLabel(option)}
              </div>
            ))}
            {filteredOptions.length === 0 && <div className={styles.noResults}>No results found</div>}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchableDropdown;
