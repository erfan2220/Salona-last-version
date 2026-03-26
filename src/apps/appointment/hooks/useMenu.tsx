import { useMemo } from "react";
import {
  ClickableMenuItemProps,
  ExternalLinkMenuItemProps,
  LinkMenuItemProps,
} from "@appointment/components/DrawerMenu/SidebarItems";
import {
  Building2Icon,
  ContactIcon,
  ContainerIcon,
  HeadsetIcon,
  LayoutDashboardIcon,
  MailPlusIcon,
  NotepadTextDashedIcon,
} from "lucide-react";
import { appointmentRoutes } from "@appointment/routes";

export const useMenu = (): Record<
  string,
  (LinkMenuItemProps | ExternalLinkMenuItemProps | ClickableMenuItemProps)[]
> => {
  const menuItems = useMemo(
    () => ({
      first: [
        {
          title: "صفحه اصلی",
          url: appointmentRoutes.explore,
          icon: LayoutDashboardIcon,
        },
        { title: "پروفایل", url: appointmentRoutes.profile, icon: ContactIcon },
        {
          title: "لیست ماژول‌ها",
          url: appointmentRoutes.modulesList,
          icon: ContainerIcon,
        },
        {
          title: "تراکنش‌ها",
          url: appointmentRoutes.transactions,
          icon: NotepadTextDashedIcon,
        },
      ],
      second: [
        {
          title: "دعوت از دوستان",
          url: appointmentRoutes.inviteFriends,
          icon: MailPlusIcon,
        },
        {
          title: "پشتیبانی",
          url: appointmentRoutes.support,
          icon: HeadsetIcon,
        },
        {
          title: "درباره ما",
          url: appointmentRoutes.aboutUs,
          icon: Building2Icon,
        },
      ],
    }),
    []
  );
  return menuItems;
};
