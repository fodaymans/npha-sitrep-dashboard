import MapChart from './MapChart';
import WeeklyCasesChart from './WeeklyCasesChart';
import AgeGroupChart from './AgeGroupChart';
import GenderChart from './GenderChart';

export default function ChartsRow() {
    return (
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="col-span-2 flex justify-between space-x-4">
          <div className="flex-1">
            <MapChart />
          </div>
          <div className="flex-1">
            <WeeklyCasesChart />
          </div>
        </div>
        
        <div className="flex space-x-4 col-span-2 mt-4">
          <div className="flex-1">
            <AgeGroupChart />
          </div>
          <div className="flex-1">
            <GenderChart />
          </div>
        </div>
      </div>
    );
  }
  