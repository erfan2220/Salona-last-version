import cutomersClub from '../../../assets/images/customersClub.png'
import report from '../../../assets/images/report.png'
import repair from '../../../assets/images/repair.png'
import discount from '../../../assets/images/discount.png'
import accounting from '../../../assets/images/accounting.png'



const ServicesGrid = () => {

  const services = [
    { icon: report},
    { icon: repair},
    { icon: discount},
  ];

  return (
    <div className="w-full flex justify-center items-center flex-col" dir="rtl">
      <img src={cutomersClub} className="mb-2 mt-3 w-[358px] h-[131px]"/>
      <div className="grid grid-cols-3 gap-2">
        {services.map((service, index) => (
          <div 
            key={index}
            className="flex flex-col items-center justify-center"
          >
            <img src={service.icon} className="mb-2 w-[114px]"/>
          </div>
        ))}
      </div>
      <img src={accounting} className="mb-2 w-[358px] h-[150px]"/>

    </div>
  );
};

export default ServicesGrid;