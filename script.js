
// CHange The Color of The Heart in the Basket Card

var BasketHeart = document.getElementById('BasketHeart');


BasketHeart.addEventListener("click", ChangeColor);

function ChangeColor() {

   if (BasketHeart.style.color == "black"){

       BasketHeart.style.color = "red";
   } else
   {
      BasketHeart.style.color = "black";
   }
        


}




var PLusIcon = document.getElementById('PLusIcon');
var MinusIcon = document.getElementById('MinusIcon');
var QtyTextBasket = document.getElementById('QtyTextBasket');

var TotalPrice = document.getElementById('TotalPrice');
var TotalPrice2= document.getElementById('TotalPrice2');

var TotalPriceFinal = document.getElementById('TotalPriceFinal')




TotalPrice.textContent = 0 ;

PLusIcon.addEventListener('click',AddItem);

// Increase the number of Baskets and Increase the total Price

function AddItem() {
  let qty = Number(QtyTextBasket.textContent);   // convert to number
  let pricePerItem = 100;

  qty++;
  QtyTextBasket.textContent = qty;

  let total = qty * pricePerItem;
  TotalPrice.textContent = total + " $";



 TotalPriceFinal.textContent = parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + "$";





}


// Decrease the number of Baskets and Decrease the Total Price

MinusIcon.addEventListener('click',MinusItem);

TotalPriceBasket = 0;


function MinusItem(){
   if (QtyTextBasket.textContent > 0 ) {
    QtyTextBasket.textContent--;

    TotalPrice.textContent = (QtyTextBasket.textContent*100) + " $";


    TotalPriceFinal.textContent = parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + "$";




   }
   else
   {
    QtyTextBasket.disabled = "true";
   }
}



var DeleteItem = document.getElementById('DeleteItem');
var BasketCard = document.getElementById('BasketCard');

// Delete the Basket Card

DeleteItem.addEventListener('click',DeleteCard);


function DeleteCard(){
    BasketCard.remove();
}


// Change the color of the Socks Card Heart

var SocksHeart = document.getElementById('SocksHeart');


SocksHeart.addEventListener('click',ChangeColorSocksHeart);

function ChangeColorSocksHeart(){

   if (SocksHeart.style.color == "black"){

       SocksHeart.style.color = "red";
   } else
   {
      SocksHeart.style.color = "black";
   }
}



var SocksPLus = document.getElementById('SocksPLus');
var SocksText = document.getElementById('SocksText');

var TotalPriceSocks = 0;

// Increase the number of socks and increase the total price

SocksPLus.addEventListener('click',AddSocks);

function AddSocks (){
    SocksText.textContent++;
    TotalPrice2.textContent =   (SocksText.textContent*20) + " $";

    TotalPriceFinal.textContent = (parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + parseInt(document.getElementById("TotalPrice3").textContent.replace(" $", ""))) + "$" ;

}

var SocksMinus = document.getElementById('SocksMinus');

// Decrease the number of socks and Decrease the total price

SocksMinus.addEventListener('click',MinusSocks);

function MinusSocks (){

    if (SocksText.textContent > 0)
    SocksText.textContent--;
    TotalPrice2.textContent =  (SocksText.textContent*20) + " $";

     TotalPriceFinal.textContent = (parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + parseInt(document.getElementById("TotalPrice3").textContent.replace(" $", ""))) + "$" ;


}



var DeleteSocksItem = document.getElementById('DeleteSocksItem');
var SocksCard = document.getElementById('SocksCard');

// Delete the Socks Card

DeleteSocksItem.addEventListener('click',DeleteSocksCard);


function DeleteSocksCard(){
    SocksCard.remove();
}




// Change the color of the Bag Card Heart

var BagHeart = document.getElementById('BagHeart');


BagHeart.addEventListener('click',ChangeColorBagHeart);

function ChangeColorBagHeart(){

   if (BagHeart.style.color == "black"){

       BagHeart.style.color = "red";
   } else
   {
      BagHeart.style.color = "black";
   }
}


var DeleteBagItem = document.getElementById('DeleteBagItem');
var BagsCard = document.getElementById('BagsCard');

// Delete the Bag Card

DeleteBagItem.addEventListener('click',DeleteBagCard);


function DeleteBagCard(){
    BagsCard.remove();
}


var BagPLus = document.getElementById('BagPLus');
var BagText = document.getElementById('BagText');

var TotalPriceBags = 0;

// Increase the number of socks and increase the total price

BagPLus.addEventListener('click',AddBag);

function AddBag (){
    BagText.textContent++;
    TotalPrice3.textContent =   (BagText.textContent*50) + " $";

    TotalPriceFinal.textContent = (parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + parseInt(document.getElementById("TotalPrice3").textContent.replace(" $", ""))) + "$" ;

}

var BagMinus = document.getElementById('BagMinus');

// Decrease the number of bags and Decrease the total price

BagMinus.addEventListener('click',MinusBags);

function MinusBags (){

    if (BagText.textContent > 0)
    BagText.textContent--;
    TotalPrice3.textContent =  (BagText.textContent*50) + " $";

     TotalPriceFinal.textContent = (parseInt(document.getElementById("TotalPrice").textContent.replace(" $", "")) +
   parseInt(document.getElementById("TotalPrice2").textContent.replace(" $", "")) + parseInt(document.getElementById("TotalPrice3").textContent.replace(" $", ""))) + "$" ;


}
