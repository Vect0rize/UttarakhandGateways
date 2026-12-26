import React, { useEffect, useRef, useState } from 'react';

interface RoomCountInputProps {
  id?: string;
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
  className?: string;
}

/**
 * Free-form unlimited numeric input for Bedrooms / Bathrooms / Balconies.
 * Lets users backspace/clear the value completely with zero stuck "0".
 */
export const RoomCountInput: React.FC<RoomCountInputProps> = ({
  id,
  value,
  onChange,
  disabled = false,
  required = false,
  placeholder = '0',
  className = '',
}) => {
  const [text, setText] = useState<string>(value > 0 ? String(value) : '');
  const focusedRef = useRef(false);

  useEffect(() => {
    if (!focusedRef.current) {
      setText(value > 0 ? String(value) : '');
    }
  }, [value]);

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      required={required}
      disabled={disabled}
      placeholder={placeholder}
      value={text}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={() => {
        focusedRef.current = false;
        const digitsOnly = text.replace(/\D/g, '');
        if (digitsOnly === '') {
          setText('');
          onChange(0);
          return;
        }
        const parsed = Math.max(0, parseInt(digitsOnly, 10));
        setText(String(parsed));
        onChange(parsed);
      }}
      onChange={(e) => {
        const digitsOnly = e.target.value.replace(/\D/g, '');
        const normalized = digitsOnly.replace(/^0+(?=\d)/, '');
        setText(normalized);
        onChange(normalized === '' ? 0 : Math.max(0, parseInt(normalized, 10)));
      }}
      className={className}
    />
  );
};
