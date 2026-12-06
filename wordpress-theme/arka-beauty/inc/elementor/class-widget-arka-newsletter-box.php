<?php
/**
 * Arka Micro Widget #50: Newsletter & Discount Code Signup Box
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Newsletter_Box extends Arka_Base_Widget {
    public function get_name() { return 'arka_newsletter_box'; }
    public function get_title() { return esc_html__( 'فرم عضویت در خبرنامه و دریافت تخفیف', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-mail'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio-hf' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن خبرنامه' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان', 'type' => Controls_Manager::TEXT, 'default' => 'از جدیدترین حراج‌ها و محصولات آرکا باخبر شوید' ] );
        $this->add_control( 'placeholder', [ 'label' => 'راهنمای فیلد', 'type' => Controls_Manager::TEXT, 'default' => 'شماره موبایل یا ایمیل خود را وارد کنید...' ] );
        $this->add_control( 'btn_text', [ 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'عضویت' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-newsletter-card', '#E11D6C' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-container">
            <div class="arka-newsletter-card arka-page-hero-box arka-micro-box">
                <h3><?php echo esc_html( $s['title'] ); ?></h3>
                <form class="arka-newsletter-form arka-ajax-contact-form">
                    <input type="hidden" name="name" value="عضو خبرنامه" />
                    <input type="hidden" name="subject" value="عضویت در خبرنامه" />
                    <input type="text" name="message" required placeholder="<?php echo esc_attr( $s['placeholder'] ); ?>" />
                    <button type="submit" class="arka-btn-primary arka-accent-bg"><?php echo esc_html( $s['btn_text'] ); ?></button>
                </form>
            </div>
        </div>
        <?php
    }
}
