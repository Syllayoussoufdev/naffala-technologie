<?php
/**
 * Publication des 2 nouveaux articles : Simplon CI + IA en développement
 * Exécution : wp eval-file /publish-new-posts.php --allow-root
 */

if (!defined('ABSPATH')) {
    exit;
}

// S'assurer que la catégorie existe
$cat_td = term_exists('transformation-digitale', 'category');
$cat_td_id = $cat_td ? (int) (is_array($cat_td) ? $cat_td['term_id'] : $cat_td) : 1;

$cat_ai = term_exists('ia-developpement', 'category');
if (!$cat_ai) {
    $cat_ai = wp_insert_term('IA & Développement', 'category', ['slug' => 'ia-developpement']);
}
$cat_ai_id = !is_wp_error($cat_ai) ? (int) (is_array($cat_ai) ? $cat_ai['term_id'] : $cat_ai) : $cat_td_id;

$new_posts = [
    [
        'slug' => 'simplon-cote-divoire-former-nouvelle-generation-talents-tech',
        'title' => 'Simplon Côte d\'Ivoire : comment la pédagogie active forge la nouvelle génération de créateurs digitaux à Abidjan',
        'excerpt' => 'Apprentissage par projets réels, exigence métier et programme Digital Creator : retour sur le rôle moteur de Simplon CI dans l\'écosystème numérique ivoirien.',
        'category' => [$cat_td_id],
        'date' => date('Y-m-d H:i:s', strtotime('-2 hours')),
        'content' => '<p>En Côte d\'Ivoire, la transformation numérique des entreprises se heurte souvent à un double défi : trouver des profils capables de livrer des produits fiables et comprendre les vrais enjeux métier des PME locales. C\'est précisément sur ce terrain que <strong>Simplon Côte d\'Ivoire</strong> joue un rôle décisif.</p><h2>Une pédagogie par l\'action ancrée dans le réel</h2><p>Loin des formations purement théoriques, la méthode Simplon place chaque apprenant en situation professionnelle dès le premier jour : cadrage de besoin, marketing digital, architecture technique, gestion de projet et soutenance devant des jurys exigeants.</p><h2>Du code à la création de valeur business</h2><p>À travers des initiatives comme le parcours <strong>SIMPLON CI – GIZ Digital Creator</strong>, les futurs entrepreneurs et développeurs apprennent qu\'une entreprise technologique réussie ne repose pas uniquement sur le code : elle exige un positionnement clair, une maîtrise des coûts et une vraie écoute des utilisateurs finaux.</p><h2>L\'ADN que nous portons chez NAFALLA Technologie</h2><p>Cette exigence de concret, de transparence et d\'aboutissement irrigue directement notre façon de travailler chez <strong>NAFALLA</strong> : livrer des applications utiles, maintenables et pensées pour l\'impact réel des entreprises ivoiriennes.</p>',
    ],
    [
        'slug' => 'ia-en-developpement-logiciel-accelerateur-ou-risque-entreprise',
        'title' => 'L\'IA en développement logiciel : comment livrer plus vite sans sacrifier la sécurité ni la maintenabilité',
        'excerpt' => 'Assistants de code, génération de prototypes et automatisation : l\'IA bouleverse l\'ingénierie logicielle. Voici comment une ESN moderne en tire le meilleur pour ses clients.',
        'category' => [$cat_ai_id],
        'date' => date('Y-m-d H:i:s', strtotime('-1 hour')),
        'content' => '<p>L\'intelligence artificielle a transformé le métier de développeur en un temps record. Aujourd\'hui, générer une maquette interactive ou une première version fonctionnelle prend quelques jours au lieu de plusieurs semaines. Mais pour une entreprise établie, la vraie question reste intacte : <strong>le produit tiendra-t-il en production ?</strong></p><h2>Ce que l\'IA accélère brillamment</h2><ul><li><strong>Prototypage rapide :</strong> valider une idée avec les équipes métier avant d\'engager de lourds budgets.</li><li><strong>Automatisation des tâches répétitives :</strong> tests unitaires, documentation, intégrations API et workflows n8n.</li><li><strong>Réduction des délais et des coûts :</strong> concentrer le temps des ingénieurs sur l\'architecture et la valeur métier.</li></ul><h2>Là où l\'expertise humaine reste irremplaçable</h2><p>Sans supervision rigoureuse, du code généré automatiquement peut introduire des failles de sécurité, des fuites de clés API ou une architecture impossible à faire évoluer six mois plus tard.</p><h2>L\'approche NAFALLA : IA augmentée + rigueur Dev / Test / Prod</h2><p>Chez <strong>NAFALLA Technologie</strong>, nous combinons la vélocité des outils d\'IA modernes avec une discipline d\'ingénierie stricte : revue de code humaine, validation serveur, conformité loi ivoirienne n° 2013-450, environnements séparés <strong>Dev / Test / Production</strong> et maintenance contractualisée. C\'est ainsi que l\'IA devient un véritable avantage compétitif, et non une dette technique cachée.</p>',
    ],
];

foreach ($new_posts as $p) {
    $existing = get_page_by_path($p['slug'], OBJECT, 'post');
    $post_data = [
        'post_title' => $p['title'],
        'post_name' => $p['slug'],
        'post_excerpt' => $p['excerpt'],
        'post_content' => $p['content'],
        'post_status' => 'publish',
        'post_type' => 'post',
        'post_category' => $p['category'],
        'post_date' => $p['date'],
    ];

    if ($existing) {
        $post_data['ID'] = $existing->ID;
        wp_update_post($post_data);
    } else {
        wp_insert_post($post_data);
    }
}

echo "=== 2 nouveaux articles publiés : Simplon CI + IA en développement ===\n";
