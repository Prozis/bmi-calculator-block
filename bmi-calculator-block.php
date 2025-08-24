<?php
/**
 * Plugin Name: BMI Calculator Block
 * Description: Body mass index calculator
 * Version: 1.0.0
 * Author: AndyGas
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function bl_bmi_register_block() {
	$url = plugin_dir_url( __FILE__ );

	// Editor script (Gutenberg editor)
	wp_register_script(
		'bmi-calculator-block-editor',
		$url . 'index.js',
		array( 'wp-blocks', 'wp-element', 'wp-components', 'wp-block-editor', 'wp-i18n' ),
		'1.0.0',
		true
	);

	// Frontend/view script
    wp_register_script(
		'bmi-calculator-block-view',
		$url . 'view.js',
		array(),
		'1.0.0',
		true
	);

	// Shared/front styles
	wp_register_style(
		'bmi-calculator-block-style',
		$url . 'style.css',
		array(),
		'1.0.0'
	);

	// Register block from metadata (block.json)
	register_block_type( __DIR__ );
}

add_action( 'init', 'bl_bmi_register_block' );
