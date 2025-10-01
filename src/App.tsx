import React from 'react';
import { Tabs } from 'antd';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import IntervieweeTab from './components/IntervieweeTab';
import InterviewerTab from './components/InterviewerTab';
import 'antd/dist/reset.css';

const App: React.FC = () => {
  const tabItems = [
    {
      key: 'interviewee',
      label: 'Interviewee',
      children: <IntervieweeTab />,
    },
    {
      key: 'interviewer',
      label: 'Interviewer',
      children: <InterviewerTab />,
    },
  ];

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className="App">
          <Tabs
            defaultActiveKey="interviewee"
            items={tabItems}
            centered
            size="large"
            style={{ padding: '20px' }}
          />
        </div>
      </PersistGate>
    </Provider>
  );
};

export default App;