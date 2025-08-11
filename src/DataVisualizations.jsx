import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Area } from 'recharts';

export default function DataVisualizations({ visualizationData = {} }) {
  // Default values if no data is provided
  const defaultData = {
    summaryCards: {
      cumulativeConfirmedCases: 4048,
      newConfirmedCases: 24
    }
  };

  // Merge provided data with defaults
  const data = { ...defaultData, ...visualizationData };

  // District data for the map
  const districtData = [
    { name: 'Western Area Urban', confirmed: 2376, newCases: 8 },
    { name: 'Western Area Rural', confirmed: 809, newCases: 10 },
    { name: 'Karene', confirmed: 10, newCases: 0 },
    { name: 'Kambia', confirmed: 41, newCases: 0 },
    { name: 'Port Loko', confirmed: 150, newCases: 0 },
    { name: 'Bombali', confirmed: 234, newCases: 1 },
    { name: 'Moyamba', confirmed: 19, newCases: 0 },
    { name: 'Bonthe', confirmed: 33, newCases: 3 },
    { name: 'Falaba', confirmed: 13, newCases: 0 },
    { name: 'Koinadugu', confirmed: 56, newCases: 0 },
    { name: 'Kono', confirmed: 66, newCases: 1 },
    { name: 'Tonkolili', confirmed: 44, newCases: 1 },
    { name: 'Kenema', confirmed: 101, newCases: 0 },
    { name: 'Kailahun', confirmed: 14, newCases: 0 },
    { name: 'Bo', confirmed: 70, newCases: 0 },
    { name: 'Pujehun', confirmed: 12, newCases: 0 }
  ];

  // Weekly data for stacked bar chart
  const weeklyData = [
    { week: 'WK 1', confirmed: 91, suspected: 50, total: 141 },
    { week: 'WK 2', confirmed: 44, suspected: 21, total: 65 },
    { week: 'WK 3', confirmed: 82, suspected: 35, total: 117 },
    { week: 'WK 4', confirmed: 53, suspected: 81, total: 134 },
    { week: 'WK 5', confirmed: 29, suspected: 58, total: 87 },
    { week: 'WK 6', confirmed: 42, suspected: 134, total: 176 },
    { week: 'WK 7', confirmed: 38, suspected: 101, total: 139 },
    { week: 'WK 8', confirmed: 22, suspected: 112, total: 134 },
    { week: 'WK 9', confirmed: 70, suspected: 98, total: 168 }
  ];

  // Age group data
  const ageGroupData = [
    { ageGroup: '0-4', cases: 8 },
    { ageGroup: '5-9', cases: 15 },
    { ageGroup: '10-14', cases: 22 },
    { ageGroup: '15-19', cases: 18 },
    { ageGroup: '20-24', cases: 30 },
    { ageGroup: '25-29', cases: 25 },
    { ageGroup: '30-34', cases: 20 },
    { ageGroup: '35-39', cases: 10 },
    { ageGroup: '40-44', cases: 6 },
    { ageGroup: '45+', cases: 12 }
  ];

  // Gender distribution data
  const genderData = [
    { name: 'Male', value: 55, color: '#3b82f6' },
    { name: 'Female', value: 45, color: '#f97316' }
  ];

  const COLORS = ['#3b82f6', '#f97316'];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Cumulative Confirmed Cases</h3>
          <p className="text-3xl font-bold text-blue-600">{data.summaryCards.cumulativeConfirmedCases.toLocaleString()}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">New Confirmed Cases</h3>
          <p className="text-3xl font-bold text-red-600">{data.summaryCards.newConfirmedCases.toLocaleString()}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* District Cases - Bar Chart (Map Alternative) */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">District Confirmed Cases</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={districtData.slice(0, 8)} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={10} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="confirmed" fill="#1e40af" name="Confirmed Cases" />
              <Bar dataKey="newCases" fill="#f59e0b" name="New Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Cases - Stacked Bar Chart */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Confirmed and Suspected Cases by Week</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={weeklyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="confirmed" stackId="a" fill="#ef4444" name="Confirmed" />
              <Bar dataKey="suspected" stackId="a" fill="#3b82f6" name="Suspected" />
              <Line type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2} name="Total" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Age Group Distribution */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Cases by Age Group</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ageGroupData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ageGroup" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cases" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {genderData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* District Table */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">District-wise Case Details</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">District</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confirmed Cases</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Daily New Cases</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {districtData.map((district, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{district.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{district.confirmed}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      district.newCases > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {district.newCases > 0 ? `+${district.newCases}` : '0'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 