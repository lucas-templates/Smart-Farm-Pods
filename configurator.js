// Pod Configurator JavaScript

// Pricing configuration
const pricing = {
    small: 2499,
    medium: 4999,
    large: 8999,
    xl: 14999
};

// Option labels for display
const optionLabels = {
    podSize: {
        small: 'Small (2x2 ft)',
        medium: 'Medium (4x4 ft)',
        large: 'Large (6x6 ft)',
        xl: 'XL (8x8 ft)'
    },
    growingMethod: {
        hydroponic: 'Hydroponic',
        aeroponic: 'Aeroponic',
        soil: 'Soil-Based'
    },
    lighting: {
        'led-standard': 'LED Standard',
        'led-full': 'LED Full Spectrum',
        'led-advanced': 'LED Advanced Pro'
    },
    aiLevel: {
        basic: 'Basic Monitoring',
        standard: 'Standard AI',
        advanced: 'Advanced AI',
        premium: 'Premium AI Pro'
    }
};

// Initialize configurator when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const podSizeSelect = document.getElementById('podSize');
    const growingMethodSelect = document.getElementById('growingMethod');
    const lightingSelect = document.getElementById('lighting');
    const aiLevelSelect = document.getElementById('aiLevel');
    const quantityInput = document.getElementById('quantity');

    // Add event listeners
    podSizeSelect.addEventListener('change', updateConfiguration);
    growingMethodSelect.addEventListener('change', updateConfiguration);
    lightingSelect.addEventListener('change', updateConfiguration);
    aiLevelSelect.addEventListener('change', updateConfiguration);
    quantityInput.addEventListener('input', updateConfiguration);

    // Initial update
    updateConfiguration();
});

// Update configuration summary and total price
function updateConfiguration() {
    const podSize = document.getElementById('podSize').value;
    const growingMethod = document.getElementById('growingMethod').value;
    const lighting = document.getElementById('lighting').value;
    const aiLevel = document.getElementById('aiLevel').value;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;

    // Update summary display
    document.getElementById('summarySize').textContent = optionLabels.podSize[podSize];
    document.getElementById('summaryMethod').textContent = optionLabels.growingMethod[growingMethod];
    document.getElementById('summaryLighting').textContent = optionLabels.lighting[lighting];
    document.getElementById('summaryAI').textContent = optionLabels.aiLevel[aiLevel];
    document.getElementById('summaryQuantity').textContent = quantity;

    // Calculate total price
    let basePrice = pricing[podSize];
    
    // Add pricing modifiers based on options (optional enhancements)
    let totalPrice = basePrice * quantity;
    
    // Format and display total price
    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(totalPrice);

    document.getElementById('totalPrice').textContent = formattedPrice;
}

