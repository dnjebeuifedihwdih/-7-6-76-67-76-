<?php
/**
 * Arka Micro Widget #48: Brand Statistics & Milestones Counter Cards
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Info_Stat_Cards extends Arka_Base_Widget {
    public function get_name() { return 'arka_info_stat_cards'; }
    public function get_title() { return esc_html__( 'کارت‌های آمار و افتخارات فروشگاه', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-counter'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'آیتم‌های آماری' ] );
        $rep = new Repeater();
        $rep->add_control( 'num', [ 'label' => 'عدد شاخص', 'type' => Controls_Manager::TEXT, 'default' => '+۴۸٬۰۰۰' ] );
        $rep->add_control( 'label', [ 'label' => 'توضیح', 'type' => Controls_Manager::TEXT, 'default' => 'مشتری راضی در سراسر ایران' ] );
        $this->add_control(
            'stats',
            [
                'label'       => 'آمارها',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ num }}} — {{{ label }}}',
                'default'     => [
                    [ 'num' => '۱۰۰٪', 'label' => 'ضمانت اصالت و بچ‌کد معتبر' ],
                    [ 'num' => '۲ ساعت', 'label' => 'ارسال اکسپرس داخل تهران' ],
                    [ 'num' => '۷ روز', 'label' => 'ضمانت بی‌قید و شرط بازگشت کالا' ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-stat-card', '#B8156B' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $list = ! empty( $s['stats'] ) && is_array( $s['stats'] ) ? $s['stats'] : [];
        ?>
        <div class="arka-container">
            <div class="arka-reviews-grid">
                <?php foreach ( $list as $st ) : ?>
                    <div class="arka-stat-card arka-review-card arka-micro-box" style="text-align:center;">
                        <div class="arka-stat-num arka-accent-text tabular-nums"><?php echo esc_html( $st['num'] ); ?></div>
                        <p class="arka-review-quote" style="margin:0;"><?php echo esc_html( $st['label'] ); ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <?php
    }
}
