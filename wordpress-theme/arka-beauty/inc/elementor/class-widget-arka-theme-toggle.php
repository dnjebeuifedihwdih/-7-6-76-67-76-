<?php
/**
 * Arka Micro Widget #22: Light / Dark Theme Toggle Switcher
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Theme_Toggle extends Arka_Base_Widget {
    public function get_name() { return 'arka_theme_toggle'; }
    public function get_title() { return esc_html__( 'دکمه تغییر تم روشن و تیره (دمو ۲)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-adjust'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن دکمه' ] );
        $this->add_control( 'label', [ 'label' => 'برچسب دکمه تم', 'type' => Controls_Manager::TEXT, 'default' => 'تغییر تم روشن / تیره' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-theme-toggle-btn', '#E11D6C' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <button type="button" class="arka-btn-icon arka-theme-toggle-btn arka-micro-box"><?php echo esc_html( $s['label'] ); ?></button>
        <?php
    }
}
