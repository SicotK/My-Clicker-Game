import { Game } from './game.js';
import { SmartSession } from './session.js';
var minions = [
    { id: 1, name: "GT 710", cost: 0.01161, gps: 0.00023, owned: 0 },
    { id: 2, name: "GTX 1050", cost: 0.03482, gps: 0.00046, owned: 0 },
    { id: 3, name: "RX 580", cost: 0.06963, gps: 0.00115, owned: 0 }
];

var rigs = [
    { id: 1, name: "GT 710", gps: 0.00046, owned: 0 },
    { id: 2, name: "GTX 1050", gps: 0.00092, owned: 0 },
    { id: 3, name: "RX 580", cost: 0.06963, gps: 0.00230, owned: 0 }
];


let instance = new Game(minions, rigs);

function initSession() {

    let nameForm = new FormData(document.getElementById('nameForm'));
    let newSession = new SmartSession(instance, nameForm.get('name'));
    console.log(nameForm.get('name'));


    /// let session = localStorage.setItem(name, JSON.stringify(instance));

}
function sessionButtons() {
    let saveBtn = document.getElementById("save");

    saveBtn.addEventListener('click', () => {

        initSession();
    })
}


instance.displayGold();
instance.displayGPS();
instance.displayShop();
instance.displayButtons();
sessionButtons();


