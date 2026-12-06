<?php
/**
 * Personalized Persian WooCommerce My Account Dashboard Shell
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$active_demo = Arka_Demo_DB::get_active_demo();
?>
<div class="arka-wc-account-shell arka-wc-surface-<?php echo esc_attr( $active_demo ); ?>">
    <div class="arka-wc-account-nav-col">
        <?php do_action( 'woocommerce_account_navigation' ); ?>
    </div>
    <div class="woocommerce-MyAccount-content arka-wc-account-content-col">
        <?php do_action( 'woocommerce_account_content' ); ?>
    </div>
</div>
