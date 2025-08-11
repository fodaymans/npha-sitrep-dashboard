

export default function Highlights({ highlightsData = {} }) {
    // Default values if no data is provided
    const defaultData = {
      patientsOnAdmission: 5188,
      ptsIsolationPercentage: 0,
      newConfirmedCases: 24980,
      districtCases: {
        bombali: 817,
        kenema: 2338,
        portLoko: 8542,
        westernAreaUrban: 13283
      },
      cumulative: {
        confirmedCases: 24980,
        deaths: 25,
        cfr: 0.6,
        under15Percentage: 4,
        pregnantWomen: {
          count: 15,
          total: 1754,
          percentage: 0.9
        }
      },
      contactsLineListed: 8612,
      completedMonitoring: 8328
    };

    // Merge provided data with defaults
    const data = { ...defaultData, ...highlightsData };

    return (
      <div className="border p-8 text-sm">
        <h3 className="font-bold mb-2">Highlights</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Currently, <strong>{data.patientsOnAdmission.toLocaleString()}</strong> patients are on admission in various facilities across the affected districts with PTS Isolation and Treatment facility admitting <strong>{data.ptsIsolationPercentage}%</strong> of the cases</li>
          <li><strong>{data.newConfirmedCases.toLocaleString()}</strong> New confirmed cases were reported from 4 districts: Bombali District ({data.districtCases.bombali.toLocaleString()}), Kenema District ({data.districtCases.kenema.toLocaleString()}), Port Loko District ({data.districtCases.portLoko.toLocaleString()}), Western Area Urban District ({data.districtCases.westernAreaUrban.toLocaleString()})</li>
          <li>Cumulatively, there are:
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><strong>{data.cumulative.confirmedCases.toLocaleString()}</strong> confirmed cases</li>
              <li>{data.cumulative.deaths} deaths (CFR {data.cumulative.cfr}%)</li>
              <li>{data.cumulative.under15Percentage}% are under 15 years old</li>
              <li>{data.cumulative.pregnantWomen.percentage}% ({data.cumulative.pregnantWomen.count}/{data.cumulative.pregnantWomen.total}*) pregnant women (*child bearing age)</li>
            </ul>
          </li>
          <li><strong>{data.contactsLineListed.toLocaleString()}</strong> contacts line-listed and in DHIS II</li>
          <li><strong>{data.completedMonitoring.toLocaleString()}</strong> completed 21 days monitoring since last exposure</li>
        </ul>
      </div>
    );
  }
  