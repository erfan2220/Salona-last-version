import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { PageLoading } from '@/components/PageLoading';
import {
  useAddAppointmentToLoyaltyCard,
  useDeleteAppointmentFromLoyaltyCard,
  useGetLoyaltyCardById,
} from '@appointment/services/LoyaltyCard';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { appointmentRoutes } from '@appointment/routes';
import BackBtn from '@/components/BackBtn';
import LoyaltyCardTemplate from './+components/LoyaltyCardTemplate';
import { Alert } from '@/components/ui/alert-dialog';
import { loyaltyCardsBackground } from '@appointment/utils/constants';

const ViewLoyaltyCard = () => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error, refetch } =
    useGetLoyaltyCardById(id);
  // ============================================
  // ============ ADD Appointments ==============
  // ============================================
  const {
    mutate: addAppointmentToLoyaltyCard,
    isPending: addAppointmentToLoyaltyCardPending,
  } = useAddAppointmentToLoyaltyCard();
  const addAppointmentToLoyaltyCardHandler = () => {
    Alert.fire({
      text: 'آیا از افزودن نوبت روی کارت وفاداری اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed && data) {
        addAppointmentToLoyaltyCard({
          loyalty_card_id: data.id,
        });
      }
    });
  };
  // ============================================
  // =========== DELETE Appointments ============
  // ============================================
  const {
    mutate: deleteAppointmentFromLoyaltyCard,
    isPending: deleteAppointmentFromLoyaltyCardPending,
  } = useDeleteAppointmentFromLoyaltyCard();
  const deleteAppointmentFromLoyaltyCardHandler = () => {
    Alert.fire({
      text: 'آیا از حذف نوبت روی کارت وفاداری اطمینان دارید؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر',
    }).then((result) => {
      if (result.isConfirmed && data)
        deleteAppointmentFromLoyaltyCard({
          loyalty_card_id: data.id,
        });
    });
  };
  // ============================================
  return (
    <div
      className={`min-h-screen relative flex flex-col w-full items-center justify-center p-5 md:p-10 ${
        data?.card_type ? loyaltyCardsBackground[data?.card_type] : 'bg-white'
      }`}
    >
      <div className="fixed top-5 left-5 z-10">
        <BackBtn onClick={() => navigate(appointmentRoutes.loyaltyCards)} />
      </div>
      {isError ? (
        <div className="relative z-10">
          <ErrorComponentFallback error={error} refetch={refetch} />
        </div>
      ) : isLoading ? (
        <PageLoading show={true} />
      ) : data ? (
        <LoyaltyCardTemplate
          data={data}
          onEmptyItemsClick={addAppointmentToLoyaltyCardHandler}
          isEmptyLoading={addAppointmentToLoyaltyCardPending}
          onFillItemsClick={(index) => {
            if (index >= 0) {
              deleteAppointmentFromLoyaltyCardHandler();
            }
            // else {
            //   console.log('::onFillItemsClick primary::', index);
            // }
          }}
          isFillLoading={deleteAppointmentFromLoyaltyCardPending}
        />
      ) : (
        <Navigate to="/not-found" />
      )}
    </div>
  );
};

export default ViewLoyaltyCard;
