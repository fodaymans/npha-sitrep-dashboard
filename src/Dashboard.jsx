import { useState, useRef } from "react";
import { Calendar, Search, Printer, FileText } from "lucide-react";
import DataVisualizations from "./DataVisualizations";

export default function Dashboard() {
  const [startDate, setStartDate] = useState("2025-08-05");
  const [endDate, setEndDate] = useState("2025-08-05");
  const [sitrep, setSitrep] = useState("All");
  const dashboardRef = useRef(null);

  const handlePrint = () => {
    const printContent = dashboardRef.current;
    const originalContents = document.body.innerHTML;
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>NPHA Dashboard Report</title>
          <style>
            @media print {
              body { margin: 0; padding: 20px; }
              .no-print { display: none !important; }
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #1e40af; color: white; }
              .bg-white { background-color: white !important; }
              .shadow { box-shadow: none !important; }
              .rounded-lg { border-radius: 0 !important; }
              .p-4 { padding: 10px !important; }
              .mb-6 { margin-bottom: 20px !important; }
              .grid { display: block !important; }
              .grid > * { margin-bottom: 20px !important; }
              .text-sm { font-size: 12px !important; }
              .text-lg { font-size: 16px !important; }
              .text-xl { font-size: 18px !important; }
              .text-3xl { font-size: 24px !important; }
              .font-bold { font-weight: bold !important; }
              .font-semibold { font-weight: 600 !important; }
              .text-gray-800 { color: #1f2937 !important; }
              .text-blue-600 { color: #2563eb !important; }
              .text-red-600 { color: #dc2626 !important; }
              .text-green-600 { color: #16a34a !important; }
              .text-yellow-600 { color: #ca8a04 !important; }
              .bg-blue-900 { background-color: #1e3a8a !important; }
              .bg-green-500 { background-color: #22c55e !important; }
              .bg-yellow-500 { background-color: #eab308 !important; }
              .text-white { color: white !important; }
              .border-t { border-top: 1px solid #e5e7eb !important; }
              .space-y-6 > * + * { margin-top: 20px !important; }
              .gap-4 > * { margin-bottom: 10px !important; }
              .gap-6 > * { margin-bottom: 15px !important; }
              .overflow-hidden { overflow: visible !important; }
              .min-h-screen { min-height: auto !important; }
              .bg-gray-50 { background-color: white !important; }
              .p-4 { padding: 10px !important; }
              .mb-6 { margin-bottom: 20px !important; }
              .flex { display: block !important; }
              .justify-between { text-align: center !important; }
              .items-center { vertical-align: middle !important; }
              .space-x-4 > * { margin-right: 10px !important; }
              .space-x-2 > * { margin-right: 5px !important; }
              .h-12 { height: 48px !important; }
              .w-10 { width: 40px !important; }
              .h-10 { height: 40px !important; }
              .rounded-full { border-radius: 50% !important; }
              .border { border: 1px solid #d1d5db !important; }
              .font-medium { font-weight: 500 !important; }
              .grid-cols-4 { display: block !important; }
              .grid-cols-4 > * { margin-bottom: 10px !important; }
              .grid-cols-2 { display: block !important; }
              .grid-cols-2 > * { margin-bottom: 10px !important; }
              .grid-cols-1 { display: block !important; }
              .lg\\:grid-cols-2 { display: block !important; }
              .md\\:grid-cols-2 { display: block !important; }
              .block { display: block !important; }
              .mt-1 { margin-top: 5px !important; }
              .w-full { width: 100% !important; }
              .rounded-lg { border-radius: 0 !important; }
              .border-gray-300 { border: 1px solid #d1d5db !important; }
              .shadow-sm { box-shadow: none !important; }
              .px-4 { padding-left: 10px !important; padding-right: 10px !important; }
              .py-2 { padding-top: 5px !important; padding-bottom: 5px !important; }
              .bg-blue-600 { background-color: #2563eb !important; }
              .bg-gray-700 { background-color: #374151 !important; }
              .bg-green-600 { background-color: #16a34a !important; }
              .flex { display: inline-block !important; }
              .items-center { vertical-align: middle !important; }
              .space-x-1 > * { margin-right: 2px !important; }
              .overflow-hidden { overflow: visible !important; }
              .border-collapse { border-collapse: collapse !important; }
              .text-left { text-align: left !important; }
              .px-4 { padding-left: 10px !important; padding-right: 10px !important; }
              .py-2 { padding-top: 5px !important; padding-bottom: 5px !important; }
              .list-disc { list-style-type: disc !important; }
              .pl-5 { padding-left: 20px !important; }
              .space-y-1 > * { margin-bottom: 5px !important; }
              .p-6 { padding: 15px !important; }
              .shadow { box-shadow: none !important; }
              .space-y-6 > * { margin-bottom: 20px !important; }
              .min-w-full { min-width: 100% !important; }
              .divide-y { border-top: 1px solid #e5e7eb !important; }
              .divide-gray-200 { border-color: #e5e7eb !important; }
              .bg-gray-50 { background-color: #f9fafb !important; }
              .px-6 { padding-left: 15px !important; padding-right: 15px !important; }
              .py-3 { padding-top: 8px !important; padding-bottom: 8px !important; }
              .text-xs { font-size: 10px !important; }
              .font-medium { font-weight: 500 !important; }
              .text-gray-500 { color: #6b7280 !important; }
              .uppercase { text-transform: uppercase !important; }
              .tracking-wider { letter-spacing: 0.05em !important; }
              .whitespace-nowrap { white-space: nowrap !important; }
              .text-gray-900 { color: #111827 !important; }
              .text-gray-500 { color: #6b7280 !important; }
              .inline-flex { display: inline-block !important; }
              .px-2 { padding-left: 5px !important; padding-right: 5px !important; }
              .py-1 { padding-top: 2px !important; padding-bottom: 2px !important; }
              .text-xs { font-size: 10px !important; }
              .font-semibold { font-weight: 600 !important; }
              .rounded-full { border-radius: 9999px !important; }
              .bg-red-100 { background-color: #fee2e2 !important; }
              .text-red-800 { color: #991b1b !important; }
              .bg-green-100 { background-color: #dcfce7 !important; }
              .text-green-800 { color: #166534 !important; }
              .overflow-x-auto { overflow: visible !important; }
              .ResponsiveContainer { width: 100% !important; height: auto !important; }
              .recharts-wrapper { width: 100% !important; height: auto !important; }
              .recharts-surface { width: 100% !important; height: auto !important; }
              svg { width: 100% !important; height: auto !important; }
              .recharts-cartesian-grid-horizontal line, .recharts-cartesian-grid-vertical line { stroke: #e5e7eb !important; }
              .recharts-text { font-size: 12px !important; }
              .recharts-legend-item-text { font-size: 12px !important; }
              .recharts-tooltip-wrapper { display: none !important; }
              .recharts-legend { font-size: 12px !important; }
              .recharts-bar-rectangle { fill: #1e40af !important; }
              .recharts-pie-sector { fill: #3b82f6 !important; }
              .recharts-line-curve { stroke: #10b981 !important; }
            }
            body { font-family: Arial, sans-serif; }
            .print-header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #1e40af; padding-bottom: 10px; }
            .print-header h1 { color: #1e40af; margin: 0; }
            .print-header p { color: #6b7280; margin: 5px 0; }
            .print-section { margin-bottom: 20px; }
            .print-section h2 { color: #1e40af; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; }
            .print-table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
            .print-table th, .print-table td { border: 1px solid #d1d5db; padding: 8px; text-align: left; }
            .print-table th { background-color: #1e40af; color: white; }
            .print-metrics { display: flex; justify-content: space-around; margin: 20px 0; }
            .print-metric { text-align: center; padding: 15px; border: 1px solid #d1d5db; }
            .print-metric .number { font-size: 24px; font-weight: bold; color: #1e40af; }
            .print-metric .label { font-size: 14px; color: #6b7280; }
          </style>
        </head>
        <body>
          <div class="print-header">
            <h1>NPHA Dashboard Report</h1>
            <p>Generated on: ${new Date().toLocaleDateString()}</p>
            <p>Date Range: ${startDate} to ${endDate} | SitRep: ${sitrep}</p>
          </div>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    
    // Wait for content to load then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };

  return (
    <div ref={dashboardRef} className="min-h-screen bg-gray-50 p-4">
      <div className="flex justify-between items-center mb-6 no-print">
        <div className="flex items-center space-x-4">
          <img src="/logo.svg" alt="NPHA Logo" className="h-12" />
          <span className="text-xl font-bold">NPHA</span>
        </div>
        <div className="flex items-center space-x-2">
          <img src="/avatar.svg" alt="user" className="w-10 h-10 rounded-full border" />
          <span className="font-medium">mkamara</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6 no-print">
        <div>
          <label className="block text-sm font-medium">Start Date *</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm"/>
        </div>
        <div>
          <label className="block text-sm font-medium">End Date *</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm"/>
        </div>
        <div>
          <label className="block text-sm font-medium">Select SitRep *</label>
          <select value={sitrep} onChange={(e) => setSitrep(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm">
            <option>All</option>
            <option>SitRep1</option>
          </select>
        </div>
        <div className="flex items-end space-x-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-1">
            <Search size={16} /> <span>Search</span>
          </button>
          <button onClick={handlePrint} className="px-4 py-2 bg-gray-700 text-white rounded-lg flex items-center space-x-1">
            <Printer size={16} /> <span>Print</span>
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center space-x-1">
            <FileText size={16} /> <span>Report</span>
          </button>
        </div>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-4 py-2 text-left">NA</th>
              <th className="px-4 py-2 text-left">SitRep#</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Outbreak Name", "NA", "Country affected", "NA"],
              ["Date & Time of report", "NA", "Investigation start date", "NA"],
              ["Prepared by", "Incident Manager – NA", "", ""],
              ["Status (activation level)", "NA", "Activation date", "NA"],
              ["Frequency of report", "NA", "", ""],
            ].map((row, idx) => (
              <tr key={idx} className="border-t">
                <td className="px-4 py-2">{row[0]}: {row[1]}</td>
                <td className="px-4 py-2">{row[2]} {row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-4 py-2">Cases</th>
              <th className="px-4 py-2">Suspected</th>
              <th className="px-4 py-2">Confirmed</th>
              <th className="px-4 py-2">Death</th>
              <th className="px-4 py-2">Recovery</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="px-4 py-2 font-medium">New</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
            </tr>
            <tr className="border-t">
              <td className="px-4 py-2 font-medium">Cumulative</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
              <td className="px-4 py-2">NA</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h2 className="font-bold text-lg mb-2">Highlights</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>Currently, NA patients are on admission in various facilities...</li>
          <li>NA</li>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-green-500 text-white rounded-lg p-6 shadow">
          <p className="text-xl font-bold">26</p>
          <p>Active Cases</p>
        </div>
        <div className="bg-yellow-500 text-white rounded-lg p-6 shadow">
          <p className="text-xl font-bold">7.9%</p>
          <p>CFR</p>
        </div>
      </div>

      {/* Data Visualizations */}
      <DataVisualizations />
    </div>
  );
}
