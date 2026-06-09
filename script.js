function searchProducts() {

    let input = document.getElementById("searchInput");

    if(!input) return;

    let filter = input.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let text = card.textContent.toLowerCase();

        if(text.includes(filter)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });
}