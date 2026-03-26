import DescriptionCards from "./+components/DescriptionCards"
import ProfileCard from "./+components/ProfileCard"
import TimeServices from "./+components/TimeServices"
import CustomerStats from "./+components/ClientStatistic"
import FooterActions from "./+components/Footer"

const TurnSummary = () => {
  return (
    <div className="w-[390px] min-h-screen flex flex-col bg-white pt-6 pb-24 relative">
      <ProfileCard/>
      <TimeServices/>
      <DescriptionCards/>
      <CustomerStats/>
      <FooterActions/>
    </div>
  );
};


export default TurnSummary