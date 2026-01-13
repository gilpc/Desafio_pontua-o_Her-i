let nomeHeroi = "Robozão";
const pontuacao = prompt("Digite a pontuação") 
let nivel = " ";

if (pontuacao < 1000) {
    nivel = "Ferro";
} else if (pontuacao >= 1001 && pontuacao <= 2000) {
    nivel = "Bronze";
} else if (pontuacao >= 2001 && pontuacao <= 5000) {
    nivel = "Prata";
} else if (pontuacao >= 5001 && pontuacao <= 7000) {
    nivel = "Ouro";
} else if (pontuacao >= 7001 && pontuacao <= 8000) {
    nivel = "Platina";
} else if (pontuacao >= 8001 && pontuacao <= 9000) {
    nivel = "Ascendente";
} else if (pontuacao >= 9001 && pontuacao <= 10000) {
    nivel = "Imortal";
} else if (pontuacao > 10000) {
    nivel = "Radiante";
}

console.log("O nosso herói " + nomeHeroi  +" " + "está no nível: " + nivel);
