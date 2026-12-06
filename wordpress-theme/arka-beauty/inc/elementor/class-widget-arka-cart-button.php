<?php
/**
 * Arka Micro Widget #19: Live WooCommerce Cart Button
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Cart_Button extends Arka_Base_Widget {
    public function get_name() { return 'arka_cart_button'; }
    public function get_title() { return esc_html__( 'دکمه سبد خرید زنده ووکامرس', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-cart-medium'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن دکمه سبد خرید' ] );
        $this->add_control( 'label', [ 'label' => 'برچسب دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'سبد خرید' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hd-cart-btn', '#B8156B' );
    }

    protected function render() {
        $s          = $this->get_settings_for_display();
        $cart_url   = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' );
        $cart_count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
        ?>
        <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-hd-cart-btn arka-micro-box arka-accent-bg">
            <span><?php echo esc_html( $s['label'] ); ?></span>
            <span class="arka-hd-badge arka-cart-count-badge"><?php echo esc_html( arka_to_persian_digits( $cart_count ) ); ?></span>
        </a>
        <?php
    }
}
