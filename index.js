const head = document.querySelector("load");
const foot=document.querySelector("ing");
const api_url="https://dummyjson.com/quotes";

async function getquotes(url){
  const response=await fetch(url);
  var data = await response.json();
  console.log(data);
  head.innerHTML = data.quote;
  foot.innerHTML = data.author;
  

}
getquotes(api_url);


