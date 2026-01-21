let nome = "Xibinho"
let nivel = 10009

if (nivel <= 1000) {
    console.log("nível de Ferro")
}else if (nivel >= 1001 && nivel <= 2000) {
    console.log("nível de Bronze")
}else if (nivel >= 2001 && nivel <= 5000) {
    console.log("nível de Prata")
}else if (nivel >= 5001 && nivel <= 7000) {
    console.log("nível de Ouro")
}else if (nivel >= 7001 && nivel <= 8000) {
    console.log("nível de Platina")
}else if (nivel >= 8001 && nivel <= 9000) {
    console.log("nível Ascendente")
}else if (nivel >= 9001 && nivel <= 10000) {
    console.log("nível Imortal")
}else{
    console.log("nível Platina")
}


console.log("O herói de nome " + nome + " está no " + nivel)

 