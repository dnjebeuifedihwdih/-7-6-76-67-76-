<?php
/**
 * Personalized Empty WooCommerce Cart Template (Persian + Demo Style)
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$active_demo = Arka_Demo_DB::get_active_demo();
$config      = Arka_Demo_Presets::get_demo_config( $active_demo );

Arka_WC_Customizer::render_step_bar( 1 );
?>
<div class="arka-wc-empty-card arka-wc-surface-<?php echo esc_attr( $active_demo ); ?>">
    <div class="arka-wc-empty-icon">🛍️</div>
    <h2>سبد خرید شما در <?php echo esc_html( $config['brand'] ); ?> خالی است</h2>
    <p>هنوز هیچ محصول آرایشی یا مراقبت پوستی به سبد خرید اضافه نکرده‌اید. می‌توانید از پیشنهادهای ویژه و پرفروش‌ترین‌های امروز دیدن کنید.</p>
    <?php do_action( 'woocommerce_cart_is_empty' ); ?>
    <?php if ( wc_get_page_id( 'shop' ) > 0 ) : ?>
        <a class="arka-btn-primary" href="<?php echo esc_url( apply_filters( 'woocommerce_return_to_shop_redirect', wc_get_page_permalink( 'shop' ) ) ); ?>">
            بازگشت به فروشگاه و انتخاب محصول
        </a>
    <?php endif; ?>
</div>
