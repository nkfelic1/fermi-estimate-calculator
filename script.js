// Calculate total water and update result
function calculateTotalWater() {
	// All units must be compatible: surfaceArea (m^2), cloudThickness (m), waterDensity (g/m^3)
	// Total Water = surfaceArea * cloudCover * cloudThickness * waterDensity
	// Result in grams
	const totalWater = surfaceArea * cloudCover * cloudThickness * waterDensity;
	// Express in scientific notation with 3 sig figs
	let display;
	if (totalWater === 0) {
		display = '0 g';
	} else {
		// Format as a * 10^b g
		const exp = Math.floor(Math.log10(totalWater));
		const mantissa = totalWater / Math.pow(10, exp);
		display = mantissa.toPrecision(3) + ' × 10<sup>' + exp + '</sup> g';
	}
	document.getElementById('result').innerHTML = display;
}

document.getElementById('calculate total water').onclick = calculateTotalWater;
// Parameter initial values and step sizes
let surfaceArea = 5e14; // m^2
let cloudCover = 0.65;
let cloudThickness = 1000; // m
let waterDensity = 0.5; // g/m^3

const surfaceAreaStep = 1e13;
const cloudCoverStep = 0.05;
const cloudThicknessStep = 100;
const waterDensityStep = 0.1;

// Get all count display spans in order
const countDisplays = document.querySelectorAll('.count-display > #count');

function updateDisplays() {
	// Show surface area with 3 significant digits in scientific notation (e.g., 5.00 * 10^14 m^2)
	const exp = Math.floor(Math.log10(surfaceArea));
	const mantissa = surfaceArea / Math.pow(10, exp);
	countDisplays[0].innerHTML = mantissa.toFixed(2) + ' × 10<sup>' + exp + '</sup> m²';
	countDisplays[1].innerHTML = cloudCover.toFixed(2);
	countDisplays[2].innerHTML = cloudThickness.toLocaleString() + ' m';
	countDisplays[3].innerHTML = waterDensity.toFixed(1) + ' g/m<sup>3</sup>';
}

// Button event listeners
document.getElementById('decrease surface area').onclick = function() {
	surfaceArea = Math.max(surfaceArea - surfaceAreaStep, 0);
	updateDisplays();
};
document.getElementById('increase surface area').onclick = function() {
	surfaceArea += surfaceAreaStep;
	updateDisplays();
};
document.getElementById('decrease cloud cover').onclick = function() {
	cloudCover = Math.max(cloudCover - cloudCoverStep, 0);
	updateDisplays();
};
document.getElementById('increase cloud cover').onclick = function() {
	cloudCover = Math.min(cloudCover + cloudCoverStep, 1);
	updateDisplays();
};
document.getElementById('decrease cloud thickness').onclick = function() {
	cloudThickness = Math.max(cloudThickness - cloudThicknessStep, 0);
	updateDisplays();
};
document.getElementById('increase cloud thickness').onclick = function() {
	cloudThickness += cloudThicknessStep;
	updateDisplays();
};
document.getElementById('decrease water density').onclick = function() {
	waterDensity = Math.max(waterDensity - waterDensityStep, 0);
	updateDisplays();
};
document.getElementById('increase water density').onclick = function() {
	waterDensity += waterDensityStep;
	updateDisplays();
};

// Initial display
updateDisplays();

