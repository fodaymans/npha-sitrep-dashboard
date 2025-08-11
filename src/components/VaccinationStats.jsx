


export default function VaccinationStats({ vaccinationData = {} }) {
  // Default values if no data is provided
  const defaultData = {
    cases: {
      male: 2410,
      female: 2195
    },
    peopleVaccinated: 121834,
    vaccineStock: 31922,
    sexDistribution: {
      male: 51,
      female: 49
    },
    categories: {
      healthcareWorkers: 37,
      contacts: 33,
      highRiskGroups: 10,
      others: 20
    },
    ageGroup20to49: 82
  };

  // Merge provided data with defaults
  const data = { ...defaultData, ...vaccinationData };

  // Helper function to format numbers with commas
  const formatNumber = (num) => {
    if (num === null || num === undefined) return 'NA';
    return num.toLocaleString();
  };

  return (
    <div className="border p-4 text-sm rounded bg-blue-50">
      <h3 className="font-bold mb-2">Cases</h3>
      <div className="flex justify-between mb-2">
        <div className="text-center">
          <p className="text-lg font-bold">{formatNumber(data.cases.male)}</p>
          <p>Male</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">{formatNumber(data.cases.female)}</p>
          <p>Female</p>
        </div>
      </div>
      <p className="font-bold">People Vaccinated – {formatNumber(data.peopleVaccinated)}</p>
      <p>Vaccine stock: {formatNumber(data.vaccineStock)}</p>
      <p className="mt-2">Sex: Male {data.sexDistribution.male}% | Female {data.sexDistribution.female}%</p>
      <div className="mt-2">
        <p>Healthcare Workers: {data.categories.healthcareWorkers}%</p>
        <p>Contacts: {data.categories.contacts}%</p>
        <p>High-risk groups: {data.categories.highRiskGroups}%</p>
        <p>Others: {data.categories.others}%</p>
        <p className="font-bold">Age group (20-49): {data.ageGroup20to49}%</p>
      </div>
    </div>
  );
}
  