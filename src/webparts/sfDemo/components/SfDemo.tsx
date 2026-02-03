import * as React from 'react';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { AppRoutes } from '@/routes/routes';
import { ISfDemoProps } from './ISfDemoProps';
import '../styles/dist/tailwind.css';

const SfDemo: React.FC<ISfDemoProps> = (props) => {
  return (
    <div className="sf-intranet-root">
      <Provider store={store}>
        <AppRoutes {...props} />
      </Provider>
    </div>
  );
};

export default SfDemo;
