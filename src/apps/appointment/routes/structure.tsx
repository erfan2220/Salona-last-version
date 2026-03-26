import { appointmentRoutes } from ".";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import TopNavLayout from "@appointment/layouts/TopNavLayout";
import ProfileAccessCheckerLayout from "@appointment/layouts/ProfileAccessCheckerLayout";
import Appointments from "@appointment/pages/appointments";
import AppointmentsConfig from "@appointment/pages/appointments/config";
// import Profile from "@appointment/pages/profile";
import Report from "@appointment/pages/report";
import Customers from "@appointment/pages/customers";
import AboutUs from "@appointment/pages/about-us";
import Support from "@appointment/pages/support";
import InviteFriends from "@appointment/pages/invite-friends";
import Transactions from "@appointment/pages/(payment)/transactions";
import SMSSubscription from "@appointment/pages/(payment)/sms-subscription";
import VerifyPayment from "@appointment/pages/(payment)/verify-payment";
import AppointmentDetail from "@appointment/pages/appointment-detail";
import Tickets from "@appointment/pages/support/tickets";
import NewTicket from "@appointment/pages/support/tickets/new";
import ViewTicket from "@appointment/pages/support/tickets/view";
import ReservedAppointments from "@appointment/pages/reserved-appointments";
import ReserveAppointmentForm from "@appointment/pages/reserved-appointments/reserve-form";
import GroupDiscount from "@appointment/pages/group-discount";
import SendLoyaltySMS from "@appointment/pages/(loyalty)/send-loyalty-sms";
import LoyaltyCardConfig from "@/apps/new-ui/pages/(loyalty)/loyalty-cards/config";
import UpdateLoyaltyCard from "@appointment/pages/(loyalty)/loyalty-cards/update";
import ShareGiftCards from "@appointment/pages/(loyalty)/share-gift-cards";
import CustomerFiles from "@appointment/pages/customers-files";
import SurveyForms from "@appointment/pages/survey-form";
import SurveyFormConfig from "@appointment/pages/survey-form/config";
import Accounting from "@appointment/pages/accounting";
import AccountingConfig from "@appointment/pages/accounting/config";
import ModulesList from "@appointment/pages/modules-list";
import PlayLists from "@appointment/pages/(music)/playLists";
import Musics from "@appointment/pages/(music)/musics";
import PersonelList from "@appointment/pages/personel";
// import Prizes from "@appointment/pages/prizes";
import AppointmentHistory from "@appointment/pages/appointment-history";
import Academy from "@appointment/pages/Academy/Academy.tsx";
import NewExplore from "../../new-ui/pages/explore";
// import Explore from "../../appointment/pages/explore/index";
// import AdvanceAppointment from "../../new-ui/pages/appointments/AdvanceAppointment";
import AdvanceAppointment from "../../new-ui/pages/AdvancedTurn/index";
import PurchaseSubscription from "@/apps/new-ui/pages/PurchaseSubscription/PurchaseSubscription";
import PurchaseSummary from "@/apps/new-ui/pages/PurchaseSubscription/+components/PurchaseSummary";
import QuickAppointment from "@/apps/new-ui/pages/appointments/+components/QuickAppointment";
import GiftCard from "@/apps/new-ui/pages/GiftCardMainPageNegar";
import SMSKadeh from "@/apps/new-ui/pages/sms-kade";
import PrizesPage from "@/apps/new-ui/pages/Prizes";
import Profile from "@/apps/new-ui/pages/Profile";
import LoyaltyCards from "@/apps/new-ui/pages/(loyalty)/loyalty-cards";
import DiscountEvent from "@/apps/new-ui/pages/DiscountEvent";
import ReportAll from "@/apps/new-ui/pages/ReportAll";
import OpinionSMS from "@/apps/new-ui/pages/OpinionSMS";
import VisitCard from "@/apps/new-ui/pages/VisitCard";
import PreviousVisitCard from "@/apps/new-ui/pages/VisitCard/+components/PreviousVisitCard";
import VisitCardConfig from "@/apps/new-ui/pages/VisitCard/+components/VisitCardConfig";
import RoseAssistant from "@/apps/new-ui/pages/rose-assistant";

export const appointmentRoutesStructure = [
    {
        path: appointmentRoutes.appointmentDetail,
        element: <AppointmentDetail />,
    },
    {
        path: appointmentRoutes.reserveAppointment_artistMobile,
        element: <ReserveAppointmentForm />,
    },
    {
        element: <ProtectedRoute />,
        children: [
            //! ============ Normal Protected Routes =============
            {
                path: appointmentRoutes.appointments_config,
                element: <AppointmentsConfig />,
            },
            {
                path: appointmentRoutes.appointments_config_id,
                element: <AppointmentsConfig />,
            },
            {
                path: appointmentRoutes.confirmReservation,
                element: <AppointmentsConfig />,
            },
            {
                path: appointmentRoutes.support_tickets_new,
                element: <NewTicket />,
            },
            {
                path: appointmentRoutes.verifyPayment,
                element: <VerifyPayment />,
            },
            {
                path: appointmentRoutes.profile,
                element: <Profile />,
                // element: <Profile />,
            },

            //! ==== AccessCheck wihtout Top navbar Layout =====
            {
                element: <ProfileAccessCheckerLayout />,
                children: [
                    // {
                    //   path: appointmentRoutes.loyaltyCards_config,
                    //   element: <LoyaltyCardConfig />,
                    // },
                    {
                        path: appointmentRoutes.loyaltyCards_update_id,
                        element: <UpdateLoyaltyCard />,
                    },
                    {
                        path: appointmentRoutes.surveyForms_config,
                        element: <SurveyFormConfig />,
                    },
                    {
                        path: appointmentRoutes.accounting_income_config,
                        element: <AccountingConfig />,
                    },
                    {
                        path: appointmentRoutes.accounting_expense_config,
                        element: <AccountingConfig />,
                    },
                    {
                        path: appointmentRoutes.accounting_income_config_id,
                        element: <AccountingConfig />,
                    },
                    {
                        path: appointmentRoutes.accounting_expense_config_id,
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
                                path: appointmentRoutes.shareGiftCards,
                                element: <ShareGiftCards />,
                            },
                            // {
                            //   path: appointmentRoutes.loyaltyCards,
                            //   element: <LoyaltyCards />,
                            // },
                            {
                                path: appointmentRoutes.surveyForms,
                                element: <SurveyForms />,
                            },
                            {
                                path: appointmentRoutes.accounting,
                                element: <Accounting />,
                            },
                            {
                                path: appointmentRoutes.sendLoyaltySMS,
                                element: <SendLoyaltySMS />,
                            },
                        ],
                    },
                ],
            },
            //! ==== No AccessCheck with Top navbar Layout =====
            {
                element: <TopNavLayout />,
                children: [
                    {
                        path: appointmentRoutes.explore,
                        // element: <Explore />,
                        element: <NewExplore />,
                    },
                    {
                        path: appointmentRoutes.advanceAppointment,
                        element: <AdvanceAppointment />,
                    },
                    {
                        path: appointmentRoutes.PurchaseSubscription,
                        element: <PurchaseSubscription />,
                    },
                    {
                        path: appointmentRoutes.PurchaseSummary,
                        element: <PurchaseSummary />,
                    },
                    {
                        path: appointmentRoutes.quickAppointment,
                        element: <QuickAppointment />,
                    },
                    {
                        path: appointmentRoutes.appointments,
                        element: <Appointments />,
                    },
                    {
                        path: appointmentRoutes.SMSKadeh,
                        element: <SMSKadeh />,
                    },
                    {
                        path: appointmentRoutes.opinionSMS,
                        element: <OpinionSMS />,
                    },
                    {
                        path: appointmentRoutes.ReportAll,
                        element: <ReportAll />,
                    },
                    {
                        path: appointmentRoutes.groupDiscount,
                        element: <GroupDiscount />,
                    },
                    {
                        path: appointmentRoutes.DiscountEvent,
                        element: <DiscountEvent />,
                    },
                    {
                        path: appointmentRoutes.loyaltyCards,
                        element: <LoyaltyCards />,
                    },
                    {
                        path: appointmentRoutes.loyaltyCards_config,
                        element: <LoyaltyCardConfig />,
                    },
                    {
                        path: appointmentRoutes.modulesList,
                        element: <ModulesList />,
                    },
                    {
                        path: appointmentRoutes.report,
                        element: <Report />,
                    },
                    {
                        path: appointmentRoutes.customers,
                        element: <Customers />,
                    },
                    {
                        path: appointmentRoutes.customerFiles,
                        element: <CustomerFiles />,
                    },
                    {
                        path: appointmentRoutes.support,
                        element: <Support />,
                    },
                    {
                        path: appointmentRoutes.support_tickets,
                        element: <Tickets />,
                    },
                    {
                        path: appointmentRoutes.support_tickets_id_view,
                        element: <ViewTicket />,
                    },
                    {
                        path: appointmentRoutes.aboutUs,
                        element: <AboutUs />,
                    },
                    {
                        path: appointmentRoutes.inviteFriends,
                        element: <InviteFriends />,
                    },
                    {
                        path: appointmentRoutes.smsSubscription,
                        element: <SMSSubscription />,
                    },
                    {
                        path: appointmentRoutes.smsSubscription_productId,
                        element: <SMSSubscription />,
                    },
                    {
                        path: appointmentRoutes.transactions,
                        element: <Transactions />,
                    },
                    {
                        path: appointmentRoutes.reservedAppointments,
                        element: <ReservedAppointments />,
                    },
                    {
                        path: appointmentRoutes.personel,
                        element: <PersonelList />,
                    },
                    {
                        path: appointmentRoutes.prizes,
                        // element: <Prizes />,
                        element: <PrizesPage />,
                    },
                    {
                        path: appointmentRoutes.appointmentHistory,
                        element: <AppointmentHistory />,
                    },
                    { path: appointmentRoutes.roseAssistant, element: <RoseAssistant /> },
                    { path: appointmentRoutes.playLists, element: <PlayLists /> },
                    { path: appointmentRoutes.musics, element: <Musics /> },
                    { path: appointmentRoutes.academy, element: <Academy /> },
                    { path: appointmentRoutes.academyCategory, element: <Academy /> },
                    { path: appointmentRoutes.giftcards, element: <GiftCard /> },
                ],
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
                path: appointmentRoutes.shareGiftCards,
                element: <ShareGiftCards />,
              },
              // {
              //   path: appointmentRoutes.loyaltyCards,
              //   element: <LoyaltyCards />,
              // },
              {
                path: appointmentRoutes.surveyForms,
                element: <SurveyForms />,
              },
              {
                path: appointmentRoutes.accounting,
                element: <Accounting />,
              },
              {
                path: appointmentRoutes.sendLoyaltySMS,
                element: <SendLoyaltySMS />,
              },
            ],
          },
        ],
      },
      //! ==== No AccessCheck with Top navbar Layout =====
      {
        element: <TopNavLayout />,
        children: [
          {
            path: appointmentRoutes.explore,
            // element: <Explore />,
            element: <NewExplore />,
          },
          {
            path: appointmentRoutes.advanceAppointment,
            element: <AdvanceAppointment />,
          },
          {
            path: appointmentRoutes.PurchaseSubscription,
            element: <PurchaseSubscription />,
          },
          {
            path: appointmentRoutes.PurchaseSummary,
            element: <PurchaseSummary />,
          },
          {
            path: appointmentRoutes.quickAppointment,
            element: <QuickAppointment />,
          },
          {
            path: appointmentRoutes.appointments,
            element: <Appointments />,
          },
          {
            path: appointmentRoutes.SMSKadeh,
            element: <SMSKadeh />,
          },
          {
            path: appointmentRoutes.groupDiscount,
            element: <GroupDiscount />,
          },
          {
            path: appointmentRoutes.DiscountEvent,
            element: <DiscountEvent />,
          },
          {
            path: appointmentRoutes.loyaltyCards,
            element: <LoyaltyCards />,
          },
          {
            path: appointmentRoutes.loyaltyCards_config,
            element: <LoyaltyCardConfig />,
          },
          {
            path: appointmentRoutes.modulesList,
            element: <ModulesList />,
          },
          {
            path: appointmentRoutes.report,
            element: <Report />,
          },
          {
            path: appointmentRoutes.customers,
            element: <Customers />,
          },
          {
            path: appointmentRoutes.customerFiles,
            element: <CustomerFiles />,
          },
          {
            path: appointmentRoutes.support,
            element: <Support />,
          },
          {
            path: appointmentRoutes.support_tickets,
            element: <Tickets />,
          },
          {
            path: appointmentRoutes.support_tickets_id_view,
            element: <ViewTicket />,
          },
          {
            path: appointmentRoutes.aboutUs,
            element: <AboutUs />,
          },
          {
            path: appointmentRoutes.inviteFriends,
            element: <InviteFriends />,
          },
          {
            path: appointmentRoutes.smsSubscription,
            element: <SMSSubscription />,
          },
          {
            path: appointmentRoutes.smsSubscription_productId,
            element: <SMSSubscription />,
          },
          {
            path: appointmentRoutes.transactions,
            element: <Transactions />,
          },
          {
            path: appointmentRoutes.reservedAppointments,
            element: <ReservedAppointments />,
          },
          {
            path: appointmentRoutes.personel,
            element: <PersonelList />,
          },
          {
            path: appointmentRoutes.prizes,
            // element: <Prizes />,
            element: <PrizesPage />,
          },
          {
            path: appointmentRoutes.VisitCard,
            element: <VisitCard />,
          },
          {
            path: appointmentRoutes.PreviousVisitCard,
            element: <PreviousVisitCard />,
          },
          {
            path: appointmentRoutes.VisitCardConfig,
            element: <VisitCardConfig />,
          },
          {
            path: appointmentRoutes.appointmentHistory,
            element: <AppointmentHistory />,
          },
          { path: appointmentRoutes.roseAssistant, element: <RoseAssistant /> },
          { path: appointmentRoutes.playLists, element: <PlayLists /> },
          { path: appointmentRoutes.musics, element: <Musics /> },
          { path: appointmentRoutes.academy, element: <Academy /> },
          { path: appointmentRoutes.academyCategory, element: <Academy /> },
          { path: appointmentRoutes.giftcards, element: <GiftCard /> },
        ],
      },
];
