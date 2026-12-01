const wrapper = document.querySelector("#showingCards")
const binder = document.querySelector("#binderCards")
const openText = document.querySelector("#openText")

const cards = [
    {name: "Emberfox", type: "Fire", rarity: "Common", value: "2"},
    {name: "BlazeHorn", type: "Fire", rarity: "Legendary", value: "40"},
    {name: "Tidepup", type: "Water", rarity: "Common", value: "3"},
    {name: "Carolynx", type: "Water", rarity: "Rare", value: "12"},
    {name: "Sproutle", type: "Grass", rarity: "Common", value: "1"},
    {name: "Thornback", type: "Grass", rarity: "Rare", value: "19"},
    {name: "Voltmouse", type: "Electric", rarity: "Common", value: "4"},
    {name: "Stormwing", type: "Electric", rarity: "Legendary", value: "50"}
]

let filteredCards = []
let binderCards = []
let allValue = ""


filterCards("")
clearBinder()

document.querySelector("#filterCard").addEventListener("change", (event) => {
    let filter = event.target.value
    filterCards(filter)

})

function filterCards(filterVal){
    filteredCards = cards.filter(itm =>
    itm.type === filterVal || filterVal === ""
    )

    allValue = filteredCards.reduce((accumulator, itm) => accumulator + parseInt(itm.value), 0
    )
    
    removeFromTable()
    addCards()
}

function removeFromTable(){
    wrapper.innerHTML = ""
}

function addCards(){
filteredCards.forEach((item) => {
    const ele = document.createElement("div")
    const name = document.createElement("p")
    const typeP = document.createElement("p")
    const rarityP = document.createElement("p")
    const valueP = document.createElement("p")


    name.innerHTML = item.name
    name.style.fontWeight = "bold"
    name.style.fontSize = "20px"
    typeP.innerHTML = item.type
    rarityP.innerHTML = item.rarity
    valueP.innerHTML = "$" + item.value
    
    
    ele.appendChild
    ele.appendChild(name)
    ele.appendChild(typeP)
    ele.appendChild(rarityP)
    ele.appendChild(valueP)

    ele.className = "cardShow"

    switch(item.type){
        case "Fire":
            ele.style.backgroundColor = "red"
            break;
        case "Water":
            ele.style.backgroundColor = "blue"
            break;
        case "Grass":
            ele.style.backgroundColor = "green"
            break;
        case "Electric":
            ele.style.backgroundColor = "orange"
            ele.style.color = "black"
            break;
    }
    
    wrapper.appendChild(ele)
    
})
document.querySelector("#showingCardsText").innerHTML = "Showing " + filteredCards.length + " cards that are worth $" + allValue
 
}




function openPack() {
    randomCard = cards[Math.floor(Math.random() * cards.length)]
    binderCards.push(randomCard)
    console.log(binderCards)
    if (randomCard.rarity == "Legendary"){
        openText.innerHTML = "You opened a LEGENDARY " + randomCard.name
        openText.style.fontWeight = "bold"
        openText.style.fontSize = "20px"
    }else{
        openText.innerHTML = "You opened a " + randomCard.name
        openText.style.fontWeight = "normal"
        openText.style.fontSize = "18px"
    }

    addToBinder()
}

document.getElementById("packOpen").addEventListener("click", function(event){
    openPack()
})

document.getElementById("binderClear").addEventListener("click", function(event){
    clearBinder()
})

function clearBinder(){
    binder.innerHTML = ""
    filteredCards = []
}

function addToBinder(){
    binder.innerHTML = ""
    binderCards.forEach((item) => {
    const ele = document.createElement("div")
    const name = document.createElement("p")
    const typeP = document.createElement("p")
    const rarityP = document.createElement("p")
    const valueP = document.createElement("p")


    name.innerHTML = item.name
    name.style.fontWeight = "bold"
    name.style.fontSize = "20px"

    typeP.innerHTML = item.type
    rarityP.innerHTML = item.rarity
    valueP.innerHTML = "$" + item.value
    
    
    ele.appendChild
    ele.appendChild(name)
    ele.appendChild(typeP)
    ele.appendChild(rarityP)
    ele.appendChild(valueP)

    ele.className = "cardShow"

    switch(item.type){
        case "Fire":
            ele.style.backgroundColor = "red"
            break;
        case "Water":
            ele.style.backgroundColor = "blue"
            break;
        case "Grass":
            ele.style.backgroundColor = "green"
            break;
        case "Electric":
            ele.style.backgroundColor = "orange"
            ele.style.color = "black"
            break;
    }
    
    binder.appendChild(ele)
});
}