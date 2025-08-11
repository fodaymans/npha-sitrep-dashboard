

export default function StatsCards({ statsData = {} }) {
  // Default values if no data is provided
  const defaultData = {
    activeCases: 26,
    cfr: 7.9,
    confirmedCases: {
      total: 24980,
      male: null,
      female: null
    },
    recoveries: 2367,
    vaccinated: {
      total: 37941,
      male: null,
      female: null
    },
    healthcareWorkers: 12288,
    contacts: 12288,
    highRiskGroups: null,
    ageGroup15to24: null
  };

  // Merge provided data with defaults
  const data = { ...defaultData, ...statsData };

  // Helper function to format numbers with commas
  const formatNumber = (num) => {
    if (num === null || num === undefined) return 'NA';
    return num.toLocaleString();
  };

  // Helper function to format gender breakdown
  const formatGenderBreakdown = (male, female) => {
    const maleStr = male !== null ? male.toLocaleString() : 'NA';
    const femaleStr = female !== null ? female.toLocaleString() : 'NA';
    return `(M: ${maleStr} / F: ${femaleStr})`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-2">
      {/* Top Summary Boxes */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-green-500 text-white p-2 text-center rounded-lg">
          <p className="text-2xl font-bold">{formatNumber(data.activeCases)}</p>
          <p className="text-sm">Active Cases</p>
        </div>
        <div className="bg-yellow-400 text-black p-2 text-center rounded-lg">
          <p className="text-2xl font-bold">{data.cfr}%</p>
          <p className="text-sm">CFR</p>
        </div>
      </div>

      {/* Bottom Data Table */}
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-gray-200">
          <span className="text-gray-700">Confirmed Cases (Total)</span>
          <span className="text-gray-600">
            {formatNumber(data.confirmedCases.total)} {formatGenderBreakdown(data.confirmedCases.male, data.confirmedCases.female)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-200">
          <span className="text-gray-700">Recoveries</span>
          <span className="text-gray-600">{formatNumber(data.recoveries)}</span>
        </div>
        <div className="flex justify-between items-center py-1 border-b border-gray-200">
          <span className="text-gray-700">Vaccinated (Total)</span>
          <span className="text-gray-600">
            {formatNumber(data.vaccinated.total)} {formatGenderBreakdown(data.vaccinated.male, data.vaccinated.female)}
          </span>
        </div>
        <div className="flex justify-between items-center py-1 border-b border-gray-200">
          <span className="text-gray-700">Healthcare Workers</span>
          <span className="text-gray-600">{formatNumber(data.healthcareWorkers)}</span>
        </div>
        <div className="flex justify-between items-center py-1 border-b border-gray-200">
          <span className="text-gray-700">Contacts</span>
          <span className="text-gray-600">{formatNumber(data.contacts)}</span>
        </div>
        <div className="flex justify-between items-center py-1 border-b border-gray-200">
          <span className="text-gray-700">High-risk groups</span>
          <span className="text-gray-600">{formatNumber(data.highRiskGroups)}</span>
        </div>
        <div className="flex justify-between items-center py-1">
          <span className="text-gray-700">Age Group 15-24</span>
          <span className="text-gray-600">{formatNumber(data.ageGroup15to24)}</span>
        </div>
      </div>
    </div>
  );
}
  