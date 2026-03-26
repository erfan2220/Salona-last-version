import { newAppointmentRoutes } from ".";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import TopNavLayout from "@appointment/layouts/TopNavLayout";
import ProfileAccessCheckerLayout from "@appointment/layouts/ProfileAccessCheckerLayout";
import AppointmentsConfig from "@appointment/pages/appointments/config";
import VerifyPayment from "@appointment/pages/(payment)/verify-payment";
import AppointmentDetail from "@appointment/pages/appointment-detail";
import NewTicket from "@appointment/pages/support/tickets/new";
import ReserveAppointmentForm from "@appointment/pages/reserved-appointments/reserve-form";
import SendLoyaltySMS from "@appointment/pages/(loyalty)/send-loyalty-sms";
import LoyaltyCards from "@appointment/pages/(loyalty)/loyalty-cards";
import LoyaltyCardConfig from "@appointment/pages/(loyalty)/loyalty-cards/config";
import UpdateLoyaltyCard from "@appointment/pages/(loyalty)/loyalty-cards/update";
import ShareGiftCards from "@appointment/pages/(loyalty)/share-gift-cards";
import SurveyForms from "@appointment/pages/survey-form";
import SurveyFormConfig from "@appointment/pages/survey-form/config";
import Accounting from "@appointment/pages/accounting";
import AccountingConfig from "@appointment/pages/accounting/config";
import NewExplore from "../../appointment/pages/explore";
import QuickAppointment from "../../new-ui/pages/appointments/+components/QuickAppointment.tsx";
import AdvanceAppointment from "../../new-ui/pages/appointments/AdvanceAppointment";
import GiftCard from "../pages/GiftCardMainPageNegar/index.tsx";
import AdvancedTurn from "../pages/AdvancedTurn/index.tsx";
import TurnSummary from "../pages/TurnSummary/index.tsx";

export const newAppointmentRoutesStructure = [
    {
        path: newAppointmentRoutes.appointmentDetail,
        element: <AppointmentDetail />,
    },
    {
        path: newAppointmentRoutes.reserveAppointment_artistMobile,
        element: <ReserveAppointmentForm />,
    },
    {
        element: <ProtectedRoute />,
        children: [
            //! ============ Normal Protected Routes =============
            {
                path: newAppointmentRoutes.appointments_config,
                element: <AppointmentsConfig />,
            },
            {
                path: newAppointmentRoutes.appointments_config_id,
                element: <AppointmentsConfig />,
            },
            {
                path: newAppointmentRoutes.confirmReservation,
                element: <AppointmentsConfig />,
            },
            {
                path: newAppointmentRoutes.support_tickets_new,
                element: <NewTicket />,
            },
            {
                path: newAppointmentRoutes.verifyPayment,
                element: <VerifyPayment />,
            },
            //! ==== AccessCheck wihtout Top navbar Layout =====
            {
                element: <ProfileAccessCheckerLayout />,
                children: [
                    {
                        path: newAppointmentRoutes.loyaltyCards_config,
                        element: <LoyaltyCardConfig />,
                    },
                    {
                        path: newAppointmentRoutes.loyaltyCards_update_id,
                        element: <UpdateLoyaltyCard />,
                    },
                    {
                        path: newAppointmentRoutes.surveyForms_config,
                        element: <SurveyFormConfig />,
                    },
                    {
                        path: newAppointmentRoutes.accounting_income_config,
                        element: <AccountingConfig />,
                    },
                    {
                        path: newAppointmentRoutes.accounting_expense_config,
                        element: <AccountingConfig />,
                    },
                    {
                        path: newAppointmentRoutes.accounting_income_config_id,
                        element: <AccountingConfig />,
                    },
                    {
                        path: newAppointmentRoutes.accounting_expense_config_id,
                        element: <AccountingConfig />,
                    },
                ],
            },
            //! ===== AccessCheck with Top navbar Layout =======
            {
                element: <ProfileAccessCheckerLayout />,
                children: [
                    {
                        element: <TopNavLayout />,
                        children: [
                            {
                                path: newAppointmentRoutes.shareGiftCards,
                                element: <ShareGiftCards />,
                            },
                            {
                                path: newAppointmentRoutes.loyaltyCards,
                                element: <LoyaltyCards />,
                            },
                            {
                                path: newAppointmentRoutes.surveyForms,
                                element: <SurveyForms />,
                            },
                            {
                                path: newAppointmentRoutes.accounting,
                                element: <Accounting />,
                            },
                            {
                                path: newAppointmentRoutes.sendLoyaltySMS,
                                element: <SendLoyaltySMS />,
                            },

                        ],
                    },
                ],
            },
            //! ==== No AccessCheck with Top navbar Layout =====
            // ====new-ui routes=====================================================================================
            {
                element: <TopNavLayout />,
                children: [
                    {
                        path: newAppointmentRoutes.explore,
                        element: <NewExplore />,
                    },
                    {
                        path: newAppointmentRoutes.quickAppointments,
                        element: <QuickAppointment />,
                    },
                    {
                        path: newAppointmentRoutes.advanceAppointments,
                        element: <AdvanceAppointment />,
                    },
                    {
                        path: newAppointmentRoutes.giftcards,
                        element: <GiftCard />,
                    },
                    {
                        path: newAppointmentRoutes.advancedturn,
                        element: <AdvancedTurn />,
                    },
                    {
                        path: newAppointmentRoutes.turnsummary,
                        element: <TurnSummary />,
                    },

                    // =================================================================================
                ],
            },
        ],
    },
];
