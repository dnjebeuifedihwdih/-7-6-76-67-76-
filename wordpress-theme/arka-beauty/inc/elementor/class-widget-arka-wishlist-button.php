<?php
/**
 * Arka Micro Widget #21: Wishlist Button
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Wishlist_Button extends Arka_Base_Widget {
    public function get_name() { return 'arka_wishlist_button'; }
    public function get_title() { return esc_html__( 'دکمه لیست علاقه‌مندی‌ها', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-heart-o'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات دکمه علاقه‌مندی' ] );
        $this->add_control( 'label', [ 'label' => 'عنوان دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'علاقه‌مندی‌ها' ] );
        $this->add_control( 'url', [ 'label' => 'آدرس صفحه', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-wishlist-chip', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <a href="<?php echo esc_url( $s['url']['url'] ?? '#catalog' ); ?>" class="arka-hd-btn-outline arka-wishlist-chip arka-micro-box">
            <span>♥</span>
            <span><?php echo esc_html( $s['label'] ); ?></span>
        </a>
        <?php
    }
}
