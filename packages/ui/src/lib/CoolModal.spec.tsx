import { render } from '@testing-library/react';
import { CoolModal } from './CoolModal';

describe('CoolModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoolModal />);
    expect(baseElement).toBeTruthy();
  });
});
