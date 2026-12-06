<?php
/**
 * Arka Micro Widget #20: Account / Login Button
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Account_Button extends Arka_Base_Widget {
    public function get_name() { return 'arka_account_button'; }
    public function get_title() { return esc_html__( 'دکمه ورود و حساب کاربری', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-user-circle-o'; }
    public function get_categories() { return [ 'arka-studio-hf', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات دکمه' ] );
        $this->add_control( 'label_guest', [ 'label' => 'متن برای کاربر مهمان', 'type' => Controls_Manager::TEXT, 'default' => 'ورود / ثبت‌نام' ] );
        $this->add_control( 'label_member', [ 'label' => 'متن برای کاربر واردشده', 'type' => Controls_Manager::TEXT, 'default' => 'حساب کاربری من' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-hd-btn-outline', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
        $txt = is_user_logged_in() ? $s['label_member'] : $s['label_guest'];
        ?>
        <a href="<?php echo esc_url( $url ); ?>" class="arka-hd-btn-outline arka-micro-box"><?php echo esc_html( $txt ); ?></a>
        <?php
    }
}
