<?php
/**
 * Personalized Persian WooCommerce Order Confirmation (Thank You) Page
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$active_demo = Arka_Demo_DB::get_active_demo();
Arka_WC_Customizer::render_step_bar( 3 );
?>
<div class="woocommerce-order arka-wc-thankyou-card arka-wc-surface-<?php echo esc_attr( $active_demo ); ?>">
    <?php if ( $order ) : ?>
        <?php do_action( 'woocommerce_before_thankyou', $order->get_id() ); ?>

        <?php if ( $order->has_status( 'failed' ) ) : ?>
            <div class="arka-wc-thankyou-head is-failed">
                <h2>پرداخت سفارش انجام نشد</h2>
                <p>متأسفانه تراکنش بانکی ناموفق بود. لطفاً مجدداً تلاش کنید یا روش پرداخت دیگری انتخاب نمایید.</p>
                <p class="woocommerce-notice woocommerce-notice--error">
                    <a href="<?php echo esc_url( $order->get_checkout_payment_url() ); ?>" class="arka-btn-primary">تلاش مجدد برای پرداخت</a>
                </p>
            </div>
        <?php else : ?>
            <div class="arka-wc-thankyou-head is-success">
                <span class="arka-thankyou-check">✓</span>
                <h2>سفارش شما با موفقیت ثبت شد!</h2>
                <p>اطلاعات بسته‌بندی و کد رهگیری مرسوله پس از تحویل به پیک یا پست پیامک خواهد شد.</p>
            </div>

            <ul class="woocommerce-order-overview woocommerce-thankyou-order-details order_details arka-order-summary-grid">
                <li>
                    <span>شماره سفارش:</span>
                    <strong class="tabular-nums">#<?php echo esc_html( arka_to_persian_digits( $order->get_order_number() ) ); ?></strong>
                </li>
                <li>
                    <span>تاریخ ثبت:</span>
                    <strong><?php echo esc_html( wc_format_datetime( $order->get_date_created() ) ); ?></strong>
                </li>
                <li>
                    <span>مبلغ کل پرداختی:</span>
                    <strong class="tabular-nums"><?php echo wp_kses_post( $order->get_formatted_order_total() ); ?></strong>
                </li>
                <?php if ( $order->get_payment_method_title() ) : ?>
                    <li>
                        <span>روش پرداخت:</span>
                        <strong><?php echo wp_kses_post( $order->get_payment_method_title() ); ?></strong>
                    </li>
                <?php endif; ?>
            </ul>
        <?php endif; ?>

        <?php do_action( 'woocommerce_thankyou_' . $order->get_payment_method(), $order->get_id() ); ?>
        <?php do_action( 'woocommerce_thankyou', $order->get_id() ); ?>
    <?php else : ?>
        <div class="arka-wc-thankyou-head is-success">
            <h2>سپاسگزاریم! سفارش شما با موفقیت ثبت شد.</h2>
        </div>
    <?php endif; ?>
</div>
