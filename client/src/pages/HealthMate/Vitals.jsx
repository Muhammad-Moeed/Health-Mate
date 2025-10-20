import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  DatePicker, 
  Row, 
  Col, 
  Typography, 
  Space, 
  InputNumber,
  Select,
  message,
  List,
  Tag,
  Divider
} from 'antd';
import { 
  HeartOutlined, 
  PlusOutlined, 
  CalendarOutlined,
  MedicineBoxOutlined,
  FireOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Option } = Select;

const Vitals = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [vitals, setVitals] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchVitals();
  }, []);

  const fetchVitals = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/vitals?limit=10', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVitals(response.data.vitals || []);
    } catch (error) {
      console.error('Error fetching vitals:', error);
      toast.error('Failed to load vitals');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values) => {
    try {
      setSubmitting(true);
      const token = localStorage.getItem('token');
      
      const response = await axios.post('http://localhost:5000/api/vitals', {
        ...values,
        date: values.date.format('YYYY-MM-DD')
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success('Vitals recorded successfully!');
      form.resetFields();
      fetchVitals();
    } catch (error) {
      console.error('Error adding vitals:', error);
      toast.error('Failed to record vitals');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <Title level={2} style={{ color: '#1890ff' }}>
            💓 Health Vitals Tracker
          </Title>
          <Text type="secondary">
            Record and track your daily health measurements
          </Text>
        </div>

        <Row gutter={[24, 24]}>
          {/* Add Vitals Form */}
          <Col xs={24} lg={12}>
            <Card title="Add New Vitals Entry" style={{ height: 'fit-content' }}>
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                  date: dayjs(),
                  bloodSugarType: 'random'
                }}
              >
                <Form.Item
                  name="date"
                  label="Date"
                  rules={[{ required: true, message: 'Please select date' }]}
                >
                  <DatePicker 
                    style={{ width: '100%' }} 
                    size="large"
                    format="YYYY-MM-DD"
                  />
                </Form.Item>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={['bloodPressure', 'systolic']}
                      label="Systolic BP"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="120"
                        min={50}
                        max={300}
                        addonAfter="mmHg"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={['bloodPressure', 'diastolic']}
                      label="Diastolic BP"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="80"
                        min={30}
                        max={200}
                        addonAfter="mmHg"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={['bloodSugar', 'value']}
                      label="Blood Sugar"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="95"
                        min={0}
                        max={1000}
                        addonAfter="mg/dL"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={['bloodSugar', 'type']}
                      label="Sugar Type"
                    >
                      <Select placeholder="Select type">
                        <Option value="fasting">Fasting</Option>
                        <Option value="post_meal">Post Meal</Option>
                        <Option value="random">Random</Option>
                        <Option value="hba1c">HbA1c</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={['weight', 'value']}
                      label="Weight"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="70"
                        min={10}
                        max={500}
                        addonAfter="kg"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={['height', 'value']}
                      label="Height"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="170"
                        min={50}
                        max={300}
                        addonAfter="cm"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={['temperature', 'value']}
                      label="Temperature"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="98.6"
                        min={30}
                        max={45}
                        addonAfter="°C"
                        step={0.1}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={['heartRate', 'value']}
                      label="Heart Rate"
                    >
                      <InputNumber
                        style={{ width: '100%' }}
                        placeholder="72"
                        min={30}
                        max={200}
                        addonAfter="bpm"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name={['oxygenSaturation', 'value']}
                  label="Oxygen Saturation"
                >
                  <InputNumber
                    style={{ width: '100%' }}
                    placeholder="98"
                    min={70}
                    max={100}
                    addonAfter="%"
                  />
                </Form.Item>

                <Form.Item
                  name="notes"
                  label="Notes"
                >
                  <Input.TextArea 
                    rows={3} 
                    placeholder="Any additional notes about your health..."
                  />
                </Form.Item>

                <Form.Item>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    loading={submitting}
                    size="large"
                    style={{ width: '100%' }}
                    icon={<PlusOutlined />}
                  >
                    {submitting ? 'Recording...' : 'Record Vitals'}
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          {/* Recent Vitals */}
          <Col xs={24} lg={12}>
            <Card title="Recent Vitals Entries" loading={loading}>
              {vitals.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <HeartOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
                  <p>No vitals recorded yet</p>
                  <Text type="secondary">Start tracking your health measurements</Text>
                </div>
              ) : (
                <List
                  dataSource={vitals}
                  renderItem={(vital) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<CalendarOutlined style={{ fontSize: '20px', color: '#1890ff' }} />}
                        title={
                          <Space>
                            <Text strong>{formatDate(vital.date)}</Text>
                            <Tag color="blue">Manual Entry</Tag>
                          </Space>
                        }
                        description={
                          <Space wrap>
                            {vital.bloodPressure && (
                              <Tag icon={<HeartOutlined />}>
                                BP: {vital.bloodPressure.systolic}/{vital.bloodPressure.diastolic}
                              </Tag>
                            )}
                            {vital.bloodSugar && (
                              <Tag icon={<MedicineBoxOutlined />}>
                                Sugar: {vital.bloodSugar.value} mg/dL
                              </Tag>
                            )}
                            {vital.weight && (
                              <Tag icon={<UserOutlined />}>
                                Weight: {vital.weight.value} kg
                              </Tag>
                            )}
                            {vital.temperature && (
                              <Tag icon={<FireOutlined />}>
                                Temp: {vital.temperature.value}°C
                              </Tag>
                            )}
                            {vital.heartRate && (
                              <Tag icon={<HeartOutlined />}>
                                HR: {vital.heartRate.value} bpm
                              </Tag>
                            )}
                          </Space>
                        }
                      />
                    </List.Item>
                  )}
                />
              )}
            </Card>
          </Col>
        </Row>

        {/* Health Tips */}
        <Card title="💡 Health Tips" style={{ marginTop: '24px' }}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <div style={{ textAlign: 'center' }}>
                <HeartOutlined style={{ fontSize: '32px', color: '#52c41a' }} />
                <Title level={5}>Blood Pressure</Title>
                <Text type="secondary">
                  Normal: 120/80 mmHg<br />
                  Check regularly for heart health
                </Text>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <div style={{ textAlign: 'center' }}>
                <MedicineBoxOutlined style={{ fontSize: '32px', color: '#1890ff' }} />
                <Title level={5}>Blood Sugar</Title>
                <Text type="secondary">
                  Normal: 70-100 mg/dL (fasting)<br />
                  Monitor for diabetes prevention
                </Text>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <div style={{ textAlign: 'center' }}>
                <UserOutlined style={{ fontSize: '32px', color: '#722ed1' }} />
                <Title level={5}>Weight & BMI</Title>
                <Text type="secondary">
                  Maintain healthy weight<br />
                  BMI: 18.5-24.9 is ideal
                </Text>
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
};

export default Vitals;
