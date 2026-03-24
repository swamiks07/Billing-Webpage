let selecteditems = JSON.parse(localStorage.getItem("selecteditems")) || [];
let billDate = localStorage.getItem("billDate");
document.querySelector("#display-date").textContent = billDate;

let billHTML = '';
let subtotalamount = 0;
selecteditems.forEach(function(item){
    let subtotal = (item.itemprice) * (item.itemqty)
    billHTML += `
        <div class="bill-box js-bill-box">
            <span class="js-itemname">${item.itemname}</span>
            <span class="js-itemprice">${(item.itemprice).toFixed(2)}</span>
            <span class="js-itemqty">${(item.itemqty)}</span>
            <span class="js-item-subtotal">${subtotal.toFixed(2)}</span>
        </div>
    `;

    subtotalamount += subtotal;

})

document.querySelector(".bill-boxes").innerHTML = billHTML;

console.log(subtotalamount.toFixed(2));
document.querySelector(".js-subtotal").innerHTML = `Total: ${subtotalamount.toFixed(2)}`;
