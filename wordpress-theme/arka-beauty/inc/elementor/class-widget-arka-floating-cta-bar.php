<?php
/**
 * Arka Micro Widget #33: Mobile Sticky CTA & Cart Dock
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Floating_Cta_Bar extends Arka_Base_Widget {
    public function get_name() { return 'arka_floating_cta_bar'; }
    public function get_title() { return esc_html__( 'نوار دسترسی سریع پایین موبایل', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-device-mobile'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio-hf' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن دکمه‌ها' ] );
        $this->add_control( 'home_label', [ 'label' => 'خانه', 'type' => Controls_Manager::TEXT, 'default' => 'خانه' ] );
        $this->add_control( 'shop_label', [ 'label' => 'فروشگاه', 'type' => Controls_Manager::TEXT, 'default' => 'فروشگاه' ] );
        $this->add_control( 'cart_label', [ 'label' => 'سبد خرید', 'type' => Controls_Manager::TEXT, 'default' => 'سبد خرید' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-mobile-dock', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-mobile-dock arka-micro-box">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php echo esc_html( $s['home_label'] ); ?></a>
            <a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : '/shop/' ); ?>"><?php echo esc_html( $s['shop_label'] ); ?></a>
            <a href="<?php echo esc_url( function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '/cart/' ); ?>" class="arka-accent-text"><?php echo esc_html( $s['cart_label'] ); ?></a>
        </div>
        <?php
    }
}
