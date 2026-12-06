<?php
/**
 * Arka Micro Widget #23: Support Hotline Chip
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Hotline_Chip extends Arka_Base_Widget {
    public function get_name() { return 'arka_hotline_chip'; }
    public function get_title() { return esc_html__( 'باکس شماره تماس و پشتیبانی هدر', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-tel'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'اطلاعات تماس' ] );
        $this->add_control( 'prefix', [ 'label' => 'متن راهنما', 'type' => Controls_Manager::TEXT, 'default' => 'مشاوره رایگان:' ] );
        $this->add_control( 'phone', [ 'label' => 'شماره تماس', 'type' => Controls_Manager::TEXT, 'default' => '۰۲۱-۲۲۶۵۴۹۱۰' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hotline-box', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $s['phone'] ) ); ?>" class="arka-hotline-box arka-hd-btn-outline arka-micro-box">
            <span><?php echo esc_html( $s['prefix'] ); ?></span>
            <strong class="arka-accent-text" dir="ltr"><?php echo esc_html( $s['phone'] ); ?></strong>
        </a>
        <?php
    }
}
