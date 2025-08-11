import React from 'react';

export const generateEmailTemplate = (dashboardData) => {
  const {
    outbreakData = {},
    caseData = {},
    highlightsData = {},
    statsData = {},
    vaccinationData = {},
    visualizationData = {}
  } = dashboardData;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>NPHA COVID-19 Situational Report (SITREP)</title>
      <style>
        /* Reset and base styles */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8f9fa;
        }
        
        .email-container {
          max-width: 800px;
          margin: 0 auto;
          background-color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        /* Header styles */
        .header-section {
          background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
          color: white;
          padding: 20px;
          text-align: center;
        }
        
        .header-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
        }
        
        .header-logo img {
          width: 60px;
          height: 60px;
          margin-right: 15px;
        }
        
        .header-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 10px;
        }
        
        .header-subtitle {
          font-size: 16px;
          opacity: 0.9;
        }
        
        /* Outbreak table styles */
        .outbreak-table {
          background: white;
          margin: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .outbreak-header {
          background: #f8f9fa;
          padding: 15px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .outbreak-title {
          font-size: 20px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 5px;
        }
        
        .outbreak-subtitle {
          font-size: 14px;
          color: #6b7280;
        }
        
        .outbreak-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          padding: 20px;
        }
        
        .outbreak-item {
          display: flex;
          flex-direction: column;
        }
        
        .outbreak-label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 5px;
          text-transform: uppercase;
          font-weight: 600;
        }
        
        .outbreak-value {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
        }
        
        /* Cases table styles */
        .cases-section {
          margin: 20px;
        }
        
        .cases-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .cases-table th {
          background: #f8f9fa;
          padding: 12px;
          text-align: left;
          font-weight: 600;
          color: #374151;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .cases-table td {
          padding: 12px;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .cases-table tr:last-child td {
          border-bottom: none;
        }
        
        /* Grid layout for highlights and stats */
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px;
        }
        
        @media (max-width: 600px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
        
        /* Highlights section */
        .highlights-card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .highlights-header {
          background: #f8f9fa;
          padding: 15px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .highlights-title {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
        }
        
        .highlights-content {
          padding: 20px;
        }
        
        .highlight-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .highlight-item:last-child {
          border-bottom: none;
        }
        
        .highlight-label {
          font-size: 14px;
          color: #6b7280;
        }
        
        .highlight-value {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
        }
        
        /* Stats cards */
        .stats-card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .stats-header {
          background: #f8f9fa;
          padding: 15px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .stats-title {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
        }
        
        .stats-content {
          padding: 20px;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        
        .stat-item {
          text-align: center;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 6px;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: bold;
          color: #1e40af;
          margin-bottom: 5px;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
          text-transform: uppercase;
          font-weight: 600;
        }
        
        /* Charts section */
        .charts-section {
          margin: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .charts-header {
          background: #f8f9fa;
          padding: 15px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .charts-title {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
        }
        
        .charts-content {
          padding: 20px;
          text-align: center;
        }
        
        .chart-placeholder {
          background: #f3f4f6;
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          padding: 40px;
          color: #6b7280;
          font-style: italic;
        }
        
        /* Activity sections */
        .activity-section {
          margin: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .activity-header {
          background: #f8f9fa;
          padding: 15px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .activity-title {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
        }
        
        .activity-content {
          padding: 20px;
        }
        
        /* Footer */
        .email-footer {
          background: #f8f9fa;
          padding: 20px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
          margin-top: 20px;
        }
        
        .footer-text {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 5px;
        }
        
        .footer-brand {
          font-size: 14px;
          font-weight: bold;
          color: #1f2937;
        }
        
        /* Utility classes */
        .text-center { text-align: center; }
        .text-left { text-align: left; }
        .text-right { text-align: right; }
        .font-bold { font-weight: bold; }
        .text-blue { color: #1e40af; }
        .text-gray { color: #6b7280; }
        .text-green { color: #059669; }
        .text-red { color: #dc2626; }
        .text-orange { color: #ea580c; }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Header Section -->
        <div class="header-section">
          <div class="header-logo">
            <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iOCIgZmlsbD0iI2ZmZiIvPgo8dGV4dCB4PSIzMCIgeT0iMzUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZTQwYWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk5QSEE8L3RleHQ+Cjwvc3ZnPgo=" alt="NPHA Logo" />
            <div>
              <div class="header-title">NPHA</div>
              <div class="header-subtitle">National Public Health Agency</div>
            </div>
          </div>
          <div class="header-subtitle">COVID-19 Situational Report (SITREP_150)</div>
        </div>

        <!-- Outbreak Table -->
        <div class="outbreak-table">
          <div class="outbreak-header">
            <div class="outbreak-title">COVID-19 Situational Report (SITREP)</div>
            <div class="outbreak-subtitle">SitRep_150</div>
          </div>
          <div class="outbreak-grid">
            <div class="outbreak-item">
              <div class="outbreak-label">Outbreak Name</div>
              <div class="outbreak-value">${outbreakData.outbreakName || 'COVID-19'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Country Affected</div>
              <div class="outbreak-value">${outbreakData.countryAffected || 'Sierra Leone'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Date/Time Report</div>
              <div class="outbreak-value">${outbreakData.dateTimeReport || '15th December 2024'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Investigation Start Date</div>
              <div class="outbreak-value">${outbreakData.investigationStartDate || '20th December 2024'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Prepared By</div>
              <div class="outbreak-value">${outbreakData.preparedBy || 'Incident Manager – Dr Sarah Johnson'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Status</div>
              <div class="outbreak-value">${outbreakData.status || 'Level 2'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Activation Date</div>
              <div class="outbreak-value">${outbreakData.activationDate || '22nd December 2025'}</div>
            </div>
            <div class="outbreak-item">
              <div class="outbreak-label">Frequency of Report</div>
              <div class="outbreak-value">${outbreakData.frequencyOfReport || 'Daily'}</div>
            </div>
          </div>
        </div>

        <!-- Cases Table -->
        <div class="cases-section">
          <table class="cases-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>New</th>
                <th>Cumulative</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Suspected</strong></td>
                <td>${caseData.new?.suspected || 1250}</td>
                <td>${caseData.cumulative?.suspected || 15800}</td>
              </tr>
              <tr>
                <td><strong>Confirmed</strong></td>
                <td>${caseData.new?.confirmed || 3420}</td>
                <td>${caseData.cumulative?.confirmed || 28400}</td>
              </tr>
              <tr>
                <td><strong>Death</strong></td>
                <td>${caseData.new?.death || 45}</td>
                <td>${caseData.cumulative?.death || 306}</td>
              </tr>
              <tr>
                <td><strong>Recovery</strong></td>
                <td>${caseData.new?.recovery || 1890}</td>
                <td>${caseData.cumulative?.recovery || 425}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Dashboard Grid -->
        <div class="dashboard-grid">
          <!-- Highlights -->
          <div class="highlights-card">
            <div class="highlights-header">
              <div class="highlights-title">Key Highlights</div>
            </div>
            <div class="highlights-content">
              <div class="highlight-item">
                <div class="highlight-label">Patients on Admission</div>
                <div class="highlight-value">${highlightsData.patientsOnAdmission || 5188}</div>
              </div>
              <div class="highlight-item">
                <div class="highlight-label">New Confirmed Cases</div>
                <div class="highlight-value">${highlightsData.newConfirmedCases || 24980}</div>
              </div>
              <div class="highlight-item">
                <div class="highlight-label">Contacts Line Listed</div>
                <div class="highlight-value">${highlightsData.contactsLineListed || 8612}</div>
              </div>
              <div class="highlight-item">
                <div class="highlight-label">Completed Monitoring</div>
                <div class="highlight-value">${highlightsData.completedMonitoring || 8328}</div>
              </div>
              <div class="highlight-item">
                <div class="highlight-label">Cumulative Deaths</div>
                <div class="highlight-value">${highlightsData.cumulative?.deaths || 25}</div>
              </div>
              <div class="highlight-item">
                <div class="highlight-label">CFR (%)</div>
                <div class="highlight-value">${highlightsData.cumulative?.cfr || 0.6}%</div>
              </div>
            </div>
          </div>

          <!-- Stats Cards -->
          <div class="stats-card">
            <div class="stats-header">
              <div class="stats-title">Statistics Summary</div>
            </div>
            <div class="stats-content">
              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-value">${statsData.activeCases || 36}</div>
                  <div class="stat-label">Active Cases</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">${statsData.cfr || 7.9}%</div>
                  <div class="stat-label">CFR</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">${statsData.confirmedCases?.total || 24980}</div>
                  <div class="stat-label">Confirmed Cases</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">${statsData.recoveries || 236}</div>
                  <div class="stat-label">Recoveries</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">${statsData.vaccinated?.total || 37941}</div>
                  <div class="stat-label">Vaccinated</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">${statsData.healthcareWorkers || 12288}</div>
                  <div class="stat-label">Healthcare Workers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="charts-section">
          <div class="charts-header">
            <div class="charts-title">Data Visualizations</div>
          </div>
          <div class="charts-content">
            <div class="chart-placeholder">
              Charts and graphs would be displayed here in the interactive dashboard.
              <br>For detailed visualizations, please visit the NPHA dashboard.
            </div>
          </div>
        </div>

        <!-- Activity Sections -->
        <div class="activity-section">
          <div class="activity-header">
            <div class="activity-title">Activities & Next Steps</div>
          </div>
          <div class="activity-content">
            <p style="margin-bottom: 15px; color: #374151;">
              The NPHA continues to monitor the COVID-19 situation and implement necessary public health measures.
            </p>
            <ul style="color: #374151; padding-left: 20px;">
              <li style="margin-bottom: 8px;">Enhanced surveillance and contact tracing activities</li>
              <li style="margin-bottom: 8px;">Continued vaccination campaigns across all districts</li>
              <li style="margin-bottom: 8px;">Public health education and awareness programs</li>
              <li style="margin-bottom: 8px;">Healthcare facility capacity strengthening</li>
            </ul>
          </div>
        </div>

        <!-- Footer -->
        <div class="email-footer">
          <div class="footer-text">
            Generated on: ${new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          <div class="footer-brand">National Public Health Agency (NPHA) - Sierra Leone</div>
          <div class="footer-text" style="margin-top: 10px;">
            This is an automated report. For questions or concerns, please contact the NPHA team.
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

export default generateEmailTemplate;
