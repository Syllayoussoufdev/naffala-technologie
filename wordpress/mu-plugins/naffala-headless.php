<?php
/**
 * Plugin Name: Naffala Headless Core
 * Description: CPT Services, gestion des photos du Front & galeries associées, CORS REST API, Webhook de revalidation/n8n et durcissement headless.
 * Version: 1.2.0
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * 0. Support explicite des images mises en avant (Articles, Services, Pages)
 */
add_action('after_setup_theme', function () {
    add_theme_support('post-thumbnails', ['post', 'service', 'page']);
});

/**
 * 1. Custom Post Type "service" exposé en REST API [EF-02, T1.3]
 */
add_action('init', function () {
    register_post_type('service', [
        'labels' => [
            'name' => 'Services',
            'singular_name' => 'Service',
            'add_new' => 'Ajouter un service',
            'add_new_item' => 'Ajouter un nouveau service',
            'edit_item' => 'Modifier le service',
            'all_items' => 'Tous les services',
        ],
        'public' => true,
        'show_in_rest' => true,
        'rest_base' => 'service',
        'menu_icon' => 'dashicons-admin-tools',
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'page-attributes'],
        'has_archive' => false,
        'rewrite' => ['slug' => 'services'],
    ]);

    $meta_fields = [
        'service_icon' => ['type' => 'string', 'default' => 'wrench'],
        'service_order' => ['type' => 'integer', 'default' => 0],
        'service_benefits' => ['type' => 'string', 'default' => '[]'],
        'service_steps' => ['type' => 'string', 'default' => '[]'],
        'service_faq' => ['type' => 'string', 'default' => '[]'],
    ];

    foreach ($meta_fields as $key => $config) {
        register_post_meta('service', $key, [
            'show_in_rest' => true,
            'single' => true,
            'type' => $config['type'],
            'default' => $config['default'],
            'auth_callback' => function () {
                return current_user_can('edit_posts');
            },
        ]);
    }
});

/**
 * 1B. Galerie d'images associées sur chaque Article et Service (Meta Box + REST API)
 */
add_action('add_meta_boxes', function () {
    foreach (['post', 'service'] as $pt) {
        add_meta_box(
            'naffala_gallery_box',
            'Images associées (Galerie Front NAFALLA)',
            'naffala_render_gallery_metabox',
            $pt,
            'normal',
            'high'
        );
    }
});

function naffala_render_gallery_metabox($post) {
    wp_nonce_field('naffala_gallery_save', 'naffala_gallery_nonce');
    $ids_raw = get_post_meta($post->ID, '_naffala_gallery_ids', true);
    $ids = array_values(array_filter(array_map('intval', explode(',', (string) $ids_raw))));
    ?>
    <p style="margin-top:0;color:#475569;">
        Ajoutez ici une ou plusieurs photos associées à cet article / service. Elles s'afficheront automatiquement sur le site Next.js (en plus de l'<strong>Image mise en avant</strong> à droite).
    </p>
    <input type="hidden" id="naffala_gallery_ids" name="naffala_gallery_ids" value="<?php echo esc_attr(implode(',', $ids)); ?>" />
    <div id="naffala_gallery_preview" style="display:flex;flex-wrap:wrap;gap:10px;margin:12px 0;">
        <?php foreach ($ids as $id):
            $url = wp_get_attachment_image_url($id, 'thumbnail');
            if (!$url) continue;
        ?>
            <div class="naffala-gal-item" data-id="<?php echo esc_attr($id); ?>" style="position:relative;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;width:110px;height:110px;">
                <img src="<?php echo esc_url($url); ?>" style="width:100%;height:100%;object-fit:cover;display:block;" />
                <button type="button" class="naffala-gal-remove" title="Retirer" style="position:absolute;top:4px;right:4px;background:#dc2626;color:#fff;border:none;border-radius:999px;width:22px;height:22px;cursor:pointer;font-weight:bold;line-height:1;">×</button>
            </div>
        <?php endforeach; ?>
    </div>
    <button type="button" class="button button-primary" id="naffala_gallery_add_btn">+ Ajouter des photos associées</button>
    <button type="button" class="button" id="naffala_gallery_clear_btn" style="margin-left:6px;">Tout vider</button>
    <script>
    jQuery(function($){
        var frame;
        function syncIds(){
            var ids = [];
            $('#naffala_gallery_preview .naffala-gal-item').each(function(){
                ids.push($(this).data('id'));
            });
            $('#naffala_gallery_ids').val(ids.join(','));
        }
        $('#naffala_gallery_add_btn').on('click', function(e){
            e.preventDefault();
            if(frame){ frame.open(); return; }
            frame = wp.media({
                title: 'Sélectionner ou téléverser des photos associées',
                button: { text: 'Ajouter à la galerie' },
                multiple: true
            });
            frame.on('select', function(){
                var selection = frame.state().get('selection');
                selection.each(function(att){
                    var data = att.toJSON();
                    if($('#naffala_gallery_preview .naffala-gal-item[data-id="'+data.id+'"]').length) return;
                    var thumb = (data.sizes && data.sizes.thumbnail) ? data.sizes.thumbnail.url : data.url;
                    $('#naffala_gallery_preview').append(
                        '<div class="naffala-gal-item" data-id="'+data.id+'" style="position:relative;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;width:110px;height:110px;">' +
                        '<img src="'+thumb+'" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
                        '<button type="button" class="naffala-gal-remove" title="Retirer" style="position:absolute;top:4px;right:4px;background:#dc2626;color:#fff;border:none;border-radius:999px;width:22px;height:22px;cursor:pointer;font-weight:bold;line-height:1;">×</button>' +
                        '</div>'
                    );
                });
                syncIds();
            });
            frame.open();
        });
        $('#naffala_gallery_preview').on('click', '.naffala-gal-remove', function(){
            $(this).closest('.naffala-gal-item').remove();
            syncIds();
        });
        $('#naffala_gallery_clear_btn').on('click', function(){
            $('#naffala_gallery_preview').empty();
            syncIds();
        });
    });
    </script>
    <?php
}

add_action('save_post', function ($post_id) {
    if (!isset($_POST['naffala_gallery_nonce']) || !wp_verify_nonce($_POST['naffala_gallery_nonce'], 'naffala_gallery_save')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!current_user_can('edit_post', $post_id)) return;

    $raw = isset($_POST['naffala_gallery_ids']) ? sanitize_text_field(wp_unslash($_POST['naffala_gallery_ids'])) : '';
    $ids = array_values(array_filter(array_map('intval', explode(',', $raw))));
    update_post_meta($post_id, '_naffala_gallery_ids', implode(',', $ids));
});

add_action('admin_enqueue_scripts', function ($hook) {
    if (in_array($hook, ['post.php', 'post-new.php', 'toplevel_page_naffala-front-media'], true)) {
        wp_enqueue_media();
    }
});

/**
 * 1C. Page d'administration "Photos du Front" (images globales du site vitrine)
 */
function naffala_front_media_slots() {
    return [
        'showcase_mobile' => 'Carte Accueil — Applications Mobiles',
        'showcase_saas' => 'Carte Accueil — SaaS & Plateformes',
        'showcase_abidjan' => 'Carte Accueil — Standards & TMA',
        'flat_lead' => 'Illustration — Suivi Dev / Test / Prod',
        'flat_dev' => 'Illustration — Ingénierie & IA',
        'flat_mobile' => 'Illustration — Méthode en 4 étapes',
        'about_leadership' => 'Page À propos — Photo Équipe / Direction',
    ];
}

add_action('admin_menu', function () {
    remove_menu_page('edit-comments.php');
    add_menu_page(
        'Photos du Front NAFALLA',
        'Photos du Front',
        'manage_options',
        'naffala-front-media',
        'naffala_render_front_media_page',
        'dashicons-images-alt2',
        25
    );
});

function naffala_render_front_media_page() {
    if (!current_user_can('manage_options')) return;

    $slots = naffala_front_media_slots();
    $saved = false;

    if (isset($_POST['naffala_front_media_nonce']) && wp_verify_nonce($_POST['naffala_front_media_nonce'], 'naffala_front_media_save')) {
        $data = [];
        foreach ($slots as $key => $label) {
            $id = isset($_POST['naffala_media'][$key]) ? intval($_POST['naffala_media'][$key]) : 0;
            if ($id > 0) {
                $data[$key] = $id;
            }
        }
        update_option('naffala_front_media', $data, false);
        $saved = true;

        // Déclencher la revalidation Next.js immédiatement
        if (defined('NAFFALA_REVALIDATE_URL') && defined('NAFFALA_REVALIDATE_SECRET')) {
            wp_remote_post(NAFFALA_REVALIDATE_URL, [
                'timeout' => 5,
                'blocking' => false,
                'headers' => [
                    'Content-Type' => 'application/json',
                    'x-revalidate-secret' => NAFFALA_REVALIDATE_SECRET,
                ],
                'body' => wp_json_encode(['type' => 'media', 'slug' => 'home']),
            ]);
        }
    }

    $current = get_option('naffala_front_media', []);
    if (!is_array($current)) $current = [];
    ?>
    <div class="wrap">
        <h1>Photos du Site Front — NAFALLA Technologie</h1>
        <p style="max-width:720px;color:#475569;">
            Téléversez ou choisissez ici les photos utilisées directement sur le site vitrine Next.js. Laissez un emplacement vide pour conserver l'illustration NAFALLA par défaut.
        </p>
        <?php if ($saved): ?>
            <div class="notice notice-success is-dismissible"><p><strong>Photos enregistrées !</strong> Le site Next.js a été notifié pour se rafraîchir.</p></div>
        <?php endif; ?>

        <form method="post">
            <?php wp_nonce_field('naffala_front_media_save', 'naffala_front_media_nonce'); ?>
            <table class="form-table" role="presentation">
                <?php foreach ($slots as $key => $label):
                    $att_id = isset($current[$key]) ? intval($current[$key]) : 0;
                    $img_url = $att_id ? wp_get_attachment_image_url($att_id, 'medium') : '';
                ?>
                <tr>
                    <th scope="row"><label><?php echo esc_html($label); ?></label></th>
                    <td>
                        <input type="hidden" name="naffala_media[<?php echo esc_attr($key); ?>]" id="naffala_slot_<?php echo esc_attr($key); ?>" value="<?php echo esc_attr($att_id); ?>" />
                        <div id="naffala_prev_<?php echo esc_attr($key); ?>" style="margin-bottom:8px;">
                            <?php if ($img_url): ?>
                                <img src="<?php echo esc_url($img_url); ?>" style="max-width:260px;max-height:140px;border-radius:10px;border:1px solid #cbd5e1;display:block;" />
                            <?php else: ?>
                                <span style="color:#64748b;font-style:italic;">Image par défaut du thème NAFALLA</span>
                            <?php endif; ?>
                        </div>
                        <button type="button" class="button naffala-pick-slot" data-slot="<?php echo esc_attr($key); ?>">Choisir / Téléverser une photo</button>
                        <button type="button" class="button naffala-clear-slot" data-slot="<?php echo esc_attr($key); ?>" style="margin-left:6px;">Réinitialiser</button>
                    </td>
                </tr>
                <?php endforeach; ?>
            </table>
            <?php submit_button('Enregistrer les photos du Front'); ?>
        </form>
    </div>
    <script>
    jQuery(function($){
        $('.naffala-pick-slot').on('click', function(e){
            e.preventDefault();
            var slot = $(this).data('slot');
            var frame = wp.media({
                title: 'Choisir une image pour le site',
                button: { text: 'Utiliser cette photo' },
                multiple: false
            });
            frame.on('select', function(){
                var att = frame.state().get('selection').first().toJSON();
                var url = (att.sizes && att.sizes.medium) ? att.sizes.medium.url : att.url;
                $('#naffala_slot_' + slot).val(att.id);
                $('#naffala_prev_' + slot).html('<img src="'+url+'" style="max-width:260px;max-height:140px;border-radius:10px;border:1px solid #cbd5e1;display:block;" />');
            });
            frame.open();
        });
        $('.naffala-clear-slot').on('click', function(){
            var slot = $(this).data('slot');
            $('#naffala_slot_' + slot).val('');
            $('#naffala_prev_' + slot).html('<span style="color:#64748b;font-style:italic;">Image par défaut du thème NAFALLA</span>');
        });
    });
    </script>
    <?php
}

/**
 * 2. REST API : exposition des galeries + endpoint /naffala/v1/media + CORS
 */
add_action('rest_api_init', function () {
    // Galerie associée sur posts & services
    foreach (['post', 'service'] as $pt) {
        register_rest_field($pt, 'naffala_gallery', [
            'get_callback' => function ($object) {
                $raw = get_post_meta($object['id'], '_naffala_gallery_ids', true);
                $ids = array_values(array_filter(array_map('intval', explode(',', (string) $raw))));
                $urls = [];
                foreach ($ids as $id) {
                    $u = wp_get_attachment_image_url($id, 'large');
                    if ($u) $urls[] = $u;
                }
                return $urls;
            },
            'schema' => [
                'description' => 'Images associées (galerie front NAFALLA)',
                'type' => 'array',
                'items' => ['type' => 'string'],
            ],
        ]);
    }

    // Endpoint global des photos du Front
    register_rest_route('naffala/v1', '/media', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            $stored = get_option('naffala_front_media', []);
            $result = [];
            if (is_array($stored)) {
                foreach ($stored as $key => $att_id) {
                    $u = wp_get_attachment_image_url(intval($att_id), 'full');
                    if ($u) $result[$key] = $u;
                }
            }
            return rest_ensure_response($result);
        },
    ]);

    // CORS pour l'API REST vers le domaine du front Next.js
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function ($value) {
        $allowed_origin = defined('NAFFALA_FRONTEND_URL') ? NAFFALA_FRONTEND_URL : 'http://localhost:3000';
        $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

        if ($origin && ($origin === $allowed_origin || str_contains($origin, 'localhost') || str_ends_with($origin, '.vercel.app') || str_ends_with($origin, '.trycloudflare.com'))) {
            header('Access-Control-Allow-Origin: ' . esc_url_raw($origin));
        } else {
            header('Access-Control-Allow-Origin: ' . esc_url_raw($allowed_origin));
        }

        header('Access-Control-Allow-Methods: GET, OPTIONS');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Authorization, Content-Type');
        return $value;
    });
}, 15);

/**
 * 3. Webhook à la publication d'un article ou service [EF-10, T1.6]
 */
add_action('transition_post_status', function ($new_status, $old_status, $post) {
    if ($new_status !== 'publish') {
        return;
    }

    if (!in_array($post->post_type, ['post', 'service', 'page'], true)) {
        return;
    }

    if (wp_is_post_revision($post->ID) || wp_is_post_autosave($post->ID)) {
        return;
    }

    $payload = [
        'type' => $post->post_type,
        'slug' => $post->post_name,
        'title' => html_entity_decode(get_the_title($post), ENT_QUOTES, 'UTF-8'),
        'status' => $new_status,
        'published_at' => current_time('c'),
    ];

    if (defined('NAFFALA_REVALIDATE_URL') && defined('NAFFALA_REVALIDATE_SECRET')) {
        wp_remote_post(NAFFALA_REVALIDATE_URL, [
            'timeout' => 5,
            'blocking' => false,
            'headers' => [
                'Content-Type' => 'application/json',
                'x-revalidate-secret' => NAFFALA_REVALIDATE_SECRET,
            ],
            'body' => wp_json_encode($payload),
        ]);
    }

    if (defined('NAFFALA_N8N_PUBLISH_WEBHOOK') && $post->post_type === 'post') {
        wp_remote_post(NAFFALA_N8N_PUBLISH_WEBHOOK, [
            'timeout' => 5,
            'blocking' => false,
            'headers' => [
                'Content-Type' => 'application/json',
            ],
            'body' => wp_json_encode($payload),
        ]);
    }
}, 10, 3);

// Désactiver XML-RPC (durcissement sécurité ENF-05)
add_filter('xmlrpc_enabled', '__return_false');
