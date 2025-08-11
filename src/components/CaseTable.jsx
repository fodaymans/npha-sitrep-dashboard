


export default function CasesTable({ caseData = {} }) {
    // Default values if no data is provided
    const defaultData = {
      new: {
        suspected: 7051,
        confirmed: 24980,
        death: 261,
        recovery: 2367
      },
      cumulative: {
        suspected: 7051,
        confirmed: 24980,
        death: 261,
        recovery: 2367
      }
    };

    // Merge provided data with defaults
    const data = { ...defaultData, ...caseData };

    const rows = [
      { label: "New", ...data.new },
      { label: "Cumulative", ...data.cumulative },
    ];

    return (
      <table className="w-full border border-gray-200 text-sm">
        <thead className="bg-blue-800 text-white">
          <tr>
            <th className="p-3 text-center font-medium">Cases</th>
            <th className="p-3 text-center font-medium">Suspected</th>
            <th className="p-3 text-center font-medium">Confirmed</th>
            <th className="p-3 text-center font-medium">Death</th>
            <th className="p-3 text-center font-medium">Recovery</th>
          </tr>
          <tr className="bg-blue-800 text-white">
            <td className="p-2"></td>
            <td className="p-2 text-center">
             
            </td>
            <td className="p-2 text-center">
             
            </td>
            <td className="p-2 text-center">
             
            </td>
            <td className="p-2 text-center">
             
            </td>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b ${i % 2 === 0 ? 'bg-white' : 'bg-blue-50'}`}>
              <td className="p-3 font-medium text-left">{r.label}</td>
              <td className="p-3 text-center">{r.suspected.toLocaleString()}</td>
              <td className="p-3 text-center">{r.confirmed.toLocaleString()}</td>
              <td className="p-3 text-center">{r.death.toLocaleString()}</td>
              <td className="p-3 text-center">{r.recovery.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  