

class Game {
    constructor(minions, rigs, session) {
        this.minions = minions;
        this.rigs = rigs;
        this.gold = 0;
        this.cpt = 0;
        this.combo = 0;
        this.money = 0;
        this.gps = 0;
        this.session = session;
    }


    displayGold() {

        let newh2 = document.getElementById("myH2");
        let newspan = document.getElementById("gpsView");
        let newDollar = document.getElementById("dollars");

        let inter = setInterval(() => {
            newDollar.innerHTML = " = " + this.money.toFixed(2) + " $";
            newh2.innerHTML = this.gold.toFixed(5);
            newspan.innerHTML = `${this.gps.toFixed(5)}/s`
        }, 100)

    }
    getGps() {
        this.gps = 0;
        let new_gps = 0
        this.minions.forEach(function (element) {
            new_gps += element.owned * element.gps;
        });
        this.gps = new_gps;
    }
    displayGPS() {
        let inter = setInterval(() => {
            this.getGps();
            this.gold += this.gps;
            this.money = this.gold * 4348;
        }, 1000)
    }
    addGold(x) {
        this.gold += x * (2 ** this.combo);
        this.money = this.gold * 4348;

    }
    buyMinion(id) {

        if (this.minions[id - 1]["cost"] > this.gold) {
            alert("You don't have enough currency..")
        }
        else {
            this.gold -= this.minions[id - 1]["cost"];
            this.minions[id - 1]["owned"] += 1;
            this.cpt++;

            this.newPrice = this.minions[id - 1]["cost"] * 1.15;
            this.minions[id - 1]["cost"] = this.newPrice.toFixed(5);

            if (this.cpt >= 50) {
                this.cpt = 0;
                this.combo++;


            }
            this.displayShop();
        }
    }
    displayShop() {

        let parent = document.getElementById("shop");
        parent.innerHTML = "";
        this.minions.forEach(function (element) {
            let newDiv = document.createElement("div");
            newDiv.setAttribute("id", "gpu");
            let newP = document.createElement("p");
            newP.innerHTML = element["id"] + ")<b> " + element["name"] + "</b><br>";
            let newSpan = document.createElement("span");
            newSpan.innerHTML = "<fieldset>cost: " + element["cost"] + "<br> hash rate: " + element["gps"] + " eth<br>owned: " + element["owned"] + "</fieldset>";
            let newBtn = document.createElement("button");
            newBtn.id = "gpuBtn";
            newBtn.addEventListener('click', () => {
                this.buyMinion(element['id']);
            });

            newBtn.innerHTML = "Buy it !";

            newP.appendChild(newSpan);
            newDiv.appendChild(newP);
            newDiv.appendChild(newBtn);
            parent.appendChild(newDiv);
        }.bind(this));

    }
    displayButtons() {
        let btn = document.querySelector("#MiningBtn");

        btn.addEventListener('click', () => {
            this.addGold(0.00023);
        });
    }
    updateValues(gold, cpt, gps, money, combo) {
        this.gold = gold;
        this.cpt = cpt;
        this.gps = gps;
        this.money = money;
        this.combo = combo;

    }



}
export { Game };


