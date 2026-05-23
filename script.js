const quotes = [

  "Discipline creates freedom.",

  "Execution beats motivation.",

  "Focus on becoming undeniable.",

  "Small actions compound into greatness.",

  "Lead your life with intention."

];
window.onload = function(){

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  document.getElementById("quote").innerHTML =
    randomQuote;

  const savedIdeas =
    localStorage.getItem("startupIdeas");

  if(savedIdeas){

    document.getElementById("vault").value =
      savedIdeas;

  }

}