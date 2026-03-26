import React, { useMemo } from "react";
import { cn } from "@/utils/cn";
import { Slot } from "@radix-ui/react-slot";
import { LucideProps } from "lucide-react";
import { Link } from "react-router-dom";

type LinkMenuItemProps = {
  title: string;
  icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  url: string;
  isDisabled?: boolean;
  sub?: boolean;
  isHighlighted?: boolean;
};
type ExternalLinkMenuItemProps = {
  title: string;
  icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  external_url: string;
  isHighlighted?: boolean;
};
type ClickableMenuItemProps = {
  title: string;
  icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  onClick: () => void;
  isDisabled?: boolean;
  sub?: boolean;
  isHighlighted?: boolean;
};

const MenuItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(
  ({ className, ...props }, ref) => (
    <li
      ref={ref}
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  )
);
MenuItem.displayName = "MenuItem";

const MenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    disabled?: boolean;
  }
>(
  (
    {
      asChild = false,
      isActive = false,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        data-sidebar="menu-button"
        data-active={isActive}
        className={cn(
          "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 lg:hover:bg-white/50 hover:text-gray-600",
          "h-12 text-sm group-data-[collapsible=icon]:!p-0 rounded-l-full text-gray-700", //text-gray-300
          "outline-none transition-all disabled:pointer-events-none [&>svg]:size-5 [&>svg]:shrink-0",
          className,
          disabled && "opacity-50",
          isActive && "bg-white text-gray-700"
        )}
        {...props}
      />
    );
  }
);
MenuButton.displayName = "MenuButton";

const LinkMenuItem: React.FC<LinkMenuItemProps> = ({
  title,
  url,
  icon: Icon,
  isDisabled,
  isHighlighted,
}) => {
  const Comp = MenuItem;
  const Btn = MenuButton;
  const { pathname, search } = window.location;
  const hrefWithoutQueryString = url.split("?")[0];
  const pathnameSearch = pathname + search;
  const escapedPath = hrefWithoutQueryString.replace(
    /[-/\\^$.*+?()[\]{}|]/g,
    "\\$&"
  );
  const isActive = useMemo(() => {
    const regex = new RegExp(`^${escapedPath}(\\/.*)?(\\?.*)?$`);
    return regex.test(pathnameSearch);
  }, [pathnameSearch, url]);

  if (!isDisabled)
    return (
      <Comp>
        <Btn
          asChild
          isActive={isActive}
          className={
            isHighlighted && !isActive
              ? "text-black border border-primary/30 bg-gradient-to-l from-primary/20 to-white/30 shadow-sm"
              : ""
          }
        >
          <Link to={url} className="z-10">
            {Icon && <Icon />}
            <span>{title}</span>
          </Link>
        </Btn>
      </Comp>
    );
  return (
    <Comp>
      <Btn disabled={isDisabled}>
        {Icon && <Icon />}
        <span>{title}</span>
      </Btn>
    </Comp>
  );
};
const ExternalLinkMenuItem: React.FC<ExternalLinkMenuItemProps> = ({
  title,
  external_url,
  icon: Icon,
}) => {
  const Comp = MenuItem;
  const Btn = MenuButton;
  return (
    <Comp>
      <Btn asChild>
        <a href={external_url} target="_blank">
          {Icon && <Icon />}
          <span>{title}</span>
        </a>
      </Btn>
    </Comp>
  );
};
const ClickableMenuItem: React.FC<ClickableMenuItemProps> = ({
  title,
  onClick,
  icon: Icon,
  isDisabled,
}) => {
  const Comp = MenuItem;
  const Btn = MenuButton;
  return (
    <Comp>
      <Btn onClick={onClick} disabled={isDisabled}>
        {Icon && <Icon />}
        <span>{title}</span>
      </Btn>
    </Comp>
  );
};

export { LinkMenuItem, ExternalLinkMenuItem, ClickableMenuItem };
export type {
  LinkMenuItemProps,
  ExternalLinkMenuItemProps,
  ClickableMenuItemProps,
};
