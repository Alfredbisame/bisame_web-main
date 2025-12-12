import { FaChartLine } from 'react-icons/fa';

interface RevenueHeaderProps {
  totalRevenue: number;
  filteredCount: number;
}

const RevenueHeader = ({ totalRevenue, filteredCount }: RevenueHeaderProps) => {
  return (
    <div className="p-6 border-b border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-100 rounded-lg">
            <FaChartLine className="text-orange-600 text-xl" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Affiliate Revenue</h2>
            <p className="text-sm text-gray-600">Track your affiliate revenue performance</p>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {filteredCount} of {totalRevenue} revenue entries
        </div>
      </div>
    </div>
  );
};

export default RevenueHeader; 