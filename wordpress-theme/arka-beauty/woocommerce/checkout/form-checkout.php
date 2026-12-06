<?php
/**
 * Personalized RTL Persian WooCommerce Checkout Template (Per-Demo Styling)
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$active_demo = Arka_Demo_DB::get_active_demo();

do_action( 'woocommerce_before_checkout_form', $checkout );

if ( ! $checkout->is_registration_enabled() && $checkout->is_registration_required() && ! is_user_logged_in() ) {
    echo esc_html( apply_filters( 'woocommerce_checkout_must_be_logged_in_message', __( 'برای ثبت سفارش لازم است ابتدا وارد حساب کاربری خود شوید.', 'arka-beauty' ) ) );
    return;
}
?>

<form name="checkout" method="post" class="checkout woocommerce-checkout arka-wc-checkout-form arka-wc-surface-<?php echo esc_attr( $active_demo ); ?>" action="<?php echo esc_url( wc_get_checkout_url() ); ?>" enctype="multipart/form-data">
    <div class="arka-wc-checkout-grid">
        <div class="arka-wc-checkout-fields-col">
            <?php if ( $checkout->get_checkout_fields() ) : ?>
                <?php do_action( 'woocommerce_checkout_before_customer_details' ); ?>
                <div class="arka-checkout-card" id="customer_details">
                    <div class="arka-checkout-billing-wrap">
                        <?php do_action( 'woocommerce_checkout_billing' ); ?>
                    </div>
                    <div class="arka-checkout-shipping-wrap">
                        <?php do_action( 'woocommerce_checkout_shipping' ); ?>
                    </div>
                </div>
                <?php do_action( 'woocommerce_checkout_after_customer_details' ); ?>
            <?php endif; ?>
        </div>

        <aside class="arka-wc-checkout-summary-col">
            <div class="arka-checkout-card arka-checkout-review-box">
                <?php do_action( 'woocommerce_checkout_before_order_review_heading' ); ?>
                <h3 id="order_review_heading" class="arka-wc-panel-title">خلاصه سفارش و انتخاب درگاه پرداخت</h3>
                <?php do_action( 'woocommerce_checkout_before_order_review' ); ?>

                <div id="order_review" class="woocommerce-checkout-review-order">
                    <?php do_action( 'woocommerce_checkout_order_review' ); ?>
                </div>

                <?php do_action( 'woocommerce_checkout_after_order_review' ); ?>
            </div>
        </aside>
    </div>
</form>

<?php do_action( 'woocommerce_after_checkout_form', $checkout ); ?>
