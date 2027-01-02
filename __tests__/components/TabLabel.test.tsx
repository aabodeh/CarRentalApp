import { render, screen } from '@testing-library/react-native';
import * as Native from 'react-native';

import TabLabel from '../../src/components/TabLabel';
import { lightColors } from '../../src/theme';

describe('TabLabel', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(['Bookings', 'Profile'])('keeps %s on one line at 200%% text size', (label) => {
    jest.spyOn(Native, 'useWindowDimensions').mockReturnValue({
      width: 411,
      height: 914,
      scale: 2.625,
      fontScale: 2,
    });
    render(<TabLabel label={label} focused color={lightColors.accent} />);
    const text = screen.getByText(label);
    expect(text.props.numberOfLines).toBe(1);
    expect(text.props.adjustsFontSizeToFit).toBe(true);
    expect(text.props.allowFontScaling).not.toBe(false);
    expect(text).toHaveStyle({ textTransform: 'none', letterSpacing: 0 });
  });
});
