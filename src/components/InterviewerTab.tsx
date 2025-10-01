import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { Card, Table, Modal, Button } from 'antd';
import { Candidate } from '../types';

const InterviewerTab: React.FC = () => {
  const { candidates } = useSelector((state: RootState) => state.candidate);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const candidateList = Object.values(candidates).filter(c => c.status === 'completed');
  
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Candidate, b: Candidate) => a.name.localeCompare(b.name),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Score',
      dataIndex: 'finalScore',
      key: 'finalScore',
      sorter: (a: Candidate, b: Candidate) => (a.finalScore || 0) - (b.finalScore || 0),
      render: (score: number) => score ? `${score}/10` : 'N/A',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Candidate) => (
        <Button type="link" onClick={() => showCandidateDetails(record)}>
          View Details
        </Button>
      ),
    },
  ];

  const showCandidateDetails = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedCandidate(null);
  };

  const questions = [
    "What is React and why is it used?",
    "Explain the difference between var, let, and const in JavaScript.",
    "How does the virtual DOM work in React?",
    "Explain closures in JavaScript with an example.",
    "How would you optimize a React application for performance?",
    "Describe how you would implement authentication in a Node.js app."
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Card title="Candidate Dashboard">
        <Table
          dataSource={candidateList}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={`Candidate Details: ${selectedCandidate?.name}`}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Button key="close" onClick={handleCancel}>
            Close
          </Button>,
        ]}
        width={800}
      >
        {selectedCandidate && (
          <div>
            <div style={{ marginBottom: '20px' }}>
              <p><strong>Email:</strong> {selectedCandidate.email}</p>
              <p><strong>Phone:</strong> {selectedCandidate.phone}</p>
              <p><strong>Final Score:</strong> {selectedCandidate.finalScore}/10</p>
              <p><strong>Summary:</strong> {selectedCandidate.summary}</p>
            </div>

            <h3>Question & Answer Session</h3>
            {selectedCandidate.answers.map((answer, index) => (
              <Card key={index} size="small" style={{ marginBottom: '10px' }}>
                <p><strong>Q{index + 1}:</strong> {questions[index]}</p>
                <p><strong>Answer:</strong> {answer.answer || "[No answer provided]"}</p>
                <p><strong>Score:</strong> {answer.score}/10</p>
                <p><strong>Time Spent:</strong> {answer.timeSpent}s</p>
              </Card>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InterviewerTab;