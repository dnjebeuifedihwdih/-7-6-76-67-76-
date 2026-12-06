<?php
/**
 * WooCommerce Loop Product Card Override
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( empty( $product ) || ! $product->is_visible() ) {
    return;
}

$pid    = $product->get_id();
$shades = json_decode( (string) get_post_meta( $pid, '_arka_shades_json', true ), true );
$thumb  = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg';
?>
<li <?php wc_product_class( 'arka-prod-card', $product ); ?>>
    <?php do_action( 'woocommerce_before_shop_loop_item' ); ?>

    <a href="<?php the_permalink(); ?>" class="arka-prod-thumb">
        <img src="<?php echo esc_url( $thumb ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
        <?php if ( $product->is_on_sale() ) : ?>
            <span class="arka-prod-badge">فروش ویژه</span>
        <?php endif; ?>
    </a>

    <div class="arka-prod-body">
        <h2 class="arka-prod-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>

        <?php if ( is_array( $shades ) && ! empty( $shades ) ) : ?>
            <div class="arka-prod-swatches">
                <?php foreach ( array_slice( $shades, 0, 4 ) as $sh ) : ?>
                    <span class="arka-swatch-dot" style="background-color: <?php echo esc_attr( $sh['hex'] ?? '#C81E3D' ); ?>;" title="<?php echo esc_attr( $sh['name'] ?? '' ); ?>"></span>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>

        <div class="arka-prod-price-row">
            <div class="arka-prod-price tabular-nums"><?php echo wp_kses_post( $product->get_price_html() ); ?></div>
            <div class="arka-prod-btns">
                <button type="button" class="arka-quickview-btn" data-product-id="<?php echo esc_attr( $pid ); ?>">نمایش</button>
                <a href="<?php echo esc_url( $product->add_to_cart_url() ); ?>" data-product_id="<?php echo esc_attr( $pid ); ?>" class="arka-add-cart-btn ajax_add_to_cart add_to_cart_button">افزودن</a>
            </div>
        </div>
    </div>

    <?php do_action( 'woocommerce_after_shop_loop_item' ); ?>
</li>
