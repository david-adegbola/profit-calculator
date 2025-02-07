function calculateTrade() {
    let entryPrice = parseFloat(document.getElementById("entryPrice").value);
    let exitPrice = parseFloat(document.getElementById("exitPrice").value);
    let capital = parseFloat(document.getElementById("capital").value);
    let leverage = parseFloat(document.getElementById("leverage").value);

    if (isNaN(entryPrice) || isNaN(exitPrice) || isNaN(capital) || isNaN(leverage) || leverage <= 0 || capital <= 0) {
        document.getElementById("results").innerHTML = "❌ Please enter valid values!";
        return;
    }

    let tradeType = entryPrice > exitPrice ? "Short" : "Long";
    let effectiveCapital = capital * leverage;
    let units = effectiveCapital / entryPrice;
    let profitPerUnit = tradeType === "Short" ? (entryPrice - exitPrice) : (exitPrice - entryPrice);

    let profitUnleveraged = (capital / entryPrice) * profitPerUnit;
    let profitLeveraged = profitUnleveraged * leverage;

    let roiUnleveraged = (profitUnleveraged / capital) * 100;
    let roiLeveraged = (profitLeveraged / capital) * 100;

    document.getElementById("results").innerHTML = `
        <p><strong>Trade Type:</strong> ${tradeType}</p>
        <p><strong>Profit (Unleveraged):</strong> $${profitUnleveraged.toFixed(2)}</p>
        <p><strong>Profit (${leverage}x Leveraged):</strong> $${profitLeveraged.toFixed(2)}</p>
        <p><strong>ROI (Unleveraged):</strong> ${roiUnleveraged.toFixed(2)}%</p>
        <p><strong>ROI (${leverage}x Leveraged):</strong> ${roiLeveraged.toFixed(2)}%</p>
    `;
}
