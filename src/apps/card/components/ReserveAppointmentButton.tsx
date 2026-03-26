import { appointmentRoutes } from '@/apps/appointment/routes';
import { NotebookPenIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

type Props = { mobile: string; className: string };

const ReserveAppointmentButton = ({ mobile, className }: Props) => {
  const { pathname } = useLocation();
  return (
    <Link
      to={
        !pathname.includes('demo')
          ? `${appointmentRoutes.reserveAppointment_artistMobile.replace(
              ':artistMobile',
              mobile,
            )}?returnUrl=${pathname}`
          : ''
      }
      className={`flex items-center text-center justify-center gap-2 ${className}`}
    >
      <NotebookPenIcon className="size-4" />
      رزرو نوبت
    </Link>
  );
};

export default ReserveAppointmentButton;
