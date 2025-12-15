import emailjs from '@emailjs/browser';
import type { PremiumPlan } from "../types/Premium";

interface SubscriptionData {
  fullName: string;
  email: string;
  phone: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  nameOnCard: string;
}

interface EmailData {
  userInfo: SubscriptionData;
  plan: PremiumPlan;
  startDate: string;
  endDate: string;
  subscriptionId: string;
}

const EMAILJS_CONFIG = {
  serviceId: 'service_y0o59kx',           
  templateId: 'template_jitpwdm',         
  publicKey: 'k467-mzEiLJS-vivY',     
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

export const sendSubscriptionEmail = async (emailData: EmailData): Promise<boolean> => {
  try {
    console.log("Sending subscription email with EmailJS...");
    
    // Template parameters cho EmailJS
    const templateParams = {
      to_email: emailData.userInfo.email,
      user_name: emailData.userInfo.fullName,
      user_phone: emailData.userInfo.phone,
      plan_name: emailData.plan.name,
      plan_price: emailData.plan.price,
      plan_period: emailData.plan.period,
      subscription_id: emailData.subscriptionId,
      start_date: emailData.startDate,
      end_date: emailData.endDate,
      card_last_four: emailData.userInfo.cardNumber.replace(/\s/g, '').slice(-4),
      cardholder_name: emailData.userInfo.nameOnCard,
    };

    // Send email
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    console.log('Email sent successfully:', response);
    return response.status === 200;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
};


export const calculateEndDate = (plan: PremiumPlan, startDate: Date = new Date()): Date => {
  const endDate = new Date(startDate);
  if (plan.period === '/month') {
    endDate.setMonth(endDate.getMonth() + 1);
  } else if (plan.period === '/year') {
    endDate.setFullYear(endDate.getFullYear() + 1);
  }
  return endDate;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const generateSubscriptionId = (): string => {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `MO-${timestamp.slice(-6)}${random}`;
};