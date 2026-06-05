import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Input from './Input';

describe('Input', () => {
  it('renders label and value', () => {
    render(
      <Input
        label="Email"
        type="email"
        name="email"
        value="test@example.com"
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
  });

  it('calls onChange when typing', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Input label="Title" type="text" name="title" value="" onChange={onChange} />,
    );

    await user.type(screen.getByRole('textbox'), 'Hello');
    expect(onChange).toHaveBeenCalled();
  });

  it('applies error class when isError is set', () => {
    render(
      <Input
        label="Title"
        type="text"
        name="title"
        value=""
        isError="Required"
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('textbox')).toHaveClass('error');
  });
});
