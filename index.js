( function( wp ) {
	const { registerBlockType } = wp.blocks;
	const { __ } = wp.i18n;
	const { useState, createElement: el, Fragment } = wp.element;
	const { PanelBody, SelectControl, TextControl } = wp.components;
	const be = wp.blockEditor || wp.editor;
	const { InspectorControls, useBlockProps } = be;

	registerBlockType( 'bl/bmi-calculator', {
		title: __( 'BMI Calculator', 'bmi-calculator-block' ),
		icon: 'calculator',
		category: 'widgets',
		attributes: {
			defaultGender: { type: 'string', default: 'male' },
			heightPlaceholder: { type: 'string', default: '' },
			weightPlaceholder: { type: 'string', default: '' }
		},
		edit: function( props ) {
			const { attributes, setAttributes } = props;
			const blockProps = useBlockProps();
			const heightState = useState( '' );
			const height = heightState[0];
			const setHeight = heightState[1];
			const weightState = useState( '' );
			const weight = weightState[0];
			const setWeight = weightState[1];

			return el(
				'div',
				{ ...blockProps },
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Настройки', 'bmi-calculator-block' ) },
						el( TextControl, {
							label: __( 'Placeholder роста', 'bmi-calculator-block' ),
							value: attributes.heightPlaceholder,
							onChange: function( val ){ setAttributes( { heightPlaceholder: val } ); }
						} ),
						el( TextControl, {
							label: __( 'Placeholder веса', 'bmi-calculator-block' ),
							value: attributes.weightPlaceholder,
							onChange: function( val ){ setAttributes( { weightPlaceholder: val } ); }
						} )
					)
				),
				el(
					'div',
					{ className: 'bmi-calculator' },
					el(
						'div',
						{ className: 'bmi-field' },
						el( 'label', null, __( 'Рост (см)', 'bmi-calculator-block' ) ),
						el( 'input', {
							type: 'number',
							value: height,
							onChange: function(e){ setHeight( e.target.value ); },
							placeholder: attributes.heightPlaceholder
						} )
					),
					el(
						'div',
						{ className: 'bmi-field' },
						el( 'label', null, __( 'Вес (кг)', 'bmi-calculator-block' ) ),
						el( 'input', {
							type: 'number',
							value: weight,
							onChange: function(e){ setWeight( e.target.value ); },
							placeholder: attributes.weightPlaceholder
						} )
					),
					el( 'button', { type: 'button', className: 'bmi-button' }, __( 'Рассчитать', 'bmi-calculator-block' ) ),
					el( 'div', { className: 'bmi-result', 'aria-live': 'polite' } )
				)
			);
		},
			save: function( props ) {
		const { attributes } = props;
		const blockProps = useBlockProps.save();
		return el(
			'div',
			{ ...blockProps },
			el(
				'div',
				{ className: 'bmi-calculator', 'data-bmi-calculator': true },
				el(
					'div',
					{ className: 'bmi-field' },
					el( 'label', null, 'Рост (см)' ),
					el( 'input', { type: 'number', className: 'bmi-height', placeholder: attributes.heightPlaceholder } )
				),
				el(
					'div',
					{ className: 'bmi-field' },
					el( 'label', null, 'Вес (кг)' ),
					el( 'input', { type: 'number', className: 'bmi-weight', placeholder: attributes.weightPlaceholder } )
				),
				el( 'button', { type: 'button', className: 'bmi-button' }, 'Рассчитать' ),
				el( 'div', { className: 'bmi-result', 'aria-live': 'polite' } )
			)
		);
	}
	} );
} )( window.wp );


