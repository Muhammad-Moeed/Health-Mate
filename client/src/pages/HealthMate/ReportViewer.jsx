import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Card, 
  Button, 
  Spin, 
  Alert, 
  Typography, 
  Row, 
  Col, 
  Tag, 
  List, 
  Divider,
  Space,
  Badge
} from 'antd';
import { 
  ArrowLeftOutlined, 
  FileTextOutlined, 
  MedicineBoxOutlined,
  QuestionCircleOutlined,
  AppleOutlined,
  HomeOutlined,
  WarningOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import axios from 'axios';

const { Title, Text, Paragraph } = Typography;

const ReportViewer = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFileDetails();
  }, [fileId]);

  const fetchFileDetails = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await axios.get(`http://localhost:5000/api/medical-files/${fileId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setFile(response.data.file);
    } catch (error) {
      console.error('Error fetching file:', error);
      setError('Failed to load report details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'high': return 'red';
      case 'low': return 'orange';
      case 'normal': return 'green';
      case 'critical': return 'red';
      default: return 'blue';
    }
  };

  const getHealthStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'green';
      case 'good': return 'blue';
      case 'fair': return 'orange';
      case 'poor': return 'red';
      case 'critical': return 'red';
      default: return 'gray';
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <p>Loading report analysis...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <Alert message="Error" description={error} type="error" showIcon />
        <Button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px' }}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  if (!file) {
    return (
      <div style={{ padding: '20px' }}>
        <Alert message="Report not found" type="warning" showIcon />
        <Button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px' }}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const aiInsight = file.aiInsight;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/dashboard')}
          style={{ marginBottom: '10px' }}
        >
          Back to Dashboard
        </Button>
        
        <Card>
          <Row gutter={16} align="middle">
            <Col>
              <FileTextOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
            </Col>
            <Col flex="auto">
              <Title level={3} style={{ margin: 0 }}>
                {file.originalName}
              </Title>
              <Text type="secondary">
                {file.reportType} • {new Date(file.testDate).toLocaleDateString()}
              </Text>
            </Col>
            <Col>
              <Badge 
                status={file.isAnalyzed ? 'success' : 'processing'} 
                text={file.isAnalyzed ? 'Analyzed' : 'Analyzing...'} 
              />
            </Col>
          </Row>
        </Card>
      </div>

      {!file.isAnalyzed ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spin size="large" />
            <p>AI is analyzing your report. This may take a few moments...</p>
          </div>
        </Card>
      ) : aiInsight ? (
        <Row gutter={[16, 16]}>
          {/* Summary */}
          <Col span={24}>
            <Card title="📋 Summary" extra={<MedicineBoxOutlined />}>
              <Row gutter={16}>
                <Col span={12}>
                  <Title level={5}>English</Title>
                  <Paragraph>{aiInsight.summary?.english}</Paragraph>
                </Col>
                <Col span={12}>
                  <Title level={5}>اردو (Roman Urdu)</Title>
                  <Paragraph>{aiInsight.summary?.urdu}</Paragraph>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Abnormal Values */}
          {aiInsight.abnormalValues && aiInsight.abnormalValues.length > 0 && (
            <Col span={24}>
              <Card title="⚠️ Abnormal Values" extra={<WarningOutlined />}>
                <List
                  dataSource={aiInsight.abnormalValues}
                  renderItem={(item) => (
                    <List.Item>
                      <Card size="small" style={{ width: '100%' }}>
                        <Row gutter={16}>
                          <Col span={6}>
                            <Text strong>{item.parameter}</Text>
                            <br />
                            <Text type="secondary">Value: {item.value}</Text>
                            <br />
                            <Text type="secondary">Normal: {item.normalRange}</Text>
                          </Col>
                          <Col span={6}>
                            <Tag color={getStatusColor(item.status)}>
                              {item.status.toUpperCase()}
                            </Tag>
                          </Col>
                          <Col span={12}>
                            <Text strong>Explanation:</Text>
                            <br />
                            <Text>{item.explanation?.english}</Text>
                            <br />
                            <Text type="secondary">{item.explanation?.urdu}</Text>
                          </Col>
                        </Row>
                      </Card>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          )}

          {/* Doctor Questions */}
          {aiInsight.doctorQuestions && aiInsight.doctorQuestions.length > 0 && (
            <Col span={24}>
              <Card title="❓ Questions to Ask Your Doctor" extra={<QuestionCircleOutlined />}>
                <List
                  dataSource={aiInsight.doctorQuestions}
                  renderItem={(item, index) => (
                    <List.Item>
                      <Card size="small" style={{ width: '100%' }}>
                        <Row gutter={16}>
                          <Col span={2}>
                            <Tag color={getStatusColor(item.priority)}>
                              {item.priority.toUpperCase()}
                            </Tag>
                          </Col>
                          <Col span={11}>
                            <Text strong>English:</Text>
                            <br />
                            <Text>{item.question?.english}</Text>
                          </Col>
                          <Col span={11}>
                            <Text strong>اردو:</Text>
                            <br />
                            <Text>{item.question?.urdu}</Text>
                          </Col>
                        </Row>
                      </Card>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          )}

          {/* Dietary Recommendations */}
          {aiInsight.dietaryRecommendations && (
            <Col span={24}>
              <Card title="🍎 Dietary Recommendations" extra={<AppleOutlined />}>
                <Row gutter={16}>
                  {/* Foods to Avoid */}
                  {aiInsight.dietaryRecommendations.avoid && aiInsight.dietaryRecommendations.avoid.length > 0 && (
                    <Col span={12}>
                      <Title level={5} style={{ color: '#ff4d4f' }}>❌ Avoid</Title>
                      <List
                        dataSource={aiInsight.dietaryRecommendations.avoid}
                        renderItem={(item) => (
                          <List.Item>
                            <Card size="small" style={{ width: '100%' }}>
                              <Text strong>{item.item?.english}</Text>
                              <br />
                              <Text type="secondary">{item.item?.urdu}</Text>
                              <br />
                              <Text italic>Reason: {item.reason?.english}</Text>
                            </Card>
                          </List.Item>
                        )}
                      />
                    </Col>
                  )}

                  {/* Recommended Foods */}
                  {aiInsight.dietaryRecommendations.recommended && aiInsight.dietaryRecommendations.recommended.length > 0 && (
                    <Col span={12}>
                      <Title level={5} style={{ color: '#52c41a' }}>✅ Recommended</Title>
                      <List
                        dataSource={aiInsight.dietaryRecommendations.recommended}
                        renderItem={(item) => (
                          <List.Item>
                            <Card size="small" style={{ width: '100%' }}>
                              <Text strong>{item.item?.english}</Text>
                              <br />
                              <Text type="secondary">{item.item?.urdu}</Text>
                              <br />
                              <Text italic>Reason: {item.reason?.english}</Text>
                            </Card>
                          </List.Item>
                        )}
                      />
                    </Col>
                  )}
                </Row>
              </Card>
            </Col>
          )}

          {/* Home Remedies */}
          {aiInsight.homeRemedies && aiInsight.homeRemedies.length > 0 && (
            <Col span={24}>
              <Card title="🏠 Home Remedies" extra={<HomeOutlined />}>
                <List
                  dataSource={aiInsight.homeRemedies}
                  renderItem={(item) => (
                    <List.Item>
                      <Card size="small" style={{ width: '100%' }}>
                        <Row gutter={16}>
                          <Col span={12}>
                            <Text strong>{item.remedy?.english}</Text>
                            <br />
                            <Text type="secondary">{item.remedy?.urdu}</Text>
                          </Col>
                          <Col span={12}>
                            <Text strong>Instructions:</Text>
                            <br />
                            <Text>{item.instructions?.english}</Text>
                            <br />
                            <Text type="secondary">{item.instructions?.urdu}</Text>
                          </Col>
                        </Row>
                      </Card>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          )}

          {/* Overall Health Status */}
          <Col span={24}>
            <Card title="📊 Overall Health Status">
              <Row gutter={16} align="middle">
                <Col>
                  <Tag 
                    color={getHealthStatusColor(aiInsight.overallHealthStatus)} 
                    style={{ fontSize: '16px', padding: '8px 16px' }}
                  >
                    {aiInsight.overallHealthStatus?.toUpperCase()}
                  </Tag>
                </Col>
                <Col>
                  <Text>Confidence: {aiInsight.confidence}%</Text>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Disclaimer */}
          <Col span={24}>
            <Alert
              message="Important Disclaimer"
              description="This AI analysis is for informational purposes only. Always consult with your healthcare provider before making any medical decisions. The AI analysis should not replace professional medical advice, diagnosis, or treatment."
              type="warning"
              showIcon
            />
          </Col>
        </Row>
      ) : (
        <Card>
          <Alert
            message="Analysis Not Available"
            description="This report could not be analyzed by AI. Please try uploading again or contact support."
            type="error"
            showIcon
          />
        </Card>
      )}
    </div>
  );
};

export default ReportViewer;