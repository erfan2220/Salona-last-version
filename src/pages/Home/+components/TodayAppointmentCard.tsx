import userIcon from '../../../assets/images/userIcon.png'
import edit from '../../../assets/images/editpurple.png'

interface appointmentCardProps {
    name: string,
    time: string,
    service: string,
    number: string,
    isCanceled: boolean,
}

const TodayAppointmentCard = ({ name, time, service, number, isCanceled } : appointmentCardProps) => {
  return isCanceled ? (
  <div className="flex text-xs flex-1 w-100 items-center justify-between opacity-40 line-through" dir="rtl">
    <img className="w-[25px] text-center text-xl" src={userIcon} width={4} alt="User icon" />
    <span className="flex-1 text-center font-vazirmatn">{name}</span>
    <span className="flex-1 text-center text-[#bd00ff] text-xs font-vazirmatn ltr">{number}</span>
    <span className="flex-1 text-center font-vazirmatn">{service}</span>
    <span className="flex-1 text-center font-vazirmatn">{time}</span>
  </div>
) : (
  <div className="flex text-xs flex-1 w-100 items-center justify-between " dir="rtl">
    <img className="w-[25px] text-center text-xl" src={userIcon} width={4} alt="User icon" />
    <span className="flex-1 text-center font-vazirmatn text-xs">{name}</span>
    <span className="flex-1 text-center text-[#bd00ff] text-xs ltr font-vazirmatn">{number}</span>
    <span className="flex-1 text-center font-vazirmatn">{service}</span>
    <span className="flex-1 text-center font-vazirmatn">{time}</span>
    <img className="w-[15px] text-center text-lg text-[#bd00ff]"  src={edit} alt="Edit icon" />
  </div>
);
}

export default TodayAppointmentCard