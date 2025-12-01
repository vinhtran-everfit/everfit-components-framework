import { useRef, useState, useEffect } from 'react';
import { processMaskedInput, processVisibleInput } from '../utils/password';

export const usePasswordInput = ({ defaultValue = '', onChange }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [passwordValue, setPasswordValue] = useState(defaultValue);
  const inputRef = useRef(null);
  const caretPosRef = useRef(null);

  useEffect(() => {
    if (inputRef.current && caretPosRef.current != null) {
      inputRef.current.setSelectionRange(caretPosRef.current, caretPosRef.current);
      caretPosRef.current = null;
    }
  }, [passwordValue, isPasswordVisible]);

  const togglePasswordVisibility = () => setIsPasswordVisible(prev => !prev);

  const handleChange = e => {
    const inputVal = e.target.value.replace(/\s/g, '');
    const selectionStart = e.target.selectionStart;
    let newPassword = passwordValue;
    let changed = false;

    if (isPasswordVisible) {
      newPassword = processVisibleInput(inputVal, selectionStart, caretPosRef);
      changed = true;
    } else {
      const result = processMaskedInput(passwordValue, inputVal, selectionStart, caretPosRef);
      newPassword = result.newPassword;
      changed = result.changed;
    }

    if (!changed) return;
    setPasswordValue(newPassword);
    if (onChange) onChange(newPassword);
  };

  const inputValue = isPasswordVisible ? passwordValue : '*'.repeat(passwordValue.length);

  const handleFocusOrClick = e => {
    caretPosRef.current = e.target.selectionStart ?? 0;
  };

  return {
    isPasswordVisible,
    togglePasswordVisibility,
    handleChange,
    inputValue,
    inputRef,
    handleFocusOrClick,
  };
};

