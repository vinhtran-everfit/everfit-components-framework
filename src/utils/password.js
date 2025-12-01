const getDiff = (prev, next, caret) => {
  if (next.length < prev.length) {
    const diff = prev.length - next.length;
    const start = caret;
    return { type: 'delete', start, count: diff };
  }
  if (next.length > prev.length) {
    const diff = next.length - prev.length;
    const start = caret - diff;
    const inserted = next.substr(start, diff);
    return { type: 'insert', start, inserted };
  }
  return null;
};

export const processMaskedInput = (passwordValue, inputVal, selectionStart, caretPosRef) => {
  const prevMasked = '*'.repeat(passwordValue.length);
  const diff = getDiff(prevMasked, inputVal, selectionStart);
  let newPassword = passwordValue;

  if (diff) {
    if (diff.type === 'delete') {
      newPassword = passwordValue.slice(0, diff.start) + passwordValue.slice(diff.start + diff.count);
      caretPosRef.current = diff.start;
    } else if (diff.type === 'insert') {
      const validInsert = diff.inserted.replace(/\*/g, '');
      if (!validInsert) return { newPassword: passwordValue, changed: false };
      newPassword = passwordValue.slice(0, diff.start) + validInsert + passwordValue.slice(diff.start);
      caretPosRef.current = diff.start + validInsert.length;
    }
    return { newPassword, changed: true };
  }
  return { newPassword: passwordValue, changed: false };
};

export const processVisibleInput = (inputVal, selectionStart, caretPosRef) => {
  caretPosRef.current = selectionStart;
  return inputVal;
};

