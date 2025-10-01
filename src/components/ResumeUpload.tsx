import React from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { extractTextFromFile, extractCandidateInfo } from '../utils/resumeParser';
import { Candidate } from '../types';

interface ResumeUploadProps {
  onResumeProcessed: (candidate: Candidate) => void;
  disabled?: boolean;
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ onResumeProcessed, disabled }) => {
  const handleUpload = async (file: File) => {
    try {
      const text = await extractTextFromFile(file);
      const { name, email, phone } = extractCandidateInfo(text);
      
      const candidate: Candidate = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        resumeText: text,
        answers: [],
        status: 'not_started'
      };
      
      onResumeProcessed(candidate);
      message.success('Resume processed successfully');
    } catch (error) {
      message.error('Failed to process resume');
      console.error(error);
    }
    return false; // Prevent default upload behavior
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <Upload
        beforeUpload={handleUpload}
        accept=".pdf,.doc,.docx"
        maxCount={1}
        disabled={disabled}
        showUploadList={false}
      >
        <Button icon={<UploadOutlined />} size="large" disabled={disabled}>
          Upload Resume (PDF/DOCX)
        </Button>
      </Upload>
      <p style={{ marginTop: '10px', color: '#666' }}>
        Supported formats: PDF, DOCX
      </p>
    </div>
  );
};

export default ResumeUpload;