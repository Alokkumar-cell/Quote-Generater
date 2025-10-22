const head = document.querySelector(".load");
const foot = document.querySelector(".ing");
const api_url = "https://dummyjson.com/quotes/random";

async function getquotes(url){
  const response=await fetch(url);
  var data = await response.json();
  console.log(data);
  head.innerHTML = data.quote;   // ✅ data.quote exists in random quote API
  foot.innerHTML = data.author;


}
getquotes(api_url);
const tout = document.querySelector(".touch");
tout.addEventListener("click",() =>{
  getquotes(api_url);
})
function whatsapp(){
  window.open("https://wa.me/?text="+ head.innerHTML + "--by--" + foot.innerHTML,"whatsapp window","width=600,height=300");
}
const punch=document.querySelector(".maro");
punch.addEventListener("click",() =>{
  whatsapp();
})


