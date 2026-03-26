/* eslint-disable react/prop-types */
"use client"
import {DayPicker, getDateLib} from "react-day-picker/persian";
import {Button, buttonVariants} from "@/components/ui/button"
import {cn} from "@/lib/utils"
import {differenceInCalendarDays} from "date-fns"
import {ChevronLeftIcon, ChevronRightIcon} from "@heroicons/react/24/solid"
import {useCallback, useMemo, useState} from "react"
import { useDayPicker} from "react-day-picker"
import { isIranOffDay } from "@/utils/off-days.ts";

function Calendar({
                      className,
                      showOutsideDays = true,
                      showYearSwitcher = true,
                      mode = "single",
                      yearRange = 12,
                      numberOfMonths,
                      ...props
                  }) {
    const [navView, setNavView] = useState("days")
    const [displayYears, setDisplayYears] = useState(
        useMemo(() => {
            const currentYear = new Date().getFullYear()
            return {
                from: currentYear - Math.floor(yearRange / 2 - 1),
                to: currentYear + Math.ceil(yearRange / 2),
            }
        }, [yearRange])
    )


    // 2) CHANGE: make each day button a positioned box with the soft background
    const _dayButtonClassName = cn(
        buttonVariants({ variant: "ghost" }),
        "relative w-[44px] h-[64px] overflow-hidden rounded-md p-0 font-normal transition-none aria-selected:opacity-100",
        "bg-[#f5f5f5] hover:bg-[#00000014]",
        props.dayButtonClassName
    )

    const {onNextClick, onPrevClick, startMonth, endMonth} = props

    const columnsDisplayed = navView === "years" ? 1 : numberOfMonths

    const _monthsClassName = cn("relative flex flex-col-reverse h-full justify-between ", props.monthsClassName)
    const _monthCaptionClassName = cn(
        "relative mx-10 flex h-7 items-center justify-center",
        props.monthCaptionClassName
    )
    const _weekdaysClassName = cn("flex flex-row bg-[#0000000A] rounded-[8px] gap-[8px] py-[8px]", props.weekdaysClassName)
    const _weekdayClassName = cn(
        "w-8 text-sm font-normal text-muted-foreground",
        props.weekdayClassName
    )
    const _monthClassName = cn("w-full", props.monthClassName)
    const _captionClassName = cn(
        "relative flex items-center justify-center pt-1",
        props.captionClassName
    )
    const _captionLabelClassName = cn(
        "truncate text-sm font-medium",
        props.captionLabelClassName
    )
    const buttonNavClassName = buttonVariants({
        variant: "outline",
        className:
            "absolute h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
    })
    const _buttonNextClassName = cn(
        buttonNavClassName,
        "right-0",
        props.buttonNextClassName
    )
    const _buttonPreviousClassName = cn(
        buttonNavClassName,
        "left-0",
        props.buttonPreviousClassName
    )
    const _navClassName = cn("flex items-start ", props.navClassName)
    const _monthGridClassName = cn("mx-auto mt-4 flex flex-col gap-[16px]", props.monthGridClassName)

    const _weekClassName = cn(" mt-[8px] mb-[40px] flex flex-row gap-[8px] items-start", props.weekClassName)
    const _dayClassName = cn("group flex size-8 flex-1 items-center justify-center p-0 text-sm", props.dayClassName)

    const buttonRangeClassName =
        "bg-accent [&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary [&>button]:hover:text-primary-foreground"
    const _rangeStartClassName = cn(
        buttonRangeClassName,
        "day-range-start rounded-s-md",
        props.rangeStartClassName
    )
    const _rangeEndClassName = cn(
        buttonRangeClassName,
        "day-range-end rounded-e-md",
        props.rangeEndClassName
    )
    const _rangeMiddleClassName = cn(
        "bg-accent !text-foreground [&>button]:bg-transparent [&>button]:!text-foreground [&>button]:hover:bg-transparent [&>button]:hover:!text-foreground",
        props.rangeMiddleClassName
    )
    const _selectedClassName = cn(
        "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary [&>button]:hover:text-primary-foreground",
        props.selectedClassName
    )
    const _todayClassName = cn(
        "[&>button]:bg-accent [&>button]:text-accent-foreground",
        props.todayClassName
    )
    const _outsideClassName = cn(
        "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        props.outsideClassName
    )
    const _disabledClassName = cn(
        "text-muted-foreground opacity-50",
        props.disabledClassName
    )
    const _hiddenClassName = cn("invisible flex-1", props.hiddenClassName)


// Initialize the Persian date library
    const dateLib = getDateLib();

    return (
        <DayPicker
            broadcastCalendar
            firstWeekContainsDate={0}
            mode={mode}
            numerals="arabext"
            timeZone="Asia/Tehran"
            weekStartsOn={6}
            showOutsideDays={showOutsideDays}
            className={cn("p-3", className)}
            style={{
                width: 290 * (columnsDisplayed ?? 1) + "px",
                height:"100%"
            }}
            classNames={
                {
                    months: _monthsClassName,
                    month_caption: _monthCaptionClassName,
                    weekdays: _weekdaysClassName,
                    weekday: _weekdayClassName,
                    month: _monthClassName,
                    caption: _captionClassName,
                    caption_label: _captionLabelClassName,
                    button_next: _buttonNextClassName,
                    button_previous: _buttonPreviousClassName,
                    nav: _navClassName,
                    month_grid: _monthGridClassName,
                    week: _weekClassName,
                    day: _dayClassName,
                    day_button: _dayButtonClassName,
                    range_start: _rangeStartClassName,
                    range_middle: _rangeMiddleClassName,
                    range_end: _rangeEndClassName,
                    selected: _selectedClassName,
                    today: _todayClassName,
                    outside: _outsideClassName,
                    disabled: _disabledClassName,
                    hidden: _hiddenClassName,
                }}

            components={{
                Chevron: ({orientation}) => {
                    const Icon = orientation === "left" ? ChevronLeftIcon : ChevronRightIcon
                    return <Icon className="h-4 w-4"/>
                },
                Nav: ({className}) => {
                    const {nextMonth, previousMonth, goToMonth} = useDayPicker()

                    const isPreviousDisabled = (() => {
                        if (navView === "years") {
                            return (
                                (startMonth &&
                                    differenceInCalendarDays(
                                        new Date(displayYears.from - 1, 0, 1),
                                        startMonth
                                    ) < 0) ||
                                (endMonth &&
                                    differenceInCalendarDays(
                                        new Date(displayYears.from - 1, 0, 1),
                                        endMonth
                                    ) > 0)
                            )
                        }
                        return !previousMonth
                    })()

                    const isNextDisabled = (() => {
                        if (navView === "years") {
                            return (
                                (startMonth &&
                                    differenceInCalendarDays(
                                        new Date(displayYears.to + 1, 0, 1),
                                        startMonth
                                    ) < 0) ||
                                (endMonth &&
                                    differenceInCalendarDays(
                                        new Date(displayYears.to + 1, 0, 1),
                                        endMonth
                                    ) > 0)
                            )
                        }
                        return !nextMonth
                    })()

                    const handleNextClick = useCallback(() => {
                        if (!previousMonth) return
                        if (navView === "years") {
                            setDisplayYears((prev) => ({
                                from: prev.from - (prev.to - prev.from + 1),
                                to: prev.to - (prev.to - prev.from + 1),
                            }))
                            onPrevClick?.(
                                new Date(
                                    displayYears.from - (displayYears.to - displayYears.from),
                                    0,
                                    1
                                )
                            )
                            return
                        }
                        goToMonth(previousMonth)
                        onPrevClick?.(previousMonth)
                    }, [previousMonth, goToMonth])
                    // handleNextClick
                    const handlePreviousClick = useCallback(() => {
                        if (!nextMonth) return
                        if (navView === "years") {
                            setDisplayYears((prev) => ({
                                from: prev.from + (prev.to - prev.from + 1),
                                to: prev.to + (prev.to - prev.from + 1),
                            }))
                            onNextClick?.(
                                new Date(
                                    displayYears.from + (displayYears.to - displayYears.from),
                                    0,
                                    1
                                )
                            )
                            return
                        }
                        goToMonth(nextMonth)
                        onNextClick?.(nextMonth)
                    }, [goToMonth, nextMonth])
                    return (
                        <nav className={cn("mt-2 flex items-center justify-between", className)}>

                            <Button
                                variant="outline"
                                className="h-7 gap-1 px-[20px] py-[18px] rounded-full border-[#76558F]"
                                type="button"
                                disabled={isPreviousDisabled}
                                aria-label={navView === "years"
                                    ? `رفتن به ${displayYears.to - displayYears.from + 1} سال قبل`
                                    : "ماه قبل"}
                                onClick={handlePreviousClick}
                            >
                                {/* chevron right shows “back” in RTL calendars */}
                                <ChevronRightIcon className="h-4 w-4 text-[#AA00FF]" />
                                <span>ماه قبل</span>
                            </Button>

                            {/* ماه بعد */}
                            <Button
                                variant="outline"
                                className="h-7 gap-1 px-[20px] py-[18px] rounded-full border-[#76558F]"
                                type="button"
                                disabled={isNextDisabled}
                                aria-label={navView === "years"
                                    ? `رفتن به ${displayYears.to - displayYears.from + 1} سال بعد`
                                    : "ماه بعد"}
                                onClick={handleNextClick}
                            >
                                <span>ماه بعد</span>
                                {/* chevron left shows “forward” in RTL calendars */}
                                <ChevronLeftIcon className="h-4 w-4 text-[#AA00FF]" />
                            </Button>
                        </nav>
                    );
                },
                CaptionLabel: ({children, ...props}) => {
                    if (!showYearSwitcher) return <span {...props}>{children}</span>

                    const persianFromYear = dateLib.getYear(new Date(displayYears.from, 0, 1)); // Convert 'from' year
                    const persianToYear = dateLib.getYear(new Date(displayYears.to, 0, 1));
                    return (
                        <Button
                            className="h-7 w-full truncate text-sm font-medium"
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                setNavView((prev) => (prev === "days" ? "years" : "days"))
                            }
                        >
                            {navView === "days"
                                ? children
                                : `${persianFromYear} - ${persianToYear}`}
                        </Button>
                    )
                },
                MonthGrid: ({className, children, ...props}) => {
                    const {goToMonth, selected} = useDayPicker();
                    if (navView === "years") {
                        return (
                            <div className={cn("grid grid-cols-4 gap-y-2", className)} {...props}>
                                {Array.from(
                                    {length: displayYears.to - displayYears.from + 1},
                                    (_, i) => {
                                        // Create a full Date object for conversion
                                        const fullDate = new Date(displayYears.from + i, 0, 1); // January 1st of each year

                                        // Convert the full date to Persian
                                        const persianYear = dateLib.getYear(fullDate);


                                        const isBefore =
                                            differenceInCalendarDays(
                                                new Date(displayYears.from + i, 11, 31),
                                                startMonth
                                            ) < 0;

                                        const isAfter =
                                            differenceInCalendarDays(
                                                new Date(displayYears.from + i, 0, 0),
                                                endMonth
                                            ) > 0;

                                        const isDisabled = isBefore || isAfter;

                                        return (
                                            <Button
                                                key={i}
                                                className={cn(
                                                    "h-7 w-full text-sm font-normal text-foreground",
                                                    persianYear === dateLib.getYear(new Date()) &&
                                                    "bg-accent font-medium text-accent-foreground"
                                                )}
                                                variant="ghost"
                                                onClick={() => {
                                                    setNavView("days");
                                                    goToMonth(
                                                        new Date(
                                                            displayYears.from + i,
                                                            selected?.getMonth() ?? 0
                                                        )
                                                    );
                                                }}
                                                disabled={navView === "years" ? isDisabled : undefined}
                                            >
                                                {persianYear}
                                            </Button>
                                        );
                                    }
                                )}
                            </div>
                        );

                    }
                    return (
                        <table className={className} {...props}>
                            {children}
                        </table>
                    )
                }
            }}
            numberOfMonths={columnsDisplayed}
            {...props}
            formatters={{
                ...props.formatters,
                formatWeekdayName: (day) => {
                    // Here, 'day' is a Date object for that weekday
                    const weekdayMap = {
                        0: "ی",   // Sunday
                        1: "د",   // Monday
                        2: "س",   // Tuesday
                        3: "چ",   // Wednesday
                        4: "پ",   // Thursday
                        5: "ج",   // Friday
                        6: "ش",   // Saturday
                    };



                    const weekdayIndex = day.getDay(); // 0-6
                    return `${weekdayMap[weekdayIndex]} `;
                }
            }}
            modifiers={{
                ...(props.modifiers || {}),
                off: (d) => isIranOffDay(d, dateLib, { includeFridays: true }),
            }}
            modifiersClassNames={{
                ...(props.modifiersClassNames || {}),
                off: "is-off",
            }}

        />
    )
}


Calendar.displayName = "Calendar"

export {Calendar}

