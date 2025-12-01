import React from 'react';
import classNames from 'classnames';
import ReactTooltip from 'react-tooltip';

import { HideIcon, ShowIcon } from './icons';
import { usePasswordInput } from '../../hooks/usePasswordInput';

import * as S from './style';

const InputPassword = props => {
  const { isPasswordVisible, togglePasswordVisibility, handleChange, inputValue, inputRef } = usePasswordInput({
    defaultValue: props.defaultValue,
    onChange: props.onChange,
  });

  const tooltipId = props.tooltipId || 'password-input';

  return (
    <S.InputWrapper>
      <input {...props} type={'text'} onChange={handleChange} value={inputValue} ref={inputRef} />

      <ReactTooltip id={`${tooltipId}-tooltip-show`} effect="solid" place={'top'}>
        Hide password
      </ReactTooltip>

      <ReactTooltip id={`${tooltipId}-tooltip-hide`} effect="solid" place={'top'}>
        Show password
      </ReactTooltip>

      <S.Icon onClick={togglePasswordVisibility}>
        <HideIcon
          className={classNames({ show: isPasswordVisible })}
          data-tip
          data-for={`${tooltipId}-tooltip-show`}
        />
        <ShowIcon
          className={classNames({ show: !isPasswordVisible })}
          data-tip
          data-for={`${tooltipId}-tooltip-hide`}
        />
      </S.Icon>
    </S.InputWrapper>
  );
};

export default InputPassword;

