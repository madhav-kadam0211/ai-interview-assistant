import React from 'react';
import { Card, Input, Button } from 'antd';
import { ChatMessage } from '../types';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  currentQuestion: string;
  timer: number;
  onTimeUp: () => void;
  isActive: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  currentQuestion,
  timer,
  onTimeUp,
  isActive
}) => {
  const [inputMessage, setInputMessage] = React.useState('');

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage);
      setInputMessage('');
    }
  };

  return (
    <Card title="Interview Chat" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '10px', padding: '10px', border: '1px solid #d9d9d9', borderRadius: '6px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ textAlign: msg.sender === 'ai' ? 'left' : 'right', margin: '10px 0' }}>
            <div style={{
              display: 'inline-block',
              padding: '8px 12px',
              borderRadius: '12px',
              backgroundColor: msg.sender === 'ai' ? '#f0f0f0' : '#1890ff',
              color: msg.sender === 'ai' ? '#000' : '#fff',
              maxWidth: '70%'
            }}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      
      {isActive && (
        <>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Current Question:</div>
            <div>{currentQuestion}</div>
          </div>
          
          <Input.TextArea
            rows={3}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your answer here..."
            onPressEnter={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{ marginBottom: '10px' }}
          />
          
          <Button type="primary" onClick={handleSend} style={{ marginRight: '10px' }}>
            Send Answer
          </Button>
        </>
      )}
    </Card>
  );
};

export default ChatInterface;