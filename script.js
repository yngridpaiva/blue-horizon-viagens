var valores = [999.90, 1999.90, 2999.90, 3999.90];
var subtotal;
var vlrparcela;
var total;

function calcsubtotal() {
    document.querySelector(".resumopgto").hidden = false;
    var pacote = document.getElementById("pacote").value;
    var nomepct = document.getElementById("pacote").options[document.getElementById("pacote").selectedIndex].text;
    var qtdpessoas = Number(document.getElementById("qtdpessoas").value);
    var vlrpacote;
    if (pacote == "p1") {
        vlrpacote = valores[0];//Rio de Janeiro
    } else if (pacote == "p2") {
        vlrpacote = valores[1];//Ouro Preto
    } else if (pacote == "p3") {
        vlrpacote = valores[2];//João Pessoa
    } else if (pacote == "p4") {
        vlrpacote = valores[3];//Fernando de Noronha
    }

    subtotal = parseFloat((vlrpacote * qtdpessoas).toFixed(2));
    document.getElementById("txtsbtotal").innerHTML = "Seu pacote é para " + nomepct + " no valor de R$ " + vlrpacote.toFixed(2) + " por pessoa.";
    document.getElementById("subtotal").innerHTML = "Subtotal para " + qtdpessoas + " pessoa(s): R$ " + subtotal;
    calctotal();
}

function calctotal() {
    document.querySelector(".resumopgto").hidden = false;
    var pgtoCredito = document.getElementById("credito");
    var pgtoBoleto = document.getElementById("boleto");
    var pgtoPix = document.getElementById("pix");
    var parcela = document.getElementById("parcela").value;
    var tiposPgto = ["Crédito", "Boleto", "Pix"];
    var nomepgto;
    if (pgtoCredito.checked) {
        nomepgto = tiposPgto[0];
        vlrparcela = (subtotal / parcela).toFixed(2);
        total = subtotal;
        document.getElementById("tppgto").innerHTML = "A forma de pagamento escolhida foi " + nomepgto + " - " + parcela + " parcela(s) - R$ " + vlrparcela + " por parcela";
    } else if (pgtoBoleto.checked) {
        nomepgto = tiposPgto[1];
        total = (subtotal * 0.95).toFixed(2);
        document.getElementById("tppgto").innerHTML = "A forma de pagamento escolhida foi " + nomepgto + ".";
    } else if (pgtoPix.checked) {
        nomepgto = tiposPgto[2];
        total = (subtotal * 0.9).toFixed(2);
        document.getElementById("tppgto").innerHTML = "A forma de pagamento escolhida foi " + nomepgto + ".";
    } else {
        document.getElementById("tppgto").innerHTML = "Escolha uma forma de pagamento!";
    }
    document.getElementById("total").innerHTML = "Total a pagar: R$ " + total;
}

function apagar() {
    document.querySelector(".resumopgto").hidden = true;
    document.getElementById("txtsbtotal").innerHTML = "";
    document.getElementById("subtotal").innerHTML = "";
    document.getElementById("tppgto").innerHTML = "";
    document.getElementById("total").innerHTML = "";
}

function click_menu() {
    var burgerMenu = document.querySelector('.burger_menu');
    burgerMenu.classList.toggle('open');
}
