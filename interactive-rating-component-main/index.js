const ratingState = document.getElementById("rating-state");
const thankYouState = document.getElementById("thank-you-state");
const form = document.getElementById("form");
const ratingSelected = document.getElementById("rating-selected");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputChecked = document.querySelector("input[type='radio']:checked");
       
    if(inputChecked === null){
        return;
    }
    
    ratingState.hidden = true;
    ratingSelected.textContent = `You selected ${inputChecked.value} out of 5`;
    thankYouState.hidden = false;
    
});