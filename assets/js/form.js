let bouquetCounter = 0;
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwolgS685PIOvFkjU1_BVRbcvCig9JJjJjfyOu9tTO69eSR6owcQ1R9tnhv5Ue6hQQ/exec";

const bouquetsContainer = document.getElementById("bouquetsContainer");
const addButton = document.getElementById("addBouquet");

const patterns = [
    "Akademik",
    "Classic",
    "Premium",
    "Flower Box",
    "Serce"
];

const colors = [
    {name:"Biały",class:"white"},
    {name:"Czerwony",class:"red"},
    {name:"Różowy",class:"pink"},
    {name:"Żółty",class:"yellow"},
    {name:"Zielony",class:"green"},
    {name:"Niebieski",class:"blue"},
    {name:"Fioletowy",class:"purple"},
    {name:"Pomarańczowy",class:"orange"}
];

document.addEventListener("DOMContentLoaded",()=>{

    addBouquet();

    addButton.addEventListener("click",()=>{

        addBouquet();

    });

});

function addBouquet(){

    bouquetCounter++;

    const card=document.createElement("div");

    card.className="bouquet-card";

    card.dataset.number=bouquetCounter;

    card.innerHTML=createBouquetHTML(bouquetCounter);

	bouquetsContainer.appendChild(card);

	card.querySelector(".topperDescription").style.display="none";

	renumberBouquets();

}

function removeBouquet(button){

    const cards=document.querySelectorAll(".bouquet-card");

    if(cards.length===1){

        alert("Musi pozostać przynajmniej jeden bukiet.");

        return;

    }

    button.closest(".bouquet-card").remove();

    renumberBouquets();

}

function renumberBouquets(){

    document.querySelectorAll(".bouquet-card").forEach((card,index)=>{

        card.querySelector(".bouquetTitle").textContent="Bukiet nr "+(index+1);

    });

}

function createBouquetHTML(number){

let patternOptions="";

patterns.forEach(pattern=>{

patternOptions+=`
<option value="${pattern}">
${pattern}
</option>
`;

});

let colorHTML="";

colors.forEach(color=>{

colorHTML+=`

<label class="colorOption">

<input
type="radio"
name="color_${number}"
value="${color.name}">

<span class="colorCircle ${color.class}"></span>

</label>

`;

});

return `

<div class="bouquet-header">

<h3 class="bouquetTitle">

Bukiet nr ${number}

</h3>

<button
type="button"
class="removeBouquet"
onclick="removeBouquet(this)">

❌ Usuń

</button>

</div>

<div class="fields">

<div class="field half">

<label>

Wybierz wzór

</label>

<select
name="pattern[]"
required>

<option value="">

-- wybierz --

</option>

${patternOptions}

</select>

</div>

<div class="field half">

<label>

Kolor

</label>

<div class="color-picker">

${colorHTML}

</div>

</div>

</div>

<div class="topper">

<span>Personalizowany topper</span>

<label class="switch">

<input
type="checkbox"
class="topperSwitch">

<span class="slider"></span>

</label>

</div>

<div class="topperDescription">

<label>

Opis jak chcesz żeby wyglądał i co zawierał

</label>

<textarea
rows="4"
name="topperDescription[]"
placeholder="Np. Topper z napisem Dla Kochanej Mamy oraz motywem róż."
></textarea>

</div>

`;

}
document.addEventListener("change", function(e){

    if(!e.target.classList.contains("topperSwitch"))
        return;

    const card=e.target.closest(".bouquet-card");

    const description=card.querySelector(".topperDescription");

    if(e.target.checked){

        description.style.display="block";

    }else{

        description.style.display="none";

    }

});
document.getElementById("orderForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const bouquets=[];

    document.querySelectorAll(".bouquet-card").forEach((card,index)=>{

        const pattern=card.querySelector("select").value;

        const color=card.querySelector("input[type=radio]:checked")?.value || "";

        const topper=card.querySelector(".topperSwitch").checked ? "TAK" : "NIE";

        const topperDescription=card.querySelector("textarea").value;

        bouquets.push(

`🌹 Bukiet nr ${index+1}

Wzór: ${pattern}

Kolor: ${color}

Topper: ${topper}

Opis toppera:
${topperDescription}

------------------------------------`

        );

    });

    const data={

        customerName:document.getElementById("customerName").value,

        customerEmail:document.getElementById("customerEmail").value,

        bouquets:bouquets.join("\n\n"),

        message:document.getElementById("message").value

    };

    const button=this.querySelector("button[type=submit]");

    button.disabled=true;

    button.textContent="Wysyłanie...";

try {

    await fetch(SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },

        body: JSON.stringify(data)

    });

    document.getElementById("formStatus").innerHTML =
        "<span style='color:green'>✅ Dziękujemy! Skontaktujemy się z Tobą na podany adres e-mail w ciągu 24 godzin.</span>";

    this.reset();

    document.getElementById("bouquetsContainer").innerHTML = "";

    bouquetCounter = 0;

    addBouquet();

} catch (err) {

    console.error(err);

    document.getElementById("formStatus").innerHTML =
        "<span style='color:red'>❌ Nie udało się wysłać formularza.</span>";

}

    button.disabled=false;

    button.textContent="Wyślij zapytanie";

});