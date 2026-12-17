async function getNewJoke(){
    try{
        const response = await fetch("https://v2.jokeapi.dev/joke/Dark,Pun,Spooky?blacklistFlags=nsfw,sexist,explicit");
        const data = await response.json();
        // console.log(response.status, response.statusText);
        // console.log(response.ok);
        
        document.getElementById("setup").innerText = data.setup;
        document.getElementById("delivery").innerText = data.delivery;
    } catch(e){
        console.log(e.message);
    } finally{
        console.log("API calling done");
    }
}