class Convertidor {
    constructor(cantidad, moneda) {
        this.cantidad = cantidad;
        this.moneda = moneda;
        // Tasas de cambio (ejemplo fijo)
        this.tasas = {
            usd: 0.055,  // Dólar
            eur: 0.051,  // Euro
            gbp: 0.044,  // Libra
            jpy: 8.15    // Yen
        };
        this.simbolos = {
            usd: "🇺🇸 $",
            eur: "🇪🇺 €",
            gbp: "🇬🇧 £",
            jpy: "🇯🇵 ¥"
        };
    }

    convertir() {
        const tasa = this.tasas[this.moneda];
        const total = this.cantidad * tasa;
        return total.toFixed(2);
    }

    mostrarResultado() {
        const total = this.convertir();
        const simbolo = this.simbolos[this.moneda];
        return `
        Cantidad original: 🇲🇽 $${this.cantidad.toFixed(2)} <br>
        Moneda destino: ${this.moneda.toUpperCase()} <br>
        Total convertido: <strong>${simbolo}${total}</strong>
        `;
    }
}

// Escuchador de evento
document.getElementById("formDivisa").addEventListener("submit", function (e) {
    e.preventDefault();
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const moneda = document.getElementById("moneda").value;

    const objDivisa = new Convertidor(cantidad, moneda);
    document.getElementById("resultado").innerHTML = objDivisa.mostrarResultado();
});