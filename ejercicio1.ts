// Declara una variable que pueda almacenar numero o string 
// y crea una funcion que valide si el valor es numero; si lo es multiplicalo por 2,
// si es texto, muestralo en mayusculas

let valor: number | string;

valor = 5 ;


function verificaTD(dato: number | string): void {
    
    if (typeof dato === "number") {
    console.log(dato * 2);

    } else {
    console.log(dato.toUpperCase());
    }
}

verificaTD(valor);



