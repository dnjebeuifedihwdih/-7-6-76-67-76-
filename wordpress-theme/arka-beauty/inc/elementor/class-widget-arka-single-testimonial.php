<?php
/**
 * Arka Micro Widget #46: Single Customer Testimonial Card
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Single_Testimonial extends Arka_Base_Widget {
    public function get_name() { return 'arka_single_testimonial'; }
    public function get_title() { return esc_html__( 'کارت نظر یک خریدار (تکی)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-testimonial'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن دیدگاه' ] );
        $this->add_control( 'author', [ 'label' => 'نام خریدار', 'type' => Controls_Manager::TEXT, 'default' => 'نگار فرهادی' ] );
        $this->add_control( 'meta', [ 'label' => 'مشخصات محصول', 'type' => Controls_Manager::TEXT, 'default' => 'پوست مختلط · سرم هیالورونیک' ] );
        $this->add_control( 'quote', [ 'label' => 'متن نظر', 'type' => Controls_Manager::TEXTAREA, 'default' => 'ارسال فوق‌العاده سریع و بسته‌بندی شیک. بعد از دو هفته استفاده پوستم شفاف‌تر شده.' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-review-card', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <article class="arka-review-card arka-micro-box">
            <div class="arka-review-stars" aria-label="امتیاز ۵ از ۵">★★★★★</div>
            <p class="arka-review-quote"><?php echo esc_html( $s['quote'] ); ?></p>
            <div class="arka-review-meta">
                <strong><?php echo esc_html( $s['author'] ); ?></strong>
                <span><?php echo esc_html( $s['meta'] ); ?></span>
            </div>
        </article>
        <?php
    }
}
