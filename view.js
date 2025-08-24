(function(){
	function getBmiCategory(bmi, gender){
		// Basic WHO-like categories; not gender-specific mathematically, but we keep param for future tweaks
		if (isNaN(bmi) || !isFinite(bmi)) return { category: '', className: '' };
		
		const bmiCategories = [
			{ threshold: 16, category: 'Выраженный дефицит массы тела', className: 'bmi-severe-underweight' },
			{ threshold: 18.5, category: 'Недостаточная (дефицит) масса тела', className: 'bmi-underweight' },
			{ threshold: 25, category: 'Норма', className: 'bmi-normal' },
			{ threshold: 30, category: 'Избыточная масса тела (предожирение)', className: 'bmi-overweight' },
			{ threshold: 35, category: 'Ожирение 1 степени', className: 'bmi-obesity-1' },
			{ threshold: 40, category: 'Ожирение 2 степени', className: 'bmi-obesity-2' },
			{ threshold: Infinity, category: 'Ожирение 3 степени', className: 'bmi-obesity-3' }
		];
		
		return bmiCategories.find(category => bmi < category.threshold);
	}

	function formatBmiResult(bmi, gender){
		const bmiStr = bmi.toFixed(1);
		const bmiData = getBmiCategory(bmi, gender);
		return { 
			text: bmiStr + ' — ' + bmiData.category, 
			className: bmiData.className 
		};
	}

	function attachCalculator(root){
		if (!root) return;
		const heightInput = root.querySelector('.bmi-height');
		const weightInput = root.querySelector('.bmi-weight');
		const button = root.querySelector('.bmi-button');
		const result = root.querySelector('.bmi-result');

		if (!heightInput || !weightInput || !button || !result) return;

		function calculate(){
			const heightCm = parseFloat(heightInput.value);
			const weightKg = parseFloat(weightInput.value);
			const gender = 'male';

			if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0){
				result.textContent = 'Введите корректные рост и вес';
				result.className = 'bmi-result bmi-error';
				return;
			}
			const heightM = heightCm / 100;
			const bmi = weightKg / (heightM * heightM);
			const bmiResult = formatBmiResult(bmi, gender);
			
			result.className = 'bmi-result ' + bmiResult.className;
			result.textContent = bmiResult.text;
		}

		button.addEventListener('click', calculate);
	}

	function init(){
		document.querySelectorAll('[data-bmi-calculator]').forEach(attachCalculator);
	}

	if (document.readyState === 'loading'){
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();


