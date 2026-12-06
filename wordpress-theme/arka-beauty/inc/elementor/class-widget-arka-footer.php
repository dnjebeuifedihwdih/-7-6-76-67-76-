<?php
/**
 * Arka Studio Widget: Customizable Footer with Real eNAMAD, ZarinPlus & Zibal Trust Badges
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Footer extends Widget_Base {

    public function get_name() {
        return 'arka_footer';
    }

    public function get_title() {
        return esc_html__( 'فوتر اختصاصی + نماد اعتماد (اینماد/زرین‌پلاس/زیبال)', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-footer';
    }

    public function get_categories() {
        return [ 'arka-studio-hf', 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_footer_brand',
            [
                'label' => esc_html__( 'اطلاعات فروشگاه و ظاهر فوتر', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'demo_style',
            [
                'label'   => esc_html__( 'سبک فوتر دمو', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'demo3',
                'options' => [
                    'demo1' => esc_html__( 'آرکا بیوتی ۱ (فوتر تیره چندستونه)', 'arka-beauty' ),
                    'demo2' => esc_html__( 'آرکا بیوتی ۲ (فوتر گرد شناور)', 'arka-beauty' ),
                    'demo3' => esc_html__( 'آرکا بیوتی ۳ (فوتر شیشه‌ای ظریف)', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'brand_name',
            [
                'label'   => esc_html__( 'نام فروشگاه در فوتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'آرکا بیوتی ۳',
            ]
        );

        $this->add_control(
            'about_heading',
            [
                'label'   => esc_html__( 'تیتر معرفی فروشگاه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'خرید لوازم آرایشی و بهداشتی با ضمانت اصالت',
            ]
        );

        $this->add_control(
            'about_text',
            [
                'label'   => esc_html__( 'توضیحات درباره فروشگاه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'فروشگاه اینترنتی آرکا بیوتی عرضه‌کننده تخصصی سرم‌های پوست، لوازم آرایشی اصل و عطرهای ماندگار با ارسال سریع به سراسر ایران است.',
            ]
        );

        $this->add_control(
            'phone',
            [
                'label'   => esc_html__( 'تلفن پشتیبانی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '۰۲۱-۲۲۶۵۴۹۱۰',
            ]
        );

        $this->add_control(
            'email',
            [
                'label'   => esc_html__( 'ایمیل پشتیبانی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'info@arkabeauty.ir',
            ]
        );

        $this->add_control(
            'copyright_text',
            [
                'label'   => esc_html__( 'متن کپی‌رایت پایین فوتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'تمامی حقوق مادی و معنوی این فروشگاه متعلق به آرکا بیوتی است · © ۱۴۰۵',
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_footer_links',
            [
                'label' => esc_html__( 'لینک‌های صفحات استاندارد', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'title',
            [
                'label'   => esc_html__( 'عنوان صفحه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'درباره ما',
            ]
        );
        $rep->add_control(
            'link',
            [
                'label'   => esc_html__( 'لینک', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '/about/' ],
            ]
        );

        $this->add_control(
            'links_list',
            [
                'label'       => esc_html__( 'لیست لینک‌ها', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [ 'title' => 'درباره ما', 'link' => [ 'url' => '/about/' ] ],
                    [ 'title' => 'تماس با ما', 'link' => [ 'url' => '/contact/' ] ],
                    [ 'title' => 'سوالات متداول', 'link' => [ 'url' => '/faq/' ] ],
                    [ 'title' => 'پیگیری سفارش', 'link' => [ 'url' => '/track-order/' ] ],
                    [ 'title' => 'رویه‌های ارسال و مرجوعی', 'link' => [ 'url' => '/shipping-returns/' ] ],
                    [ 'title' => 'قوانین و حریم خصوصی', 'link' => [ 'url' => '/terms/' ] ],
                ],
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_trust_badges',
            [
                'label' => esc_html__( 'تصاویر نماد اعتماد (اینماد، زرین‌پلاس، زیبال)', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'enamad_img',
            [
                'label'   => esc_html__( 'تصویر اینماد (eNAMAD)', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/enamad_trust_badge_1796574830764.jpg' ],
            ]
        );
        $this->add_control(
            'zarinplus_img',
            [
                'label'   => esc_html__( 'تصویر زرین‌پلاس', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/zarinplus_gateway_badge_1796574829889.jpg' ],
            ]
        );
        $this->add_control(
            'zibal_img',
            [
                'label'   => esc_html__( 'تصویر زیبال', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/zibal_gateway_badge_1796574831409.jpg' ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s          = $this->get_settings_for_display();
        $style      = ! empty( $s['demo_style'] ) ? sanitize_key( $s['demo_style'] ) : 'demo3';
        $links_list = ! empty( $s['links_list'] ) && is_array( $s['links_list'] ) ? $s['links_list'] : [];
        $badges     = [
            [
                'label' => 'اینماد',
                'url'   => ! empty( $s['enamad_img']['url'] ) ? $s['enamad_img']['url'] : ARKA_THEME_URI . '/assets/images/enamad_trust_badge_1796574830764.jpg',
            ],
            [
                'label' => 'زرین‌پلاس',
                'url'   => ! empty( $s['zarinplus_img']['url'] ) ? $s['zarinplus_img']['url'] : ARKA_THEME_URI . '/assets/images/zarinplus_gateway_badge_1796574829889.jpg',
            ],
            [
                'label' => 'زیبال',
                'url'   => ! empty( $s['zibal_img']['url'] ) ? $s['zibal_img']['url'] : ARKA_THEME_URI . '/assets/images/zibal_gateway_badge_1796574831409.jpg',
            ],
        ];
        ?>
        <footer class="arka-footer arka-footer-<?php echo esc_attr( $style ); ?>">
            <div class="arka-container arka-footer-card">
                <div class="arka-footer-grid">
                    <div class="arka-footer-about">
                        <p class="arka-footer-brand"><?php echo esc_html( $s['brand_name'] ); ?></p>
                        <h4><?php echo esc_html( $s['about_heading'] ); ?></h4>
                        <p class="arka-footer-desc"><?php echo esc_html( $s['about_text'] ); ?></p>
                        <div class="arka-footer-meta">
                            <span dir="ltr"><?php echo esc_html( $s['phone'] ); ?></span>
                            <span><?php echo esc_html( $s['email'] ); ?></span>
                        </div>
                    </div>

                    <div class="arka-footer-links">
                        <h4>دسترسی سریع و صفحات</h4>
                        <ul>
                            <?php foreach ( $links_list as $lnk ) : ?>
                                <li><a href="<?php echo esc_url( $lnk['link']['url'] ?? '#' ); ?>"><?php echo esc_html( $lnk['title'] ); ?></a></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>

                    <div class="arka-footer-trust">
                        <h4>نمادهای اعتماد و درگاه پرداخت</h4>
                        <div class="arka-trust-badges-row">
                            <?php foreach ( $badges as $badge ) : ?>
                                <div class="arka-trust-badge-tile">
                                    <div class="arka-trust-badge-imgbox">
                                        <img src="<?php echo esc_url( $badge['url'] ); ?>" alt="<?php echo esc_attr( $badge['label'] ); ?>" loading="lazy" />
                                    </div>
                                    <span><?php echo esc_html( $badge['label'] ); ?></span>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>

                <div class="arka-footer-bottom">
                    <p><?php echo esc_html( $s['copyright_text'] ); ?></p>
                </div>
            </div>
        </footer>
        <?php
    }
}
