// Mock data for demo mode (no API keys required)

export const DEMO_MODE = true; // Set to false when you have API keys

export const mockDocuments = [
  {
    id: 'doc-1',
    name: 'VPN Connection Issues - Troubleshooting Guide',
    text: `VPN Connection Troubleshooting Guide

Common Issues and Solutions:

1. Unable to Connect to VPN
   - Check internet connectivity
   - Verify VPN credentials
   - Ensure VPN client is up to date
   - Check firewall settings
   - Resolution Time: 15-30 minutes

2. Slow VPN Performance
   - Test connection speed
   - Try different VPN servers
   - Check for bandwidth throttling
   - Update VPN client software
   - Resolution Time: 20-45 minutes

3. VPN Disconnects Frequently
   - Check network stability
   - Disable power saving on network adapter
   - Update network drivers
   - Contact IT support if issue persists
   - Resolution Time: 30-60 minutes

Priority: High
Category: Networking
Tags: vpn, connectivity, remote-access`,
    metadata: {
      ticketCategory: 'Networking',
      priority: 'High',
      resolutionTime: '30',
      tags: ['vpn', 'connectivity', 'remote-access'],
      uploadDate: '2024-01-15T10:30:00Z'
    }
  },
  {
    id: 'doc-2',
    name: 'Software Installation Guide - Microsoft Office 365',
    text: `Microsoft Office 365 Installation Guide

System Requirements:
- Windows 10 or later / macOS 10.14 or later
- 4GB RAM minimum (8GB recommended)
- 10GB available disk space
- Internet connection required

Installation Steps:

1. Download Office 365
   - Visit office.com
   - Sign in with company credentials
   - Click "Install Office" button
   - Download the installer

2. Run Installation
   - Open downloaded file
   - Follow on-screen instructions
   - Enter product key if prompted
   - Wait for installation to complete (15-30 minutes)

3. Activate Office
   - Open any Office application
   - Sign in with company email
   - Verify activation status

Troubleshooting:
- Installation fails: Clear temp files and retry
- Activation issues: Contact IT support
- Performance problems: Update Windows/macOS

Priority: Medium
Category: Software
Tags: office365, installation, productivity`,
    metadata: {
      ticketCategory: 'Software',
      priority: 'Medium',
      resolutionTime: '45',
      tags: ['office365', 'installation', 'productivity'],
      uploadDate: '2024-01-16T14:20:00Z'
    }
  },
  {
    id: 'doc-3',
    name: 'Printer Setup and Configuration',
    text: `Network Printer Setup Guide

Supported Printers:
- HP LaserJet Pro Series
- Canon ImageCLASS Series
- Epson WorkForce Series

Setup Instructions:

1. Connect Printer to Network
   - Power on the printer
   - Connect ethernet cable or configure WiFi
   - Print network configuration page
   - Note the printer IP address

2. Install Printer on Windows
   - Open Settings > Devices > Printers & Scanners
   - Click "Add a printer or scanner"
   - Select "The printer that I want isn't listed"
   - Choose "Add a printer using TCP/IP address"
   - Enter printer IP address
   - Install printer drivers

3. Install Printer on macOS
   - Open System Preferences > Printers & Scanners
   - Click "+" to add printer
   - Select printer from list
   - Download and install drivers if needed

Common Issues:
- Printer not found: Check network connection
- Print jobs stuck: Restart print spooler
- Poor print quality: Clean print heads, check toner

Priority: Low
Category: Hardware
Tags: printer, setup, configuration`,
    metadata: {
      ticketCategory: 'Hardware',
      priority: 'Low',
      resolutionTime: '25',
      tags: ['printer', 'setup', 'configuration'],
      uploadDate: '2024-01-17T09:15:00Z'
    }
  },
  {
    id: 'doc-4',
    name: 'Security Best Practices - Password Management',
    text: `Password Security Best Practices

Password Requirements:
- Minimum 12 characters
- Mix of uppercase and lowercase letters
- Include numbers and special characters
- No dictionary words or personal information
- Change every 90 days

Password Manager Setup:

1. Choose a Password Manager
   - Recommended: LastPass, 1Password, Bitwarden
   - Company-approved solutions only
   - Enable two-factor authentication

2. Create Strong Master Password
   - Use passphrase method (4+ random words)
   - Never share master password
   - Store recovery codes securely

3. Migrate Existing Passwords
   - Import from browser
   - Update weak passwords
   - Enable auto-fill for convenience

Multi-Factor Authentication (MFA):
- Enable on all critical accounts
- Use authenticator app (not SMS)
- Keep backup codes secure

Security Tips:
- Never reuse passwords
- Beware of phishing emails
- Use unique passwords for each account
- Report suspicious activity immediately

Priority: High
Category: Security
Tags: password, security, mfa, authentication`,
    metadata: {
      ticketCategory: 'Security',
      priority: 'High',
      resolutionTime: '20',
      tags: ['password', 'security', 'mfa', 'authentication'],
      uploadDate: '2024-01-18T11:45:00Z'
    }
  },
  {
    id: 'doc-5',
    name: 'Email Configuration - Outlook Setup',
    text: `Microsoft Outlook Email Configuration

Account Setup:

1. Open Outlook
   - Launch Microsoft Outlook
   - Click "File" > "Add Account"
   - Enter company email address
   - Click "Connect"

2. Enter Credentials
   - Provide email password
   - Complete MFA if prompted
   - Wait for automatic configuration

3. Manual Configuration (if needed)
   Server Settings:
   - Incoming (IMAP): imap.company.com
   - Port: 993 (SSL/TLS)
   - Outgoing (SMTP): smtp.company.com
   - Port: 587 (STARTTLS)

Common Issues:

Cannot Send Emails:
- Check SMTP settings
- Verify internet connection
- Check email size limits
- Resolution Time: 10-15 minutes

Cannot Receive Emails:
- Check IMAP settings
- Verify mailbox not full
- Check spam filters
- Resolution Time: 10-20 minutes

Sync Issues:
- Restart Outlook
- Clear cache
- Rebuild search index
- Resolution Time: 15-30 minutes

Best Practices:
- Enable automatic updates
- Regular mailbox cleanup
- Use folders and rules
- Archive old emails

Priority: Medium
Category: Software
Tags: email, outlook, configuration, communication`,
    metadata: {
      ticketCategory: 'Software',
      priority: 'Medium',
      resolutionTime: '35',
      tags: ['email', 'outlook', 'configuration', 'communication'],
      uploadDate: '2024-01-19T13:30:00Z'
    }
  }
];

export const mockSearchResults = (query: string) => {
  const lowerQuery = query.toLowerCase();
  
  // Filter documents based on query
  const results = mockDocuments.filter(doc => 
    doc.name.toLowerCase().includes(lowerQuery) ||
    doc.text.toLowerCase().includes(lowerQuery) ||
    doc.metadata.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
    doc.metadata.ticketCategory.toLowerCase().includes(lowerQuery)
  );

  return results.length > 0 ? results : mockDocuments.slice(0, 3);
};

export const mockChatResponses = (question: string, documentText: string) => {
  const lowerQuestion = question.toLowerCase();
  
  // VPN related
  if (lowerQuestion.includes('vpn') || lowerQuestion.includes('connection')) {
    return {
      answer: `Based on the VPN troubleshooting guide, here are the key solutions:

1. **Check Basic Connectivity**: Ensure your internet connection is stable and working properly.

2. **Verify Credentials**: Make sure you're using the correct VPN username and password.

3. **Update VPN Client**: Ensure your VPN client software is up to date with the latest version.

4. **Firewall Settings**: Check that your firewall isn't blocking VPN connections. You may need to add an exception.

5. **Network Adapter Settings**: If experiencing frequent disconnects, disable power saving on your network adapter.

The typical resolution time for VPN issues is 15-30 minutes for basic connectivity problems, and up to 60 minutes for more complex disconnection issues.`,
      highlightedText: 'Check internet connectivity\nVerify VPN credentials\nEnsure VPN client is up to date'
    };
  }
  
  // Password/Security related
  if (lowerQuestion.includes('password') || lowerQuestion.includes('security')) {
    return {
      answer: `Here are the password security best practices from our documentation:

1. **Password Requirements**:
   - Minimum 12 characters
   - Mix of uppercase, lowercase, numbers, and special characters
   - No dictionary words or personal information
   - Change every 90 days

2. **Password Manager**:
   - Use company-approved password managers (LastPass, 1Password, or Bitwarden)
   - Enable two-factor authentication
   - Create a strong master password using the passphrase method

3. **Multi-Factor Authentication (MFA)**:
   - Enable on all critical accounts
   - Use authenticator app instead of SMS
   - Keep backup codes secure

4. **Security Tips**:
   - Never reuse passwords across accounts
   - Be vigilant about phishing emails
   - Report suspicious activity immediately

This is a high-priority security measure with an average implementation time of 20 minutes.`,
      highlightedText: 'Minimum 12 characters\nEnable two-factor authentication\nNever reuse passwords'
    };
  }
  
  // Printer related
  if (lowerQuestion.includes('printer') || lowerQuestion.includes('print')) {
    return {
      answer: `For printer setup and troubleshooting:

1. **Network Connection**:
   - Ensure printer is connected to the network (ethernet or WiFi)
   - Print network configuration page to get IP address

2. **Windows Installation**:
   - Go to Settings > Devices > Printers & Scanners
   - Add printer using TCP/IP address
   - Install appropriate drivers

3. **Common Issues**:
   - **Printer not found**: Check network connection and IP address
   - **Print jobs stuck**: Restart the print spooler service
   - **Poor quality**: Clean print heads and check toner levels

4. **Supported Models**:
   - HP LaserJet Pro Series
   - Canon ImageCLASS Series
   - Epson WorkForce Series

Average resolution time: 25 minutes. Priority: Low`,
      highlightedText: 'Connect printer to network\nAdd printer using TCP/IP address\nInstall printer drivers'
    };
  }
  
  // Email/Outlook related
  if (lowerQuestion.includes('email') || lowerQuestion.includes('outlook')) {
    return {
      answer: `For Outlook email configuration:

1. **Automatic Setup**:
   - Open Outlook and click File > Add Account
   - Enter your company email address
   - Complete MFA authentication if prompted

2. **Manual Configuration** (if automatic fails):
   - **Incoming (IMAP)**: imap.company.com, Port 993 (SSL/TLS)
   - **Outgoing (SMTP)**: smtp.company.com, Port 587 (STARTTLS)

3. **Common Issues**:
   - **Cannot send**: Check SMTP settings and internet connection (10-15 min)
   - **Cannot receive**: Verify IMAP settings and mailbox space (10-20 min)
   - **Sync issues**: Restart Outlook and clear cache (15-30 min)

4. **Best Practices**:
   - Enable automatic updates
   - Regular mailbox cleanup
   - Use folders and rules for organization

Priority: Medium | Category: Software`,
      highlightedText: 'Enter company email address\nComplete MFA authentication\nCheck SMTP and IMAP settings'
    };
  }
  
  // Office 365 related
  if (lowerQuestion.includes('office') || lowerQuestion.includes('installation') || lowerQuestion.includes('install')) {
    return {
      answer: `Microsoft Office 365 Installation Guide:

1. **System Requirements**:
   - Windows 10+ or macOS 10.14+
   - 4GB RAM minimum (8GB recommended)
   - 10GB available disk space
   - Internet connection required

2. **Installation Steps**:
   - Visit office.com and sign in with company credentials
   - Click "Install Office" button
   - Download and run the installer
   - Installation takes 15-30 minutes

3. **Activation**:
   - Open any Office application
   - Sign in with company email
   - Verify activation status

4. **Troubleshooting**:
   - Installation fails: Clear temp files and retry
   - Activation issues: Contact IT support
   - Performance problems: Update your operating system

Priority: Medium | Resolution Time: 45 minutes`,
      highlightedText: 'Visit office.com\nSign in with company credentials\nDownload and install'
    };
  }
  
  // Default response
  return {
    answer: `Based on the document, I can help you with various IT support topics including:

- **VPN and Network Connectivity**: Troubleshooting connection issues, performance optimization
- **Software Installation**: Office 365, application setup and configuration
- **Hardware Setup**: Printer configuration, peripheral devices
- **Security**: Password management, MFA setup, best practices
- **Email Configuration**: Outlook setup, troubleshooting send/receive issues

Please ask a specific question about any of these topics, and I'll provide detailed guidance from our knowledge base.

All our solutions include priority levels, estimated resolution times, and step-by-step instructions.`,
    highlightedText: ''
  };
};

export const mockAnalyticsData = {
  categoryData: [
    { category: 'Networking', count: 45, percentage: 30 },
    { category: 'Software', count: 35, percentage: 23 },
    { category: 'Hardware', count: 28, percentage: 19 },
    { category: 'Security', count: 25, percentage: 17 },
    { category: 'Access', count: 17, percentage: 11 },
  ],
  resolutionTimeData: [
    { month: 'Jan', time: 32, tickets: 45 },
    { month: 'Feb', time: 28, tickets: 52 },
    { month: 'Mar', time: 25, tickets: 48 },
    { month: 'Apr', time: 22, tickets: 55 },
    { month: 'May', time: 20, tickets: 58 },
    { month: 'Jun', time: 18, tickets: 62 },
  ],
  priorityData: [
    { priority: 'High', count: 42, color: '#EF4444' },
    { priority: 'Medium', count: 68, color: '#F59E0B' },
    { priority: 'Low', count: 40, color: '#10B981' },
  ],
  recentTickets: [
    {
      id: 'TKT-1001',
      title: 'VPN Connection Failed',
      category: 'Networking',
      priority: 'High',
      status: 'Resolved',
      time: '15 min',
      date: '2024-01-20'
    },
    {
      id: 'TKT-1002',
      title: 'Office 365 Installation',
      category: 'Software',
      priority: 'Medium',
      status: 'In Progress',
      time: '30 min',
      date: '2024-01-20'
    },
    {
      id: 'TKT-1003',
      title: 'Printer Not Responding',
      category: 'Hardware',
      priority: 'Low',
      status: 'Resolved',
      time: '20 min',
      date: '2024-01-19'
    },
    {
      id: 'TKT-1004',
      title: 'Password Reset Request',
      category: 'Security',
      priority: 'High',
      status: 'Resolved',
      time: '10 min',
      date: '2024-01-19'
    },
    {
      id: 'TKT-1005',
      title: 'Email Sync Issues',
      category: 'Software',
      priority: 'Medium',
      status: 'Resolved',
      time: '25 min',
      date: '2024-01-18'
    }
  ]
};
