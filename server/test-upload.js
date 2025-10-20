import fs from 'fs';
import axios from 'axios';
import FormData from 'form-data';

async function testUpload() {
  const form = new FormData();
  form.append('file', fs.createReadStream('..\\client\\src\\assets\\bg.jpg'));
  form.append('reportType', 'blood_test');
  form.append('testDate', '2025-10-19');

  try {
    const res = await axios.post('http://localhost:5000/api/medical-files/upload', form, {
      headers: form.getHeaders()
    });
    console.log('Upload response:', res.data);
  } catch (err) {
    console.error('Upload failed:', err.message, err.response && err.response.data);
  }
}

testUpload();
