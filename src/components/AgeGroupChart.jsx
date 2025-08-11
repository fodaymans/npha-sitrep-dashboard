import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

export default function AgeGroupChart() {
  // Data from the image - cases by age group
  const ageGroupData = [
    { ageGroup: '0-4', cases: 20 },
    { ageGroup: '5-9', cases: 40 },
    { ageGroup: '10-14', cases: 60 },
    { ageGroup: '15-19', cases: 170 },
    { ageGroup: '20-24', cases: 530 },
    { ageGroup: '25-29', cases: 720 },
    { ageGroup: '30-34', cases: 550 },
    { ageGroup: '35-39', cases: 330 },
    { ageGroup: '40-44', cases: 270 },
    { ageGroup: '≥45', cases: 150 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded shadow-lg">
          <p className="font-medium">{`Age Group: ${label}`}</p>
          <p className="text-blue-600">{`Cases: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-4 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4">Mpox confirmed cases by Age group (%), 1st Jan - 4th July</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={ageGroupData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="ageGroup" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="cases" fill="#3b82f6">
            <LabelList dataKey="cases" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
} 