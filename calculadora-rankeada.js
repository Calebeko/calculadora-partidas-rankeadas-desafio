function rankedPoints(wins,losses) {

    let heroPointsMessage = "O Herói tem o saldo de "
    let levelText = " pontos e está no nível "
    let rankedBalance = wins - losses
    let level = ""

    if (rankedBalance <= 10) { //definindo nivel com base no saldo
        level = "Ferro"
    } else if (rankedBalance >= 11 && rankedBalance <= 20) {
        level = "Bronze"
    } else if (rankedBalance >= 21 && rankedBalance <= 50) {
        level = "Prata"
    } else if (rankedBalance >= 51 && rankedBalance <= 80) {
        level = "Ouro"
    } else if (rankedBalance >= 81 && rankedBalance <= 90) {
        level = "Diamante"
    } else if (rankedBalance >= 91 && rankedBalance <= 100) {
        level = "Lendário"
    } else if (rankedBalance >= 101) {
        level = "Imortal"
    }

    console.log(`${heroPointsMessage}${rankedBalance}${levelText}${level}`)
    return level
}

for (let saldo = 0; saldo <= 120; saldo += 10) { //laco de repeticão para testar o codigo
    rankedPoints(saldo, 0);
}

rankedPoints()