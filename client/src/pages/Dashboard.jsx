  import React, { useEffect, useState, useContext } from 'react';
  import { Card, Col, Row, Typography, List, Avatar, Statistic, Button, Spin, Space, Progress, Badge, Tag, Divider, Tooltip, Select, Tabs, Alert } from 'antd';
  import {
    CheckCircleOutlined,
    HourglassOutlined,
    SolutionOutlined,
    PlusCircleOutlined,
    ArrowUpOutlined,
    FileTextOutlined,
    CalendarOutlined,
    BarChartOutlined,
    SyncOutlined,
    UserOutlined,
    ClockCircleOutlined,
    SmileOutlined,
    HeartOutlined,
    EyeOutlined,
    MedicineBoxOutlined,
    UploadOutlined
  } from '@ant-design/icons';
  import { Link, useNavigate } from 'react-router-dom';
  import dayjs from 'dayjs';
  import relativeTime from 'dayjs/plugin/relativeTime';
  import Chart from 'react-apexcharts';
  import '../App.css';
  import { useTheme } from '@mui/material/styles';
  import { AuthContext } from '../context/AuthContext';
  import axios from 'axios';
  import { toast } from 'react-toastify';

  dayjs.extend(relativeTime);

  const { Title, Text } = Typography;
  const { Option } = Select;

  // Theme is provided globally via ThemeContext; avoid overriding here

  const Dashboard = () => {
    const { authUser } = useContext(AuthContext);
    const theme = useTheme();
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [timeRange, setTimeRange] = useState('week');
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
      totalFiles: 0,
      totalVitals: 0,
      analyzedFiles: 0,
      recentEntries: 0
    });

    const [recentFiles, setRecentFiles] = useState([]);
    const [recentVitals, setRecentVitals] = useState([]);
    const [chartData, setChartData] = useState(null);
    const [performanceMetrics, setPerformanceMetrics] = useState([]);

    const getStatusColor = (status) => {
      switch (status) {
        case 'analyzed': return '#52c41a';
        case 'analyzing': return '#faad14';
        case 'pending': return '#1890ff';
        default: return '#d9d9d9';
      }
    };

    const formatDate = (date) => {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    };

  // Function to refresh dashboard data
  const refreshDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      // Fetch medical files
      const filesResponse = await axios.get('http://localhost:5000/api/medical-files?limit=5', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Fetch vitals
      const vitalsResponse = await axios.get('http://localhost:5000/api/vitals?limit=5', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Fetch timeline for recent entries
      const timelineResponse = await axios.get('http://localhost:5000/api/vitals/timeline/health?limit=10', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setRecentFiles(filesResponse.data.files || []);
      setRecentVitals(vitalsResponse.data.vitals || []);
      
      setStats({
        totalFiles: filesResponse.data.total || 0,
        totalVitals: vitalsResponse.data.total || 0,
        analyzedFiles: filesResponse.data.files?.filter(f => f.isAnalyzed).length || 0,
        recentEntries: timelineResponse.data.total || 0
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Set user name from authUser
    if (authUser?.name) {
      setUserName(authUser.name);
    }

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
          const token = localStorage.getItem('token');
          
          // Fetch medical files
          const filesResponse = await axios.get('http://localhost:5000/api/medical-files?limit=5', {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          // Fetch vitals
          const vitalsResponse = await axios.get('http://localhost:5000/api/vitals?limit=5', {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          // Fetch timeline for recent entries
          const timelineResponse = await axios.get('http://localhost:5000/api/vitals/timeline/health?limit=10', {
            headers: { Authorization: `Bearer ${token}` }
          });

          setRecentFiles(filesResponse.data.files || []);
          setRecentVitals(vitalsResponse.data.vitals || []);
          
          setStats({
            totalFiles: filesResponse.data.total || 0,
            totalVitals: vitalsResponse.data.total || 0,
            analyzedFiles: filesResponse.data.files?.filter(f => f.isAnalyzed).length || 0,
            recentEntries: timelineResponse.data.total || 0
          });
        } catch (error) {
          console.error('Error fetching dashboard data:', error);
          toast.error('Failed to load dashboard data');
        } finally {
          setLoading(false);
        }
      };

      fetchDashboardData();
    }, [authUser, timeRange]);

  // Add focus event listener for refreshing data
  useEffect(() => {
    const handleFocus = () => {
      refreshDashboardData();
    };

    window.addEventListener('focus', handleFocus);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  return (
        <div style={{ 
          padding: '24px', 
          backgroundColor: theme.palette.mode === 'dark' ? '#0b0f14' : '#f3f4f6',
          minHeight: '100vh'
        }}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            {/* Header Section */}
            <Row justify="space-between" align="middle">
              <Col>
                <div style={{
                  backgroundColor: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  boxShadow: theme.palette.mode === 'dark' ? '0 6px 20px rgba(0,0,0,0.4)' : '0 6px 20px rgba(17,24,39,0.12)'
                }}>
                  <MedicineBoxOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />
                  <Title level={3} style={{ 
                    margin: 0, 
                    color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#1f2937',
                    fontWeight: 600
                  }}>
                    Hey I am HealthMate
                  </Title>
                </div>
              </Col>

              <Col>
                <Space>
                  <Select
                    value={timeRange}
                    onChange={setTimeRange}
                    style={{ width: 120 }}
                  >
                    <Option value="week">This Week</Option>
                    <Option value="month">This Month</Option>
                    <Option value="year">This Year</Option>
                  </Select>
    <Button
      type="primary"
      icon={<UploadOutlined />}
      onClick={() => navigate('/healthmate/upload')}
    >
      Upload Report
    </Button>
                </Space>
              </Col>
            </Row>

            {/* Stats Cards */}
            <Row gutter={[24, 24]}>
              <Col xs={24} sm={12} lg={6}>
                <Card 
                  title={<Text strong style={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#111827' }}>Medical Reports</Text>} 
                  extra={<FileTextOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />}
                  className="custom-card"
                  style={{ background: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}
                >
                  <Statistic
                    value={stats.totalFiles}
                    valueStyle={{ fontSize: '28px', fontWeight: 600 }}
                  />
                  <Divider style={{ margin: '12px 0' }} />
                  <Text type="secondary">All your medical reports</Text>
                </Card>
              </Col>

              <Col xs={24} sm={12} lg={6}>
                <Card 
                  title={<Text strong style={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#111827' }}>Vitals Entries</Text>} 
                  extra={<HeartOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />}
                  className="custom-card"
                  style={{ background: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}
                >
                  <Statistic
                    value={stats.totalVitals}
                    valueStyle={{ fontSize: '28px', fontWeight: 600, color: '#52c41a' }}
                  />
                  <Divider style={{ margin: '12px 0' }} />
                  <Progress
                    percent={stats.totalVitals > 0 ? Math.min(100, (stats.totalVitals / 30) * 100) : 0}
                    showInfo={false}
                    strokeColor="#52c41a"
                  />
                </Card>
              </Col>

              <Col xs={24} sm={12} lg={6}>
                <Card 
                  title={<Text strong style={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#111827' }}>AI Analyzed</Text>} 
                  extra={<BarChartOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />}
                  className="custom-card"
                  style={{ background: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}
                >
                  <Statistic
                    value={stats.analyzedFiles}
                    valueStyle={{ fontSize: '28px', fontWeight: 600, color: '#722ed1' }}
                  />
                  <Divider style={{ margin: '12px 0' }} />
                  <Space>
                    <CheckCircleOutlined style={{ color: '#722ed1' }} />
                    <Text>
                      {stats.totalFiles > 0 
                        ? Math.round((stats.analyzedFiles / stats.totalFiles) * 100) 
                        : 0}%
                    </Text>
                  </Space>
                </Card>
              </Col>

              <Col xs={24} sm={12} lg={6}>
                <Card 
                  title={<Text strong style={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#111827' }}>Recent Entries</Text>} 
                  extra={<ClockCircleOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />}
                  className="custom-card"
                  style={{ background: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}
                >
                  <Statistic
                    value={stats.recentEntries}
                    valueStyle={{ fontSize: '28px', fontWeight: 600, color: '#fa8c16' }}
                  />
                  <Divider style={{ margin: '12px 0' }} />
                  <Text type="secondary">This week</Text>
                </Card>
              </Col>
            </Row>

            {/* Action Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
              <Col xs={24} sm={12} md={8}>
                <Card 
                  hoverable
                  onClick={() => navigate('/healthmate/upload')}
                  style={{ textAlign: 'center', cursor: 'pointer' }}
                >
                  <UploadOutlined style={{ fontSize: '32px', color: '#1890ff', marginBottom: '16px' }} />
                  <Title level={4}>Upload Report</Title>
                  <Text type="secondary">Upload your medical reports for AI analysis</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card 
                  hoverable
                  onClick={() => navigate('/healthmate/vitals')}
                  style={{ textAlign: 'center', cursor: 'pointer' }}
                >
                  <HeartOutlined style={{ fontSize: '32px', color: '#52c41a', marginBottom: '16px' }} />
                  <Title level={4}>Add Vitals</Title>
                  <Text type="secondary">Record your daily health measurements</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card 
                  hoverable
                  onClick={() => navigate('/healthmate/timeline')}
                  style={{ textAlign: 'center', cursor: 'pointer' }}
                >
                  <EyeOutlined style={{ fontSize: '32px', color: '#722ed1', marginBottom: '16px' }} />
                  <Title level={4}>View Timeline</Title>
                  <Text type="secondary">See your complete health history</Text>
                </Card>
              </Col>
            </Row>

            {/* Recent Activity */}
            <Card
              title={
                <Space>
                  <FileTextOutlined style={{ color: theme.palette.primary.main, fontSize: '24px' }} />
                  <Text strong style={{ color: theme.palette.mode === 'dark' ? '#e5e7eb' : '#111827' }}>Recent Health Activity</Text>
                </Space>
              }
              style={{ background: theme.palette.mode === 'dark' ? '#0f141b' : '#ffffff' }}
            >
              <Tabs defaultActiveKey="files">
                <Tabs.TabPane tab="Medical Reports" key="files">
                  {recentFiles.length === 0 ? (
                    <Alert
                      message="No medical reports yet"
                      description="Upload your first medical report to get started with AI analysis."
                      type="info"
                      showIcon
                    />
                  ) : (
                    <div>
                      {recentFiles.map((file) => (
                        <Card 
                          key={file._id} 
                          size="small" 
                          style={{ marginBottom: '8px' }}
                          onClick={() => navigate(`/healthmate/report/${file._id}`)}
                        >
                          <Row justify="space-between" align="middle">
                            <Col>
                              <Text strong>{file.originalName}</Text>
                              <br />
                              <Text type="secondary">
                                {file.reportType} • {formatDate(file.testDate)}
                              </Text>
                            </Col>
                            <Col>
                              {file.isAnalyzed ? (
                                <Button type="primary" size="small">
                                  View Analysis
                                </Button>
                              ) : (
                                <Button size="small" loading>
                                  Analyzing...
                                </Button>
                              )}
                            </Col>
                          </Row>
                        </Card>
                      ))}
                    </div>
                  )}
                </Tabs.TabPane>
                <Tabs.TabPane tab="Vitals" key="vitals">
                  {recentVitals.length === 0 ? (
                    <Alert
                      message="No vitals recorded yet"
                      description="Start tracking your daily health measurements."
                      type="info"
                      showIcon
                    />
                  ) : (
                    <div>
                      {recentVitals.map((vital) => (
                        <Card key={vital._id} size="small" style={{ marginBottom: '8px' }}>
                          <Row justify="space-between" align="middle">
                            <Col>
                              <Text strong>{formatDate(vital.date)}</Text>
                              <br />
                              <Text type="secondary">
                                {vital.bloodPressure && `BP: ${vital.bloodPressure.systolic}/${vital.bloodPressure.diastolic}`}
                                {vital.bloodSugar && ` • Sugar: ${vital.bloodSugar.value}`}
                                {vital.weight && ` • Weight: ${vital.weight.value}kg`}
                              </Text>
                            </Col>
                            <Col>
                              <Button 
                                size="small" 
                                onClick={() => navigate(`/healthmate/vitals/${vital._id}`)}
                              >
                                View Details
                              </Button>
                            </Col>
                          </Row>
                        </Card>
                      ))}
                    </div>
                  )}
                </Tabs.TabPane>
              </Tabs>
            </Card>

            {/* Health Tips */}
            <Card title="💡 Health Tips" style={{ marginBottom: '24px' }}>
              <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                  <Alert
                    message="Regular Checkups"
                    description="Schedule regular health checkups to monitor your overall well-being."
                    type="success"
                    showIcon
                  />
                </Col>
                <Col xs={24} md={8}>
                  <Alert
                    message="Track Vitals"
                    description="Keep track of your blood pressure, sugar levels, and weight regularly."
                    type="info"
                    showIcon
                  />
                </Col>
                <Col xs={24} md={8}>
                  <Alert
                    message="AI Analysis"
                    description="Use our AI to understand your medical reports in simple terms."
                    type="warning"
                    showIcon
                  />
                </Col>
              </Row>
            </Card>
          </Space>
        </div>
    );
};

export default Dashboard;