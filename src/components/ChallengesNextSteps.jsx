export default function ChallengesNextSteps() {
  const challenges = [
    "Low compliance for admission into newly setup treatment facilities",
    "Inadequate funds to fully implement the mpox Incident Action Plan",
    "IJIDJ"
  ];

  const nextSteps = [
    "Train ten (10) Laboratory staff in Bioinformatics and Genomic data analysis.",
    "Develop and distribute a Proficiency Testing (PT) panel to support inter-laboratory comparison and quality assurance for Mpox diagnostic testing",
    "Continue in-country sequencing of mpox samples.",
    "Training of DHMT RRTs, chiefdom supervisors, hospital surveillance officers (HSOs) in eight (8) high burden districts.",
    "Second set of CLA cascade to CHW at ward level in WAU continues- 9th to 11th June 2025",
    "1 New Next"
  ];

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Challenges & Next Steps</h2>
      <div className="grid grid-cols-2 gap-4">
        {/* Challenges Section */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="bg-red-600 text-white px-4 py-3 rounded-t-lg">
            <h3 className="font-semibold text-lg">Challenges</h3>
          </div>
          <div className="p-4">
            <ul className="space-y-2">
              {challenges.map((challenge, index) => (
                <li key={index} className="text-sm text-gray-700 leading-relaxed flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Steps Section */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="bg-blue-600 text-white px-4 py-3 rounded-t-lg">
            <h3 className="font-semibold text-lg">Next Step</h3>
          </div>
          <div className="p-4">
            <ul className="space-y-2">
              {nextSteps.map((step, index) => (
                <li key={index} className="text-sm text-gray-700 leading-relaxed flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 