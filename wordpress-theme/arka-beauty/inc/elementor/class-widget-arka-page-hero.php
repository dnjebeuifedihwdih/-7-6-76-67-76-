<?php
/**
 * Arka Studio Widget: Standard Page Hero & Structured Content Blocks (About, Terms, Shipping, Privacy)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Page_Hero extends Widget_Base {

    public function get_name() {
        return 'arka_page_hero';
    }

    public function get_title() {
        return esc_html__( 'هدر برگه استاندارد و باکس‌های محتوا (درباره ما/قوانین/ارسال)', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-document-file';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_page_header',
            [
                'label' => esc_html__( 'سربرگ و معرفی صفحه', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'kicker',
            [
                'label'   => esc_html__( 'برچسب بالای تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'آرکا استادیو',
            ]
        );

        $this->add_control(
            'title',
            [
                'label'   => esc_html__( 'تیتر اصلی برگه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'درباره فروشگاه آرایشی و مراقبتی آرکا بیوتی',
            ]
        );

        $this->add_control(
            'lead',
            [
                'label'   => esc_html__( 'پاراگراف معرفی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'تضمین اصالت، ارسال سریع و مشاوره علمی پوست در تمامی مراحل خرید.',
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'block_title',
            [
                'label'   => esc_html__( 'عنوان بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'ضمانت اصالت و سلامت کالا',
            ]
        );
        $rep->add_control(
            'block_body',
            [
                'label'   => esc_html__( 'متن توضیحات', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'تمام محصولات از تامین‌کنندگان رسمی همراه با برچسب اصالت و تاریخ انقضای معتبر عرضه می‌شوند.',
            ]
        );

        $this->add_control(
            'blocks',
            [
                'label'       => esc_html__( 'کارت‌های محتوای صفحه', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ block_title }}}',
                'default'     => [
                    [
                        'block_title' => 'اصالت صددرصدی و بچ‌کد معتبر',
                        'block_body'  => 'تمامی محصولات با ضمانت اصالت و امکان استعلام تاریخ تولید از برند اصلی عرضه می‌گردند.',
                    ],
                    [
                        'block_title' => 'ارسال سریع و بسته‌بندی ایمن',
                        'block_body'  => 'ارسال روزانه در تهران با پیک اختصاصی و ارسال سراسری به تمام استان‌ها با پست پیشتاز و تیپاکس.',
                    ],
                    [
                        'block_title' => '۷ روز ضمانت بازگشت کالا',
                        'block_body'  => 'امکان تعویض یا مرجوع کردن سفارش تا ۷ روز کاری پس از تحویل در صورت پلمپ بودن بسته.',
                    ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s      = $this->get_settings_for_display();
        $blocks = ! empty( $s['blocks'] ) && is_array( $s['blocks'] ) ? $s['blocks'] : [];
        ?>
        <section class="arka-page-hero-section">
            <div class="arka-container">
                <div class="arka-page-hero-box">
                    <?php if ( ! empty( $s['kicker'] ) ) : ?>
                        <span class="arka-eyebrow"><?php echo esc_html( $s['kicker'] ); ?></span>
                    <?php endif; ?>
                    <h1 class="arka-page-hero-title"><?php echo esc_html( $s['title'] ); ?></h1>
                    <?php if ( ! empty( $s['lead'] ) ) : ?>
                        <p class="arka-page-hero-lead"><?php echo esc_html( $s['lead'] ); ?></p>
                    <?php endif; ?>
                </div>

                <?php if ( ! empty( $blocks ) ) : ?>
                    <div class="arka-page-blocks-grid">
                        <?php foreach ( $blocks as $blk ) : ?>
                            <article class="arka-page-info-block">
                                <h3><?php echo esc_html( $blk['block_title'] ); ?></h3>
                                <p><?php echo esc_html( $blk['block_body'] ); ?></p>
                            </article>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>
            </div>
        </section>
        <?php
    }
}
