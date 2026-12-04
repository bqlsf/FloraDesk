

    // fetch("https://geocoding-api.open-meteo.com/v1/search?name=berlin&count=10&language=en&format=json")
    // .then(reponse => { return reponse.json();
    // })
    // .then(data => data.results)
    // .then(result => {
    //     console.log(result)})
        
//   fetch("https://api.open-meteo.com/v1/forecast?latitude=34.0132&longitude=-6.8326&hourly=rain,wind_speed_80m,temperature_80m&current=temperature_2m,precipitation,rain")
//   .then(reponse => reponse.json())
//   .then(data => console.log(data))






let cards = document.getElementById("cards");
let stock = document.getElementById("stocknumbre");
let inventaire = document.getElementById("inventaire");
let references = document.getElementById("references");
const form = document.forms["ajouter"];
let search = document.getElementById("search")
let filterCategory = document.getElementById("filterCategory");

let triLMultiCritères = document.getElementById("tri-multi-critères")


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
                totalreference(plants)

                // console.log(plants)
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
        createcard(
            plant.id,
            plant.name,
            plant.scientificName,
            plant.category,
            plant.quantity,
            plant.exposition,
            plant.price,
            plant.watering
        );
    });

    eventHandller("update", modificationplant);
    eventHandller("delete", suprisionplant);
}

function createcard(id, name, namescientifi, category, quantity, exposition, price, water) {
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

    const updateBtn = document.createElement("button");

    updateBtn.classList.add("btn", "btn-success", "btn-sm", "update");
    updateBtn.setAttribute("id", id);
    updateBtn.setAttribute("data-bs-toggle", "modal");
    updateBtn.setAttribute("data-bs-target", "#exampleModal");
    updateBtn.textContent = "Modifier";
    divbtn.appendChild(updateBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("btn", "btn-danger", "btn-sm", "delete");
    deleteBtn.setAttribute("id", id);
    deleteBtn.textContent = "Supprimer"
    divbtn.appendChild(deleteBtn);
}

function contitewarning(nbr, stock) {
    if (nbr <= 5) {
        stock.classList.add("badge", "bg-danger", "align-self-start");
        stock.textContent = "Stock critique";
    } else {
        stock.classList.add("badge", "bg-success", "align-self-start");
        stock.textContent = "disponible"
    }
}

function calculstock(plants) {
    let total = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);
    stock.textContent = total;
}
function calculInventaire(plants) {
    let total = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);
    inventaire.textContent = total;
}

function totalreference(plants) {
    let total = plants.length
    // console.log(total)
    references.textContent = total;
}
let number = 120;
function handlingid(nbr) {
    if (nbr) {
        return nbr;
    } else {
        return `plt-${++number}`
    }
}
form.addEventListener("submit", event => {
    event.preventDefault();
    let id = form.id.value;
    let plantName = form.plantName.value;
    let scientificName = form.scientificName.value;
    let category = form.category.value;
    let quantity = Number(form.quantity.value);
    let exposition = form.exposition.value;
    let price = Number(form.price.value);
    let watering = form.watering.value;
    ajouterplant(id, plantName, scientificName, category, quantity, exposition, price, watering);
})

function ajouterplant(id, name, scientificName, category, quantity, exposition, price, watering) {

    if (id) {

        saveUpdate();
        return;

    }
    let newid = handlingid();


    let plant = { id: newid, name, scientificName, category, quantity, exposition, price, watering }
    console.log(plant)
    if (validationplant(plant)) {
        plants.push(plant);
        updateInterface();
        form.reset();
        // console.log(plants);
    }
}

function validationplant(plant) {
    validationnames({ name: "plant name", value: plant.name })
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
    let numberRegex = /^\d+(\.\d+)?$/
    if (!numberRegex.test(nbr.value)) throw new Error(nbr.name + " is not valid");
}

function validationnames(str) {
    let namesRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s'-]*$/
    if (!namesRegex.test(str.value)) throw new Error(str.name + " is not valid");

}


function modificationplant(event) {

    // console.log("jjjj")
    let id = event.currentTarget.id;
    let idplant = getplantByid(id)

    // console.log(idplant)

    form.id.value = idplant.id;
    form.plantName.value = idplant.name;
    form.scientificName.value = idplant.scientificName;
    form.category.value = idplant.category;
    form.quantity.value = idplant.quantity;
    form.exposition.value = idplant.exposition;
    form.price.value = idplant.price;
    form.watering.value = idplant.watering;

}

function eventHandller(elementClass, handller) {
    document.querySelectorAll(`.${elementClass}`).forEach(element =>
        element.addEventListener("click", handller)
    )
}

function getplantByid(id) {
    return plants.find(plant => plant.id == id);
}

function saveUpdate() {
    let plant = getplantByid(form.id.value);

    plant.name = form.name.value;
    plant.scientificName = form.scientificName.value;
    plant.category = form.category.value;
    plant.quantity = Number(form.quantity.value);
    plant.exposition = form.exposition.value;
    plant.price = Number(form.price.value);
    plant.watering = form.watering.value;


    updateInterface();
    form.reset();
}

function suprisionplant(event) {
    let id = event.currentTarget.id;
    let index = plants.findIndex(plant => plant.id == id);
    if (index != -1) {
        confirm("are you sure !");
        plants.splice(index, 1);
        updateInterface()
        // console.log(plants)
    }
}

function filtrerlescategorie() {

    filterCategory.addEventListener("change", choix => {
        let category = choix.target.value;
        if (category === "0") {
            afichercards(plants)
        } else {
            let result = plants.filter(plant => category == plant.category)
            afichercards(result)
        }

    })
}
filtrerlescategorie()

function rechercheplant() {
    search.addEventListener("input", search => {
        let recherche = search.target.value;
        let result = plants.filter(plant => recherche == plant.name)
        afichercards(result)

    })
}
rechercheplant()

function updateInterface() {
    afichercards(plants);
    calculstock(plants);
    calculInventaire(plants);
    totalreference(plants);
}

function tri() {
    triLMultiCritères.addEventListener("change", choix => {
        let tri = choix.target.value
        let result = []
        if (tri == "0") {
            afichercards(plants)

        } if(tri == "(A-Z)"){
            triAZ(plants)
            afichercards(plants)
            console.log(plants)
        }else if(tri == "(Z-A)"){
             triZA(plants)
            afichercards(plants)
            console.log(plants)
        }
        else if (tri == "Prix-croissant") {
            tricroissanteprice(plants)
            afichercards(plants)
            // console.log(plants);

        }else if(tri == "Prix-decroissant"){
            tridecroissanteprice(plants) 
            afichercards(plants)
            // console.log(plants);
            
        }
        else if (tri == "Quantité-croissant") {
            tricroissantequantity(plants)
            afichercards(plants)
            // console.log(plants);

        }else if (tri == "Quantité-decroissant") {
            tridecroissantequantity(plants)
            afichercards(plants)
            // console.log(plants);

        }
    })
}
tri()

function  triAZ(plants){
    let result = plants.sort((a,b)=> a.name.localeCompare(b.name)) 

    return result;
}
function  triZA(plants){
    let result = plants.sort((a,b)=> b.name.localeCompare(a.name)) 

    return result;
}
function tricroissanteprice(plants) {
    let result = plants.sort((a, b) => a.price - b.price);
    return result

}
function tricroissantequantity(plants) {
    let result = plants.sort((a, b) => a.quantity - b.quantity);
    return result
}

function tridecroissanteprice(plants){
    let result = plants.sort((a, b) => b.price - a.price)
    return result;
}

function tridecroissantequantity(plants){
    let result = plants.sort((a, b) => b.quantity - a.quantity)
    return result;
}