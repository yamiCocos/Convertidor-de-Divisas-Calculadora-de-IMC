class IMC {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
    }

    calcularIMC() {
        const imc = this.peso / (this.altura * this.altura);
        return imc.toFixed(2);
    }

    obtenerCategoria() {
        const imc = this.calcularIMC();
        if (imc < 18.5) return { categoria: "Bajo peso", imagen: "img/bajo.png" };
        else if (imc < 24.9) return { categoria: "Normal", imagen: "img/normal.png" };
        else if (imc < 29.9) return { categoria: "Sobrepeso", imagen: "img/sobrepeso.png" };
        else return { categoria: "Obesidad", imagen: "img/obesidad.png" };
    }

    mostrarResultado() {
        const imc = this.calcularIMC();
        const { categoria, imagen } = this.obtenerCategoria();
        return {
            texto: `Tu IMC es <strong>${imc}</strong> (${categoria})`,
            imagen: imagen
        };
    }
}

// Escuchador del formulario
document.getElementById("formIMC").addEventListener("submit", function (e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const persona = new IMC(peso, altura);
    const resultado = persona.mostrarResultado();

    document.getElementById("resultadoIMC").innerHTML = resultado.texto;
    document.getElementById("imagenIMC").src = resultado.imagen;
});