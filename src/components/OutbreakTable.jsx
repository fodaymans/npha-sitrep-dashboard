export default function OutbreakTable({ outbreakData = {}, title = "Mpox Situational Report (SITREP)", sitrepNumber = "SitRep_149" }) {
    // Default values if no data is provided
    const defaultData = {
      outbreakName: "MPOX",
      countryAffected: "Usa",
      dateTimeReport: "10th June 2025",
      investigationStartDate: "19th July 2025",
      preparedBy: "Incident Manager – Dr Michael Kamara",
      status: "Level 3",
      activationDate: "18th July 2025",
      frequencyOfReport: "Weekly"
    };

    // Merge provided data with defaults
    const data = { ...defaultData, ...outbreakData };

    const rows = [
      ["Outbreak Name", data.outbreakName, "Country affected", data.countryAffected],
      ["Date & Time of report", data.dateTimeReport, "Investigation start date", data.investigationStartDate],
      ["Prepared by", data.preparedBy, "", ""],
      ["Status (activation level)", data.status, "Activation date", data.activationDate],
      ["Frequency of report", data.frequencyOfReport, "", ""],
    ];
  
    return (
      <div className="w-full mb-4">
        {/* Header */}
        <div className="bg-blue-800 text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">{title}</h2>
          <span className="text-xl font-bold">{sitrepNumber}</span>
        </div>
        
        {/* Table */}
        <div className="border border-gray-300">
          {rows.map((row, i) => (
            <div 
              key={i} 
              className={`grid grid-cols-4 border-b border-gray-300 ${
                i === rows.length - 1 ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <div className="p-3 font-semibold text-gray-700 border-r border-gray-300">
                {row[0]}
              </div>
              <div className="p-3 text-gray-700 border-r border-gray-300">
                {row[1]}
              </div>
              <div className="p-3 font-semibold text-gray-700 border-r border-gray-300">
                {row[2]}
              </div>
              <div className="p-3 text-gray-700">
                {row[3]}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  