let baraja = document.getElementById("baraja");

const cartas = fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=52")
.then(response => response.json())
.then(function(data){

    data.cards.forEach(card => {
        let code = card.code;
        console.log(code);

        baraja.innerHTML += `
        <div class="carta">
            <img src="https://deckofcardsapi.com/static/img/${code}.png" alt="">
        </div>
        `;

        code.addeventListener("click", function(){
            active = 
        });
    });


});


