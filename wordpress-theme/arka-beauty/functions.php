<?php
/**
 * Arka Beauty Studio — Theme Bootstrap
 *
 * @package Arka_Beauty
 * @version 3.0.0
 */

defined( 'ABSPATH' ) || exit;

define( 'ARKA_THEME_VERSION', '3.0.0' );
define( 'ARKA_THEME_DIR', get_template_directory() );
define( 'ARKA_THEME_URI', get_template_directory_uri() );

require_once ARKA_THEME_DIR . '/inc/class-arka-demo-db.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-header-footer.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-demo-presets.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-demo-importer.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-wc-customizer.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-admin-dashboard.php';
require_once ARKA_THEME_DIR . '/inc/class-arka-elementor-loader.php';

/**
 * Theme Setup & WooCommerce / Elementor Compatibility
 */
function arka_beauty_setup() {
    load_theme_textdomain( 'arka-beauty', ARKA_THEME_DIR . '/languages' );

    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support(
        'custom-logo',
        [
            'height'      => 120,
            'width'       => 320,
            'flex-height' => true,
            'flex-width'  => true,
        ]
    );
    add_theme_support(
        'html5',
        [ 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ]
    );

    // Full WooCommerce support
    add_theme_support(
        'woocommerce',
        [
            'thumbnail_image_width' => 540,
            'single_image_width'    => 900,
            'product_grid'          => [
                'default_rows'    => 4,
                'min_rows'        => 1,
                'default_columns' => 4,
                'min_columns'     => 2,
                'max_columns'     => 5,
            ],
        ]
    );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    // Header Footer & Elementor compatibility
    add_theme_support( 'header-footer-elementor' );
    add_theme_support( 'elementor-header-footer' );

    register_nav_menus(
        [
            'arka_primary' => esc_html__( 'منوی اصلی فروشگاه آرکا بیوتی', 'arka-beauty' ),
            'arka_footer'  => esc_html__( 'منوی فوتر آرکا بیوتی', 'arka-beauty' ),
        ]
    );
}
add_action( 'after_setup_theme', 'arka_beauty_setup' );

/**
 * Register Elementor Pro Theme Builder locations when Elementor Pro is active
 */
function arka_register_elementor_locations( $elementor_theme_manager ) {
    if ( is_object( $elementor_theme_manager ) && method_exists( $elementor_theme_manager, 'register_all_core_location' ) ) {
        $elementor_theme_manager->register_all_core_location();
    }
}
add_action( 'elementor/theme/register_locations', 'arka_register_elementor_locations' );

/**
 * Enqueue Persian Google Fonts, Demo Styles & Interactive Scripts
 */
function arka_beauty_enqueue_assets() {
    wp_enqueue_style(
        'arka-persian-fonts',
        'https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;600;700;800&family=Estedad:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Rubik:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap',
        [],
        null
    );

    $style_deps = [];
    if ( did_action( 'elementor/loaded' ) && wp_style_is( 'elementor-frontend', 'registered' ) ) {
        $style_deps[] = 'elementor-frontend';
    }

    wp_enqueue_style(
        'arka-demos-style',
        ARKA_THEME_URI . '/assets/css/arka-demos.css',
        $style_deps,
        ARKA_THEME_VERSION
    );

    wp_enqueue_script(
        'arka-frontend',
        ARKA_THEME_URI . '/assets/js/arka-frontend.js',
        [ 'jquery' ],
        ARKA_THEME_VERSION,
        true
    );

    $active_demo = Arka_Demo_DB::get_active_demo();
    wp_localize_script(
        'arka-frontend',
        'ArkaFrontendData',
        [
            'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
            'nonce'      => wp_create_nonce( 'arka_frontend_nonce' ),
            'activeDemo' => $active_demo,
            'cartUrl'    => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' ),
            'i18n'       => [
                'addedToCart'    => esc_html__( 'محصول با موفقیت به سبد خرید اضافه شد.', 'arka-beauty' ),
                'addedBundle'    => esc_html__( 'تمام محصولات روتین به سبد خرید اضافه شدند.', 'arka-beauty' ),
                'copiedCoupon'   => esc_html__( 'کد تخفیف با موفقیت کپی شد.', 'arka-beauty' ),
                'contactSuccess' => esc_html__( 'پیام شما با موفقیت ثبت شد. کارشناسان ما به‌زودی پاسخ می‌دهند.', 'arka-beauty' ),
                'errorGeneric'   => esc_html__( 'خطایی رخ داد. لطفاً دوباره تلاش کنید.', 'arka-beauty' ),
            ],
        ]
    );
}
add_action( 'wp_enqueue_scripts', 'arka_beauty_enqueue_assets', 999 );

/**
 * Guarantee Arka stylesheet also stays queued after Elementor Pro / WooCommerce CSS
 */
function arka_requeue_after_elementor() {
    wp_dequeue_style( 'arka-demos-style' );
    wp_enqueue_style( 'arka-demos-style', ARKA_THEME_URI . '/assets/css/arka-demos.css', [ 'elementor-frontend' ], ARKA_THEME_VERSION );
}
add_action( 'elementor/frontend/after_enqueue_styles', 'arka_requeue_after_elementor', 999 );

/**
 * Add Active Demo Body Class
 */
function arka_beauty_body_classes( $classes ) {
    $demo = Arka_Demo_DB::get_active_demo();
    $classes[] = 'arka-active-' . sanitize_html_class( $demo );
    $classes[] = 'arka-rtl-store';
    if ( 'demo2' === $demo ) {
        $classes[] = 'd2-light';
    }
    return $classes;
}
add_filter( 'body_class', 'arka_beauty_body_classes' );

/**
 * Convert Western numerals to Persian numerals cleanly
 */
function arka_to_persian_digits( $input ) {
    $en = [ '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
    $fa = [ '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹' ];
    return str_replace( $en, $fa, (string) $input );
}

/**
 * Live WooCommerce Mini-Cart Count Fragment
 */
function arka_wc_cart_count_fragment( $fragments ) {
    if ( function_exists( 'WC' ) && WC()->cart ) {
        $count = WC()->cart->get_cart_contents_count();
        $fragments['span.arka-cart-count-badge'] = '<span class="arka-cart-count-badge">' . esc_html( arka_to_persian_digits( $count ) ) . '</span>';
    }
    return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'arka_wc_cart_count_fragment' );

/**
 * AJAX Quick View for WooCommerce Products
 */
function arka_ajax_quick_view() {
    check_ajax_referer( 'arka_frontend_nonce', 'nonce' );

    $product_id = isset( $_POST['product_id'] ) ? absint( wp_unslash( $_POST['product_id'] ) ) : 0;
    if ( ! $product_id || ! function_exists( 'wc_get_product' ) ) {
        wp_send_json_error( [ 'message' => esc_html__( 'محصول یافت نشد.', 'arka-beauty' ) ], 404 );
    }

    $product = wc_get_product( $product_id );
    if ( ! $product || 'publish' !== $product->get_status() ) {
        wp_send_json_error( [ 'message' => esc_html__( 'محصول قابل نمایش نیست.', 'arka-beauty' ) ], 404 );
    }

    $img_id   = $product->get_image_id();
    $img_url  = $img_id ? wp_get_attachment_image_url( $img_id, 'large' ) : ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg';
    $shades   = get_post_meta( $product_id, '_arka_shades_json', true );
    $volume   = get_post_meta( $product_id, '_arka_volume', true );

    wp_send_json_success(
        [
            'id'           => $product->get_id(),
            'name'         => $product->get_name(),
            'priceHtml'    => wp_kses_post( $product->get_price_html() ),
            'shortDesc'    => wp_kses_post( wpautop( $product->get_short_description() ?: $product->get_description() ) ),
            'permalink'    => esc_url_raw( $product->get_permalink() ),
            'image'        => esc_url_raw( $img_url ),
            'volume'       => esc_html( $volume ?: '۳۰ میلی‌لیتر' ),
            'shades'       => is_string( $shades ) ? json_decode( $shades, true ) : [],
            'addToCartUrl' => esc_url_raw( $product->add_to_cart_url() ),
        ]
    );
}
add_action( 'wp_ajax_arka_quick_view', 'arka_ajax_quick_view' );
add_action( 'wp_ajax_nopriv_arka_quick_view', 'arka_ajax_quick_view' );

/**
 * AJAX Bundle Add To Cart (Adds multiple WooCommerce products at once)
 */
function arka_ajax_add_bundle() {
    check_ajax_referer( 'arka_frontend_nonce', 'nonce' );

    if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
        wp_send_json_error( [ 'message' => esc_html__( 'برای خرید پکیج لازم است افزونه ووکامرس فعال باشد.', 'arka-beauty' ) ], 400 );
    }

    $demo    = isset( $_POST['demo'] ) ? Arka_Demo_DB::normalize_demo( wp_unslash( $_POST['demo'] ) ) : Arka_Demo_DB::get_active_demo();
    $raw_ids = isset( $_POST['product_ids'] ) && is_array( $_POST['product_ids'] )
        ? array_map( 'absint', wp_unslash( $_POST['product_ids'] ) )
        : [];

    if ( empty( array_filter( $raw_ids ) ) ) {
        $presets = Arka_Demo_Presets::get_preset_products( $demo, 3 );
        foreach ( $presets as $preset ) {
            $rec = Arka_Demo_DB::get_record( $demo, 'product', $preset['key'] );
            $pid = ( $rec && ! empty( $rec['wp_object_id'] ) && 'product' === get_post_type( (int) $rec['wp_object_id'] ) )
                ? (int) $rec['wp_object_id']
                : Arka_Demo_Importer::upsert_product( $demo, $preset );
            if ( $pid > 0 ) {
                Arka_Demo_DB::insert_record( $demo, 'product', $preset['key'], $pid, $preset );
                $raw_ids[] = $pid;
            }
        }
    }

    $added = 0;
    foreach ( $raw_ids as $pid ) {
        if ( $pid > 0 && 'product' === get_post_type( $pid ) ) {
            WC()->cart->add_to_cart( $pid, 1 );
            $added++;
        }
    }

    wp_send_json_success(
        [
            'added'     => $added,
            'cartCount' => arka_to_persian_digits( WC()->cart->get_cart_contents_count() ),
            'cartUrl'   => esc_url_raw( wc_get_cart_url() ),
        ]
    );
}
add_action( 'wp_ajax_arka_add_bundle', 'arka_ajax_add_bundle' );
add_action( 'wp_ajax_nopriv_arka_add_bundle', 'arka_ajax_add_bundle' );

/**
 * AJAX Add Preset Product Card to Live WooCommerce Cart (Auto-syncs WC product if not imported yet)
 */
function arka_ajax_add_preset_to_cart() {
    check_ajax_referer( 'arka_frontend_nonce', 'nonce' );

    if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
        wp_send_json_error( [ 'message' => esc_html__( 'برای خرید آنلاین لطفاً افزونه ووکامرس را فعال کنید.', 'arka-beauty' ) ], 400 );
    }

    $demo = isset( $_POST['demo'] ) ? Arka_Demo_DB::normalize_demo( wp_unslash( $_POST['demo'] ) ) : Arka_Demo_DB::get_active_demo();
    $key  = isset( $_POST['product_key'] ) ? sanitize_text_field( wp_unslash( $_POST['product_key'] ) ) : '';

    $preset = Arka_Demo_Presets::get_preset_product_by_key( $demo, $key );
    if ( ! $preset ) {
        wp_send_json_error( [ 'message' => esc_html__( 'محصول یافت نشد.', 'arka-beauty' ) ], 404 );
    }

    $rec = Arka_Demo_DB::get_record( $demo, 'product', $preset['key'] );
    $pid = ( $rec && ! empty( $rec['wp_object_id'] ) && 'product' === get_post_type( (int) $rec['wp_object_id'] ) )
        ? (int) $rec['wp_object_id']
        : Arka_Demo_Importer::upsert_product( $demo, $preset );

    if ( ! $pid ) {
        wp_send_json_error( [ 'message' => esc_html__( 'خطا در آماده‌سازی محصول ووکامرس.', 'arka-beauty' ) ], 500 );
    }

    Arka_Demo_DB::insert_record( $demo, 'product', $preset['key'], $pid, $preset );
    WC()->cart->add_to_cart( $pid, 1 );

    wp_send_json_success(
        [
            'cartCount' => arka_to_persian_digits( WC()->cart->get_cart_contents_count() ),
            'cartUrl'   => esc_url_raw( wc_get_cart_url() ),
            'message'   => esc_html__( 'محصول با موفقیت به سبد خرید اضافه شد.', 'arka-beauty' ),
        ]
    );
}
add_action( 'wp_ajax_arka_add_preset_to_cart', 'arka_ajax_add_preset_to_cart' );
add_action( 'wp_ajax_nopriv_arka_add_preset_to_cart', 'arka_ajax_add_preset_to_cart' );

/**
 * AJAX Contact Us Submission (Works cleanly without requiring external plugins, and compatible with CF7/WPForms)
 */
function arka_ajax_contact_submit() {
    check_ajax_referer( 'arka_frontend_nonce', 'nonce' );

    $name    = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
    $phone   = isset( $_POST['phone'] ) ? sanitize_text_field( wp_unslash( $_POST['phone'] ) ) : '';
    $email   = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
    $subject = isset( $_POST['subject'] ) ? sanitize_text_field( wp_unslash( $_POST['subject'] ) ) : '';
    $message = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

    if ( '' === $name || '' === $message ) {
        wp_send_json_error( [ 'message' => esc_html__( 'لطفاً نام و متن پیام خود را وارد کنید.', 'arka-beauty' ) ], 400 );
    }

    $demo = Arka_Demo_DB::get_active_demo();
    Arka_Demo_DB::insert_record(
        $demo,
        'contact_inquiry',
        'contact-' . wp_generate_uuid4(),
        0,
        [
            'name'       => $name,
            'phone'      => $phone,
            'email'      => $email,
            'subject'    => $subject,
            'message'    => $message,
            'created_at' => current_time( 'mysql' ),
        ]
    );

    wp_send_json_success( [ 'message' => esc_html__( 'پیام شما با موفقیت در سیستم ذخیره شد.', 'arka-beauty' ) ] );
}
add_action( 'wp_ajax_arka_contact_submit', 'arka_ajax_contact_submit' );
add_action( 'wp_ajax_nopriv_arka_contact_submit', 'arka_ajax_contact_submit' );

/**
 * AJAX Order Tracking Lookup for WooCommerce Orders
 */
function arka_ajax_track_order() {
    check_ajax_referer( 'arka_frontend_nonce', 'nonce' );

    if ( ! function_exists( 'wc_get_order' ) ) {
        wp_send_json_error( [ 'message' => esc_html__( 'برای رهگیری سفارش لازم است افزونه ووکامرس فعال باشد.', 'arka-beauty' ) ], 400 );
    }

    $order_id_raw = isset( $_POST['order_id'] ) ? sanitize_text_field( wp_unslash( $_POST['order_id'] ) ) : '';
    $contact_raw  = isset( $_POST['contact'] ) ? sanitize_text_field( wp_unslash( $_POST['contact'] ) ) : '';

    $clean_id = absint( preg_replace( '/[^0-9]/', '', $order_id_raw ) );
    if ( ! $clean_id || '' === $contact_raw ) {
        wp_send_json_error( [ 'message' => esc_html__( 'شماره سفارش و ایمیل یا موبایل ثبت‌شده را وارد کنید.', 'arka-beauty' ) ], 400 );
    }

    $order = wc_get_order( $clean_id );
    if ( ! $order ) {
        wp_send_json_error( [ 'message' => esc_html__( 'سفارشی با این شماره پیدا نشد.', 'arka-beauty' ) ], 404 );
    }

    $billing_email = strtolower( (string) $order->get_billing_email() );
    $billing_phone = preg_replace( '/\s+/', '', (string) $order->get_billing_phone() );
    $clean_contact = strtolower( preg_replace( '/\s+/', '', $contact_raw ) );

    if ( $clean_contact !== $billing_email && $clean_contact !== $billing_phone ) {
        wp_send_json_error( [ 'message' => esc_html__( 'اطلاعات تماس با سفارش مطابقت ندارد.', 'arka-beauty' ) ], 403 );
    }

    wp_send_json_success(
        [
            'orderNumber' => arka_to_persian_digits( $order->get_order_number() ),
            'statusName'  => esc_html( wc_get_order_status_name( $order->get_status() ) ),
            'totalHtml'   => wp_kses_post( $order->get_formatted_order_total() ),
            'date'        => esc_html( $order->get_date_created() ? $order->get_date_created()->date_i18n( 'Y/m/d H:i' ) : '' ),
        ]
    );
}
add_action( 'wp_ajax_arka_track_order', 'arka_ajax_track_order' );
add_action( 'wp_ajax_nopriv_arka_track_order', 'arka_ajax_track_order' );
