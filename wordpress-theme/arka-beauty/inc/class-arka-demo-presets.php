<?php
/**
 * Arka Demo Presets — Full Catalog, Stories, Journal Articles, Elementor Header/Footer & 9 Standard Pages per Demo
 *
 * Generates tailored configurations for Demo 1 (آرکا بیوتی ۱), Demo 2 (آرکا بیوتی ۲),
 * and Demo 3 (آرکا بیوتی ۳) using our 50 custom Arka Studio Elementor widgets.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

class Arka_Demo_Presets {

    private static function uid( $seed ) {
        return substr( md5( $seed ), 0, 7 );
    }

    private static function img_url( $filename ) {
        return ARKA_THEME_URI . '/assets/images/' . ltrim( $filename, '/' );
    }

    private static function wrap_widget( $seed, $widget_type, array $settings ) {
        return [
            'id'       => self::uid( $seed . '_sec' ),
            'elType'   => 'section',
            'isInner'  => false,
            'settings' => [
                'layout'        => 'full_width',
                'gap'           => 'no',
                'content_width' => [ 'unit' => 'px', 'size' => 1400 ],
                'padding'       => [ 'unit' => 'px', 'top' => '0', 'right' => '0', 'bottom' => '0', 'left' => '0', 'isLinked' => true ],
            ],
            'elements' => [
                [
                    'id'       => self::uid( $seed . '_col' ),
                    'elType'   => 'column',
                    'isInner'  => false,
                    'settings' => [
                        '_column_size' => 100,
                        'padding'      => [ 'unit' => 'px', 'top' => '0', 'right' => '0', 'bottom' => '0', 'left' => '0', 'isLinked' => true ],
                    ],
                    'elements' => [
                        [
                            'id'         => self::uid( $seed . '_wdg' ),
                            'elType'     => 'widget',
                            'widgetType' => $widget_type,
                            'settings'   => $settings,
                            'elements'   => [],
                        ],
                    ],
                ],
            ],
        ];
    }

    public static function get_demo_config( $demo ) {
        $demo = Arka_Demo_DB::normalize_demo( $demo );

        if ( 'demo1' === $demo ) {
            return self::build_demo1();
        }
        if ( 'demo2' === $demo ) {
            return self::build_demo2();
        }
        return self::build_demo3();
    }

    public static function get_preset_products( $demo, $limit = 8 ) {
        $config   = self::get_demo_config( $demo );
        $products = ! empty( $config['products'] ) && is_array( $config['products'] ) ? $config['products'] : [];
        return array_slice( $products, 0, max( 1, absint( $limit ) ) );
    }

    public static function get_preset_product_by_key( $demo, $key ) {
        $products = self::get_preset_products( $demo, 24 );
        foreach ( $products as $p ) {
            if ( isset( $p['key'] ) && $p['key'] === $key ) {
                return $p;
            }
        }
        return ! empty( $products[0] ) ? $products[0] : null;
    }

    public static function render_preset_product_card( array $p, $demo, $extra_class = '', $show_swatches = true ) {
        $img_url  = self::img_url( $p['img'] );
        $reg      = ! empty( $p['regular'] ) ? (float) $p['regular'] : 0;
        $sale     = ! empty( $p['sale'] ) ? (float) $p['sale'] : $reg;
        $disc_pct = ( $reg > $sale && $reg > 0 ) ? (int) round( ( ( $reg - $sale ) / $reg ) * 100 ) : 0;
        $shades   = ! empty( $p['shades'] ) && is_array( $p['shades'] ) ? $p['shades'] : [];
        $shop_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );

        $qv_payload = [
            'key'     => $p['key'] ?? '',
            'demo'    => $demo,
            'name'    => $p['title'],
            'image'   => $img_url,
            'volume'  => $p['volume'] ?? '۳۰ میلی‌لیتر',
            'shades'  => $shades,
            'desc'    => $p['desc'] ?? '',
            'price'   => arka_to_persian_digits( number_format( $sale ) ) . ' تومان',
            'regular' => $reg > $sale ? arka_to_persian_digits( number_format( $reg ) ) . ' تومان' : '',
            'url'     => $shop_url,
        ];
        ?>
        <article class="arka-prod-card <?php echo esc_attr( $extra_class ); ?>">
            <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-prod-thumb">
                <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php echo esc_attr( $p['title'] ); ?>" loading="lazy" />
                <?php if ( $disc_pct > 0 ) : ?>
                    <span class="arka-prod-badge tabular-nums"><?php echo esc_html( arka_to_persian_digits( $disc_pct ) ); ?>٪ تخفیف</span>
                <?php endif; ?>
            </a>

            <div class="arka-prod-body">
                <h3 class="arka-prod-title"><a href="<?php echo esc_url( $shop_url ); ?>"><?php echo esc_html( $p['title'] ); ?></a></h3>

                <?php if ( $show_swatches && ! empty( $shades ) ) : ?>
                    <div class="arka-prod-swatches">
                        <?php foreach ( array_slice( $shades, 0, 4 ) as $sh ) : ?>
                            <span class="arka-swatch-dot" style="background-color: <?php echo esc_attr( $sh['hex'] ?? '#C81E3D' ); ?>;" title="<?php echo esc_attr( $sh['name'] ?? '' ); ?>"></span>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>

                <div class="arka-prod-price-row">
                    <div class="arka-prod-price tabular-nums">
                        <?php if ( $reg > $sale ) : ?>
                            <del><?php echo esc_html( arka_to_persian_digits( number_format( $reg ) ) ); ?></del>
                        <?php endif; ?>
                        <ins><?php echo esc_html( arka_to_persian_digits( number_format( $sale ) ) ); ?> تومان</ins>
                    </div>
                    <div class="arka-prod-btns">
                        <button type="button" class="arka-quickview-btn" data-preset-qv="<?php echo esc_attr( wp_json_encode( $qv_payload, JSON_UNESCAPED_UNICODE ) ); ?>">نمایش</button>
                        <button type="button" class="arka-add-cart-btn arka-preset-add-btn" data-preset-key="<?php echo esc_attr( $p['key'] ?? '' ); ?>" data-preset-demo="<?php echo esc_attr( $demo ); ?>">افزودن</button>
                    </div>
                </div>
            </div>
        </article>
        <?php
    }

    private static function build_standard_pages( $demo, $brand_name ) {
        $about_blocks = [
            [
                'block_title' => 'ضمانت اصالت و بچ‌کد قابل استعلام',
                'block_body'  => sprintf( 'تمامی کالاهای ارائه‌شده در %s مستقیماً از تامین‌کنندگان رسمی همراه با هولوگرام اصالت و تاریخ انقضای معتبر عرضه می‌شوند.', $brand_name ),
            ],
            [
                'block_title' => 'مشاوره علمی پیش از خرید',
                'block_body'  => 'تیم مشاورین پوست و موی آرکا پیش از ثبت سفارش شما را در انتخاب سرم، ضدآفتاب و روتین مناسب تیپ پوستی‌تان راهنمایی می‌کنند.',
            ],
            [
                'block_title' => 'ارسال سریع و بسته‌بندی ایمن',
                'block_body'  => 'تحویل اکسپرس در تهران طی ۲ تا ۴ ساعت و ارسال ایمن و ضربه‌گیر به سراسر ایران با پست پیشتاز و تیپاکس.',
            ],
        ];

        $shipping_blocks = [
            [
                'block_title' => 'ارسال اکسپرس تهران و کرج',
                'block_body'  => 'سفارش‌های ثبت‌شده تا ساعت ۱۶ در همان روز کاری با پیک اختصاصی ارسال می‌شوند. برای سفارش‌های بالای ۲ میلیون تومان ارسال رایگان است.',
            ],
            [
                'block_title' => 'ارسال سراسری با پست پیشتاز و تیپاکس',
                'block_body'  => 'بسته‌بندی ضدضربه برای تمام شهرهای ایران انجام شده و کد رهگیری بلافاصله پس از تحویل به پست پیامک می‌شود.',
            ],
            [
                'block_title' => 'ضمانت ۷ روزه بازگشت کالا',
                'block_body'  => 'تا ۷ روز کاری پس از تحویل، در صورت مغایرت کالا یا باز نشدن پلمپ بهداشتی می‌توانید درخواست مرجوعی و عودت کامل وجه ثبت کنید.',
            ],
        ];

        $terms_blocks = [
            [
                'block_title' => 'حریم خصوصی و محرمانگی اطلاعات',
                'block_body'  => 'شماره تماس، نشانی و سوابق سفارش مشتریان صرفاً جهت پردازش و ارسال مرسوله استفاده شده و به هیچ عنوان در اختیار اشخاص ثالث قرار نمی‌گیرد.',
            ],
            [
                'block_title' => 'درگاه پرداخت امن بانکی',
                'block_body'  => 'کلیه تراکنش‌ها از طریق درگاه‌های رسمی شاپرک (زرین‌پلاس و زیبال) و نماد اعتماد الکترونیکی اینماد انجام می‌پذیرد.',
            ],
            [
                'block_title' => 'قوانین لغو و تغییر زمان ارسال',
                'block_body'  => 'پیش از ارسال مرسوله از انبار، امکان لغو یا ویرایش آدرس سفارش از طریق حساب کاربری یا پشتیبانی تلفنی فراهم است.',
            ],
        ];

        return [
            'shop'        => [
                'title'      => $brand_name . ' — فروشگاه و کاتالوگ محصولات',
                'slug'       => $demo . '-shop',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_shop_hero',
                        'arka_page_hero',
                        [
                            'kicker' => $brand_name,
                            'title'  => 'فروشگاه کامل محصولات آرایشی و مراقبت پوست',
                            'lead'   => 'تمامی محصولات منتخب این دمو متصل به ووکامرس و قابل ویرایش با ۵۰ المان المنتور هستند.',
                            'blocks' => [],
                        ]
                    ),
                    self::wrap_widget( $demo . '_shop_toolbar', 'arka_shop_toolbar', [] ),
                    self::wrap_widget(
                        $demo . '_shop_grid',
                        'arka_product_carousel',
                        [
                            'heading'        => 'کاتالوگ کامل محصولات ' . $brand_name,
                            'display_mode'   => 'clean_grid',
                            'query_type'     => 'all',
                            'posts_per_page' => 12,
                            'columns'        => '4',
                            'show_swatches'  => 'yes',
                        ]
                    ),
                ],
            ],
            'about'       => [
                'title'      => 'درباره ما — ' . $brand_name,
                'slug'       => $demo . '-about',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_about_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'داستان و ارزش‌های برند',
                            'title'  => 'درباره فروشگاه تخصصی ' . $brand_name,
                            'lead'   => 'آرکا بیوتی با هدف دسترسی آسان به محصولات آرایشی و مراقبتی اصل، فرمولاسیون علمی و تجربه خرید مدرن شکل گرفته است.',
                            'blocks' => $about_blocks,
                        ]
                    ),
                    self::wrap_widget( $demo . '_about_stats', 'arka_info_stat_cards', [] ),
                    self::wrap_widget( $demo . '_about_trust', 'arka_trust_strip', [] ),
                    self::wrap_widget(
                        $demo . '_about_reviews',
                        'arka_reviews_ugc',
                        [
                            'heading' => 'نگاه مشتریان به کیفیت ' . $brand_name,
                        ]
                    ),
                ],
            ],
            'contact'     => [
                'title'      => 'تماس با ما — ' . $brand_name,
                'slug'       => $demo . '-contact',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_contact_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'پشتیبانی سریع',
                            'title'  => 'تماس با کارشناسان ' . $brand_name,
                            'lead'   => 'سوالی درباره روتین پوستی، اصالت کالا یا پیگیری مرسوله دارید؟ از فرم زیر برای ما بنویسید.',
                            'blocks' => [],
                        ]
                    ),
                    self::wrap_widget(
                        $demo . '_contact_form',
                        'arka_contact_form',
                        [
                            'form_mode' => 'contact',
                            'heading'   => 'ارتباط مستقیم و مشاوره رایگان پوست',
                        ]
                    ),
                    self::wrap_widget( $demo . '_contact_badges', 'arka_trust_badges_bar', [] ),
                ],
            ],
            'faq'         => [
                'title'      => 'سوالات متداول — ' . $brand_name,
                'slug'       => $demo . '-faq',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_faq_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'راهنمای مشتریان',
                            'title'  => 'سوالات متداول خرید و ارسال',
                            'lead'   => 'پاسخ سریع‌ترین پرسش‌ها درباره اصالت کالا، روش‌های پرداخت و ضمانت ۷ روزه بازگشت وجه.',
                            'blocks' => [],
                        ]
                    ),
                    self::wrap_widget(
                        $demo . '_faq_list',
                        'arka_faq',
                        [
                            'heading' => 'پرسش‌های پرتکرار فروشگاه',
                        ]
                    ),
                ],
            ],
            'shipping'    => [
                'title'      => 'رویه‌های ارسال و مرجوعی — ' . $brand_name,
                'slug'       => $demo . '-shipping-returns',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_shipping_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'لجستیک و خدمات پس از فروش',
                            'title'  => 'رویه‌های ارسال سریع و ضمانت ۷ روزه مرجوعی',
                            'lead'   => 'تمامی مرسولات قبل از بسته‌بندی با حباب‌ضربه‌گیر کنترل و بیمه می‌شوند تا سالم به دست شما برسند.',
                            'blocks' => $shipping_blocks,
                        ]
                    ),
                    self::wrap_widget( $demo . '_shipping_trust', 'arka_trust_strip', [] ),
                ],
            ],
            'terms'       => [
                'title'      => 'قوانین و حریم خصوصی — ' . $brand_name,
                'slug'       => $demo . '-terms',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_terms_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'شفافیت و امنیت',
                            'title'  => 'قوانین و مقررات و حریم خصوصی کاربران',
                            'lead'   => 'حفظ امنیت اطلاعات شخصی و شفافیت کامل در شرایط خرید اولویت اصلی ' . $brand_name . ' است.',
                            'blocks' => $terms_blocks,
                        ]
                    ),
                    self::wrap_widget( $demo . '_terms_badges', 'arka_trust_badges_bar', [] ),
                ],
            ],
            'track-order' => [
                'title'      => 'پیگیری سفارش — ' . $brand_name,
                'slug'       => $demo . '-track-order',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_track_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'اتصال زنده به ووکامرس',
                            'title'  => 'پیگیری وضعیت سفارش',
                            'lead'   => 'کد سفارش و شماره موبایل ثبت‌شده هنگام خرید را وارد کنید تا وضعیت لحظه‌ای بسته‌بندی و ارسال نمایش داده شود.',
                            'blocks' => [],
                        ]
                    ),
                    self::wrap_widget( $demo . '_track_box', 'arka_order_tracker_box', [] ),
                ],
            ],
            'journal'     => [
                'title'      => 'مجله زیبایی — ' . $brand_name,
                'slug'       => $demo . '-journal',
                'elements'   => [
                    self::wrap_widget(
                        $demo . '_journal_hero',
                        'arka_page_hero',
                        [
                            'kicker' => 'آموزش و ترندهای آرایشی',
                            'title'  => 'مجله تخصصی زیبایی ' . $brand_name,
                            'lead'   => 'مقالات علمی درباره ترکیبات مراقبت پوست، روتین‌های شبانه و راهنمای انتخاب محصولات.',
                            'blocks' => [],
                        ]
                    ),
                    self::wrap_widget( $demo . '_journal_featured', 'arka_journal_hero_card', [] ),
                    self::wrap_widget(
                        $demo . '_journal_grid',
                        'arka_journal',
                        [
                            'heading'    => 'تازه‌ترین مقالات تخصصی',
                            'post_count' => 8,
                        ]
                    ),
                ],
            ],
        ];
    }

    private static function build_demo1() {
        $brand = 'آرکا بیوتی ۱';
        $nav   = [
            [ 'label' => 'محصولات پوستی', 'url' => [ 'url' => '#catalog' ] ],
            [ 'label' => 'روتین ۳ مرحله‌ای', 'url' => [ 'url' => '#routine' ] ],
            [ 'label' => 'برندها', 'url' => [ 'url' => '#brands' ] ],
            [ 'label' => 'مجله زیبایی', 'url' => [ 'url' => '/demo1-journal/' ] ],
            [ 'label' => 'درباره ما', 'url' => [ 'url' => '/demo1-about/' ] ],
            [ 'label' => 'تماس با ما', 'url' => [ 'url' => '/demo1-contact/' ] ],
        ];

        $footer_links = [
            [ 'title' => 'درباره ما', 'link' => [ 'url' => '/demo1-about/' ] ],
            [ 'title' => 'تماس با ما', 'link' => [ 'url' => '/demo1-contact/' ] ],
            [ 'title' => 'سوالات متداول', 'link' => [ 'url' => '/demo1-faq/' ] ],
            [ 'title' => 'پیگیری سفارش', 'link' => [ 'url' => '/demo1-track-order/' ] ],
            [ 'title' => 'رویه‌های ارسال و مرجوعی', 'link' => [ 'url' => '/demo1-shipping-returns/' ] ],
            [ 'title' => 'قوانین و حریم خصوصی', 'link' => [ 'url' => '/demo1-terms/' ] ],
        ];

        $stories = [
            [
                'title'       => 'تینت رز انار',
                'kicker'      => 'پرفروش‌ترین هفته',
                'headline'    => 'درخشش آینه‌ای و بافت سبک روغن لب انار',
                'caption'     => 'فرمولاسیون وگان با ویتامین E و هیالورونات سدیم.',
                'cover_image' => [ 'url' => self::img_url( 'hero_campaign_lip_1796501659288.jpg' ) ],
                'ring_from'   => '#C81E3D',
                'ring_to'     => '#F43F5E',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'سرم ۵ وزن هیالورونیک',
                'kicker'      => 'آبرسان عمقی',
                'headline'    => 'جذب ۷ ثانیه‌ای بدون احساس سنگینی',
                'caption'     => 'مناسب پوست‌های دهیدراته و پیش از میکاپ روزانه.',
                'cover_image' => [ 'url' => self::img_url( 'hero_campaign_skin_1796501658943.jpg' ) ],
                'ring_from'   => '#B91C1C',
                'ring_to'     => '#FB923C',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'کرم‌پودر ابریشمی',
                'kicker'      => 'پوشش ۲۴ ساعته',
                'headline'    => 'فینیش نیمه‌مات طبیعی برای انواع تناژ پوستی',
                'caption'     => 'مقاوم در برابر رطوبت با SPF20 محافظتی.',
                'cover_image' => [ 'url' => self::img_url( 'product_foundation_silk_1796501660588.jpg' ) ],
                'ring_from'   => '#991B1B',
                'ring_to'     => '#F59E0B',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'گیاهان اصیل ایرانی',
                'kicker'      => 'عصاره زعفران و رز',
                'headline'    => 'هم‌افزایی گیاه‌شناسی سنتی و علم روز پوست',
                'caption'     => 'ترکیبات ضدلک و آنتی‌اکسیدان برای شفافیت طولانی‌مدت.',
                'cover_image' => [ 'url' => self::img_url( 'story_persian_botanicals_1796501660049.jpg' ) ],
                'ring_from'   => '#7F1D1D',
                'ring_to'     => '#F43F5E',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
        ];

        $pages        = self::build_standard_pages( 'demo1', $brand );
        $pages['home'] = [
            'title'    => $brand . ' — صفحه اصلی فروشگاه',
            'slug'     => 'arka-demo1-home',
            'elements' => [
                self::wrap_widget( 'd1_stories', 'arka_stories', [ 'story_handle' => '@arkabeauty1', 'stories' => $stories ] ),
                self::wrap_widget(
                    'd1_hero',
                    'arka_hero_slider',
                    [
                        'layout_preset' => 'demo1_editorial',
                        'kicker'        => 'کالکشن منتخب آرکا بیوتی ۱',
                        'title'         => 'آرایشی اصیل با فرمولاسیون علمی مراقبت از پوست',
                        'subtitle'      => 'انتخاب تخصصی سرم‌ها، رنگ‌های لب مخملی و کرم‌پودرهای سبک با ضمانت اصالت و ارسال سریع.',
                        'cta_text'      => 'مشاهده کالکشن و خرید',
                        'hero_image'    => [ 'url' => self::img_url( 'hero_campaign_lip_1796501659288.jpg' ) ],
                        'side1_title'   => 'روتین درخشش طبیعی پوست',
                        'side1_img'     => [ 'url' => self::img_url( 'hero_campaign_skin_1796501658943.jpg' ) ],
                        'side2_title'   => 'ریمل و خط چشم ضدآب مخملی',
                        'side2_img'     => [ 'url' => self::img_url( 'hero_campaign_eye_1796501660978.jpg' ) ],
                    ]
                ),
                self::wrap_widget( 'd1_trust_strip', 'arka_trust_strip', [] ),
                self::wrap_widget( 'd1_cat_discovery', 'arka_category_discovery', [ 'heading' => 'خرید بر اساس دسته‌بندی تخصصی آرکا ۱' ] ),
                self::wrap_widget( 'd1_countdown', 'arka_countdown_banner', [ 'title' => 'فروش شگفت‌انگیز و ارسال رایگان امروز آرکا بیوتی ۱' ] ),
                self::wrap_widget(
                    'd1_products',
                    'arka_product_carousel',
                    [
                        'heading'        => 'پیشنهادهای شگفت‌انگیز و پرفروش‌ها',
                        'display_mode'   => 'classic_grid',
                        'query_type'     => 'all',
                        'posts_per_page' => 8,
                        'columns'        => '4',
                        'show_swatches'  => 'yes',
                    ]
                ),
                self::wrap_widget( 'd1_concerns', 'arka_skin_concern_filter', [ 'heading' => 'انتخاب هوشمند محصول بر اساس نیاز پوست' ] ),
                self::wrap_widget( 'd1_texture', 'arka_texture_studio', [ 'heading' => 'استودیو واقعی بافت و پیگمنت آرکا ۱' ] ),
                self::wrap_widget( 'd1_bundle', 'arka_routine_bundle', [] ),
                self::wrap_widget( 'd1_ingredients', 'arka_ingredients_spotlight', [] ),
                self::wrap_widget( 'd1_brands', 'arka_brand_spotlight', [ 'title' => 'برندهای برگزیده آرکا ۱' ] ),
                self::wrap_widget( 'd1_reviews', 'arka_reviews_ugc', [] ),
                self::wrap_widget( 'd1_journal', 'arka_journal', [ 'heading' => 'مجله زیبایی و مراقبت آرکا' ] ),
                self::wrap_widget( 'd1_faq', 'arka_faq', [] ),
                self::wrap_widget( 'd1_newsletter', 'arka_newsletter_box', [ 'title' => 'عضویت در باشگاه مشتریان آرکا بیوتی ۱ + ۱۰٪ تخفیف خرید اول' ] ),
            ],
        ];

        return [
            'demo_id'  => 'demo1',
            'brand'    => $brand,
            'header'   => [
                'demo_style'         => 'demo1',
                'brand_title'        => 'آرکا بیوتی ۱',
                'show_logo_icon'     => 'yes',
                'announcement_text'  => 'ارسال رایگان تهران برای سفارش‌های بالای ۱٬۸۰۰٬۰۰۰ تومان · کد تخفیف: ARKA1',
                'hotline_number'     => '۰۲۱-۲۲۶۵۴۹۱۰',
                'search_placeholder' => 'جستجو در محصولات، سرم‌ها و برندها...',
                'show_theme_toggle'  => '',
                'nav_items'          => $nav,
                'brand_color'        => '#C81E3D',
                'topbar_bg'          => '#171614',
            ],
            'footer'   => [
                'demo_style'     => 'demo1',
                'brand_name'     => 'آرکا بیوتی ۱',
                'about_heading'  => 'فروشگاه تخصصی آرایشی و مراقبت پوست آرکا بیوتی ۱',
                'about_text'     => 'عرضه‌کننده مستقیم برندهای برگزیده پوست، مو، عطر و میکاپ با بچ‌کد معتبر و مشاوره تخصصی.',
                'phone'          => '۰۲۱-۲۲۶۵۴۹۱۰',
                'email'          => 'support@arkabeauty.ir',
                'copyright_text' => 'تمامی حقوق برای فروشگاه آرکا بیوتی ۱ محفوظ است · © ۱۴۰۵',
                'links_list'     => $footer_links,
            ],
            'stories'  => $stories,
            'pages'    => $pages,
            'products' => [
                [
                    'key'     => 'd1_lip_oil',
                    'title'   => 'روغن لب مخملی رز انار آرکا',
                    'regular' => 1180000,
                    'sale'    => 940000,
                    'cat'     => 'آرایش لب',
                    'volume'  => '۷ میلی‌لیتر',
                    'img'     => 'prod_lip_oil_gloss_1796502503278.jpg',
                    'shades'  => [ [ 'name' => 'انار یاقوتی', 'hex' => '#C81E3D' ], [ 'name' => 'رز نود', 'hex' => '#D97783' ] ],
                    'desc'    => 'تغذیه‌کننده عمیق لب با روغن جوجوبا و هیالورونیک اسید بدون حس چسبندگی.',
                ],
                [
                    'key'     => 'd1_foundation',
                    'title'   => 'کرم‌پودر ابریشمی تنفس‌پذیر SPF20',
                    'regular' => 2350000,
                    'sale'    => 1980000,
                    'cat'     => 'آرایش صورت',
                    'volume'  => '۳۰ میلی‌لیتر',
                    'img'     => 'product_foundation_silk_1796501660588.jpg',
                    'shades'  => [ [ 'name' => 'عاجی گرم', 'hex' => '#EED4BE' ], [ 'name' => 'بژ طبیعی', 'hex' => '#DFB99B' ] ],
                    'desc'    => 'پوشش یکدست ۲۴ ساعته با فرمولاسیون غیرکومدوژنیک.',
                ],
                [
                    'key'     => 'd1_sunscreen',
                    'title'   => 'فلوئید ضدآفتاب بی‌رنگ محافظ سد پوستی',
                    'regular' => 1050000,
                    'sale'    => 890000,
                    'cat'     => 'مراقبت پوست',
                    'volume'  => '۵۰ میلی‌لیتر',
                    'img'     => 'prod_sunscreen_cream_1796502504087.jpg',
                    'shades'  => [],
                    'desc'    => 'بدون رد سفیدی و چربی اضافه، ایده‌آل برای زیر آرایش روزانه.',
                ],
                [
                    'key'     => 'd1_blush',
                    'title'   => 'رژگونه فشرده ابریشمی گلاب کاشان',
                    'regular' => 1290000,
                    'sale'    => 1040000,
                    'cat'     => 'آرایش صورت',
                    'volume'  => '۹ گرم',
                    'img'     => 'prod_blush_compact_1796502502268.jpg',
                    'shades'  => [ [ 'name' => 'هلویی گرم', 'hex' => '#E97D75' ], [ 'name' => 'توت‌پاستلی', 'hex' => '#D14F73' ] ],
                    'desc'    => 'پیگمنت بالا و بافت مخملی که روی پوست محو می‌شود.',
                ],
                [
                    'key'     => 'd1_mascara',
                    'title'   => 'ریمل حجم‌دهنده و بلندکننده کربن‌بلاک',
                    'regular' => 980000,
                    'sale'    => 790000,
                    'cat'     => 'آرایش چشم',
                    'volume'  => '۱۰ میلی‌لیتر',
                    'img'     => 'prod_mascara_liner_1796502503772.jpg',
                    'shades'  => [ [ 'name' => 'مشکی مطلق', 'hex' => '#141414' ] ],
                    'desc'    => 'فرمول ضدریزش زیر چشم با برس سیلیکونی سه‌بعدی.',
                ],
                [
                    'key'     => 'd1_hair_argan',
                    'title'   => 'اکسیر ترمیم‌کننده آرگان و کراتین مو',
                    'regular' => 1490000,
                    'sale'    => 1240000,
                    'cat'     => 'مراقبت مو',
                    'volume'  => '۱۰۰ میلی‌لیتر',
                    'img'     => 'prod_hair_argan_brushes_1796502504228.jpg',
                    'shades'  => [],
                    'desc'    => 'محافظت حرارتی تا ۲۳۰ درجه و درخشش ابریشمی موهای خشک و رنگ‌شده.',
                ],
                [
                    'key'     => 'd1_perfume',
                    'title'   => 'ادوپرفیوم زعفران سفید و رز دمشقی',
                    'regular' => 4200000,
                    'sale'    => 3650000,
                    'cat'     => 'عطر و ادکلن',
                    'volume'  => '۷۵ میلی‌لیتر',
                    'img'     => 'prod_perfume_flacon_1796502504443.jpg',
                    'shades'  => [],
                    'desc'    => 'ماندگاری و پخش بوی استثنایی با نت‌های لوکس شرقی.',
                ],
                [
                    'key'     => 'd1_serum_glow',
                    'title'   => 'سرم نیاسینامید ۱۰٪ + زینک شفاف‌کننده',
                    'regular' => 1380000,
                    'sale'    => 1120000,
                    'cat'     => 'مراقبت پوست',
                    'volume'  => '۳۰ میلی‌لیتر',
                    'img'     => 'd3_glass_hero_serum_1796507181432.jpg',
                    'shades'  => [],
                    'desc'    => 'کاهش منافذ باز، متعادل‌کننده چربی و یکدست‌کننده رنگ پوست.',
                ],
            ],
            'posts'    => [
                [ 'key' => 'd1_post_1', 'title' => 'چطور روتین پوستی صبح و شب را بدون مراحل اضافه بچینیم؟', 'img' => 'journal_editorial_makeup_1796501661285.jpg', 'excerpt' => 'راهنمای ۳ مرحله‌ای تخصصی برای پاکسازی، آبرسانی و محافظت از سد دفاعی پوست.' ],
                [ 'key' => 'd1_post_2', 'title' => 'تفاوت هیالورونیک اسید چندوزنه با آبرسان‌های معمولی', 'img' => 'hero_campaign_skin_1796501658943.jpg', 'excerpt' => 'چرا اندازه مولکول در نفوذ به لایه‌های زیرین اپیدرم تعیین‌کننده است؟' ],
                [ 'key' => 'd1_post_3', 'title' => 'نحوه انتخاب کرم‌پودر بر اساس آندرتن پوست', 'img' => 'product_foundation_silk_1796501660588.jpg', 'excerpt' => 'تشخیص تناژ گرم، سرد و خنثی در کمتر از یک دقیقه در نور طبیعی.' ],
                [ 'key' => 'd1_post_4', 'title' => 'معجزه ترکیبات گیاهی زعفران و گلاب در محصولات ضدلک', 'img' => 'story_persian_botanicals_1796501660049.jpg', 'excerpt' => 'بررسی اثر آنتی‌اکسیدانی کروسین در کاهش لک‌های ناشی از آفتاب.' ],
            ],
        ];
    }

    private static function build_demo2() {
        $brand = 'آرکا بیوتی ۲';
        $nav   = [
            [ 'label' => 'دسته‌بندی‌ها', 'url' => [ 'url' => '#catalog' ] ],
            [ 'label' => 'پیشنهاد ویژه آف', 'url' => [ 'url' => '#daily-off' ] ],
            [ 'label' => 'برندهای محبوب', 'url' => [ 'url' => '#brands' ] ],
            [ 'label' => 'روتین‌پرستی', 'url' => [ 'url' => '#routine' ] ],
            [ 'label' => 'مجله آرکا', 'url' => [ 'url' => '/demo2-journal/' ] ],
            [ 'label' => 'تماس با ما', 'url' => [ 'url' => '/demo2-contact/' ] ],
        ];

        $footer_links = [
            [ 'title' => 'درباره ما', 'link' => [ 'url' => '/demo2-about/' ] ],
            [ 'title' => 'تماس با ما', 'link' => [ 'url' => '/demo2-contact/' ] ],
            [ 'title' => 'سوالات متداول', 'link' => [ 'url' => '/demo2-faq/' ] ],
            [ 'title' => 'پیگیری سفارش', 'link' => [ 'url' => '/demo2-track-order/' ] ],
            [ 'title' => 'رویه‌های ارسال و مرجوعی', 'link' => [ 'url' => '/demo2-shipping-returns/' ] ],
            [ 'title' => 'قوانین و حریم خصوصی', 'link' => [ 'url' => '/demo2-terms/' ] ],
        ];

        $stories = [
            [
                'title'       => 'آف ویژه پاستلی',
                'kicker'      => 'تخفیف‌های صورتی',
                'headline'    => 'تا ۴۰٪ تخفیف روی پرطرفدارترین سرم‌ها و رژلب‌ها',
                'caption'     => 'فرصت محدود جشنواره فصلی آرکا بیوتی ۲.',
                'cover_image' => [ 'url' => self::img_url( 'd2_hero_pop_lip_1796503037057.jpg' ) ],
                'ring_from'   => '#E11D6C',
                'ring_to'     => '#FBCFE8',
                'cta_url'     => [ 'url' => '#daily-off' ],
            ],
            [
                'title'       => 'سرم درخشان نئون',
                'kicker'      => 'جوانسازی فوری',
                'headline'    => 'بوستر ویتامین سی + پپتاید برای پوست بی‌حال',
                'caption'     => 'جذب آنی بدون ایجاد چربی یا برق اضافی.',
                'cover_image' => [ 'url' => self::img_url( 'd2_story_neon_skin_1796503037452.jpg' ) ],
                'ring_from'   => '#DB2777',
                'ring_to'     => '#A855F7',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'پالت سایه مخملی',
                'kicker'      => 'کالکشن چشم',
                'headline'    => '۱۲ رنگ گرم و رزگلد با دوام ۱۶ ساعته',
                'caption'     => 'فاقد ریزش پودر با بافت کرمی و پیگمنت بالا.',
                'cover_image' => [ 'url' => self::img_url( 'd2_story_eyeshadow_pop_1796503037773.jpg' ) ],
                'ring_from'   => '#F43F5E',
                'ring_to'     => '#FDE047',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'باشگاه مشتریان صورتی',
                'kicker'      => 'هدیه ویژه خرید اول',
                'headline'    => '۳۰۰ هزار تومان هدیه نقدی روی سبد بالای ۲ میلیون',
                'caption'     => 'با کپی کد GIFT300 در سبد خرید ووکامرس اعمال کنید.',
                'cover_image' => [ 'url' => self::img_url( 'd2_ugc_pop_flatlay_1796503038963.jpg' ) ],
                'ring_from'   => '#4D0A35',
                'ring_to'     => '#EC4899',
                'cta_url'     => [ 'url' => '#daily-off' ],
            ],
        ];

        $pages        = self::build_standard_pages( 'demo2', $brand );
        $pages['home'] = [
            'title'    => $brand . ' — صفحه اصلی فروشگاه',
            'slug'     => 'arka-demo2-home',
            'elements' => [
                self::wrap_widget( 'd2_stories', 'arka_stories', [ 'story_handle' => '@arkabeauty2', 'stories' => $stories ] ),
                self::wrap_widget(
                    'd2_coupon_banner',
                    'arka_coupon_banner',
                    [
                        'badge'       => 'پیشنهاد شگفت‌انگیز آرکا ۲ · فرصت محدود',
                        'title'       => '۳۰۰٬۰۰۰ تومان تخفیف + ارسال رایگان سفارش اول',
                        'subtitle'    => 'برای تمام سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان با ضمانت اصالت کالا',
                        'coupon_code' => 'GIFT300',
                    ]
                ),
                self::wrap_widget(
                    'd2_pink_off',
                    'arka_pink_off_showcase',
                    [
                        'kicker'      => 'فروش ویژه روزانه',
                        'title_line1' => 'پیشنهاد',
                        'title_line2' => 'آرکا آف',
                        'subtitle'    => 'تخفیف‌های محدود آتلیه آرکا بیوتی ۲',
                        'style_mode'  => 'curved_pink',
                        'count'       => 8,
                    ]
                ),
                self::wrap_widget( 'd2_icons', 'arka_quick_icons', [] ),
                self::wrap_widget(
                    'd2_suggested_grid',
                    'arka_product_carousel',
                    [
                        'heading'        => 'پیشنهاد آرکا و پرفروش‌های هفته',
                        'display_mode'   => 'clean_grid',
                        'query_type'     => 'all',
                        'posts_per_page' => 8,
                        'columns'        => '4',
                        'show_swatches'  => 'yes',
                    ]
                ),
                self::wrap_widget(
                    'd2_tilted',
                    'arka_tilted_showcase',
                    [
                        'heading'        => 'کارت‌های منتخب و ترند این هفته',
                        'layout_variant' => 'tilted_cards',
                    ]
                ),
                self::wrap_widget( 'd2_dual_promos', 'arka_dual_promo_banners', [] ),
                self::wrap_widget( 'd2_mid_fragrance', 'arka_mid_fragrance_banner', [] ),
                self::wrap_widget( 'd2_brands', 'arka_brand_spotlight', [ 'title' => 'محبوب‌ترین برندهای آرکا ۲' ] ),
                self::wrap_widget( 'd2_journal', 'arka_journal', [ 'heading' => 'خواندنی‌های مجله زیبایی آرکا ۲' ] ),
                self::wrap_widget( 'd2_newsletter', 'arka_newsletter_box', [ 'title' => 'دریافت کد تخفیف و خبرنامه‌های پاستلی آرکا ۲' ] ),
            ],
        ];

        return [
            'demo_id'  => 'demo2',
            'brand'    => $brand,
            'header'   => [
                'demo_style'         => 'demo2',
                'brand_title'        => 'آرکا بیوتی ۲',
                'show_logo_icon'     => 'yes',
                'announcement_text'  => 'برای دریافت پشتیبانی و مشاوره با شماره ۰۲۱-۹۰۰۰۵۰۵۲ تماس بگیرید · ارسال اکسپرس',
                'hotline_number'     => '۰۲۱-۹۰۰۰۵۰۵۲',
                'search_placeholder' => 'جستجو در هزاران محصول آرایشی اصل...',
                'show_theme_toggle'  => 'yes',
                'nav_items'          => $nav,
                'brand_color'        => '#E11D6C',
                'topbar_bg'          => '#4D0A35',
            ],
            'footer'   => [
                'demo_style'     => 'demo2',
                'brand_name'     => 'آرکا بیوتی ۲',
                'about_heading'  => 'جایی که زیبایی و سلامت پوست به هم می‌رسند',
                'about_text'     => 'فروشگاه اینترنتی آرکا بیوتی ۲ با مجموعه کامل لوازم آرایشی و مراقبت پوستی از برترین برندهای روز در کنار شماست.',
                'phone'          => '۰۲۱-۹۰۰۰۵۰۵۲',
                'email'          => 'care@arkabeauty.ir',
                'copyright_text' => 'تمامی حقوق مادی و معنوی متعلق به آرکا بیوتی ۲ است · © ۱۴۰۵',
                'links_list'     => $footer_links,
            ],
            'stories'  => $stories,
            'pages'    => $pages,
            'products' => [
                [ 'key' => 'd2_serum_pop', 'title' => 'سرم نیاسینامید + پپتاید روشن‌کننده و سفت‌کننده پوست', 'regular' => 1190000, 'sale' => 840000, 'cat' => 'مراقبت پوست', 'volume' => '۳۰ میلی‌لیتر', 'img' => 'd2_prod_serum_pop_1796503038561.jpg', 'shades' => [], 'desc' => 'افزایش شفافیت، سفت‌کنندگی فوری و کاهش ظاهر منافذ.' ],
                [ 'key' => 'd2_candy_cheek', 'title' => 'بالم گونه و لب مخملی مدل کندی پاپ', 'regular' => 890000, 'sale' => 640000, 'cat' => 'آرایش صورت', 'volume' => '۱۲ گرم', 'img' => 'd2_prod_candy_cheek_1796503037829.jpg', 'shades' => [ [ 'name' => 'صورتی آدامسی', 'hex' => '#EC4899' ], [ 'name' => 'مرجانی روشن', 'hex' => '#FB7185' ] ], 'desc' => 'بافت کرمی سبک با رنگ‌دهی قابل کنترل و دوام بالا.' ],
                [ 'key' => 'd2_hero_lip', 'title' => 'رژلب مایع مات و ماندگار رز پاپ', 'regular' => 760000, 'sale' => 540000, 'cat' => 'آرایش لب', 'volume' => '۶ میلی‌لیتر', 'img' => 'd2_hero_pop_lip_1796503037057.jpg', 'shades' => [ [ 'name' => 'سرخابی کلاسیک', 'hex' => '#E11D6C' ], [ 'name' => 'رز تیره', 'hex' => '#9D174D' ] ], 'desc' => 'فاقد پوسته پوسته شدن لب و دارای روغن شی‌باتر.' ],
                [ 'key' => 'd2_lux_eye', 'title' => 'پالت ۱۲ رنگ سایه چشم مات و شاین', 'regular' => 1850000, 'sale' => 1390000, 'cat' => 'آرایش چشم', 'volume' => '۱۸ گرم', 'img' => 'd2_lux_eye_palette_1796504476538.jpg', 'shades' => [], 'desc' => 'پیگمنت بالا و ترکیب‌پذیری بی‌نقص بدون ریزش.' ],
                [ 'key' => 'd2_sun_fluid', 'title' => 'کرم ضدآفتاب رنگی درماتولوژیک SPF50+', 'regular' => 899000, 'sale' => 720000, 'cat' => 'مراقبت پوست', 'volume' => '۵۰ میلی‌لیتر', 'img' => 'prod_sunscreen_cream_1796502504087.jpg', 'shades' => [ [ 'name' => 'بژ روشن', 'hex' => '#F1D4BA' ] ], 'desc' => 'مناسب پوست‌های مستعد جوش و چرب با کنترل براقیت.' ],
                [ 'key' => 'd2_hair_shampoo', 'title' => 'شامپو تخصصی کافئین و کراتین بدون سولفات', 'regular' => 640000, 'sale' => 480000, 'cat' => 'مراقبت مو', 'volume' => '۳۰۰ میلی‌لیتر', 'img' => 'prod_hair_argan_brushes_1796502504228.jpg', 'shades' => [], 'desc' => 'تقویت‌کننده ریشه مو و مناسب موهای کراتین و رنگ‌شده.' ],
                [ 'key' => 'd2_skin_ritual', 'title' => 'کرم دور چشم کلاژن‌ساز روشن‌کننده', 'regular' => 650000, 'sale' => 430000, 'cat' => 'مراقبت پوست', 'volume' => '۲۰ میلی‌لیتر', 'img' => 'd2_lux_skin_ritual_1796504476455.jpg', 'shades' => [], 'desc' => 'کاهش تیرگی، پف و خطوط ریز اطراف چشم.' ],
                [ 'key' => 'd2_perfume_lux', 'title' => 'بادی میست و ادکلن پاستلی شکوفه هلو', 'regular' => 980000, 'sale' => 790000, 'cat' => 'عطر و ادکلن', 'volume' => '۲۵۰ میلی‌لیتر', 'img' => 'prod_perfume_flacon_1796502504443.jpg', 'shades' => [], 'desc' => 'رایحه ملایم و نشاط‌آور میوه‌ای و گلی برای استفاده روزانه.' ],
            ],
            'posts'    => [
                [ 'key' => 'd2_post_1', 'title' => 'بهترین شوینده و شامپو برای جلوگیری از چرب شدن سریع موها چیست؟', 'img' => 'prod_hair_argan_brushes_1796502504228.jpg', 'excerpt' => 'بررسی ترکیبات متعادل‌کننده چربی کف سر بدون خشکی ساقه مو.' ],
                [ 'key' => 'd2_post_2', 'title' => 'رتینول یا باکوچیول؟ کدام برای پوست حساس بهتر است؟', 'img' => 'd2_story_neon_skin_1796503037452.jpg', 'excerpt' => 'مقایسه علمی اثربخشی دو ترکیب محبوب ضدچروک و روشن‌کننده.' ],
                [ 'key' => 'd2_post_3', 'title' => 'چرا ضدآفتاب فلوئیدی جایگزین کرم‌های سنتی شده است؟', 'img' => 'prod_sunscreen_cream_1796502504087.jpg', 'excerpt' => 'نکات مهم هنگام تجدید ضدآفتاب روی آرایش روزانه.' ],
                [ 'key' => 'd2_post_4', 'title' => '۵ اشتباه رایج در ترکیب سرم ویتامین سی و اسیدها', 'img' => 'd2_prod_serum_pop_1796503038561.jpg', 'excerpt' => 'چگونه روتین صبح و شب را برای بیشترین درخشش زمان‌بندی کنیم؟' ],
            ],
        ];
    }

    private static function build_demo3() {
        $brand = 'آرکا بیوتی ۳';
        $nav   = [
            [ 'label' => 'دسته‌بندی‌ها', 'url' => [ 'url' => '#catalog' ] ],
            [ 'label' => 'حراج روزانه', 'url' => [ 'url' => '#daily-off' ] ],
            [ 'label' => 'ویترین برندها', 'url' => [ 'url' => '#brands' ] ],
            [ 'label' => 'مجله زیبایی', 'url' => [ 'url' => '/demo3-journal/' ] ],
            [ 'label' => 'پیگیری سفارشات', 'url' => [ 'url' => '/demo3-track-order/' ] ],
            [ 'label' => 'درباره ما', 'url' => [ 'url' => '/demo3-about/' ] ],
            [ 'label' => 'تماس با ما', 'url' => [ 'url' => '/demo3-contact/' ] ],
        ];

        $footer_links = [
            [ 'title' => 'درباره ما', 'link' => [ 'url' => '/demo3-about/' ] ],
            [ 'title' => 'تماس با ما', 'link' => [ 'url' => '/demo3-contact/' ] ],
            [ 'title' => 'سوالات متداول', 'link' => [ 'url' => '/demo3-faq/' ] ],
            [ 'title' => 'پیگیری سفارش', 'link' => [ 'url' => '/demo3-track-order/' ] ],
            [ 'title' => 'رویه‌های ارسال و مرجوعی', 'link' => [ 'url' => '/demo3-shipping-returns/' ] ],
            [ 'title' => 'قوانین و حریم خصوصی', 'link' => [ 'url' => '/demo3-terms/' ] ],
        ];

        $stories = [
            [
                'title'       => 'پوست شیشه‌ای',
                'kicker'      => 'نسل جدید سرم',
                'headline'    => 'پوستتو برای فصل جدید بیدار کن — شفافیت آینه‌ای',
                'caption'     => 'فرمول سبک و زودجذب با ترکیبات پپتایدی و هیالورونیک خالص.',
                'cover_image' => [ 'url' => self::img_url( 'd3_glass_hero_serum_1796507181432.jpg' ) ],
                'ring_from'   => '#B8156B',
                'ring_to'     => '#FBCFE8',
                'cta_url'     => [ 'url' => '#daily-off' ],
            ],
            [
                'title'       => 'روغن لب مخملی',
                'kicker'      => 'درخشش رز کوارتز',
                'headline'    => 'تینت و لیپ گلاس پپتایدی با درخشش طبیعی بدون چسبندگی',
                'caption'     => 'حجم‌دهی ملایم و مرطوب‌کنندگی ۱۲ ساعته.',
                'cover_image' => [ 'url' => self::img_url( 'd3_glass_lip_gloss_1796507181156.jpg' ) ],
                'ring_from'   => '#DB2777',
                'ring_to'     => '#F9A8D4',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'ضدآفتاب نامرئی',
                'kicker'      => 'فوق‌العاده سبک',
                'headline'    => 'محافظت UVA/UVB بدون کوچک‌ترین سفیدی یا سنگینی',
                'caption'     => 'مناسب پوست‌های حساس و زیر آرایش روزانه.',
                'cover_image' => [ 'url' => self::img_url( 'prod_sunscreen_cream_1796502504087.jpg' ) ],
                'ring_from'   => '#E11D6C',
                'ring_to'     => '#FDE68A',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'سرم و کرم سد دفاعی',
                'kicker'      => 'کالکشن سرامید',
                'headline'    => 'بازسازی لایه لیپیدی پوست طی ۱۴ شب',
                'caption'     => 'مناسب بعد از لایه‌برداری یا خشکی فصلی پوست.',
                'cover_image' => [ 'url' => self::img_url( 'd3_glass_cream_jar_1796507181228.jpg' ) ],
                'ring_from'   => '#480932',
                'ring_to'     => '#EC4899',
                'cta_url'     => [ 'url' => '#catalog' ],
            ],
            [
                'title'       => 'پکیج روتین کامل',
                'kicker'      => 'بسته اقتصادی',
                'headline'    => '۳ قدم طلایی پاکسازی، سرم و محافظت روزانه با ۲۰٪ تخفیف',
                'caption'     => 'ارسال رایگان با بسته‌بندی اختصاصی آرکا استادیو.',
                'cover_image' => [ 'url' => self::img_url( 'd3_pastel_routine_kit_1796573105368.jpg' ) ],
                'ring_from'   => '#961057',
                'ring_to'     => '#F472B6',
                'cta_url'     => [ 'url' => '#routine' ],
            ],
        ];

        $pages        = self::build_standard_pages( 'demo3', $brand );
        $pages['home'] = [
            'title'    => $brand . ' — صفحه اصلی فروشگاه',
            'slug'     => 'arka-demo3-home',
            'elements' => [
                self::wrap_widget( 'd3_stories', 'arka_stories', [ 'story_handle' => '@arkabeauty3', 'stories' => $stories ] ),
                self::wrap_widget(
                    'd3_hero_split',
                    'arka_hero_slider',
                    [
                        'layout_preset' => 'demo3_split',
                        'kicker'        => 'کالکشن پاستلی و لیکوید گلس ۱۴۰۵',
                        'title'         => 'پوستتو برای درخشش تازه بیدار کن',
                        'subtitle'      => 'پاکسازی ملایم، آبرسانی عمیق ۵ وزن هیالورونیک و درخشش طبیعی با فرمولاسیون استاندارد روز.',
                        'cta_text'      => 'مشاهده و خرید',
                        'hero_image'    => [ 'url' => self::img_url( 'd3_bento_pastel_hero_1796573105322.jpg' ) ],
                        'side1_title'   => 'ضدآفتاب سبک و بدون روغن محافظت و درخشش طبیعی',
                        'side1_img'     => [ 'url' => self::img_url( 'prod_sunscreen_cream_1796502504087.jpg' ) ],
                        'side2_title'   => 'موهای قدرتمند و ابریشمی با فرمولاسیون گیاهی',
                        'side2_img'     => [ 'url' => self::img_url( 'prod_hair_argan_brushes_1796502504228.jpg' ) ],
                    ]
                ),
                self::wrap_widget(
                    'd3_daily_off',
                    'arka_pink_off_showcase',
                    [
                        'kicker'      => 'جشنواره روزانه شیشه‌ای',
                        'title_line1' => 'حراج',
                        'title_line2' => 'روزانه آرکا ۳',
                        'subtitle'    => 'تخفیف ویژه سرم‌ها، تینت و روتین پوستی',
                        'style_mode'  => 'full_magenta',
                        'count'       => 8,
                    ]
                ),
                self::wrap_widget(
                    'd3_newest',
                    'arka_product_carousel',
                    [
                        'heading'        => 'جدیدترین محصولات اضافه شده',
                        'display_mode'   => 'clean_grid',
                        'query_type'     => 'all',
                        'posts_per_page' => 8,
                        'columns'        => '4',
                        'show_swatches'  => 'yes',
                    ]
                ),
                self::wrap_widget(
                    'd3_brand_row_1',
                    'arka_brand_product_row',
                    [
                        'brand_kicker' => 'برند اختصاصی مراقبت پوست',
                        'brand_name'   => 'نیلوفر لاب',
                        'brand_latin'  => 'NILOUFAR LAB',
                    ]
                ),
                self::wrap_widget(
                    'd3_brand_row_2',
                    'arka_brand_product_row',
                    [
                        'brand_kicker' => 'برند برگزیده آرایشی',
                        'brand_name'   => 'زیموی پاستل',
                        'brand_latin'  => 'ZIMOI STUDIO',
                    ]
                ),
                self::wrap_widget(
                    'd3_portraits',
                    'arka_tilted_showcase',
                    [
                        'heading'        => 'انتخاب‌های تخصصی سرم و مراقبت مو',
                        'layout_variant' => 'studio_portraits',
                    ]
                ),
                self::wrap_widget( 'd3_bundle', 'arka_routine_bundle', [] ),
                self::wrap_widget( 'd3_mid_fragrance', 'arka_mid_fragrance_banner', [] ),
                self::wrap_widget( 'd3_journal', 'arka_journal', [ 'heading' => 'مجله زیبایی آرکا بیوتی ۳' ] ),
                self::wrap_widget( 'd3_newsletter', 'arka_newsletter_box', [ 'title' => 'از تخفیف‌ها و جدیدترین‌های آرکا ۳ باخبر شوید' ] ),
            ],
        ];

        return [
            'demo_id'  => 'demo3',
            'brand'    => $brand,
            'header'   => [
                'demo_style'         => 'demo3',
                'brand_title'        => 'آرکا بیوتی ۳',
                'show_logo_icon'     => '', // Pure typographic brand mark without circle logo icon as requested
                'announcement_text'  => 'اطلاعیه ارسال همه‌روزه با پست پیشتاز و پیک اکسپرس تهران · ضمانت اصالت ۱۰۰٪',
                'hotline_number'     => '۰۹۱۵۲۳۰۰۰۵۰',
                'search_placeholder' => 'جستجو بین هزاران سرم، ضدآفتاب، تینت لب و عطر...',
                'show_theme_toggle'  => '',
                'nav_items'          => $nav,
                'brand_color'        => '#B8156B',
                'topbar_bg'          => '#961057',
            ],
            'footer'   => [
                'demo_style'     => 'demo3',
                'brand_name'     => 'آرکا بیوتی ۳',
                'about_heading'  => 'خرید لوازم آرایشی و بهداشتی از فروشگاه آرکا بیوتی ۳',
                'about_text'     => 'عرضه‌کننده باکیفیت‌ترین محصولات مراقبت پوست، مراقبت مو، عطر و لوازم آرایشی از برندهای معتبر همراه با ارسال سریع و درگاه امن.',
                'phone'          => '۰۹۱۵۲۳۰۰۰۵۰',
                'email'          => 'info@arkabeauty.ir',
                'copyright_text' => 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آرکا بیوتی ۳ است · © ۱۴۰۵',
                'links_list'     => $footer_links,
            ],
            'stories'  => $stories,
            'pages'    => $pages,
            'products' => [
                [ 'key' => 'd3_glass_serum', 'title' => 'سرم شیشه‌ای ۵ وزن هیالورونیک + نیاسینامید ۱۰٪', 'regular' => 1690000, 'sale' => 1320000, 'cat' => 'سرم پوست', 'volume' => '۳۰ میلی‌لیتر', 'img' => 'd3_glass_hero_serum_1796507181432.jpg', 'shades' => [], 'desc' => 'آبرسانی عمیق لایه‌های پوست با جلوه شیشه‌ای شفاف.' ],
                [ 'key' => 'd3_lip_gloss', 'title' => 'روغن لب آینه‌ای پپتاید رز کوارتز', 'regular' => 880000, 'sale' => 690000, 'cat' => 'آرایش لب', 'volume' => '۸ میلی‌لیتر', 'img' => 'd3_glass_lip_gloss_1796507181156.jpg', 'shades' => [ [ 'name' => 'رز کوارتز', 'hex' => '#F472B6' ], [ 'name' => 'تمشک مخملی', 'hex' => '#B8156B' ] ], 'desc' => 'ترکیب پپتاید و عصاره رز برای لب‌های نرم و درخشان.' ],
                [ 'key' => 'd3_cream_jar', 'title' => 'کرم مرطوب‌کننده سرامید و سد دفاعی پوست', 'regular' => 1450000, 'sale' => 1140000, 'cat' => 'مرطوب‌کننده', 'volume' => '۵۰ میلی‌لیتر', 'img' => 'd3_glass_cream_jar_1796507181228.jpg', 'shades' => [], 'desc' => 'تسکین‌دهنده قرمزی و تقویت‌کننده سد لیپیدی پوست.' ],
                [ 'key' => 'd3_mist_perfume', 'title' => 'ادوپرفیوم مه صورتی یاس و وانیل فرانسوی', 'regular' => 3800000, 'sale' => 3150000, 'cat' => 'عطر و ادکلن', 'volume' => '۷۵ میلی‌لیتر', 'img' => 'd3_glass_mist_perfume_1796507182964.jpg', 'shades' => [], 'desc' => 'بطری شیشه‌ای لوکس با پخش بوی طولانی و ملایم.' ],
                [ 'key' => 'd3_swatch_tint', 'title' => 'تینت چندکاره لب و گونه با بافت سرمی', 'regular' => 940000, 'sale' => 740000, 'cat' => 'آرایش لب', 'volume' => '۱۰ میلی‌لیتر', 'img' => 'd3_gloss_swatch_texture_1796573105313.jpg', 'shades' => [ [ 'name' => 'سرخابی لیکوید', 'hex' => '#DB2777' ] ], 'desc' => 'ماندگاری ۱۲ ساعته ضدآب بدون ایجاد لکه.' ],
                [ 'key' => 'd3_sunscreen', 'title' => 'ضدآفتاب فلوئیدی نامرئی SPF50+ فاقد چربی', 'regular' => 990000, 'sale' => 790000, 'cat' => 'ضدآفتاب', 'volume' => '۵۰ میلی‌لیتر', 'img' => 'prod_sunscreen_cream_1796502504087.jpg', 'shades' => [], 'desc' => 'محافظت کامل در برابر اشعه UVA/UVB و نور آبی.' ],
                [ 'key' => 'd3_hair_serum', 'title' => 'سرم تقویت‌کننده و ضدریزش مو با کافئین و رز', 'regular' => 1120000, 'sale' => 890000, 'cat' => 'مراقبت مو', 'volume' => '۱۲۰ میلی‌لیتر', 'img' => 'prod_hair_argan_brushes_1796502504228.jpg', 'shades' => [], 'desc' => 'کاهش ریزش و افزایش ضخامت و درخشندگی ساقه مو.' ],
                [ 'key' => 'd3_routine_kit', 'title' => 'ست ۳ تایی پکیج روتین پوست شیشه‌ای آرکا', 'regular' => 3400000, 'sale' => 2680000, 'cat' => 'پکیج روتین', 'volume' => 'ست ۳ عددی', 'img' => 'd3_pastel_routine_kit_1796573105368.jpg', 'shades' => [], 'desc' => 'شامل سرم هیالورونیک، کرم سرامید و بالم لب در جعبه هدیه.' ],
            ],
            'posts'    => [
                [ 'key' => 'd3_post_1', 'title' => 'درمان قطعی شوره سر: راهنمای جامع رفع شوره چرب و خشک', 'img' => 'prod_hair_argan_brushes_1796502504228.jpg', 'excerpt' => 'روش‌های علمی و ترکیبات موثر سالیسیلیک اسید برای سلامت پوست سر.' ],
                [ 'key' => 'd3_post_2', 'title' => 'راهنمای روتین پوست شیشه‌ای برای مبتدیان در ۵ دقیقه', 'img' => 'd3_glass_hero_serum_1796507181432.jpg', 'excerpt' => 'چگونه لایه‌بندی آبرسان و مرطوب‌کننده شفافیت پوست را دوچندان می‌کند؟' ],
                [ 'key' => 'd3_post_3', 'title' => 'راهنمای استفاده از کرم پودر استیکی و بافت‌های سبک', 'img' => 'd3_gloss_swatch_texture_1796573105313.jpg', 'excerpt' => 'ترفندهای میکاپ نچرال بدون ماسیدگی در طول روز.' ],
                [ 'key' => 'd3_post_4', 'title' => 'رتینول چیست و چه تفاوتی با رتینوئید و باکوچیول دارد؟', 'img' => 'd3_glass_cream_jar_1796507181228.jpg', 'excerpt' => 'همه چیز درباره شروع امن ترکیبات جوانساز بدون التهاب و خشکی.' ],
            ],
        ];
    }
}
