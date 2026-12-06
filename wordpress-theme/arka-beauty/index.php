<?php
/**
 * Main Index Template — Renders exact 1:1 Demo Layout (Elementor if seeded, or complete native sections for Demo 1 / Demo 2 / Demo 3)
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();

$active_demo = Arka_Demo_DB::get_active_demo();
$config      = Arka_Demo_Presets::get_demo_config( $active_demo );

if ( is_front_page() || is_home() ) :
    $home_rec = Arka_Demo_DB::get_record( $active_demo, 'page', 'home' );
    $home_id  = ( $home_rec && ! empty( $home_rec['wp_object_id'] ) && 'publish' === get_post_status( (int) $home_rec['wp_object_id'] ) )
        ? (int) $home_rec['wp_object_id']
        : 0;

    // 1. If Elementor is loaded and active demo's Elementor homepage exists, render exact Elementor layout
    if ( $home_id && did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Plugin' ) ) :
        echo '<div class="arka-elementor-page-root">';
        echo \Elementor\Plugin::instance()->frontend->get_builder_content_for_display( $home_id, true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
        echo '</div>';
    else :
        // 2. Complete Native 1:1 Fallback per Demo (so every single preview section renders even without Elementor)
        $stories  = $config['stories'];
        $products = $config['products'];
        $posts    = $config['posts'];
        $shop_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
        ?>
        <!-- Stories Bar -->
        <section class="arka-stories-section" data-handle="@arka<?php echo esc_attr( $active_demo ); ?>">
            <div class="arka-container">
                <div class="arka-stories-bar">
                    <?php foreach ( $stories as $idx => $st ) : ?>
                        <button
                            type="button"
                            class="arka-story-btn"
                            data-story-index="<?php echo esc_attr( $idx ); ?>"
                            data-story-title="<?php echo esc_attr( $st['title'] ); ?>"
                            data-story-kicker="<?php echo esc_attr( $st['kicker'] ); ?>"
                            data-story-headline="<?php echo esc_attr( $st['headline'] ); ?>"
                            data-story-caption="<?php echo esc_attr( $st['caption'] ); ?>"
                            data-story-image="<?php echo esc_url( $st['cover_image']['url'] ); ?>"
                            data-story-url="<?php echo esc_url( $shop_url ); ?>"
                        >
                            <span class="arka-story-ring" style="background: linear-gradient(135deg, <?php echo esc_attr( $st['ring_from'] ); ?>, <?php echo esc_attr( $st['ring_to'] ); ?>);">
                                <span class="arka-story-inner">
                                    <img src="<?php echo esc_url( $st['cover_image']['url'] ); ?>" alt="<?php echo esc_attr( $st['title'] ); ?>" />
                                </span>
                            </span>
                            <span class="arka-story-label"><?php echo esc_html( $st['title'] ); ?></span>
                        </button>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>

        <?php if ( 'demo2' === $active_demo ) : ?>
            <!-- Demo 2: Coupon Gift Banner -->
            <div class="arka-container">
                <div class="arka-d2-gift-banner">
                    <div class="arka-d2-gift-copy">
                        <span class="arka-d2-gift-badge">پیشنهاد شگفت‌انگیز آرکا ۲ · فرصت محدود</span>
                        <h2>۳۰۰٬۰۰۰ تومان تخفیف + ارسال رایگان سفارش اول</h2>
                        <p>برای تمام سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان با ضمانت اصالت کالا</p>
                    </div>
                    <button type="button" class="arka-coupon-copy-btn" data-coupon="GIFT300">
                        <strong dir="ltr">GIFT300</strong>
                        <span>کپی کد تخفیف</span>
                    </button>
                </div>
            </div>

            <!-- Demo 2: Curved Pink Off Showcase -->
            <section class="arka-pinkoff-section arka-pinkoff-curved_pink" id="daily-off">
                <div class="arka-container">
                    <div class="arka-pinkoff-box">
                        <div class="arka-pinkoff-aside">
                            <div>
                                <p class="arka-pinkoff-kicker">فروش ویژه روزانه</p>
                                <h2>پیشنهاد<br>آرکا آف</h2>
                                <p class="arka-pinkoff-sub">تخفیف‌های محدود آتلیه آرکا بیوتی ۲</p>
                            </div>
                            <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-pinkoff-all">مشاهده همه ‹</a>
                        </div>
                        <div class="arka-pinkoff-strip">
                            <?php foreach ( $products as $p ) : Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, 'arka-pinkoff-card', false ); endforeach; ?>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Demo 2: Quick Icons -->
            <section class="arka-quick-icons-section">
                <div class="arka-container">
                    <div class="arka-quick-icons-grid">
                        <?php
                        $quick = [
                            [ 't' => 'پرفروش‌ترین‌ها', 'img' => 'd2_prod_serum_pop_1796503038561.jpg', 'bg' => '#FCE7F3' ],
                            [ 't' => 'برندهای محبوب', 'img' => 'd2_lux_eye_palette_1796504476538.jpg', 'bg' => '#EDE9FE' ],
                            [ 't' => 'تخفیف ویژه', 'img' => 'd2_hero_pop_lip_1796503037057.jpg', 'bg' => '#FFE4E6' ],
                            [ 't' => 'پوست و ضدآفتاب', 'img' => 'prod_sunscreen_cream_1796502504087.jpg', 'bg' => '#E0F2FE' ],
                            [ 't' => 'مجله آرکا', 'img' => 'd2_ugc_pop_flatlay_1796503038963.jpg', 'bg' => '#FEF3C7' ],
                            [ 't' => 'مراقبت مو', 'img' => 'prod_hair_argan_brushes_1796502504228.jpg', 'bg' => '#D1FAE5' ],
                        ];
                        foreach ( $quick as $q ) :
                            ?>
                            <a href="#catalog" class="arka-quick-tile">
                                <span class="arka-quick-tile-img" style="background-color: <?php echo esc_attr( $q['bg'] ); ?>;">
                                    <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/' . $q['img'] ); ?>" alt="<?php echo esc_attr( $q['t'] ); ?>" />
                                </span>
                                <span class="arka-quick-tile-label"><?php echo esc_html( $q['t'] ); ?></span>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
            </section>

            <!-- Demo 2: Suggested Clean Grid -->
            <section class="arka-products-section arka-prod-mode-clean_grid" id="catalog">
                <div class="arka-container">
                    <div class="arka-section-head">
                        <h2 class="arka-section-title">پیشنهاد آرکا و پرفروش‌های هفته</h2>
                        <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-section-more">مشاهده همه</a>
                    </div>
                    <div class="arka-product-grid arka-cols-4">
                        <?php foreach ( $products as $p ) : Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', true ); endforeach; ?>
                    </div>
                </div>
            </section>

            <!-- Demo 2: Dual Promos + Mid Fragrance -->
            <section class="arka-dual-promos-section">
                <div class="arka-container">
                    <div class="arka-dual-promos-grid">
                        <a href="#catalog" class="arka-dual-banner-card arka-dual-rose">
                            <div class="arka-dual-copy">
                                <h3>سلامت پوست و زیبایی ماندگار</h3>
                                <p>بهترین سرم‌های هیالورونیک، ویتامین C و ترمیم‌کننده</p>
                                <span class="arka-dual-btn">مشاهده و خرید</span>
                            </div>
                            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ); ?>" alt="سلامت پوست" />
                        </a>
                        <a href="#catalog" class="arka-dual-banner-card arka-dual-plum">
                            <div class="arka-dual-copy">
                                <h3>سلامت مو و درخشندگی ابریشمی</h3>
                                <p>شامپوهای ضدریزش بدون سولفات و اکسیر آرگان</p>
                                <span class="arka-dual-btn">مشاهده و خرید</span>
                            </div>
                            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ); ?>" alt="سلامت مو" />
                        </a>
                    </div>
                </div>
            </section>

        <?php elseif ( 'demo1' === $active_demo ) : ?>
            <!-- Demo 1: Editorial Hero -->
            <section class="arka-hero-section arka-hero-demo1_editorial">
                <div class="arka-container">
                    <div class="arka-hero-split-grid">
                        <div class="arka-hero-main-card">
                            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg' ); ?>" alt="<?php echo esc_attr( $config['brand'] ); ?>" class="arka-hero-bg-img" />
                            <div class="arka-hero-scrim" aria-hidden="true"></div>
                            <div class="arka-hero-content">
                                <span class="arka-hero-kicker">کالکشن منتخب آرکا بیوتی ۱</span>
                                <h1 class="arka-hero-title">آرایشی اصیل با فرمولاسیون علمی مراقبت از پوست</h1>
                                <p class="arka-hero-subtitle">انتخاب تخصصی سرم‌ها، رنگ‌های لب مخملی و کرم‌پودرهای سبک با ضمانت اصالت و ارسال سریع.</p>
                                <a href="#catalog" class="arka-hero-cta">مشاهده کالکشن و خرید</a>
                            </div>
                        </div>
                        <div class="arka-hero-side-stack">
                            <a href="#catalog" class="arka-hero-side-card arka-side-sky">
                                <div><span>مراقبت پوست</span><h3>روتین درخشش طبیعی پوست</h3><span class="arka-side-pill">مشاهده و خرید</span></div>
                                <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg' ); ?>" alt="پوست" />
                            </a>
                            <a href="#catalog" class="arka-hero-side-card arka-side-mint">
                                <div><span>آرایش چشم</span><h3>ریمل و خط چشم ضدآب مخملی</h3><span class="arka-side-pill">مشاهده و خرید</span></div>
                                <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/hero_campaign_eye_1796501660978.jpg' ); ?>" alt="چشم" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Demo 1: 4-Col Trust Strip -->
            <section class="arka-trust-strip-section">
                <div class="arka-container">
                    <div class="arka-trust-strip-wrap">
                        <div class="arka-trust-strip-item"><span class="arka-trust-icon-pill">ارسال</span><div><strong>ارسال سریع به سراسر ایران</strong><span>رایگان بالای ۱٬۸۰۰٬۰۰۰ تومان</span></div></div>
                        <div class="arka-trust-strip-item"><span class="arka-trust-icon-pill">اصالت</span><div><strong>ضمانت ۱۰۰٪ اصالت کالا</strong><span>هولوگرام رسمی و تاریخ تازه</span></div></div>
                        <div class="arka-trust-strip-item"><span class="arka-trust-icon-pill">۷ روز</span><div><strong>۷ روز ضمانت بازگشت کالا</strong><span>بازگشت وجه بی‌قید و شرط</span></div></div>
                        <div class="arka-trust-strip-item"><span class="arka-trust-icon-pill">امن</span><div><strong>درگاه امن شاپرک و قسطی</strong><span>زرین‌پلاس و زیبال</span></div></div>
                    </div>
                </div>
            </section>

            <!-- Demo 1: Flash Sale Countdown + Catalog -->
            <section class="arka-countdown-section">
                <div class="arka-container">
                    <div class="arka-countdown-box">
                        <div class="arka-countdown-copy">
                            <span class="arka-eyebrow">پیشنهاد شگفت‌انگیز</span>
                            <h2>فروش شگفت‌انگیز و ارسال رایگان امروز آرکا بیوتی ۱</h2>
                        </div>
                        <a href="#catalog" class="arka-hero-cta">مشاهده تخفیف‌ها</a>
                    </div>
                </div>
            </section>

            <section class="arka-products-section arka-prod-mode-classic_grid" id="catalog">
                <div class="arka-container">
                    <div class="arka-section-head">
                        <h2 class="arka-section-title">پیشنهادهای شگفت‌انگیز و پرفروش‌ها</h2>
                        <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-section-more">مشاهده همه</a>
                    </div>
                    <div class="arka-product-grid arka-cols-4">
                        <?php foreach ( $products as $p ) : Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', true ); endforeach; ?>
                    </div>
                </div>
            </section>

        <?php else : ?>
            <!-- Demo 3: Split Liquid Glass Hero -->
            <section class="arka-hero-section arka-hero-demo3_split">
                <div class="arka-container">
                    <div class="arka-hero-split-grid">
                        <div class="arka-hero-main-card">
                            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/d3_bento_pastel_hero_1796573105322.jpg' ); ?>" alt="آرکا بیوتی ۳" class="arka-hero-bg-img" />
                            <div class="arka-hero-scrim" aria-hidden="true"></div>
                            <div class="arka-hero-content">
                                <span class="arka-hero-kicker">کالکشن پاستلی و لیکوید گلس ۱۴۰۵</span>
                                <h1 class="arka-hero-title">پوستتو برای درخشش تازه بیدار کن</h1>
                                <p class="arka-hero-subtitle">پاکسازی ملایم، آبرسانی عمیق ۵ وزن هیالورونیک و درخشش طبیعی با فرمولاسیون استاندارد روز.</p>
                                <a href="#catalog" class="arka-hero-cta">مشاهده و خرید</a>
                            </div>
                        </div>
                        <div class="arka-hero-side-stack">
                            <a href="#catalog" class="arka-hero-side-card arka-side-sky">
                                <div><span>مراقبت تخصصی</span><h3>ضدآفتاب سبک و بدون روغن محافظت و درخشش طبیعی</h3><span class="arka-side-pill">مشاهده و خرید</span></div>
                                <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ); ?>" alt="ضدآفتاب" />
                            </a>
                            <a href="#catalog" class="arka-hero-side-card arka-side-mint">
                                <div><span>فرمولاسیون گیاهی</span><h3>موهای قدرتمند و ابریشمی با فرمولاسیون گیاهی</h3><span class="arka-side-pill">مشاهده و خرید</span></div>
                                <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ); ?>" alt="مراقبت مو" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Demo 3: Full-Width Magenta Daily Off Strip -->
            <section class="arka-pinkoff-section arka-pinkoff-full_magenta" id="daily-off">
                <div class="arka-container">
                    <div class="arka-pinkoff-box">
                        <div class="arka-pinkoff-aside">
                            <div>
                                <p class="arka-pinkoff-kicker">جشنواره روزانه شیشه‌ای</p>
                                <h2>حراج<br>روزانه آرکا ۳</h2>
                                <p class="arka-pinkoff-sub">تخفیف ویژه سرم‌ها، تینت و روتین پوستی</p>
                            </div>
                            <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-pinkoff-all">مشاهده همه ‹</a>
                        </div>
                        <div class="arka-pinkoff-strip">
                            <?php foreach ( $products as $p ) : Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, 'arka-pinkoff-card', false ); endforeach; ?>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Demo 3: Newest Catalog -->
            <section class="arka-products-section arka-prod-mode-clean_grid" id="catalog">
                <div class="arka-container">
                    <div class="arka-section-head">
                        <h2 class="arka-section-title">جدیدترین محصولات اضافه شده</h2>
                        <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-section-more">مشاهده همه</a>
                    </div>
                    <div class="arka-product-grid arka-cols-4">
                        <?php foreach ( $products as $p ) : Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', true ); endforeach; ?>
                    </div>
                </div>
            </section>
        <?php endif; ?>

        <!-- Common Rich Fragrance & Journal Sections -->
        <section class="arka-fragrance-section">
            <div class="arka-container">
                <div class="arka-fragrance-banner">
                    <div class="arka-fragrance-copy">
                        <h2>رایحه‌ای که هواتو عوض می‌کنه!</h2>
                        <p>انواع ادکلن، بادی میست و عطرهای پاستلی با ماندگاری ۲۴ ساعته</p>
                        <a href="<?php echo esc_url( $shop_url ); ?>" class="arka-hero-cta">مشاهده و خرید کالکشن عطر</a>
                    </div>
                    <div class="arka-fragrance-img">
                        <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/d3_glass_mist_perfume_1796507182964.jpg' ); ?>" alt="عطر" loading="lazy" />
                    </div>
                </div>
            </div>
        </section>

        <section class="arka-journal-section" id="journal">
            <div class="arka-container">
                <div class="arka-section-head">
                    <h2 class="arka-section-title">مجله زیبایی <?php echo esc_html( $config['brand'] ); ?></h2>
                </div>
                <div class="arka-journal-grid">
                    <?php foreach ( $posts as $art ) : ?>
                        <article class="arka-journal-card">
                            <div class="arka-journal-thumb">
                                <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/' . $art['img'] ); ?>" alt="<?php echo esc_attr( $art['title'] ); ?>" loading="lazy" />
                            </div>
                            <div class="arka-journal-body">
                                <h3 class="arka-journal-title"><?php echo esc_html( $art['title'] ); ?></h3>
                                <p class="arka-journal-excerpt"><?php echo esc_html( $art['excerpt'] ); ?></p>
                            </div>
                        </article>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
    <?php
    endif;
else :
    ?>
    <div class="arka-container" style="padding: 40px 16px;">
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <article <?php post_class( 'arka-article-card' ); ?>>
                <h1><?php the_title(); ?></h1>
                <div><?php the_content(); ?></div>
            </article>
        <?php endwhile; else : ?>
            <p><?php esc_html_e( 'محتوایی برای نمایش یافت نشد.', 'arka-beauty' ); ?></p>
        <?php endif; ?>
    </div>
    <?php
endif;

get_footer();
