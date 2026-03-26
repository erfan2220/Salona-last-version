import { getDateLib } from "react-day-picker/persian";

const dateLib = getDateLib();

export const formatDateInPersian = (mode = "single", date) => {

    console.log(date)
    if (mode === "single") {
        return date ? dateLib?.format(date, "yyyy-MM-dd") : "انتخاب تاریخ ";
    } else {
        // Ensure date is an object with 'from' and 'to' properties
        if (date && date.from && date.to) {
            return `${dateLib?.format(date.to, "yyyy-MM-dd")} - ${dateLib?.format(date.from, "yyyy-MM-dd")} `;
        } else {
            return "انتخاب بازه زمانی ";
        }
    }
}
