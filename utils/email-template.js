/**
 * Email Template Generator for Subscription Reminders
 * Generates HTML email templates with user and subscription data
 */

/**
 * Base HTML email template structure
 * @param {Object} user - User object from database
 * @param {Object} subscription - Subscription object from database
 * @param {string} reminderType - Type of reminder (7-day, 5-day)
 * @param {string} customMessage - Custom message for the reminder
 * @returns {string} HTML email template
 */
const generateBaseEmailTemplate = (user, subscription, reminderType, customMessage) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'sports': '⚽',
      'news': '📰',
      'technology': '💻'
    };
    return icons[category] || '📋';
  };

  const getFrequencyText = (frequency) => {
    const frequencies = {
      'daily': 'Daily',
      'weekly': 'Weekly',
      'monthly': 'Monthly',
      'yearly': 'Yearly'
    };
    return frequencies[frequency] || frequency;
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subscription Reminder - ${subscription.name}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8f9fa;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
        }
        
        .header p {
            font-size: 16px;
            opacity: 0.9;
        }
        
        .content {
            padding: 40px 30px;
        }
        
        .greeting {
            font-size: 18px;
            margin-bottom: 20px;
            color: #2c3e50;
        }
        
        .reminder-message {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 8px;
            padding: 20px;
            margin: 25px 0;
            font-size: 16px;
            color: #856404;
        }
        
        .subscription-card {
            background-color: #f8f9fa;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
            border-left: 4px solid #667eea;
        }
        
        .subscription-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .subscription-icon {
            font-size: 24px;
            margin-right: 12px;
        }
        
        .subscription-name {
            font-size: 22px;
            font-weight: 600;
            color: #2c3e50;
        }
        
        .subscription-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-top: 20px;
        }
        
        .detail-item {
            display: flex;
            flex-direction: column;
        }
        
        .detail-label {
            font-size: 12px;
            text-transform: uppercase;
            color: #6c757d;
            font-weight: 600;
            margin-bottom: 4px;
        }
        
        .detail-value {
            font-size: 16px;
            color: #2c3e50;
            font-weight: 500;
        }
        
        .price-highlight {
            color: #e74c3c;
            font-weight: 700;
            font-size: 18px;
        }
        
        .renewal-date {
            background-color: #e8f5e8;
            border: 1px solid #c3e6c3;
            border-radius: 6px;
            padding: 12px;
            text-align: center;
            margin: 20px 0;
        }
        
        .renewal-date-label {
            font-size: 12px;
            color: #28a745;
            font-weight: 600;
            text-transform: uppercase;
        }
        
        .renewal-date-value {
            font-size: 18px;
            color: #155724;
            font-weight: 700;
            margin-top: 4px;
        }
        
        .action-section {
            text-align: center;
            margin: 30px 0;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 16px;
            transition: transform 0.2s ease;
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
        }
        
        .footer {
            background-color: #f8f9fa;
            padding: 25px 30px;
            text-align: center;
            border-top: 1px solid #e9ecef;
        }
        
        .footer p {
            color: #6c757d;
            font-size: 14px;
            margin-bottom: 10px;
        }
        
        .footer a {
            color: #667eea;
            text-decoration: none;
        }
        
        @media (max-width: 600px) {
            .email-container {
                margin: 10px;
                border-radius: 8px;
            }
            
            .content {
                padding: 25px 20px;
            }
            
            .subscription-details {
                grid-template-columns: 1fr;
                gap: 12px;
            }
            
            .header h1 {
                font-size: 24px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>🔔 Subscription Reminder</h1>
            <p>Stay on top of your subscriptions</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                Hello ${user.name}! 👋
            </div>
            
            <div class="reminder-message">
                ${customMessage}
            </div>
            
            <div class="subscription-card">
                <div class="subscription-header">
                    <span class="subscription-icon">${getCategoryIcon(subscription.category)}</span>
                    <span class="subscription-name">${subscription.name}</span>
                </div>
                
                <div class="subscription-details">
                    <div class="detail-item">
                        <span class="detail-label">Price</span>
                        <span class="detail-value price-highlight">${formatCurrency(subscription.price, subscription.currency)}</span>
                    </div>
                    
                    <div class="detail-item">
                        <span class="detail-label">Frequency</span>
                        <span class="detail-value">${getFrequencyText(subscription.frequency)}</span>
                    </div>
                    
                    <div class="detail-item">
                        <span class="detail-label">Category</span>
                        <span class="detail-value">${subscription.category.charAt(0).toUpperCase() + subscription.category.slice(1)}</span>
                    </div>
                    
                    <div class="detail-item">
                        <span class="detail-label">Payment Method</span>
                        <span class="detail-value">${subscription.paymentMethod.charAt(0).toUpperCase() + subscription.paymentMethod.slice(1)}</span>
                    </div>
                </div>
                
                <div class="renewal-date">
                    <div class="renewal-date-label">Next Renewal Date</div>
                    <div class="renewal-date-value">${formatDate(subscription.renewalDate)}</div>
                </div>
            </div>
            
            <div class="action-section">
                <a href="#" class="cta-button">Manage Subscription</a>
            </div>
            
            <p style="color: #6c757d; font-size: 14px; margin-top: 25px;">
                This is an automated reminder to help you stay informed about your subscription renewals. 
                If you have any questions, please don't hesitate to contact our support team.
            </p>
        </div>
        
        <div class="footer">
            <p>© 2024 Subscription Tracker. All rights reserved.</p>
            <p>
                <a href="#">Unsubscribe</a> | 
                <a href="#">Update Preferences</a> | 
                <a href="#">Contact Support</a>
            </p>
        </div>
    </div>
</body>
</html>`;
};

/**
 * Generate 7-day reminder email template
 * @param {Object} user - User object from database
 * @param {Object} subscription - Subscription object from database
 * @returns {string} HTML email template for 7-day reminder
 */
const generate7DayReminderTemplate = (user, subscription) => {
  const customMessage = `
    <strong>📅 7-Day Renewal Notice</strong><br><br>
    Your subscription for <strong>${subscription.name}</strong> is scheduled to renew in 7 days. 
    This gives you plenty of time to review your subscription details and make any necessary changes.
    <br><br>
    <em>💡 Pro tip: This is a great time to review if you're still getting value from this subscription!</em>
  `;
  
  return generateBaseEmailTemplate(user, subscription, '7-day', customMessage);
};

/**
 * Generate 5-day reminder email template
 * @param {Object} user - User object from database
 * @param {Object} subscription - Subscription object from database
 * @returns {string} HTML email template for 5-day reminder
 */
const generate5DayReminderTemplate = (user, subscription) => {
  const customMessage = `
    <strong>⚠️ 5-Day Renewal Alert</strong><br><br>
    Your subscription for <strong>${subscription.name}</strong> will renew in just 5 days! 
    Please ensure your payment method is up to date and review your subscription if needed.
    <br><br>
    <em>🚨 Action may be required: If you want to cancel or modify this subscription, please do so soon!</em>
  `;
  
  return generateBaseEmailTemplate(user, subscription, '5-day', customMessage);
};

/**
 * Generate email subject line based on reminder type
 * @param {string} reminderType - Type of reminder (7-day, 5-day)
 * @param {string} subscriptionName - Name of the subscription
 * @returns {string} Email subject line
 */
const generateEmailSubject = (reminderType, subscriptionName) => {
  const subjects = {
    '7-day': `📅 Reminder: ${subscriptionName} renews in 7 days`,
    '5-day': `⚠️ Alert: ${subscriptionName} renews in 5 days`
  };
  
  return subjects[reminderType] || `Subscription Reminder: ${subscriptionName}`;
};

/**
 * Main function to generate email template based on reminder type
 * @param {Object} user - User object from database
 * @param {Object} subscription - Subscription object from database
 * @param {string} reminderType - Type of reminder ('7-day' or '5-day')
 * @returns {Object} Object containing HTML template and subject line
 */
const generateEmailTemplate = (user, subscription, reminderType) => {
  let htmlTemplate;
  
  switch (reminderType) {
    case '7-day':
      htmlTemplate = generate7DayReminderTemplate(user, subscription);
      break;
    case '5-day':
      htmlTemplate = generate5DayReminderTemplate(user, subscription);
      break;
    default:
      throw new Error(`Unsupported reminder type: ${reminderType}`);
  }
  
  return {
    html: htmlTemplate,
    subject: generateEmailSubject(reminderType, subscription.name),
    to: user.email,
    from: 'noreply@subscriptiontracker.com'
  };
};

export {
  generateEmailTemplate,
  generate7DayReminderTemplate,
  generate5DayReminderTemplate,
  generateEmailSubject,
  generateBaseEmailTemplate
};