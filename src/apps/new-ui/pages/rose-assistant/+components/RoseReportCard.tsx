import { ReactNode } from 'react';

type Props = {
  image?: string;
  title: string;
  children: ReactNode;
};

const RoseReportCard = ({ image, title, children }: Props) => {
  return (
    <div className="relative h-fit bg-primary/10 flex flex-col items-center gap-3 p-4 shadow-md rounded-3xl">
      <div className="-mt-24 min-h-40">
        <img src={image} className="w-28 h-auto" />
      </div>
      <div className="w-full flex-1">
        <h2 className="text-base font-bold text-center mb-5">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default RoseReportCard;
