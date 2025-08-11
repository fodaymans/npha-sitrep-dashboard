export default function ActivitySections() {
  const sections = [
    {
      title: "Surveillance",
      items: [
        "Ongoing monitoring of RRTs and SURGE (FETP graduates) staff deployed across the country to support district response activities",
        "70.5% of backlog data entry into DHIS II completed.",
        "Ongoing case investigation, contact tracing, line listing and contact monitoring"
      ]
    },
    {
      title: "Case management and psychosocial",
      items: [
        "Officially opened the MSF supported 50 beds treatment facility at Calaba Town",
        "Trained additional health workers on the revised case management guidelines",
        "Updated the homecare guidelines on mpox",
        "Ongoing engagement with district and facility case management teams"
      ]
    },
    {
      title: "Laboratory",
      items: [
        "Ongoing testing of suspected Mpox cases in eight (8) functional testing sites",
        "Ongoing engagement with Partners to activate the Port Loko testing site for mpox"
      ]
    },
    {
      title: "Risk Communication and Community Engagement (RCCE)",
      items: [
        "Radio discussion on Mpox conducted in Kailahun",
        "Utilization of the sound truck awareness on Mpox",
        "Engagement of hotspot communities - WA, Kailahun & Port Loko",
        "Orientation of schools and institutions",
        "Promotion of mpox prevention messages during the Jummah prayers",
        "Completion of the deployment of youth mobilizers in WA"
      ]
    },
    {
      title: "IPC",
      items: [
        "Delivered IPC training to clinical and non-clinical staff earmarked for work at the MSF supported Calaba Town mpox treatment centre",
        "Routine IPC assessment at mpox treatment centres",
        "Decontamination of homes of confirmed mpox cases and ambulances."
      ]
    },
    {
      title: "Point of Entry (PoE)",
      items: [
        "Ongoing screening of incoming and outgoing travelers, including temperature checks and symptom assessments at all manned PoEs."
      ]
    }
  ];

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Activity Sections</h2>
      <div className="grid grid-cols-2 gap-4">
        {sections.map((section, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200">
            <div className="bg-blue-600 text-white px-4 py-3 rounded-t-lg">
              <h3 className="font-semibold text-sm">{section.title}</h3>
            </div>
            <div className="p-4">
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-gray-700 leading-relaxed flex items-start">
                    <span className="text-blue-600 mr-2 mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 