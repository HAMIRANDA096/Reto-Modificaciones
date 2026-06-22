// const caja = document.getElementById('circulo');
// const texto = document.getElementById('texto');
// const changeBtn = document.getElementById('changeBtn');

// const componente = document.getElementById('componente');
// const addBtn = document.getElementById('addBtn');

// changeBtn.addEventListener('click', () => {
//     caja.classList.toggle('redondo');

//     texto.style.fontSize = '18px';
//     texto.style.color = '#333';

//     texto.classList.toggle('negrita');
//     texto.textContent = '¡El estilo ha sido cambiado!';
// });



// // addBtn.addEventListener('click', () => {
//     const nuevoComponente = document.createElement('div');
//     nuevoComponente.classList.add('tarjeta');

//     const nuevoBoton = document.createElement('button');
//     nuevoBoton.classList.add('boton');
//     nuevoBoton.textContent = 'CLICK';

//     nuevoComponente.innerHTML = `
//         <h3>Componente Editado</h3>
//         <p>Este es el nuevo contenido del componente.</p>
//     `;

//     nuevoComponente.appendChild(nuevoBoton);
//     componente.appendChild(nuevoComponente);
// });

const circulo = document.getElementById("circulo");
const texto = document.getElementById("texto");
const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener("click", () => {

    document.body.classList.toggle("modoOscuro");

    changeBtn.classList.toggle("botonActivo");

    texto.textContent = "¡El estilo ha sido cambiado!";
});

changeBtn.addEventListener("click", () => {
    circulo.classList.toggle("rojo");
    // circulo.classList.toggle("rosa");
    // circulo.classList.toogle("blanco");

    if (circulo.style.borderRadius === "50%") {
        circulo.style.borderRadius = "0";
    } else {
        circulo.style.borderRadius = "50%";
    }

    texto.classList.toggle("negrita");
    texto.style.color = "#c88282";
    texto.style.fontSize = "   28px";
    texto.textContent = "¡El estilo ha sido cambiado!";
    
});