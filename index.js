async function getWeather(){
    try{
    const divRef =document.querySelector("#weather");
const cityInputRef =document.querySelector("#cityName");
const cityName =cityInputRef.value

    const res = await axios.get(
`     https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityName} `
   );
   divRef.innerHTML=(res.data.current.feelslike_c)
    } catch(err){
        alert("something went wrong check your connection")
    }}