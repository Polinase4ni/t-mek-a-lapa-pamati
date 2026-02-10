console.log("JS pieslēgts un darbojas");

const poga = document.getElementById("poga");
const vards = document.getElementById("vards");
const rezultats = document.getElementById("rezultats");

poga.addEventListener("click", () => {
  if (vards.value.trim() === "") {
    rezultats.textContent = "Lūdzu ievadi vārdu.";
  } else {
    rezultats.textContent = "Sveiki, " + vards.value + "!";
  }
});
