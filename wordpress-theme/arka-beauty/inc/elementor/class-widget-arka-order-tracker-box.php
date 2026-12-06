<?php
/**
 * Arka Micro Widget #47: Standalone Live WooCommerce Order Tracking Box
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Order_Tracker_Box extends Arka_Base_Widget {
    public function get_name() { return 'arka_order_tracker_box'; }
    public function get_title() { return esc_html__( 'باکس مستقل پیگیری سفارش ووکامرس', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-search-results'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'متن راهنما' ] );
        $this->add_control( 'title', [ 'label' => 'تیتر باکس', 'type' => Controls_Manager::TEXT, 'default' => 'پیگیری آنلاین وضعیت سفارش' ] );
        $this->add_control( 'note', [ 'label' => 'توضیح', 'type' => Controls_Manager::TEXT, 'default' => 'کد سفارش ووکامرس و موبایل یا ایمیل خود را وارد کنید.' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-form-box-card', '#B8156B' );
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <div class="arka-form-box-card arka-micro-box" style="max-width:560px; margin:0 auto;">
            <form class="arka-ajax-track-form">
                <h3><?php echo esc_html( $s['title'] ); ?></h3>
                <p class="arka-form-note"><?php echo esc_html( $s['note'] ); ?></p>
                <div class="arka-field-group">
                    <label>شماره سفارش</label>
                    <input type="text" name="order_id" required placeholder="مثال: 1042" />
                </div>
                <div class="arka-field-group">
                    <label>ایمیل یا شماره موبایل صورتحساب</label>
                    <input type="text" name="contact" required placeholder="09120000000" />
                </div>
                <button type="submit" class="arka-btn-primary arka-accent-bg">استعلام وضعیت</button>
                <div class="arka-form-feedback" aria-live="polite"></div>
            </form>
        </div>
        <?php
    }
}
