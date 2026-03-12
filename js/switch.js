// switch (key) {
//     case value:

//         break;

//     default:
//         break;
// }
// break is important if it is not give then it will print all the breaks after true case until new break happens
const month = "march"

switch (month) {
    case "jan":
        console.log("January");
        break;
    case "feb":
        console.log("feb");
        break;
    case "march":
        console.log("march");
        //  break;
    case "april":
        console.log("april");
        break;

    default:
        console.log("default case match");
        break;
}