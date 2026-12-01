//selection



let cards = document.getElementById("cards");
let stock = document.getElementById("stocknumbre");
let inventaire = document.getElementById("inventaire");
let références = document.getElementById("références")

async function fetchData() {
    const reponse = await fetch("plants.json")
        .then(reponse => {
            if (!reponse.ok) {
                throw new Error(`Erreur HTTP ${reponse.status}`);
            }
            return reponse.json();
        })
        .then(data => {
            // return data;
            console.log(data);
            afichercards(data);
            calculstock(data);
            calculInventaire(data);
            totalReferences(data);

        })
        .catch(erreur => {
            console.error(erreur);
        });
}
fetchData();


function afichercards(data) {
    data.plants.forEach(plant => {
        createcard(plant.name, plant.scientificName, plant.quantity, plant.price, plant.watering)
        //    console.log(plant.scientificName);
    });

}


function createcard(name, namescientifi, quantity, price, water) {
    const div1 = document.createElement("div");
    // div.textContent="fgvhbjnk,xcvbj,nk"
    div1.classList.add("card", "plant-card");
    cards.appendChild(div1);

    const div2 = document.createElement("div");
    // div2.textContent="fgvhbjnk,xcvbj,nk"
    div2.classList.add("card-body", "d-flex", "flex-column");
    div1.appendChild(div2);

    const plantName = document.createElement("h5");
    plantName.classList.add("mt-2");
    div2.appendChild(plantName);
    plantName.textContent =name;

    const namescientifiq = document.createElement("p");
    namescientifiq.classList.add("text-muted");
    div2.appendChild(namescientifiq);
    namescientifiq.textContent = namescientifi;

    const stock = document.createElement("p");
    div2.appendChild(stock);
    stock.textContent =`Quantity : ${quantity}` ;

    const prix = document.createElement("p");
    div2.appendChild(prix)
    prix.textContent =`price : ${price}`;

    const watering = document.createElement("p");
    div2.appendChild(watering);
    watering.textContent = `watering : ${water}`;

    const divbtn = document.createElement("div");
    divbtn.classList.add("d-flex", "gap-2", "mt-auto");
    div2.appendChild(divbtn);

    
    const btn1 = document.createElement("button");
    btn1.classList.add("btn","btn-success","btn-sm");
    btn1.textContent = "Modifier"
    divbtn.appendChild(btn1);

     const btn2 = document.createElement("button");
    btn2.classList.add("btn","btn-danger","btn-sm");
    btn2.textContent = "Suprimer"
    divbtn.appendChild(btn2);
  
    
}

function calculstock(data) {
    let total = data.plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);


    stock.textContent = total;
}
function calculInventaire(data){
 let total = data.plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);

    inventaire.textContent = total;
}

function totalReferences(data){
}