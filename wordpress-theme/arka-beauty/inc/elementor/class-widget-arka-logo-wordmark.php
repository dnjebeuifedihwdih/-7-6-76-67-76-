<?php
/**
 * Arka Micro Widget #16: Brand Logo / Pure Typographic Wordmark
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Logo_Wordmark extends Arka_Base_Widget {
    public function get_name() { return 'arka_logo_wordmark'; }
    public function get_title() { return esc_html__( 'لوگو و نام تایپوگرافی برند', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-site-logo'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'نام و تصویر لوگو' ] );
        $this->add_control( 'brand_title', [ 'label' => 'عنوان متنی برند', 'type' => Controls_Manager::TEXT, 'default' => 'آرکا بیوتی ۳' ] );
        $this->add_control( 'show_dot', [ 'label' => 'نمایش آیکون نقطه کنار نام', 'type' => Controls_Manager::SWITCHER, 'return_value' => 'yes', 'default' => '' ] );
        $this->add_control( 'logo_image', [ 'label' => 'تصویر لوگوی سفارشی (اختیاری)', 'type' => Controls_Manager::MEDIA ] );
        $this->add_control( 'link', [ 'label' => 'لینک کلیک روی لوگو', 'type' => Controls_Manager::URL, 'default' => [ 'url' => home_url( '/' ) ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hd-brand', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $url = ! empty( $s['link']['url'] ) ? $s['link']['url'] : home_url( '/' );
        ?>
        <a href="<?php echo esc_url( $url ); ?>" class="arka-hd-brand arka-micro-box">
            <?php if ( ! empty( $s['logo_image']['url'] ) ) : ?>
                <img src="<?php echo esc_url( $s['logo_image']['url'] ); ?>" alt="<?php echo esc_attr( $s['brand_title'] ); ?>" class="arka-custom-logo-img" />
            <?php elseif ( 'yes' === ( $s['show_dot'] ?? '' ) ) : ?>
                <span class="arka-hd-logo-dot arka-accent-bg" aria-hidden="true"></span>
            <?php endif; ?>
            <span class="arka-accent-text"><?php echo esc_html( $s['brand_title'] ); ?></span>
        </a>
        <?php
    }
}
