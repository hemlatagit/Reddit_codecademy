import { render, screen } from '@testing-library/react';
import App from './App';

import {Provider} from'react-redux';
import {store} from './Apps/store';

test('renders header and layout', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(screen.getAllByText(/Reddit/i).length).toBeGreaterThan(0);
  
  expect(screen.getByText(/Subreddits/i)).toBeInTheDocument();
});





