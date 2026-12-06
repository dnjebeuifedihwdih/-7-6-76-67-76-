<?php
/**
 * Arka Micro Widget #15: Top Announcement Bar
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Topbar_Ticker extends Arka_Base_Widget {
    public function get_name() { return 'arka_topbar_ticker'; }
    public function get_title() { return esc_html__( 'نوار اطلاعیه بالای هدر', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-alert'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای نوار بالا' ] );
        $this->add_control( 'text', [ 'label' => 'متن اطلاعیه', 'type' => Controls_Manager::TEXT, 'default' => 'اطلاعیه ارسال همه‌روزه با پست پیشتاز و پیک اکسپرس تهران · کد تخفیف: ARKA3' ] );
        $this->add_control( 'phone_badge', [ 'label' => 'شماره یا برچسب برجسته', 'type' => Controls_Manager::TEXT, 'default' => '۹۰۰۰۰۵۰۲' ] );
        $this->add_control( 'bg_color', [ 'label' => 'رنگ پس‌زمینه نوار', 'type' => Controls_Manager::COLOR, 'default' => '#961057', 'selectors' => [ '{{WRAPPER}} .arka-micro-topbar' => 'background: {{VALUE}};' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-micro-topbar', '#961057' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-topbar arka-micro-box arka-micro-topbar">
            <div class="arka-container arka-topbar-inner">
                <span><?php echo esc_html( $s['text'] ); ?></span>
                <?php if ( ! empty( $s['phone_badge'] ) ) : ?>
                    <span class="arka-topbar-chip" dir="ltr"><?php echo esc_html( $s['phone_badge'] ); ?></span>
                <?php endif; ?>
            </div>
        </div>
        <?php
    }
}
