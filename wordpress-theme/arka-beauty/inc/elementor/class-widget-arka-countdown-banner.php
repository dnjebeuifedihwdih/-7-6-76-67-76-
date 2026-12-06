<?php
/**
 * Arka Micro Widget #32: Flash Sale Countdown Timer Banner
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Countdown_Banner extends Arka_Base_Widget {
    public function get_name() { return 'arka_countdown_banner'; }
    public function get_title() { return esc_html__( 'بنر شمارش معکوس فروش شگفت‌انگیز', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-countdown'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات تایمر' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان پیشنهاد لحظه‌ای', 'type' => Controls_Manager::TEXT, 'default' => 'فروش شگفت‌انگیز آخر هفته آرکا بیوتی' ] );
        $this->add_control( 'hours', [ 'label' => 'ساعت باقی‌مانده', 'type' => Controls_Manager::NUMBER, 'default' => 5, 'min' => 1, 'max' => 99 ] );
        $this->add_control( 'cta_text', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده تخفیف‌ها' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-countdown-box', '#C81E3D' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $h = absint( $s['hours'] ?: 5 );
        ?>
        <section class="arka-countdown-section">
            <div class="arka-container">
                <div class="arka-countdown-box arka-micro-box" data-hours="<?php echo esc_attr( $h ); ?>">
                    <div class="arka-countdown-copy">
                        <span class="arka-eyebrow">پیشنهاد شگفت‌انگیز</span>
                        <h2><?php echo esc_html( $s['title'] ); ?></h2>
                    </div>
                    <div class="arka-countdown-digits tabular-nums" dir="ltr">
                        <span class="arka-cd-chip"><b class="arka-cd-h"><?php echo esc_html( arka_to_persian_digits( sprintf( '%02d', $h ) ) ); ?></b><small>ساعت</small></span>
                        <span class="arka-cd-sep">:</span>
                        <span class="arka-cd-chip"><b class="arka-cd-m">۴۲</b><small>دقیقه</small></span>
                        <span class="arka-cd-sep">:</span>
                        <span class="arka-cd-chip"><b class="arka-cd-s">۱۸</b><small>ثانیه</small></span>
                    </div>
                    <a href="#daily-off" class="arka-hero-cta arka-accent-bg"><?php echo esc_html( $s['cta_text'] ); ?></a>
                </div>
            </div>
        </section>
        <?php
    }
}
