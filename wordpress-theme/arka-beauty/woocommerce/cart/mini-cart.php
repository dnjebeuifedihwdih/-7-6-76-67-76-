<?php
/**
 * Personalized Persian Mini-Cart Drawer / Widget Template
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

do_action( 'woocommerce_before_mini_cart' );
?>

<?php if ( WC()->cart && ! WC()->cart->is_empty() ) : ?>
    <ul class="woocommerce-mini-cart cart_list product_list_widget arka-mini-cart-list <?php echo esc_attr( $args['list_class'] ?? '' ); ?>">
        <?php
        do_action( 'woocommerce_before_mini_cart_contents' );
        foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) :
            $_product   = apply_filters( 'woocommerce_cart_item_product', $cart_item['data'], $cart_item, $cart_item_key );
            $product_id = apply_filters( 'woocommerce_cart_item_product_id', $cart_item['product_id'], $cart_item, $cart_item_key );
            if ( $_product && $_product->exists() && $cart_item['quantity'] > 0 && apply_filters( 'woocommerce_widget_cart_item_visible', true, $cart_item, $cart_item_key ) ) :
                $product_name      = apply_filters( 'woocommerce_cart_item_name', $_product->get_name(), $cart_item, $cart_item_key );
                $thumbnail         = apply_filters( 'woocommerce_cart_item_thumbnail', $_product->get_image(), $cart_item, $cart_item_key );
                $product_price     = apply_filters( 'woocommerce_cart_item_price', WC()->cart->get_product_price( $_product ), $cart_item, $cart_item_key );
                $product_permalink = apply_filters( 'woocommerce_cart_item_permalink', $_product->is_visible() ? $_product->get_permalink( $cart_item ) : '', $cart_item, $cart_item_key );
                ?>
                <li class="woocommerce-mini-cart-item arka-mini-cart-item">
                    <?php if ( empty( $product_permalink ) ) : ?>
                        <?php echo $thumbnail . wp_kses_post( $product_name ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    <?php else : ?>
                        <a href="<?php echo esc_url( $product_permalink ); ?>" class="arka-mini-cart-link">
                            <?php echo $thumbnail; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                            <span><?php echo wp_kses_post( $product_name ); ?></span>
                        </a>
                    <?php endif; ?>
                    <span class="quantity tabular-nums">
                        <?php echo esc_html( arka_to_persian_digits( $cart_item['quantity'] ) ); ?> × <?php echo $product_price; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                    </span>
                </li>
            <?php endif; ?>
        <?php endforeach; ?>
        <?php do_action( 'woocommerce_mini_cart_contents' ); ?>
    </ul>

    <p class="woocommerce-mini-cart__total total arka-mini-cart-total">
        <strong>جمع کل سبد:</strong>
        <span class="tabular-nums"><?php echo WC()->cart->get_cart_subtotal(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></span>
    </p>

    <p class="woocommerce-mini-cart__buttons buttons arka-mini-cart-actions">
        <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="arka-btn-outline">مشاهده سبد خرید</a>
        <a href="<?php echo esc_url( wc_get_checkout_url() ); ?>" class="arka-btn-primary">تسویه حساب و پرداخت</a>
    </p>
<?php else : ?>
    <p class="woocommerce-mini-cart__empty-message">سبد خرید شما در حال حاضر خالی است.</p>
<?php endif; ?>

<?php do_action( 'woocommerce_after_mini_cart' ); ?>
