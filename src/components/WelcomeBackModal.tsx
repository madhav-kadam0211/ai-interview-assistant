import React from 'react';
import { Modal, Button } from 'antd';

interface WelcomeBackModalProps {
  visible: boolean;
  candidateName: string;
  onResume: () => void;
  onRestart: () => void;
}

const WelcomeBackModal: React.FC<WelcomeBackModalProps> = ({
  visible,
  candidateName,
  onResume,
  onRestart
}) => {
  return (
    <Modal
      title="Welcome Back!"
      open={visible}
      footer={[
        <Button key="restart" onClick={onRestart}>
          Start New Interview
        </Button>,
        <Button key="resume" type="primary" onClick={onResume}>
          Resume Interview
        </Button>,
      ]}
    >
      <p>Hi {candidateName}, we found your incomplete interview.</p>
      <p>Would you like to resume where you left off or start a new interview?</p>
    </Modal>
  );
};

export default WelcomeBackModal;