

let cards = document.getElementById("cards");
let stock = document.getElementById("stocknumbre");
let inventaire = document.getElementById("inventaire");
let references = document.getElementById("refences");
const form = document.forms["ajouter"];

let plants = [];
async function fetchData() {
    try {
        const reponse = await fetch("plants.json")
            .then(reponse => {
                if (!reponse.ok) {
                    throw new Error(`Erreur HTTP ${reponse.status}`);
                }
                return reponse.json();
            })
            .then(data => {
                plants = data.plants;

                afichercards(plants);
                calculstock(plants);
                calculInventaire(plants);
                // console.log(tab)
            })
    }
    catch (erreur) {
        console.error(erreur);
    };
}
fetchData();


function afichercards(plants) {
    cards.replaceChildren();
    plants.forEach(plant => {
        createcard(plant.name, plant.scientificName, plant.category, plant.quantity, plant.exposition, plant.price, plant.watering)
    });
}


function createcard(name, namescientifi, category, quantity, exposition, price, water) {
    const div1 = document.createElement("div");
    div1.classList.add("card", "plant-card");
    cards.appendChild(div1);

    const div2 = document.createElement("div");
    div2.classList.add("card-body", "d-flex", "flex-column");
    div1.appendChild(div2);

    const plantName = document.createElement("h5");
    plantName.classList.add("mt-2");
    div2.appendChild(plantName);
    plantName.textContent = name;

    const contite = document.createElement("span");
    contitewarning(quantity, contite);
    div2.appendChild(contite)


    const namescientifiq = document.createElement("p");
    namescientifiq.classList.add("text-muted");
    div2.appendChild(namescientifiq);
    namescientifiq.textContent = namescientifi;

    const type = document.createElement("p");
    div2.appendChild(type);
    type.textContent = `category : ${category}`;

    const stock = document.createElement("p");
    div2.appendChild(stock);
    stock.textContent = `Quantity : ${quantity}`;

    const expositi = document.createElement("p");
    div2.appendChild(expositi);
    expositi.textContent = `exposition : ${exposition}`;

    const prix = document.createElement("p");
    div2.appendChild(prix)
    prix.textContent = `price : ${price}`;

    const watering = document.createElement("p");
    div2.appendChild(watering);
    watering.textContent = `watering : ${water}`;

    const divbtn = document.createElement("div");
    divbtn.classList.add("d-flex", "gap-2", "mt-auto");
    div2.appendChild(divbtn);


    const btn1 = document.createElement("button");
    btn1.classList.add("btn", "btn-success", "btn-sm");
    btn1.textContent = "Modifier"
    divbtn.appendChild(btn1);

    const btn2 = document.createElement("button");
    btn2.classList.add("btn", "btn-danger", "btn-sm");
    btn2.textContent = "Suprimer"
    divbtn.appendChild(btn2);

}

function contitewarning(nbr, stock) {
    if (nbr < 5) {
        stock.classList.add("badge", "bg-danger", "align-self-start");
        stock.textContent = "indisponible";
    }else {
        stock.classList.add("badge", "bg-success", "align-self-start");
        stock.textContent = "disponible"
    }
}

function calculstock(tab) {
    let total = tab.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);


    stock.textContent = total;
}
function calculInventaire(tab) {
    let total = tab.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);

    inventaire.textContent = total;
}

form.addEventListener("submit", event => {
    event.preventDefault();
    let plantName = form.plantName.value;
    let scientificName = form.scientificName.value;
    let category = form.category.value;
    let quantity = Number(form.quantity.value);
    let exposition = form.exposition.value;
    let price = Number(form.price.value);
    let watering = form.watering.value;
    ajouterplant(plantName, scientificName, category, quantity, exposition, price, watering);

})

function ajouterplant(name, scientificName, category, quantity, exposition, price, watering) {
    let plant = { name, scientificName, category, quantity, exposition, price, watering }
    console.log(plant)
    if(validationplant(plant)){
        plants.push(plant);
        afichercards(plants);
        console.log(plants);
    }
}

function validationplant(plant) {
    validationnames({ name: "plant name", value: plant.plantName })
    validationnames({ name: "scientificName", value: plant.scientificName })
    validationselection({ name: "Category", value: plant.category })
    validationselection({ name: "Exposition", value: plant.exposition })
    validationselection({ name: "Arrosage", value: plant.watering })
    validationnumber({ name: "quantity", value: plant.quantity })
    validationnumber({ name: "price", value: plant.price })
    return true;
}

function validationselection(str) {
    if (str.value === "0") throw new Error(str.name + "select une choix");
}
function validationnumber(nbr) {
    let numberRegex = /^\d+$/
    if ((!numberRegex.test(nbr.value)) || (nbr > 0)) throw new Error(nbr.name + " is not valid");
}
function validationnames(str) {
    // let namesRegex = /^[A-Z][a-z]+( [A-Z][a-z]+)?$/
    // if (!namesRegex.test(str.value)) throw new Error(str.name + " is not valid");
    return true
}
