// Yield Calculator JavaScript

// Yield data per pod size and crop type (lbs per cycle)
const yieldData = {
    small: {
        lettuce: 15,
        tomatoes: 25,
        herbs: 8,
        strawberries: 12,
        peppers: 18,
        cucumbers: 20
    },
    medium: {
        lettuce: 60,
        tomatoes: 100,
        herbs: 32,
        strawberries: 48,
        peppers: 72,
        cucumbers: 80
    },
    large: {
        lettuce: 135,
        tomatoes: 225,
        herbs: 72,
        strawberries: 108,
        peppers: 162,
        cucumbers: 180
    },
    xl: {
        lettuce: 240,
        tomatoes: 400,
        herbs: 128,
        strawberries: 192,
        peppers: 288,
        cucumbers: 320
    }
};

// Price per pound estimates (USD)
const pricePerPound = {
    lettuce: 3.50,
    tomatoes: 4.00,
    herbs: 12.00,
    strawberries: 5.50,
    peppers: 4.50,
    cucumbers: 2.50
};

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const podSizeSelect = document.getElementById('calcPodSize');
    const cropTypeSelect = document.getElementById('cropType');
    const growingCyclesInput = document.getElementById('growingCycles');

    // Add event listeners
    podSizeSelect.addEventListener('change', calculateYield);
    cropTypeSelect.addEventListener('change', calculateYield);
    growingCyclesInput.addEventListener('input', calculateYield);

    // Initial calculation
    calculateYield();
});

// Calculate and display yield estimates
function calculateYield() {
    const podSize = document.getElementById('calcPodSize').value;
    const cropType = document.getElementById('cropType').value;
    const growingCycles = parseInt(document.getElementById('growingCycles').value) || 1;

    // Get yield per cycle
    const yieldPerCycle = yieldData[podSize][cropType] || 0;
    
    // Calculate annual yield
    const yieldPerYear = yieldPerCycle * growingCycles;
    
    // Calculate estimated value
    const pricePerLb = pricePerPound[cropType] || 0;
    const estimatedValue = yieldPerYear * pricePerLb;

    // Update display
    document.getElementById('yieldPerCycle').textContent = `${yieldPerCycle.toLocaleString()} lbs`;
    document.getElementById('yieldPerYear').textContent = `${yieldPerYear.toLocaleString()} lbs`;
    
    // Format currency
    const formattedValue = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(estimatedValue);
    
    document.getElementById('estimatedValue').textContent = formattedValue;
}

