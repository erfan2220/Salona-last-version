import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQ } from '@appointment/data/faq';
import { Button } from '@/components/ui/button';
import { MessageSquareTextIcon, PhoneCallIcon } from 'lucide-react';
import supportVector from '@appointment/assets/images/support.svg';
import { Link } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';

const Support = () => {
  return (
    <div className="min-h-screen">
      <div className="relative flex items-center justify-center bg-[url('@/assets/images/primary-color-banner.jpg')] bg-[#F3F3F3] bg-cover lg:bg-auto bg-center lg:bg-right bg-no-repeat w-full min-h-52 h-1/5 rounded-br-[4rem] lg:rounded-br-[8rem]">
        <p
          className="text-center text-2xl font-bold text-gray-700"
          data-aos="fade-up"
        >
          پشتیبانی | تماس با ما
        </p>
      </div>
      <div className="max-w-[768px] mx-auto p-5 space-y-3 text-justify md:text-right">
        <img
          src={supportVector}
          className="w-52 lg:w-64 h-auto mx-auto -translate-y-20 -mb-16 min-h-32"
        />
        <p className="text-center text-lg font-bold text-gray-700">
          پرسش‌های متداول
        </p>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {FAQ.map((qa, index) => (
            <AccordionItem
              key={index}
              value={index.toString()}
              className="border rounded-xl shadow-sm px-2 py-1"
            >
              <AccordionTrigger>{qa.title}</AccordionTrigger>
              <AccordionContent className="border-t pt-5">
                {qa.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <br />
        <div className="flex flex-col text-lg justify-center items-center text-center gap-2">
          <p className="text-center text-lg font-bold text-gray-700">
            آیا نیاز به کمک بیشتری دارید؟
          </p>
          <p className="text-center text-base text-gray-700">
            با تیم پشتیبانی ما در تماس باشید.
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-1 items-center justify-center">
            <Link to={appointmentRoutes.support_tickets} className="mt-4">
              <Button>
                پیام‌ها و تیکت‌ها
                <MessageSquareTextIcon />
              </Button>
            </Link>
            <a href="tel:08691009185" className="mt-4">
              <Button>
                تماس با ما
                <PhoneCallIcon />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
