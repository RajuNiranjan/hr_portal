import { EmployeeTable } from "../components/EmployeTable";
import Header from "../components/layouts/Header";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <EmployeeTable />
    </div>
  );
};

export default Dashboard;
