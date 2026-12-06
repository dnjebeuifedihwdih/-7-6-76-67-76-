<?php
/**
 * Arka Micro Widget #34: Back to Top Button
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Back_To_Top extends Arka_Base_Widget {
    public function get_name() { return 'arka_back_to_top'; }
    public function get_title() { return esc_html__( 'دکمه بازگشت به بالای صفحه', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-arrow-up'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio-hf' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات دکمه' ] );
        $this->add_control( 'label', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'بازگشت به بالا ↑' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-btt-btn', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-btt-wrap">
            <button type="button" class="arka-btt-btn arka-micro-box arka-accent-bg" onclick="window.scrollTo({top:0,behavior:'smooth'})">
                <?php echo esc_html( $s['label'] ); ?>
            </button>
        </div>
        <?php
    }
}
