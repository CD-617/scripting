console.log("he ate them");

function write(){

let favMonth = document.getElementById("month").value;
let favCar = document.getElementById("car").value;
let favDrink = document.getElementById("drink").value;
let favCity = document.getElementById("city").value;
let favRestaurant = document.getElementById("restaurant").value;
let favFood = document.getElementById("food").value;
let favTimeA = document.getElementById("timeA").value;
let favTimeB = document.getElementById("timeB").value;
let favPriceA = document.getElementById("priceA").value;
let favPriceB = document.getElementById("priceB").value;
let favTimeC = document.getElementById("timeC").value;
let favCostco = document.querySelector('input[name="costco"]:checked').value;

document.getElementById("storyOutput").innerHTML = `<p>On a dark ${favMonth} morning, I packed up my ${favCar}, made my morning ${favDrink}, and hit the road. Road trip to ${favCity}! I always make sure to stop at ${favRestaurant} for breakfast, so I pulled into the drive-thru. I ordered my usual ${favFood} and was back on the road. I was especially hungry so I ate my ${favFood} in a record breaking ${favTimeA}. Delicious! <br>

Before I knew it, it was ${favTimeB}. Time for lunch! I also needed gas so I decided to stop at Costco. I pulled up to the pumps and took a look at the price. “Holy smokes! ${favPriceA}??” I couldn't believe it! I went inside, still in disbelief over what I just paid to fill up my ${favCar}. I decided to grab a ${favCostco} for lunch, and then I was back on the road.<br>

I finally made it to ${favCity}! I went straight to my hotel and checked in. I dropped my stuff off in my room, which was pretty underwhelming considering that I paid ${favPriceB} per night for it. I decided it wasn't worth sticking around so I decided to go out partying. I was out until who knows how late, probably ${favTimeC}, I don't remember anything that happened, and that's my adventure to ${favCity}!</p>`;

}