import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TextAreaWithCount from './TextAreaWithCount';

describe('TextAreaWithCount', () => {
  it('renders label, value, and character count', () => {
    render(
      <TextAreaWithCount
        label="Description"
        name="description"
        value="Hello"
        maxLength={280}
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Hello')).toBeInTheDocument();
    expect(screen.getByText('5/280')).toBeInTheDocument();
  });

  it('calls onChange when typing', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TextAreaWithCount name="description" value="" maxLength={280} onChange={onChange} />,
    );

    await user.type(screen.getByRole('textbox'), 'A');
    expect(onChange).toHaveBeenCalled();
  });

  it('applies error class when isError is set', () => {
    render(
      <TextAreaWithCount
        name="description"
        value=""
        maxLength={280}
        isError="Required"
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('textbox')).toHaveClass('error');
  });
});
