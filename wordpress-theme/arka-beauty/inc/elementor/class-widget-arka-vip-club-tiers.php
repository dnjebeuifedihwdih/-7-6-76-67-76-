<?php
/**
 * Arka Micro Widget #43: VIP Loyalty Club Tiers
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Vip_Club_Tiers extends Arka_Base_Widget {
    public function get_name() { return 'arka_vip_club_tiers'; }
    public function get_title() { return esc_html__( 'کارت‌های باشگاه مشتریان (VIP)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-price-table'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'سطوح باشگاه مشتریان' ] );
        $this->add_control( 'heading', [ 'label' => 'تیتر بخش', 'type' => Controls_Manager::TEXT, 'default' => 'مزایای باشگاه مشتریان آرکا بیوتی' ] );
        $rep = new Repeater();
        $rep->add_control( 'tier', [ 'label' => 'نام سطح', 'type' => Controls_Manager::TEXT, 'default' => 'سطح رز گلد' ] );
        $rep->add_control( 'perk', [ 'label' => 'مزیت اصلی', 'type' => Controls_Manager::TEXT, 'default' => '۱۰٪ کش‌بک + ارسال رایگان دائمی' ] );
        $this->add_control(
            'tiers',
            [
                'label'       => 'سطوح',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ tier }}}',
                'default'     => [
                    [ 'tier' => 'عضویت پایه نقره‌ای', 'perk' => '۵٪ امتیاز در هر خرید و هدیه تولد' ],
                    [ 'tier' => 'سطح ویژه رزگلد', 'perk' => '۱۰٪ کش‌بک نقدی و دسترسی زودهنگام به تخفیف‌ها' ],
                    [ 'tier' => 'سطح الماس VIP', 'perk' => 'ارسال اکسپرس رایگان همیشگی + سمپل هدیه ماهانه' ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-vip-card', '#B8156B' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $list = ! empty( $s['tiers'] ) && is_array( $s['tiers'] ) ? $s['tiers'] : [];
        ?>
        <section class="arka-vip-section">
            <div class="arka-container">
                <div class="arka-section-head">
                    <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                </div>
                <div class="arka-reviews-grid">
                    <?php foreach ( $list as $it ) : ?>
                        <div class="arka-vip-card arka-review-card arka-micro-box">
                            <span class="arka-eyebrow arka-accent-text"><?php echo esc_html( $it['tier'] ); ?></span>
                            <p class="arka-review-quote"><?php echo esc_html( $it['perk'] ); ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
