import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function WeeklyCasesChart() {
  // Data from the image - weekly cases from Week 51 to Week 27
  const weeklyData = [
    { week: 'W51', confirmed: 0, suspected: 0 },
    { week: 'W52', confirmed: 0, suspected: 0 },
    { week: 'W1', confirmed: 0, suspected: 0 },
    { week: 'W2', confirmed: 0, suspected: 0 },
    { week: 'W3', confirmed: 5, suspected: 10, note: 'Outbreak declared, IM setup, response started & surveillance heightened.' },
    { week: 'W4', confirmed: 8, suspected: 15 },
    { week: 'W5', confirmed: 12, suspected: 20 },
    { week: 'W6', confirmed: 15, suspected: 25 },
    { week: 'W7', confirmed: 18, suspected: 30 },
    { week: 'W8', confirmed: 20, suspected: 35 },
    { week: 'W9', confirmed: 25, suspected: 40 },
    { week: 'W10', confirmed: 35, suspected: 50 },
    { week: 'W11', confirmed: 45, suspected: 60 },
    { week: 'W12', confirmed: 60, suspected: 80 },
    { week: 'W13', confirmed: 80, suspected: 100 },
    { week: 'W14', confirmed: 100, suspected: 120 },
    { week: 'W15', confirmed: 150, suspected: 200 },
    { week: 'W16', confirmed: 250, suspected: 300 },
    { week: 'W17', confirmed: 350, suspected: 400 },
    { week: 'W18', confirmed: 450, suspected: 500 },
    { week: 'W19', confirmed: 600, suspected: 800, note: 'Peak week' },
    { week: 'W20', confirmed: 550, suspected: 750 },
    { week: 'W21', confirmed: 400, suspected: 600 },
    { week: 'W22', confirmed: 300, suspected: 450 },
    { week: 'W23', confirmed: 200, suspected: 350 },
    { week: 'W24', confirmed: 150, suspected: 250 },
    { week: 'W25', confirmed: 100, suspected: 200 },
    { week: 'W26', confirmed: 80, suspected: 150 },
    { week: 'W27', confirmed: 60, suspected: 140, note: 'EPI WK 27, 30th June - 6th July 2025' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border rounded shadow-lg">
          <p className="font-medium">{`Week: ${label}`}</p>
          <p className="text-red-600">{`Confirmed: ${payload[0].value}`}</p>
          <p className="text-blue-600">{`Suspected: ${payload[1].value}`}</p>
          <p className="text-gray-800">{`Total: ${payload[0].value + payload[1].value}`}</p>
          {data.note && <p className="text-xs text-gray-600 mt-1">{data.note}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-4 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4">Confirmed and suspected cases by week, 11th January - 4th July 2025</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="confirmed" stackId="a" fill="#ef4444" name="Confirmed" />
          <Bar dataKey="suspected" stackId="a" fill="#3b82f6" name="Suspected" />
        </BarChart>
      </ResponsiveContainer>

      <div className="text-xs text-gray-500 mt-2 text-center">
        Source: DHIS2
      </div>
    </div>
  );
} 