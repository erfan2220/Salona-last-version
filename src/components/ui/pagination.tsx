import * as React from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontal,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { ButtonProps, buttonVariants } from '@/components/ui/button';
import { useSearchParams } from 'react-router-dom';

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'ul'>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn('flex flex-row items-center gap-1', className)}
    {...props}
  />
));
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<'li'>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn('', className)} {...props} />
));
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, 'size'> &
  React.ComponentProps<'a'>;

const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  ...props
}: PaginationLinkProps) => (
  <a
    aria-current={isActive ? 'page' : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? 'outline' : 'ghost',
        size,
      }),
      className,
    )}
    {...props}
  />
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn('gap-1 pl-2.5', className)}
    {...props}
  >
    <ChevronRightIcon className="h-4 w-4" />
    <span>قبلی</span>
  </PaginationLink>
);
PaginationPrevious.displayName = 'PaginationPrevious';

const PaginationNext = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn('gap-1 pr-2.5', className)}
    {...props}
  >
    <span>بعدی</span>
    <ChevronLeftIcon className="h-4 w-4" />
  </PaginationLink>
);
PaginationNext.displayName = 'PaginationNext';

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => (
  <span
    aria-hidden
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

interface PaginationProps extends React.ComponentProps<'nav'> {
  pageSize?: number;
  totalCount: number;
}
const Pagination = ({
  className,
  pageSize,
  totalCount,
  ...props
}: PaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
  const totalPages =
    pageSize && pageSize > 0 ? Math.ceil(totalCount / pageSize) : 0;

  const onChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setSearchParams({ page: page.toString() });
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const showEllipsis = totalPages > 7; // Show ellipses only when needed

    if (!showEllipsis) {
      // Show all pages if there are 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <PaginationItem key={i}>
            <PaginationLink
              href={`?page=${i}`}
              isActive={i === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onChange(i);
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>,
        );
      }
    } else {
      // Show first 2 pages, last 2 pages, and ellipses in between
      const firstPages = [1, 2];
      const lastPages = [totalPages - 1, totalPages];

      const shouldShowLeftEllipsis = currentPage > 4;
      const shouldShowRightEllipsis = currentPage < totalPages - 3;

      firstPages.forEach((page) => {
        pages.push(
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              isActive={page === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onChange(page);
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>,
        );
      });

      if (shouldShowLeftEllipsis) {
        pages.push(
          <PaginationItem key="ellipsis-left">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }

      // Show a sliding window of 3 pages around the current page
      const middlePages = [
        currentPage - 1,
        currentPage,
        currentPage + 1,
      ].filter((page) => page > 2 && page < totalPages - 1);

      middlePages.forEach((page) => {
        pages.push(
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              isActive={page === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onChange(page);
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>,
        );
      });

      if (shouldShowRightEllipsis) {
        pages.push(
          <PaginationItem key="ellipsis-right">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }

      lastPages.forEach((page) => {
        pages.push(
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}`}
              isActive={page === currentPage}
              onClick={(e) => {
                e.preventDefault();
                onChange(page);
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>,
        );
      });
    }

    return pages;
  };

  if (totalPages <= 1) return <></>;
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    >
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`?page=${currentPage - 1}`}
            onClick={(e) => {
              e.preventDefault();
              onChange(currentPage - 1);
            }}
            className={
              currentPage === 1 ? 'pointer-events-none opacity-50' : ''
            }
          />
        </PaginationItem>

        {renderPageNumbers()}

        <PaginationItem>
          <PaginationNext
            href={`?page=${currentPage + 1}`}
            onClick={(e) => {
              e.preventDefault();
              onChange(currentPage + 1);
            }}
            className={
              currentPage === totalPages ? 'pointer-events-none opacity-50' : ''
            }
          />
        </PaginationItem>
      </PaginationContent>
    </nav>
  );
};

Pagination.displayName = 'Pagination';

export { Pagination };
