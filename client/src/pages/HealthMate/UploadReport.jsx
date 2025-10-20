    import React, { useState } from 'react';
    import { 
    Card, 
    Upload, 
    Button, 
    Form, 
    Input, 
    Select, 
    DatePicker, 
    message, 
    Typography, 
    Row, 
    Col,
    Steps,
    Alert,
    Spin
    } from 'antd';
    import { 
    InboxOutlined, 
    FileTextOutlined, 
    CalendarOutlined,
    UserOutlined,
    MedicineBoxOutlined
    } from '@ant-design/icons';
    import { useNavigate } from 'react-router-dom';
    import axios from 'axios';
    import { toast } from 'react-toastify';
    import dayjs from 'dayjs';

    const { Title, Text } = Typography;
    const { Dragger } = Upload;
    const { Option } = Select;
    const { TextArea } = Input;

    const UploadReport = () => {
    const [form] = Form.useForm();
    const [fileList, setFileList] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();

    const reportTypes = [
        { value: 'blood_test', label: 'Blood Test', icon: '🩸' },
        { value: 'urine_test', label: 'Urine Test', icon: '🧪' },
        { value: 'xray', label: 'X-Ray', icon: '🦴' },
        { value: 'ultrasound', label: 'Ultrasound', icon: '📡' },
        { value: 'ecg', label: 'ECG', icon: '💓' },
        { value: 'prescription', label: 'Prescription', icon: '💊' },
        { value: 'other', label: 'Other', icon: '📄' }
    ];

    const uploadProps = {
        name: 'file',
        multiple: false,
        fileList,
        beforeUpload: (file) => {
        const isAllowedType = file.type === 'application/pdf' || 
                            file.type.startsWith('image/') ||
                            file.type.includes('document');
        
        if (!isAllowedType) {
            message.error('Only PDF, images, and documents are allowed!');
            return false;
        }
        
        const isLt10M = file.size / 1024 / 1024 < 10;
        if (!isLt10M) {
            message.error('File must be smaller than 10MB!');
            return false;
        }
        
        setFileList([file]);
        return false; // Prevent auto upload
        },
        onRemove: () => {
        setFileList([]);
        }
    };

  const handleSubmit = async (values) => {
    if (fileList.length === 0) {
      message.error('Please select a file to upload');
      return;
    }

    // Get all form values including from all steps
    const allValues = form.getFieldsValue();
    console.log('📋 All form values:', allValues);
    console.log('📋 Step values:', values);
    console.log('📁 File list:', fileList);

    // Validate required fields
    if (!allValues.reportType && !values.reportType) {
      message.error('Please select a report type');
      return;
    }

    try {
      setUploading(true);
      const token = localStorage.getItem('token');
      
      const formData = new FormData();
      formData.append('file', fileList[0]);
      formData.append('reportType', allValues.reportType || values.reportType);
      formData.append('testDate', (allValues.testDate || values.testDate) ? (allValues.testDate || values.testDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'));
      formData.append('labName', allValues.labName || values.labName || '');
      formData.append('doctorName', allValues.doctorName || values.doctorName || '');
      formData.append('notes', allValues.notes || values.notes || '');

      console.log('📤 FormData contents:');
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

        const response = await axios.post('http://localhost:5000/api/medical-files/upload', formData, {
            headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
            }
        });

        console.log('✅ Upload response:', response.data);
        console.log('🎉 Showing success toast...');
        toast.success('Report uploaded successfully! AI analysis will begin shortly.');
        console.log('🎉 Toast shown, navigating to dashboard...');
        navigate('/dashboard');
    } catch (error) {
      console.error('Upload error:', error);
      console.error('Error response:', error.response?.data);
      const errorMessage = error.response?.data?.message || 'Failed to upload report. Please try again.';
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
    };

    const steps = [
        {
        title: 'Select File',
        description: 'Choose your medical report',
        icon: <FileTextOutlined />
        },
        {
        title: 'Report Details',
        description: 'Fill in report information',
        icon: <CalendarOutlined />
        },
        {
        title: 'Upload & Analyze',
        description: 'AI will analyze your report',
        icon: <MedicineBoxOutlined />
        }
    ];

    return (
        <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Title level={2} style={{ color: '#1890ff' }}>
                📄 Upload Medical Report
            </Title>
            <Text type="secondary">
                Upload your medical reports and let AI explain them in simple terms
            </Text>
            </div>

            <Card>
            <Steps current={currentStep} items={steps} style={{ marginBottom: '32px' }} />

            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                testDate: dayjs(),
                reportType: 'blood_test'
                }}
            >
                {/* Step 1: File Upload */}
                {currentStep === 0 && (
                <div>
                    <Title level={4}>Select Your Medical Report</Title>
                    <Dragger {...uploadProps} style={{ marginBottom: '16px' }}>
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
                    </p>
                    <p className="ant-upload-text">
                        Click or drag file to this area to upload
                    </p>
                    <p className="ant-upload-hint">
                        Support for PDF, images, and documents. Max file size: 10MB
                    </p>
                    </Dragger>
                    
                    <Alert
                    message="Supported Formats"
                    description="PDF, JPG, PNG, DOC, DOCX files are supported. Our AI can read and analyze these formats directly."
                    type="info"
                    showIcon
                    style={{ marginTop: '16px' }}
                    />
                </div>
                )}

                {/* Step 2: Report Details */}
                {currentStep === 1 && (
                <div>
                    <Title level={4}>Report Information</Title>
                    <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                        name="reportType"
                        label="Report Type"
                        rules={[{ required: true, message: 'Please select report type' }]}
                        >
                        <Select placeholder="Select report type" size="large">
                            {reportTypes.map(type => (
                            <Option key={type.value} value={type.value}>
                                {type.icon} {type.label}
                            </Option>
                            ))}
                        </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item
                        name="testDate"
                        label="Test Date"
                        rules={[{ required: true, message: 'Please select test date' }]}
                        >
                        <DatePicker 
                            style={{ width: '100%' }} 
                            size="large"
                            format="YYYY-MM-DD"
                        />
                        </Form.Item>
                    </Col>
                    </Row>

                    <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                        name="labName"
                        label="Lab/Hospital Name"
                        >
                        <Input 
                            placeholder="Enter lab or hospital name" 
                            size="large"
                            prefix={<MedicineBoxOutlined />}
                        />
                        </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                        <Form.Item
                        name="doctorName"
                        label="Doctor Name"
                        >
                        <Input 
                            placeholder="Enter doctor name" 
                            size="large"
                            prefix={<UserOutlined />}
                        />
                        </Form.Item>
                    </Col>
                    </Row>

                    <Form.Item
                    name="notes"
                    label="Additional Notes"
                    >
                    <TextArea 
                        rows={4} 
                        placeholder="Any additional information about this report..."
                        size="large"
                    />
                    </Form.Item>
                </div>
                )}

                {/* Step 3: Upload & Analyze */}
                {currentStep === 2 && (
                <div style={{ textAlign: 'center' }}>
                    <Title level={4}>Ready to Upload & Analyze</Title>
                    <div style={{ marginBottom: '24px' }}>
                    <FileTextOutlined style={{ fontSize: '64px', color: '#1890ff' }} />
                    </div>
                    <Text type="secondary" style={{ fontSize: '16px' }}>
                    Your report will be uploaded securely and analyzed by our AI.
                    <br />
                    You'll receive a detailed explanation in both English and Roman Urdu.
                    </Text>
                    
                    <Alert
                    message="Privacy & Security"
                    description="Your medical data is encrypted and stored securely. Only you can access your reports."
                    type="success"
                    showIcon
                    style={{ margin: '24px 0' }}
                    />
                </div>
                )}

                {/* Navigation Buttons */}
                <div style={{ textAlign: 'center', marginTop: '32px' }}>
                {currentStep > 0 && (
                    <Button 
                    onClick={() => setCurrentStep(currentStep - 1)}
                    style={{ marginRight: '16px' }}
                    >
                    Previous
                    </Button>
                )}
                
                {currentStep < 2 ? (
                    <Button 
                    type="primary" 
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={currentStep === 0 && fileList.length === 0}
                    >
                    Next
                    </Button>
                ) : (
                    <Button 
                    type="primary" 
                    htmlType="submit" 
                    loading={uploading}
                    size="large"
                    style={{ minWidth: '120px' }}
                    >
                    {uploading ? 'Uploading...' : 'Upload & Analyze'}
                    </Button>
                )}
                </div>
            </Form>
            </Card>

            {/* Help Section */}
            <Card title="💡 How it works" style={{ marginTop: '24px' }}>
            <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                <div style={{ textAlign: 'center' }}>
                    <FileTextOutlined style={{ fontSize: '32px', color: '#1890ff' }} />
                    <Title level={5}>1. Upload Report</Title>
                    <Text type="secondary">
                    Upload your medical report in any supported format
                    </Text>
                </div>
                </Col>
                <Col xs={24} md={8}>
                <div style={{ textAlign: 'center' }}>
                    <MedicineBoxOutlined style={{ fontSize: '32px', color: '#52c41a' }} />
                    <Title level={5}>2. AI Analysis</Title>
                    <Text type="secondary">
                    Our AI reads and analyzes your report automatically
                    </Text>
                </div>
                </Col>
                <Col xs={24} md={8}>
                <div style={{ textAlign: 'center' }}>
                    <UserOutlined style={{ fontSize: '32px', color: '#722ed1' }} />
                    <Title level={5}>3. Get Insights</Title>
                    <Text type="secondary">
                    Receive easy-to-understand explanations in English & Urdu
                    </Text>
                </div>
                </Col>
            </Row>
            </Card>
        </div>
        </div>
    );
    };

    export default UploadReport;
