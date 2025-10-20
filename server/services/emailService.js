import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

class EmailService {
  constructor() {
    if (!process.env.EMAIL || !process.env.EMAIL_PASSWORD) {
      console.log("❌ EMAIL or EMAIL_PASSWORD not set properly in environment variables.");
    }      console.log('EmailService constructor - Environment variables:');
    console.log('EMAIL:', process.env.EMAIL);
    console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? 'SET' : 'NOT SET');
    console.log('FRONTEND_URL:', process.env.FRONTEND_URL);
    
    this.transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      }
    });
  }

  async sendVerificationEmail(email, token) {
    try {
      console.log('sendVerificationEmail called with:', { email, token });
      
      if (!process.env.EMAIL || !process.env.EMAIL_PASSWORD || !process.env.FRONTEND_URL) {
        console.error('Missing environment variables for email service');
        console.error('EMAIL:', !!process.env.EMAIL);
        console.error('EMAIL_PASSWORD:', !!process.env.EMAIL_PASSWORD);
        console.error('FRONTEND_URL:', !!process.env.FRONTEND_URL);
        
        // For development/testing, we can skip email sending
        console.log('⚠️ Email service not configured. Skipping email sending for development.');
        console.log('📧 Verification link would be:', `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}`);
        return true; // Return true to continue with signup process
      }
      
      const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
      console.log('Verification link:', verificationLink);
      
      await this.transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: 'Verify your email',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Welcome to EventHub!</h2>
            <p>Please click the button below to verify your email address:</p>
            <a href="${verificationLink}" 
               style="display: inline-block; background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
              Verify Email
            </a>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p>${verificationLink}</p>
            <p>This link will expire in 24 hours.</p>
          </div>
        `
      });
      
      console.log('Email sent successfully');
      return true;
    } catch (error) {
      console.error('Email sending error:', error);
      console.error('Error details:', error.message);
      
      // For development, we can continue even if email fails
      console.log('⚠️ Email sending failed, but continuing with signup for development');
      return true; // Return true to continue with signup process
    }
  }

  async sendEventRegistrationEmail(email, eventTitle, eventDate) {
    try {
      await this.transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: `Registration Confirmed - ${eventTitle}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Registration Confirmed!</h2>
            <p>You have successfully registered for:</p>
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
              <h3>${eventTitle}</h3>
              <p><strong>Date:</strong> ${new Date(eventDate).toLocaleDateString()}</p>
            </div>
            <p>We'll send you more details closer to the event date.</p>
          </div>
        `
      });
      
      return true;
    } catch (error) {
      console.error('Email sending error:', error);
      return false;
    }
  }

  async sendPasswordResetEmail(email, resetToken) {
    try {
      const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
      
      await this.transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: 'Password Reset Request',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Password Reset Request</h2>
            <p>You requested a password reset. Click the button below to reset your password:</p>
            <a href="${resetLink}" 
               style="display: inline-block; background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
              Reset Password
            </a>
            <p>If you didn't request this, please ignore this email.</p>
            <p>This link will expire in 1 hour.</p>
          </div>
        `
      });
      
      return true;
    } catch (error) {
      console.error('Email sending error:', error);
      return false;
    }
  }

  
}

export default new EmailService(); 