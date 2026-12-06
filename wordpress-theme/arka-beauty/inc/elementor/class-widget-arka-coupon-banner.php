<?php
/**
 * Arka Micro Widget #27: Click-to-Copy Coupon Gift Banner (Demo 2 Style)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Coupon_Banner extends Arka_Base_Widget {
    public function get_name() { return 'arka_coupon_banner'; }
    public function get_title() { return esc_html__( 'بنر کد تخفیف و ارسال رایگان (کپی با یک کلیک)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-price-list'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات کد تخفیف' ] );
        $this->add_control( 'badge', [ 'label' => 'برچسب بالای تیتر', 'type' => Controls_Manager::TEXT, 'default' => 'پیشنهاد شگفت‌انگیز · فرصت محدود' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر اصلی', 'type' => Controls_Manager::TEXT, 'default' => '۳۰۰٬۰۰۰ تومان تخفیف + ارسال رایگان' ] );
        $this->add_control( 'subtitle', [ 'label' => 'توضیح شرط سفارش', 'type' => Controls_Manager::TEXT, 'default' => 'ویژه سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان در سبد خرید ووکامرس' ] );
        $this->add_control( 'coupon_code', [ 'label' => 'کد تخفیف', 'type' => Controls_Manager::TEXT, 'default' => 'GIFT300' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-d2-gift-banner', '#E11D6C' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-container">
            <div class="arka-d2-gift-banner arka-micro-box">
                <div class="arka-d2-gift-copy">
                    <span class="arka-d2-gift-badge"><?php echo esc_html( $s['badge'] ); ?></span>
                    <h2><?php echo esc_html( $s['title'] ); ?></h2>
                    <p><?php echo esc_html( $s['subtitle'] ); ?></p>
                </div>
                <button type="button" class="arka-coupon-copy-btn" data-coupon="<?php echo esc_attr( $s['coupon_code'] ); ?>">
                    <strong dir="ltr"><?php echo esc_html( $s['coupon_code'] ); ?></strong>
                    <span>کپی کد تخفیف</span>
                </button>
            </div>
        </div>
        <?php
    }
}
