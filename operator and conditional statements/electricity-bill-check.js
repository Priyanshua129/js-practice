let units = 100;
if (units <= 100) {
    console.log("No bill free");
} else if (units <= 300 && units < 100) {
    console.log("Rs.5 per unit you will pay ");
} else if (units > 300) {
    console.log("Rs. 10 per unit you will pay");

} else {
    console.log("you use very high electricity");
}