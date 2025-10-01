import React, { useEffect } from 'react';
import { Progress } from 'antd';

interface TimerProps {
  initialTime: number;
  onTimeUp: () => void;
  isActive: boolean;
}

const Timer: React.FC<TimerProps> = ({ initialTime, onTimeUp, isActive }) => {
  const [timeLeft, setTimeLeft] = React.useState(initialTime);

  useEffect(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, onTimeUp]);

  const percent = (timeLeft / initialTime) * 100;

  return (
    <div style={{ margin: '10px 0' }}>
      <Progress
        percent={percent}
        showInfo={true}
        format={() => `${timeLeft}s`}
        status={timeLeft < 10 ? 'exception' : 'normal'}
      />
    </div>
  );
};

export default Timer;