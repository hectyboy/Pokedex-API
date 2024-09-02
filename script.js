function pokeSearch() {

  let pokemon = $(".pokemon").val();
  let request = new XMLHttpRequest();

  let url = "https://pokeapi.co/api/v2/pokemon/"+pokemon;
  console.log(url);
  request.open("GET", url, true);
  request.onload = function() {

    if (this.response == "Not Found"){
      $("#res").text('Search Result for: " '+pokemon+ ' "' );
      $("#pokeId").text("This is not an offical pokemon in the pokedex");
    }

    else{

      let data = JSON.parse(this.response); 

      if (request.status >= 200 && request.status < 400) {
        let frontImg = data.sprites.front_default;
        let pokeId = data.id;

        $("#res").text('Search Result for: " '+pokemon+ ' "' );
        $("#pokeId").text("This pokemon's ID in the pokedex is: "+pokeId);      
        $('#front').attr('src',frontImg);

      }
    }
  };


  request.send();
}
