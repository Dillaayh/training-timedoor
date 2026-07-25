// Code Practice 1

// tugas 1
for (var i = 1; i <= 20; i++) {
    console.log("I'm Steve");
}

// tugas 2
for (var i = 1; i <= 20; i++) {
    console.log(i);
}

// tugas 3
for (var i = 5; i <= 100; i += 5) {
    console.log(i);
}


// Code Practice 2
var waktuMain = [2, 2, 3, 3, 1, 4, 5];
var batasWaktu = 2;
var totalWaktu = 0;
var melampauiBatas = 0;

for (var i = 0; i < waktuMain.length; i++) {
    totalWaktu += waktuMain[i];
    
    if (waktuMain[i] > batasWaktu) {
        melampauiBatas++;
    }
}

console.log("Total waktu bermain: " + totalWaktu + " jam");
console.log("Berapa kali melampaui batas: " + melampauiBatas + " kali");