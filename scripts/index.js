let baraja = document.getElementById("baraja");

fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=2")
.then(response => response.json())
.then(function(data){

    const deckId = data.deck_id;
    cards = data.remaining;

    return fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${cards}`);
})


.then(response => response.json())
.then(function(data){

    let cartasActivas = [];
    data.cards.forEach(card => {
        let code = card.code;

        let carta = document.createElement("div");
        carta.classList.add("carta");
        carta.dataset.code = card.code; 
        carta.innerHTML = `<img src="https://deckofcardsapi.com/static/img/back.png" alt="">`;

        carta.active = false;
        

        carta.addEventListener("click", function() {
        
            carta.querySelector("img").src = `https://deckofcardsapi.com/static/img/${code}.png`;
        
            cartasActivas.push(carta);
            console.log(cartasActivas);

            if(cartasActivas.length === 2){

                const [carta1, carta2] = cartasActivas;
                if(carta1.dataset.code === carta2.dataset.code && carta1 !== carta2){
                    carta1.style.visibility = "hidden";
                    carta2.style.visibility = "hidden";
                    cartasActivas = [];
                }

            }else{(cartasActivas.length === 2) 
                
                cartasActivas[0].querySelector("img").src = `https://deckofcardsapi.com/static/img/back.png`;
                cartasActivas[1].querySelector("img").src = `https://deckofcardsapi.com/static/img/back.png`;
                
                cartasActivas = [carta];
            }
        });  

        baraja.appendChild(carta);
    });

});

