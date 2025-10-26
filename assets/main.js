const img = document.getElementById("image");
let tieneBorde = false;

img.onclick = function () {
  if (!tieneBorde) {
    img.style.border = "2px solid black";
    tieneBorde = true;
  } else {
    img.style.border = "";
    tieneBorde = false;
  }
};

const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const input3 = document.getElementById("input3");

const resultado = document.getElementById("resultadoCantidad");

function cantidadStickers() {
  const valor1 = Number(input1.value) || 0;
  const valor2 = Number(input2.value) || 0;
  const valor3 = Number(input3.value) || 0;

  const total = valor1 + valor2 + valor3;

  if (total <= 10) {
    resultado.textContent = `Llevas ${total} stickers`;
  } else {
    resultado.textContent = "Llevas demasiados stickers";
  }
}

input1.addEventListener("input", cantidadStickers);
input2.addEventListener("input", cantidadStickers);
input3.addEventListener("input", cantidadStickers);

cantidadStickers();
