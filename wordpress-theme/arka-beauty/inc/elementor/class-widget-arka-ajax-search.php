<?php
/**
 * Arka Micro Widget #17: Product Search Bar
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Ajax_Search extends Arka_Base_Widget {
    public function get_name() { return 'arka_ajax_search'; }
    public function get_title() { return esc_html__( 'نوار جستجوی محصولات ووکامرس', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-search'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات جستجو' ] );
        $this->add_control( 'placeholder', [ 'label' => 'متن راهنما', 'type' => Controls_Manager::TEXT, 'default' => 'جستجو بین سرم، روغن لب، ضدآفتاب، عطر...' ] );
        $this->add_control( 'btn_label', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'جستجو' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hd-search', '#B8156B' );
    }

    protected function render() {
        $s        = $this->get_settings_for_display();
        $shop_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
        ?>
        <form role="search" method="get" class="arka-hd-search arka-micro-box" action="<?php echo esc_url( $shop_url ); ?>">
            <input type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="<?php echo esc_attr( $s['placeholder'] ); ?>" />
            <input type="hidden" name="post_type" value="product" />
            <button type="submit" class="arka-hd-search-btn arka-accent-bg"><?php echo esc_html( $s['btn_label'] ); ?></button>
        </form>
        <?php
    }
}
