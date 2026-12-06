<?php
/**
 * Arka Micro Widget #29: 4-Column Store Trust Strip
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Trust_Strip extends Arka_Base_Widget {
    public function get_name() { return 'arka_trust_strip'; }
    public function get_title() { return esc_html__( 'نوار ۴ ستونه ضمانت اصالت و ارسال سریع', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-check-circle-o'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'آیتم‌های اعتماد' ] );
        $rep = new Repeater();
        $rep->add_control( 'title', [ 'label' => 'تیتر', 'type' => Controls_Manager::TEXT, 'default' => 'ضمانت ۱۰۰٪ اصالت' ] );
        $rep->add_control( 'sub', [ 'label' => 'توضیح', 'type' => Controls_Manager::TEXT, 'default' => 'بچ‌کد معتبر و هولوگرام' ] );
        $rep->add_control( 'badge', [ 'label' => 'نماد کوتاه', 'type' => Controls_Manager::TEXT, 'default' => '✓' ] );
        $this->add_control(
            'items',
            [
                'label'       => 'مزایا',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [ 'title' => 'ارسال سریع به سراسر ایران', 'sub' => 'رایگان بالای ۲٬۵۰۰٬۰۰۰ تومان', 'badge' => 'ارسال' ],
                    [ 'title' => 'ضمانت ۱۰۰٪ اصالت کالا', 'sub' => 'هولوگرام رسمی و تاریخ انقضای تازه', 'badge' => 'اصالت' ],
                    [ 'title' => '۷ روز ضمانت بازگشت کالا', 'sub' => 'در صورت باز نشدن پلمپ بهداشتی', 'badge' => '۷ روز' ],
                    [ 'title' => 'درگاه امن شاپرک و قسطی', 'sub' => 'زرین‌پلاس، زیبال و پرداخت در محل', 'badge' => 'امن' ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-trust-strip-wrap', '#C81E3D' );
    }

    protected function render() {
        $s     = $this->get_settings_for_display();
        $items = ! empty( $s['items'] ) && is_array( $s['items'] ) ? $s['items'] : [];
        ?>
        <section class="arka-trust-strip-section">
            <div class="arka-container">
                <div class="arka-trust-strip-wrap arka-micro-box">
                    <?php foreach ( $items as $it ) : ?>
                        <div class="arka-trust-strip-item">
                            <span class="arka-trust-icon-pill arka-accent-text"><?php echo esc_html( $it['badge'] ); ?></span>
                            <div>
                                <strong><?php echo esc_html( $it['title'] ); ?></strong>
                                <span><?php echo esc_html( $it['sub'] ); ?></span>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
