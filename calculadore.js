function calcular() {

    let capital = Number(document.getElementById("capital").value);

    let taxa = Number(document.getElementById("taxa").value) / 100;

    let tempo = Number(document.getElementById("tempo").value);

    let tipo = document.getElementById("tipo").value;

    let montante;

    if(tipo == "simples"){

        montante = capital * (1 + taxa * tempo);

    }else{

        montante = capital * (1 + taxa) ** tempo;
    }

    document.getElementById("resultado").innerHTML =
    "Montante: R$ " + montante.toFixed(2);
}

function limpar(){

    document.getElementById("capital").value = "";

    document.getElementById("taxa").value = "";

    document.getElementById("tempo").value = "";

    document.getElementById("tipo").value = "simples";

    document.getElementById("resultado").innerHTML =
    "O resultado será exibido aqui";
}