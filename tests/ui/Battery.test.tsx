import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { PhoneFrame, Battery } from '../../src/ui/PhoneFrame';

const fill = () => document.querySelector('.battery i') as HTMLElement;

describe('Battery', () => {
  it('the phone frame shows a healthy battery, not a low one', () => {
    render(<PhoneFrame><p>hi</p></PhoneFrame>);
    expect(parseInt(fill().style.width)).toBeGreaterThan(50);
    expect(document.querySelector('.battery')?.classList.contains('low')).toBe(false);
  });

  it('turns red only at 20% or below', () => {
    const { unmount } = render(<Battery level={20} />);
    expect(document.querySelector('.battery')?.classList.contains('low')).toBe(true);
    unmount();
    render(<Battery level={21} />);
    expect(document.querySelector('.battery')?.classList.contains('low')).toBe(false);
  });
});
