# @everfit/components-framework

Shared components framework for Everfit applications.

## Installation

```bash
npm install @everfit/components-framework
# or
yarn add @everfit/components-framework
```

## Local Development

To link this library for local development:

```bash
# In this directory
npm install
npm link

# In your consuming project (e.g., everfit-react)
npm link @everfit/components-framework
```

## Components

### InputPassword

A password input component with visibility toggle.

```jsx
import { InputPassword } from '@everfit/components-framework';

<InputPassword
  placeholder="Enter password"
  defaultValue=""
  onChange={(password) => console.log(password)}
  tooltipId="my-password-input"
/>
```

## Hooks

### usePasswordInput

Hook for managing password input state with masking.

```jsx
import { usePasswordInput } from '@everfit/components-framework';

const {
  isPasswordVisible,
  togglePasswordVisibility,
  handleChange,
  inputValue,
  inputRef,
  handleFocusOrClick,
} = usePasswordInput({
  defaultValue: '',
  onChange: (password) => console.log(password),
});
```

## Building

```bash
npm run build
```

