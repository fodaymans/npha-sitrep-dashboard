# NPHA COVID-19 Dashboard

A comprehensive React-based dashboard for the National Public Health Agency (NPHA) of Sierra Leone, providing real-time COVID-19 situational reports and data visualization.

## 🏥 Features

- **Real-time Data Visualization**: Interactive charts and graphs for COVID-19 statistics
- **Situational Reports**: Comprehensive SITREP generation with outbreak information
- **PDF Export**: Generate and email professional PDF reports
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional UI**: Government-standard design with NPHA branding

## 📊 Dashboard Components

- **Outbreak Information Table**: Complete outbreak details and metadata
- **Cases Statistics**: New and cumulative case data
- **Key Highlights**: Important metrics and insights
- **Statistics Summary**: Visual stat cards with key numbers
- **Data Visualizations**: Charts and graphs for trend analysis
- **Activities & Next Steps**: Ongoing activities and future plans

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/npha-covid-dashboard.git
   cd npha-covid-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the dashboard

## 📧 Email & PDF Features

### PDF Generation
- Click "Download PDF" to save the current dashboard as a PDF
- Click "Email PDF" to send the dashboard as a PDF attachment via email
- Professional formatting optimized for print and email

### Email Integration
- Sends PDF reports as email attachments
- Professional HTML email templates
- Configurable recipient addresses

## 🛠️ Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **PDF Generation**: html2pdf.js
- **Charts**: Chart.js (if implemented)
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Main header with controls
│   ├── OutbreakTable.jsx
│   ├── CasesTable.jsx
│   ├── Highlights.jsx
│   ├── StatsCards.jsx
│   ├── ChartsRow.jsx
│   └── ...
├── utils/
│   └── pdfGenerator.js # PDF generation utilities
├── App.jsx             # Main application component
└── main.jsx           # Application entry point
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_URL=https://localhost:7096
VITE_EMAIL_ENDPOINT=/api/Email/send
```

### Backend Integration
The dashboard integrates with a .NET backend API for email functionality:
- Email endpoint: `POST /api/Email/send`
- Supports file attachments via `IFormFile`
- Multipart form data handling

## 📱 Usage

### Dashboard Navigation
1. **Date Selection**: Choose start and end dates for data filtering
2. **SITREP Selection**: Select specific situational report numbers
3. **Data Viewing**: Browse through various dashboard sections
4. **Export Options**: Download or email PDF reports

### PDF Export
1. Click "Download PDF" for local download
2. Click "Email PDF" to send via email
3. PDFs include all dashboard data and visualizations
4. Professional formatting for official reports

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is developed for the National Public Health Agency (NPHA) of Sierra Leone.

## 👥 Team

- **Development**: NPHA IT Team
- **Design**: NPHA Communications Team
- **Data**: NPHA Epidemiology Team

## 📞 Support

For technical support or questions about the dashboard:
- Email: admin@npha.gov.sl
- Phone: +232 XX XXX XXX

## 🔄 Updates

- **v1.0.0**: Initial release with basic dashboard functionality
- **v1.1.0**: Added PDF export and email features
- **v1.2.0**: Enhanced data visualization and responsive design

---

**National Public Health Agency (NPHA) - Sierra Leone**
*Protecting Public Health Through Data-Driven Insights* 