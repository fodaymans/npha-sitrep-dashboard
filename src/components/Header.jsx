import React from 'react';
import { generatePDFBlob } from '../utils/pdfGenerator';

export default function Header() {
  const handlePrint = () => {
    // Show email dialog instead of just printing
    sendEmail();
    // showEmailDialog();
  };

  const handleDownloadPDF = async () => {
    try {
      showSuccessMessage('Generating PDF for download...', 'info');
      
      // Get the dashboard element
      const dashboardElement = document.querySelector('.bg-white.min-h-screen');
      
      if (!dashboardElement) {
        alert('Dashboard element not found');
        return;
      }

      // Import the PDF generation function
      const { generateDashboardPDF } = await import('../utils/pdfGenerator');
      
      // Generate and download PDF
      await generateDashboardPDF(dashboardElement);
      
      showSuccessMessage('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error downloading PDF:', error);
      showSuccessMessage('Failed to download PDF', 'error');
    }
  };

  const showEmailDialog = () => {
    // Create email dialog
    const dialog = document.createElement('div');
    dialog.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    dialog.innerHTML = `
      <div class="bg-white rounded-lg p-6 w-96 max-w-md">
        <h3 class="text-lg font-semibold mb-4">Send Dashboard Report</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">To:</label>
            <input type="email" id="emailTo" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="recipient@example.com">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Subject:</label>
            <input type="text" id="emailSubject" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value="NPHA COVID-19 Situational Report (SITREP)">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Message:</label>
            <textarea id="emailMessage" rows="4" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Please find attached the latest NPHA COVID-19 Situational Report...">Please find attached the latest NPHA COVID-19 Situational Report (SITREP_150) for your review.

Best regards,
NPHA Team</textarea>
          </div>
          <div class="flex space-x-3 pt-4">
            <button onclick="sendEmail()" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Send Email
            </button>
            <button onclick="closeEmailDialog()" class="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
  };

  const closeEmailDialog = () => {
    const dialog = document.querySelector('.fixed.inset-0');
    if (dialog) {
      dialog.remove();
    }
  };

  const sendEmail = async () => {
    try {
      // Show loading message
      showSuccessMessage('Generating PDF...', 'info');
      
      // Get the dashboard element
      const dashboardElement = document.querySelector('.bg-white.min-h-screen');
      
      if (!dashboardElement) {
        alert('Dashboard element not found');
        return;
      }

      // Generate PDF blob
      const pdfBlob = await generatePDFBlob(dashboardElement);
      
      // Create email content
      const emailContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>NPHA COVID-19 Situational Report</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              line-height: 1.6; 
              color: #333; 
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header { 
              background-color: #1e40af; 
              color: white; 
              padding: 20px; 
              text-align: center; 
              border-radius: 8px 8px 0 0;
            }
            .content { 
              padding: 20px; 
              background-color: #f8f9fa;
              border-radius: 0 0 8px 8px;
            }
            .footer { 
              background-color: #f9fafb; 
              padding: 15px; 
              text-align: center; 
              border-top: 1px solid #e5e7eb; 
              margin-top: 20px;
              border-radius: 8px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>NPHA COVID-19 Situational Report</h1>
            <p>SitRep_150 - ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div class="content">
            <p>Dear Recipient,</p>
            
            <p>Please find attached the latest NPHA COVID-19 Situational Report (SITREP_150) for your review.</p>
            
            <p><strong>This report contains:</strong></p>
            <ul>
              <li>Current outbreak statistics</li>
              <li>Case data and trends</li>
              <li>Key highlights and metrics</li>
              <li>Vaccination data</li>
              <li>Activities and next steps</li>
            </ul>
            
            <p>Best regards,<br>
            <strong>NPHA Team</strong></p>
          </div>
          
          <div class="footer">
            <p><strong>National Public Health Agency (NPHA) - Sierra Leone</strong></p>
            <p>Generated on: ${new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</p>
          </div>
        </body>
        </html>
      `;

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('To', 'mansray0@gmail.com');
      formData.append('Html', emailContent);
      
      // Create file from blob and append to FormData
      const pdfFile = new File([pdfBlob], `NPHA_COVID19_SITREP_${new Date().toISOString().split('T')[0]}.pdf`, {
        type: 'application/pdf'
      });
      formData.append('Attachment', pdfFile);

      try {
        const response = await fetch('https://localhost:7096/api/Email/send', {
          method: 'POST',
          body: formData // Don't set Content-Type header, let browser set it with boundary
        });
    
        if (response.ok) {
          showSuccessMessage('PDF report sent successfully!');
        } else {
          const errorText = await response.text();
          console.error('Server error:', errorText);
          alert(`Failed to send email: ${errorText}`);
        }
      } catch (error) {
        console.error('Error sending email:', error);
        alert(`Failed to send email: ${error.message}`);
      }
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert(`Failed to generate PDF: ${error.message}`);
    }
  };
  

  const generateEmailContent = (subject, message) => {
    // Create HTML email content
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${subject}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .header { background-color: #1e40af; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; }
          .summary { background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; }
          .footer { background-color: #f9fafb; padding: 15px; text-align: center; border-top: 1px solid #e5e7eb; }
          .stat { display: inline-block; margin: 10px; padding: 10px; background-color: white; border-radius: 5px; min-width: 120px; text-align: center; }
          .stat-value { font-size: 24px; font-weight: bold; color: #1e40af; }
          .stat-label { font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>NPHA COVID-19 Situational Report (SITREP)</h1>
          <p>SitRep_150 - ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div class="content">
          <p>${message.replace(/\n/g, '<br>')}</p>
          
          <div class="summary">
            <h2>Dashboard Summary</h2>
            <div class="stat">
              <div class="stat-value">26</div>
              <div class="stat-label">Active Cases</div>
            </div>
            <div class="stat">
              <div class="stat-value">7.9%</div>
              <div class="stat-label">CFR</div>
            </div>
            <div class="stat">
              <div class="stat-value">24,980</div>
              <div class="stat-label">Confirmed Cases</div>
            </div>
            <div class="stat">
              <div class="stat-value">2,367</div>
              <div class="stat-label">Recoveries</div>
            </div>
          </div>
          
          <h3>Key Highlights:</h3>
          <ul>
            <li>Currently, <strong>5,188</strong> patients are on admission in various facilities</li>
            <li><strong>24,980</strong> New confirmed cases were reported from 4 districts</li>
            <li><strong>8,612</strong> contacts line-listed and in DHIS II</li>
            <li><strong>8,328</strong> completed 21 days monitoring since last exposure</li>
          </ul>
          
          <p><strong>Note:</strong> For the complete report with charts and detailed information, please visit the NPHA dashboard.</p>
        </div>
        
        <div class="footer">
          <p>Generated on: ${new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
          <p><strong>National Public Health Agency (NPHA) - Sierra Leone</strong></p>
        </div>
      </body>
      </html>
    `;
    
    return htmlContent;
  };

  const showSuccessMessage = (customMessage = 'Email sent successfully!', type = 'success') => {
    const message = document.createElement('div');
    let bgColor = 'bg-green-500';
    
    if (type === 'info') {
      bgColor = 'bg-blue-500';
    } else if (type === 'error') {
      bgColor = 'bg-red-500';
    }
    
    message.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50`;
    message.textContent = customMessage;
    document.body.appendChild(message);
    
    setTimeout(() => {
      message.remove();
    }, 3000);
  };

  // Add global functions for the dialog buttons
  React.useEffect(() => {
    window.sendEmail = sendEmail;
    window.closeEmailDialog = closeEmailDialog;
    
    return () => {
      delete window.sendEmail;
      delete window.closeEmailDialog;
    };
  }, []);






  return (
    <>
      {/* Original header image - shown only when printing */}
      <div className="print-show hidden">
        <div className="text-center mb-4">
          <div className="flex justify-center items-center">
            <img 
              src="/NPHA_header.jpg" 
              className="w-full max-w-4xl h-auto object-contain" 
              alt="NPHA Header" 
            />
          </div>
        </div>
      </div>

      {/* Filter header - hidden when printing */}
      <div className="bg-white border-b border-gray-200 mb-4 print-hide">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section - Logo and NPHA Text */}
          <div className="flex items-center space-x-3">
            <img 
              src="/nphalogo.png" 
              className="w-12 h-12 object-contain" 
              alt="NPHA Logo" 
            />
            <div className="text-2xl font-bold text-gray-800">NPHA</div>
          </div>

          {/* Middle Section - Form Elements and Buttons */}
          <div className="flex items-center space-x-4">
            {/* Start Date */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Start Date *</label>
              <div className="relative">
                <input 
                  type="text" 
                  value="06 / 10 / 2025" 
                  className="w-32 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  readOnly
                />
                <div className="absolute right-2 top-2 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* End Date */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">End Date *</label>
              <div className="relative">
                <input 
                  type="text" 
                  value="08 / 05 / 2025" 
                  className="w-32 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  readOnly
                />
                <div className="absolute right-2 top-2 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Select SitRep */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Select SitRep *</label>
              <input 
                type="text" 
                value="SitRep_149" 
                className="w-32 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                Search
              </button>
              <button 
                onClick={handlePrint}
                className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-700 transition-colors flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                <span>Email PDF</span>
              </button>
              <button 
                onClick={handleDownloadPDF}
                className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 transition-colors flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download PDF</span>
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors">
                Report
              </button>
            </div>
          </div>

          {/* Right Section - User Profile */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-brown-600 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-800">mkamara</span>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
  