<?php
/**
 * Editable Elementor Header & Footer Templates per Demo
 *
 * Registers `arka_template` CPT with native Elementor support so users can edit
 * any Demo's Header or Footer down to the finest detail using Elementor drag & drop.
 * Also supports Elementor Pro Theme Builder locations automatically.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Header_Footer {

    public static function init() {
        add_action( 'init', [ __CLASS__, 'register_cpt' ] );
        add_action( 'init', [ __CLASS__, 'enable_elementor_on_cpt' ], 20 );
    }

    public static function register_cpt() {
        register_post_type(
            'arka_template',
            [
                'labels' => [
                    'name'          => esc_html__( 'هدر و فوتر آرکا استادیو', 'arka-beauty' ),
                    'singular_name' => esc_html__( 'قالب هدر / فوتر', 'arka-beauty' ),
                    'add_new_item'  => esc_html__( 'افزودن هدر یا فوتر جدید', 'arka-beauty' ),
                    'edit_item'     => esc_html__( 'ویرایش قالب', 'arka-beauty' ),
                ],
                'public'              => true,
                'exclude_from_search' => true,
                'publicly_queryable'  => true,
                'show_in_nav_menus'   => false,
                'show_in_menu'        => false, // Shown under Arka Studio Admin Hub
                'supports'            => [ 'title', 'editor', 'elementor' ],
                'rewrite'             => false,
                'show_in_rest'        => true,
            ]
        );
    }

    public static function enable_elementor_on_cpt() {
        if ( did_action( 'elementor/loaded' ) ) {
            add_post_type_support( 'arka_template', 'elementor' );
        }
    }

    public static function get_template_id( $demo, $slot = 'header' ) {
        $demo = Arka_Demo_DB::normalize_demo( $demo );
        $rec  = Arka_Demo_DB::get_record( $demo, 'template', $slot );
        if ( $rec && ! empty( $rec['wp_object_id'] ) && 'publish' === get_post_status( (int) $rec['wp_object_id'] ) ) {
            return (int) $rec['wp_object_id'];
        }
        return 0;
    }

    public static function render_header() {
        // 1. Respect Elementor Pro Theme Builder if user created a custom header location
        if ( function_exists( 'elementor_theme_do_location' ) && elementor_theme_do_location( 'header' ) ) {
            return;
        }

        $demo        = Arka_Demo_DB::get_active_demo();
        $template_id = self::get_template_id( $demo, 'header' );

        if ( $template_id && did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Plugin' ) ) {
            echo '<div class="arka-header-slot" data-demo="' . esc_attr( $demo ) . '">';
            echo \Elementor\Plugin::instance()->frontend->get_builder_content_for_display( $template_id, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
            echo '</div>';
            return;
        }

        // 2. Fallback native render matching the exact selected demo style
        get_template_part( 'template-parts/header', $demo );
    }

    public static function render_footer() {
        // 1. Respect Elementor Pro Theme Builder if user created a custom footer location
        if ( function_exists( 'elementor_theme_do_location' ) && elementor_theme_do_location( 'footer' ) ) {
            return;
        }

        $demo        = Arka_Demo_DB::get_active_demo();
        $template_id = self::get_template_id( $demo, 'footer' );

        if ( $template_id && did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Plugin' ) ) {
            echo '<div class="arka-footer-slot" data-demo="' . esc_attr( $demo ) . '">';
            echo \Elementor\Plugin::instance()->frontend->get_builder_content_for_display( $template_id, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
            echo '</div>';
            return;
        }

        // 2. Fallback native render matching the exact selected demo style
        get_template_part( 'template-parts/footer', $demo );
    }
}

Arka_Header_Footer::init();
