var x = 5;
var y = -3;

if (x > 0 && y > 0) {
    console.log("kanan atas");
} else if (x < 0 && y < 0) {
    console.log("kiri bawah");
} else if (x > 0 && y < 0) {
    console.log("kanan bawah");
} else if (x < 0 && y > 0) {
    console.log("kiri atas");
} else {
    console.log("di tengah");
}