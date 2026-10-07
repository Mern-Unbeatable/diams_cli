import { USER_OVERVIEW } from "@/config/userOverview";
import { useAuth } from "@/context/AuthContext";
import QueryStatus from "@/Components/common/QueryStatus";
import { useUserOverview } from "@/features/dash/user/overview";
import ExclusiveOffersSection from "./sections/ExclusiveOffersSection";
import LatestBillCard from "./sections/LatestBillCard";
import MainLineCard from "./sections/MainLineCard";
import OverviewSidebar from "./sections/OverviewSidebar";
import UsageCard from "./sections/UsageCard";

const OverviewView = () => {
  const { user } = useAuth();
  const overviewQuery = useUserOverview();

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-primary sm:text-[1.75rem]">
          Welcome back {user.name}
        </h2>
        <p className="mt-1 text-sm text-primary/60">{USER_OVERVIEW.subtitle}</p>
      </header>

      <QueryStatus
        isLoading={overviewQuery.isLoading}
        isError={overviewQuery.isError}
        error={overviewQuery.error}
        onRetry={() => overviewQuery.refetch()}
        errorTitle="Unable to load overview"
      >
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6 min-w-0">
            <MainLineCard />

            <div className="grid gap-6 grid-cols-1 2xl:grid-cols-2">
              <UsageCard />
              <LatestBillCard />
            </div>

            <ExclusiveOffersSection />
          </div>

          <OverviewSidebar />
        </div>
      </QueryStatus>
    </div>
  );
};

export default OverviewView;
