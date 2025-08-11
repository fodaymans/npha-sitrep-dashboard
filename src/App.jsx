// import Dashboard from "./Dashboard";

// export default function App() {
//   return <Dashboard />;
// }



import Header from "./components/Header";
import OutbreakTable from "./components/OutbreakTable";
import Highlights from "./components/Highlights";
import StatsCards from "./components/StatsCards";
import VaccinationStats from "./components/VaccinationStats";
import CasesTable from "./components/CaseTable";
import ChartsRow from "./components/ChartsRow";
import ActivitySections from "./components/ActivitySections";
import ChallengesNextSteps from "./components/ChallengesNextSteps";
import ImageGallery from "./components/ImageGallery";
import Footer from "./components/Footer";

export default function App() {
  // Example dynamic outbreak data
  const outbreakData = {
    outbreakName: "MPOX",
    countryAffected: "Sierra Leone",
    dateTimeReport: "15th December 2024",
    investigationStartDate: "20th December 2024",
    preparedBy: "Incident Manager – Dr Sarah Johnson",
    status: "Level 2",
    activationDate: "22nd December 2025",
    frequencyOfReport: "Daily"
  };

  // Example dynamic case data
  const caseData = {
    new: {
      suspected: 1250,
      confirmed: 3420,
      death: 45,
      recovery: 1890
    },
    cumulative: {
      suspected: 15800,
      confirmed: 28400,
      death: 306,
      recovery: 425
    }
  };

  // Example dynamic highlights data
  const highlightsData = {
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

  // Example dynamic stats data
  const statsData = {
    activeCases: 36,
    cfr: 7.9,
    confirmedCases: {
      total: 24980,
      male: null,
      female: null
    },
    recoveries: 236,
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

  // Example dynamic vaccination data
  const vaccinationData = {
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

  // Example dynamic visualization data
  const visualizationData = {
    summaryCards: {
      cumulativeConfirmedCases: 4048,
      newConfirmedCases: 24
    }
  };

  return (
    <div className="bg-white min-h-screen p-4">
      <Header />
      <OutbreakTable 
        outbreakData={outbreakData}
        title="COVID-19 Situational Report (SITREP)"
        sitrepNumber="SitRep_150"
      />
      <CasesTable caseData={caseData} />
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div>
          <Highlights highlightsData={highlightsData} />
        </div>
        <div>
          <StatsCards statsData={statsData} />
        </div>
      </div>

      <ChartsRow />  {/* <-- Added here */}
      <ActivitySections />
      <ChallengesNextSteps />
      <ImageGallery />
      <Footer />
    </div>
  );
}
