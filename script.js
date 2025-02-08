// Listen for the form submission (triggered by pressing Enter or clicking the button)
document.getElementById('tradeForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent the default form submission behavior
    calculateTrade();
  });
  
  function calculateTrade() {
    // Get input values
    let entryPrice = parseFloat(document.getElementById("entryPrice").value);
    let exitPrice = parseFloat(document.getElementById("exitPrice").value);
    let capital = parseFloat(document.getElementById("capital").value);
    let leverage = parseFloat(document.getElementById("leverage").value);
  
    // Validate inputs
    if (
      isNaN(entryPrice) ||
      isNaN(exitPrice) ||
      isNaN(capital) ||
      isNaN(leverage) ||
      leverage <= 0 ||
      capital <= 0
    ) {
      document.getElementById("results").innerHTML = "❌ Please enter valid values!";
      return;
    }
  
    // Determine trade type: if entry is greater than exit, it's a Short trade
    let tradeType = entryPrice > exitPrice ? "Short" : "Long";
  
    // Calculate effective capital and units (this variable is not used in profit calculation below but could be useful for extensions)
    let effectiveCapital = capital * leverage;
    let units = effectiveCapital / entryPrice;
  
    // Calculate profit per unit based on trade type
    let profitPerUnit = tradeType === "Short" ? (entryPrice - exitPrice) : (exitPrice - entryPrice);
  
    // Calculate profits (unleveraged & leveraged)
    let profitUnleveraged = (capital / entryPrice) * profitPerUnit;
    let profitLeveraged = profitUnleveraged * leverage;
  
    // Calculate ROI for each (based on initial capital)
    let roiUnleveraged = (profitUnleveraged / capital) * 100;
    let roiLeveraged = (profitLeveraged / capital) * 100;
  
    // Display the results
    document.getElementById("results").innerHTML = `
        <p><strong>Trade Type:</strong> ${tradeType}</p>
        <p><strong>Profit (Unleveraged):</strong> $${profitUnleveraged.toFixed(2)}</p>
        <p><strong>Profit (${leverage}x Leveraged):</strong> $${profitLeveraged.toFixed(2)}</p>
        <p><strong>ROI (Unleveraged):</strong> ${roiUnleveraged.toFixed(2)}%</p>
        <p><strong>ROI (${leverage}x Leveraged):</strong> ${roiLeveraged.toFixed(2)}%</p>
    `;
  }
  