// Create the function that performs the poke search
function pokeSearch(){
  
  // grab the user submitted value aka pokemon
  let pokemon = $(".pokemon").val();
  // connect with api server
  let request = new XMLHttpRequest();
  
  // create a variable that will contain the url and a specific parameter 
  
  let url = "https://pokeapi.co/api/v2/pokemon" + pokemon;
  // open the connection with the server and api
  request.open("GET", url, true);
  
  // use the onload method to process the api data and upfate our HTML
  request.onload = function(){
    
    // if the request does not find the results for the searched pokemon
    // return an error notice 
    if(this.request == "Not Found"){
      $("#res").text('Search Result for: " ' + pokemon + ' " ');
      $("#pokeid").text("This is not an official pokemon in the pokedex");
    }else{
        // if results were found
        // we'll process that XML dtata into JSON
        let data = JSON.parse(this.response);
      // if there are no error on the data request
      // and the data is successfully recieved, process if statement
      if(request.status >= 200 && request.status < 400){
        // assign the variable frontImg the url value of the searched pokemon img
        let frontImg = data.sprites.front_default;
        // assign the variable pokeID the id value of the researched pokemon
        let pokeID = data.id;
        
        // assign the variable pokeWeight 
        
        // update the divs with the corresponding information
        $("#res").text('Search Result for: " ' + pokemon + ' "  ');
        $("#pokeId").text("This is polemon's ID in the pokedex is: " + pokeID);
        $("#front").attr("src", frontImg);
      }
    }
  }
  // send the apui request
  request.send()
}

