let baraja = document.getElementById("baraja");

const cartas = fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=104")
.then(response => response.json())
.then(function(data){

    data.cards.forEach(card => {
        let code = card.code;

        let carta = document.createElement("div");
        carta.classList.add("carta");
        carta.innerHTML = `<img src="https://deckofcardsapi.com/static/img/back.png" alt="">`;

        carta.active = false;

        carta.addEventListener("click", function() {
            carta.active = true;
            carta.querySelector("img").src = `https://deckofcardsapi.com/static/img/${code}.png`;

            if(carta.active === true){
                carta.addEventListener("click", function() {
                    carta.active = false;
                    carta.querySelector("img").src = `https://deckofcardsapi.com/static/img/back.png`;
                });
            }

            let carta1 = document.querySelector(".carta.active");
            let carta2 = document.querySelectorAll(".carta.active");
            
            if("carta1 && carta2 == ${code}"){
                if(carta1.querySelector("img").src === carta2.querySelector("img").src){
                    setTimeout(function() {
                        alert("¡Has encontrado una pareja!");
                        carta1.style.visibility = "hidden";
                        carta2.style.visibility = "hidden";
                    }, 1000);
                }else{
                    carta1.active = false;
                    carta2.active = false;
                }  
            }
    
    });
               

        baraja.appendChild(carta);
    });

});


