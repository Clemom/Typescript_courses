"use strict";
var Months;
(function (Months) {
    Months[Months["January"] = 1] = "January";
    Months[Months["February"] = 2] = "February";
    Months[Months["March"] = 3] = "March";
    Months[Months["April"] = 4] = "April";
    Months[Months["May"] = 5] = "May";
    Months[Months["June"] = 6] = "June";
    Months[Months["July"] = 7] = "July";
    Months[Months["August"] = 8] = "August";
    Months[Months["September"] = 9] = "September";
    Months[Months["October"] = 10] = "October";
    Months[Months["November"] = 11] = "November";
    Months[Months["December"] = 12] = "December";
})(Months || (Months = {}));
function nbrJoursDansMois(month) {
    switch (month) {
        case Months.January:
        case Months.March:
        case Months.May:
        case Months.July:
        case Months.August:
        case Months.October:
        case Months.December:
            return 31;
        case Months.April:
        case Months.June:
        case Months.September:
        case Months.November:
            return 30;
        case Months.February:
            return 28;
        default:
            throw new Error('Mois invalide');
    }
}
const months = Months.March;
const day = nbrJoursDansMois(months);
console.log(`Le mois ${Months[months]} a ${day} jours.`);
