

var gold = 0;
var gps = 0;

var minions = [
    { id: 1, name: "GT 710", cost: 0.01161, gps: 0.00023, owned: 1 },
    { id: 2, name: "GTX 1050", cost: 0.03482, gps: 0.00046, owned: 0 },
    { id: 3, name: "RX 580", cost: 0.06963, gps: 0.00115, owned: 0 }
];

function displayGold() {

    var newh2 = document.getElementById("myH2");
    var newspan = document.getElementById("gpsView");


    let inter = setInterval(() => {

        newh2.innerHTML = gold.toFixed(5);
        newspan.innerHTML = `${gps}/s`
    }, 100)

}

function getGps() {
    gps = 0;
    minions.forEach(function (element) {
        gps += element["owned"] * element["gps"];
    });
}

function displayGPS() {
    let inter = setInterval(() => {
        getGps();
        addGold(gps)
    }, 1000)

}

function addGold(x) {
    gold += x;

}

function buyMinion(id) {
    console.log(id);
}
function displayShop() {

    parent = document.getElementById("shop");
    minions.forEach(function (element) {
        newDiv = document.createElement("div");
        newDiv.setAttribute("id", "gpu");
        newP = document.createElement("p");
        newP.innerHTML = element["id"] + ")<b> " + element["name"] + "</b><br>";
        newSpan = document.createElement("span");
        newSpan.innerHTML = "<fieldset>cost: " + element["cost"] + "<br> hash rate: " + element["gps"] + " eth<br>owned: " + element["owned"] + "</fieldset>";
        newBtn = document.createElement("button");
        newBtn.onclick = function () {
            buyMinion(element['id']);
        }

        newBtn.innerHTML = "Buy it !";

        newP.appendChild(newSpan);
        newDiv.appendChild(newP);
        newDiv.appendChild(newBtn);
        parent.appendChild(newDiv);
    });
}
