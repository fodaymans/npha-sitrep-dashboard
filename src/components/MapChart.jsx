import React from 'react';

export default function MapChart() {
  // Data from the image - confirmed cases by district
  const districtData = [
    { name: 'Western Area Urban', cases: 2634.3, newCases: 0 },
    { name: 'Western Area Rural', cases: 932.5, newCases: 0 },
    { name: 'Karene', cases: 21.0, newCases: 0 },
    { name: 'Kambia', cases: 51.0, newCases: 0 },
    { name: 'Port Loko', cases: 172.0, newCases: 0 },
    { name: 'Bombali', cases: 262.0, newCases: 0 },
    { name: 'Moyamba', cases: 24.0, newCases: 0 },
    { name: 'Bo', cases: 81.2, newCases: 4 },
    { name: 'Bonthe', cases: 41.0, newCases: 0 },
    { name: 'Pujehun', cases: 13.0, newCases: 0 },
    { name: 'Tonkolili', cases: 58.0, newCases: 0 },
    { name: 'Falaba', cases: 21.0, newCases: 0 },
    { name: 'Koinadugu', cases: 67.1, newCases: 0 },
    { name: 'Kono', cases: 89.0, newCases: 0 },
    { name: 'Kenema', cases: 124.3, newCases: 0 },
    { name: 'Kailahun', cases: 15.0, newCases: 0 }
  ];

  const getColorByCases = (cases) => {
    if (cases <= 20) return 'bg-green-100';
    if (cases <= 60) return 'bg-green-200';
    if (cases <= 120) return 'bg-yellow-200';
    if (cases <= 250) return 'bg-orange-200';
    if (cases <= 900) return 'bg-red-200';
    return 'bg-red-600';
  };

  return (
    <div className="bg-white p-4 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4">Confirmed cases by district, 4th July 2025</h3>
      
      {/* Legend */}
      <div className="flex items-center justify-center mb-4 text-xs">
        <div className="flex items-center space-x-2">
          <span>District Confirmed Cases:</span>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-100 border"></div>
            <span>1-20</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-200 border"></div>
            <span>21-60</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-200 border"></div>
            <span>61-120</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-orange-200 border"></div>
            <span>121-250</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-200 border"></div>
            <span>251-900</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-600 border"></div>
            <span>901-3000</span>
          </div>
        </div>
      </div>

      {/* District Grid */}
      <div className="grid grid-cols-4 gap-2 text-xs">
        {districtData.map((district) => (
          <div
            key={district.name}
            className={`p-2 rounded border ${getColorByCases(district.cases)} hover:shadow-md transition-shadow`}
          >
            <div className="font-medium">{district.name}</div>
            <div>Cases: {district.cases}</div>
            {district.newCases > 0 && (
              <div className="text-red-600">New: {district.newCases} ↗</div>
            )}
          </div>
        ))}
      </div>

      {/* Attribution */}
      <div className="text-xs text-gray-500 mt-4 text-center">
        Source: World Health Organization
      </div>
    </div>
  );
} 