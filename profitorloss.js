
function profitOrLoss(cp, sp) {
    if (sp > cp) {
        console.log("Profit =", sp - cp);
    }
    else if (cp > sp) {
        console.log("Loss =", cp - sp);
    }
    else {
        console.log("No Profit, No Loss");
    }
}

