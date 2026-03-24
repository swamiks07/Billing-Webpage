import {itemstorage} from './itemstorage.js';
let today = new Date().toLocaleDateString("en-IN");
localStorage.setItem("billDate", today);
document.querySelector("#display-date").textContent = today;

let itembox = '';
export let selecteditems = [];
itemstorage.forEach(function(item){
    itembox += `
        <div class="item-box js-item-box">
            <span class="js-itemname">${item.itemname}</span>
            <span class="js-itemprice">${(item.price).toFixed(2)}</span>
            <input type="number" placeholder="0" class="js-qty-input" min="0">
            <span><button class="del-btn" data-item-id="${item.id}">Delete</button></span>
        </div>`;
})

document.querySelector(".boxes").innerHTML = itembox;

let viewbtn = document.querySelector("#view-btn");
viewbtn.addEventListener("click", function(){

    document.querySelectorAll(".js-item-box").forEach(function(box){
        
        let itemname = box.querySelector(".js-itemname").textContent;
        let itemprice =parseFloat(box.querySelector(".js-itemprice").innerText);
        let itemqty = Number(box.querySelector(".js-qty-input").value);

        if(itemqty > 0){
            selecteditems.push({
                itemname : itemname,
                itemprice: itemprice,
                itemqty: itemqty
            })
        }
    })
    localStorage.setItem("selecteditems", JSON.stringify(selecteditems));

})

document.querySelectorAll(".del-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
        let box = btn.closest(".js-item-box");
        box.querySelector(".js-qty-input").value = 0;

    })
})
