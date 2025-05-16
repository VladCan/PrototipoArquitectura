import BackButton from '@/shared/components/BackButton'
import EmployeeNavBar from '@/shared/components/EmployeeNavBar';

export default function HomeAdmin() {
    return (
      <div className="relative w-full max-w-[1343px]">
        <BackButton />
        <EmployeeNavBar/>
      </div>
    );
  }