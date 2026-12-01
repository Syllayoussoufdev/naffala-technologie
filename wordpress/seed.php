<?php
/**
 * Script d'initialisation du contenu officiel NAFALLA Technologie [T1.4]
 * Exécution : wp eval-file /seed.php
 */

if (!defined('ABSPATH')) {
    exit;
}

echo "=== Initialisation du contenu NAFALLA Technologie ===\n";

// Nettoyer les anciens contenus de démonstration génériques
$old_posts = get_posts(['post_type' => ['post', 'service'], 'numberposts' => -1, 'post_status' => 'any']);
foreach ($old_posts as $op) {
    wp_delete_post($op->ID, true);
}

// 1. Catégories d'articles ESN / Transformation Numérique
$categories = [
    'transformation-digitale' => 'Transformation Digitale',
    'applications-saas' => 'Applications & SaaS',
    'maintenance-fiabilite' => 'Maintenance & Fiabilité',
    'gestion-de-projet' => 'Gestion de Projet',
];

$cat_ids = [];
foreach ($categories as $slug => $name) {
    $term = term_exists($slug, 'category');
    if (!$term) {
        $term = wp_insert_term($name, 'category', ['slug' => $slug]);
    }
    if (!is_wp_error($term)) {
        $cat_ids[$slug] = (int) (is_array($term) ? $term['term_id'] : $term);
    }
}

// 2. 4 Services officiels NAFALLA Technologie (CPT service)
$services = [
    [
        'slug' => 'applications-mobiles-sur-mesure',
        'title' => 'Applications Mobiles sur Mesure',
        'excerpt' => 'Conception et développement d\'applications iOS et Android adaptées aux usages ivoiriens : mobile-first, paiement mobile et performance sur réseaux 4G.',
        'content' => '<p>Nous concevons des applications mobiles robustes, rapides et pensées pour l\'adoption réelle par vos clients et collaborateurs en Côte d\'Ivoire.</p><h3>Pensées pour les réalités du terrain</h3><p>Contrairement aux solutions génériques conçues ailleurs, nos applications intègrent dès l\'architecture les contraintes locales : légèreté, mode hors-ligne si nécessaire, et intégration des moyens de paiement mobile (Wave, Orange Money, MTN MoMo, Moov Money).</p><h3>Ce que nous livrons</h3><ul><li>Applications métier pour forces de vente, livreurs et équipes terrain</li><li>Applications clients (banque, assurance, distribution, services)</li><li>Interfaces intuitives validées par maquettes avant développement</li><li>Publication complète sur App Store et Google Play</li></ul>',
        'meta' => [
            'service_icon' => 'smartphone',
            'service_order' => 1,
            'service_benefits' => wp_json_encode([
                'Budget clair dès le départ sans dérive en cours de route',
                'Intégration native des paiements mobiles et usages locaux',
                'Suivi transparent de l\'avancement sur environnements Dev / Test / Prod',
                'Code propre, documenté et maintenable dans la durée',
            ]),
            'service_steps' => wp_json_encode([
                ['title' => 'Cadrage & Maquettes', 'desc' => 'Atelier métier, parcours utilisateurs et validation visuelle avant d\'écrire une ligne de code.'],
                ['title' => 'Développement Agile', 'desc' => 'Livraisons régulières testables en direct via notre application de suivi de projet.'],
                ['title' => 'Mise en ligne & TMA', 'desc' => 'Déploiement sur les stores, formation des équipes et maintenance contractualisée.'],
            ]),
            'service_faq' => wp_json_encode([
                ['q' => 'Puis-je tester l\'application pendant sa création ?', 'a' => 'Oui. Grâce à nos environnements de développement et de test, vous suivez et testez chaque avancée sans attendre la livraison finale.'],
                ['q' => 'Sommes-nous propriétaires du code source ?', 'a' => 'Absolument. Vous conservez la pleine maîtrise et propriété de votre produit et de vos données.'],
            ]),
        ],
    ],
    [
        'slug' => 'developpement-saas-logiciels-metier',
        'title' => 'Développement de SaaS & Logiciels sur Mesure',
        'excerpt' => 'Digitalisez vos ventes, votre suivi client et vos opérations internes avec une plateforme web sur mesure, sécurisée et évolutive.',
        'content' => '<p>Remplacez les tableurs dispersés et les saisies manuelles chronophages par un outil en ligne taillé exactement sur vos processus métier.</p><h3>Un outil adopté par vos équipes</h3><p>Nous privilégions la clarté et la simplicité d\'utilisation : chaque écran répond à un besoin concret de vos collaborateurs pour accélérer l\'adoption sans perturber votre activité.</p><h3>Exemples de plateformes conçues</h3><ul><li>Portails de gestion des ventes, devis et suivi client (CRM métier)</li><li>Outils internes pour compagnies d\'assurance, banques et PME de distribution</li><li>Plateformes SaaS multi-entreprises prêtes à passer à l\'échelle</li><li>Tableaux de bord décisionnels et automatisation des workflows</li></ul>',
        'meta' => [
            'service_icon' => 'layers',
            'service_order' => 2,
            'service_benefits' => wp_json_encode([
                'Centralisation sécurisée de vos données clients et opérationnelles',
                'Réduction des erreurs de saisie et gain de temps immédiat',
                'Architecture cloud moderne conçue pour évoluer avec votre croissance',
                'Formation des équipes et documentation claire incluses',
            ]),
            'service_steps' => wp_json_encode([
                ['title' => 'Audit des processus', 'desc' => 'Cartographie de vos flux actuels et définition du périmètre prioritaire (MVP).'],
                ['title' => 'Itérations visibles', 'desc' => 'Accès permanent aux environnements Dev et Test pour valider chaque module.'],
                ['title' => 'Déploiement sécurisé', 'desc' => 'Mise en production progressive sans interruption de votre activité.'],
            ]),
            'service_faq' => wp_json_encode([
                ['q' => 'Combien de temps faut-il pour lancer une première version ?', 'a' => 'Selon la complexité, une première version opérationnelle (MVP) est généralement livrée en 6 à 12 semaines avec jalons transparents.'],
                ['q' => 'Comment sécurisez-vous nos données d\'entreprise ?', 'a' => 'Chiffrement HTTPS, gestion stricte des rôles utilisateurs, sauvegardes automatisées et respect de la loi ivoirienne n° 2013-450.'],
            ]),
        ],
    ],
    [
        'slug' => 'maintenance-evolution-applicative',
        'title' => 'Maintenance & Évolution Applicative (TMA)',
        'excerpt' => 'Ne craignez plus l\'après-livraison : bénéficiez d\'une maintenance contractualisée à coût prévisible, de mises à jour de sécurité et d\'évolutions continues.',
        'content' => '<p>La principale crainte des dirigeants à Abidjan après la livraison d\'un projet digital ? Voir le prestataire disparaître ou recevoir des factures imprévisibles au moindre bug.</p><h3>Un coût de maintenance clair et maîtrisé</h3><p>Chez NAFALLA, la maintenance est contractualisée dès le départ : vous connaissez exactement le périmètre couvert, nos délais de réaction et le budget mensuel ou annuel.</p><h3>Périmètre de nos contrats TMA</h3><ul><li>Maintenance corrective : diagnostic et résolution rapide des anomalies</li><li>Maintenance préventive : mises à jour de sécurité, sauvegardes et monitoring</li><li>Maintenance évolutive : ajout de nouvelles fonctionnalités au fil de vos besoins</li><li>Support réactif et suivi des tickets en toute transparence</li></ul>',
        'meta' => [
            'service_icon' => 'shield-check',
            'service_order' => 3,
            'service_benefits' => wp_json_encode([
                'Forfait de maintenance clair et prévisible, zéro facturation surprise',
                'Garantie de correction des bugs après livraison',
                'Veille de sécurité et mises à jour régulières des dépendances',
                'Interlocuteur technique disponible basé à Abidjan',
            ]),
            'service_steps' => wp_json_encode([
                ['title' => 'Contrat & SLA clairs', 'desc' => 'Définition transparente des délais de prise en charge et du forfait mensuel.'],
                ['title' => 'Monitoring continu', 'desc' => 'Surveillance de la disponibilité, des performances et des sauvegardes.'],
                ['title' => 'Évolutions planifiées', 'desc' => 'Déploiement maîtrisé des améliorations via Dev → Test → Production.'],
            ]),
            'service_faq' => wp_json_encode([
                ['q' => 'Maintenez-vous uniquement les applications développées par NAFALLA ?', 'a' => 'Nous assurons en priorité la maintenance de nos réalisations, et pouvons reprendre une application existante après un audit technique préalable.'],
            ]),
        ],
    ],
    [
        'slug' => 'audit-securisation-reprise-projet',
        'title' => 'Audit, Sécurisation & Finalisation de Projets',
        'excerpt' => 'Transformez un prototype ou une application générée par IA en un produit fiable, sécurisé et prêt pour la production sans repartir de zéro.',
        'content' => '<p>Vous avez démarré un prototype avec des outils d\'IA ou un prestataire précédent, mais le code devient difficile à maintenir ou présente des failles de sécurité ?</p><h3>Industrialiser sans tout jeter</h3><p>Nous réalisons un audit pragmatique de votre base de code, corrigeons les vulnérabilités critiques, structurons l\'architecture et finalisons votre produit jusqu\'à sa mise en production.</p><ul><li>Audit de sécurité, qualité de code et performances</li><li>Correction de bugs bloquants et stabilisation de l\'architecture</li><li>Mise en place d\'environnements propres (Dev / Test / Prod)</li><li>Accompagnement ponctuel ou reprise complète du développement</li></ul>',
        'meta' => [
            'service_icon' => 'code-2',
            'service_order' => 4,
            'service_benefits' => wp_json_encode([
                'Évite de repartir de zéro tout en assainissant les fondations',
                'Sécurisation des données utilisateurs et des API',
                'Plan d\'action chiffré et priorisé avant toute intervention',
                'Passage à l\'échelle serein pour vos premiers clients',
            ]),
            'service_steps' => wp_json_encode([
                ['title' => 'Audit flash du code', 'desc' => 'Revue de l\'architecture, de la sécurité et des points bloquants.'],
                ['title' => 'Plan de fiabilisation', 'desc' => 'Devis transparent classant les corrections par priorité.'],
                ['title' => 'Finalisation & livraison', 'desc' => 'Stabilisation, tests et déploiement en production.'],
            ]),
            'service_faq' => wp_json_encode([
                ['q' => 'Travaillez-vous avec des fondateurs solo ou startups ?', 'a' => 'Oui, nous accompagnons les fondateurs et développeurs indépendants qui souhaitent professionnaliser et sécuriser un prototype avant lancement commercial.'],
            ]),
        ],
    ],
];

foreach ($services as $svc) {
    $post_id = wp_insert_post([
        'post_title' => $svc['title'],
        'post_name' => $svc['slug'],
        'post_excerpt' => $svc['excerpt'],
        'post_content' => $svc['content'],
        'post_status' => 'publish',
        'post_type' => 'service',
        'menu_order' => $svc['meta']['service_order'],
    ]);

    if ($post_id && !is_wp_error($post_id)) {
        foreach ($svc['meta'] as $k => $v) {
            update_post_meta($post_id, $k, $v);
        }
    }
}

// 3. 5 Articles de blog officiels NAFALLA Technologie
$posts = [
    [
        'slug' => 'maitriser-cout-maintenance-application-sur-mesure-abidjan',
        'title' => 'Comment maîtriser le coût et la maintenance d\'une application sur mesure à Abidjan',
        'excerpt' => 'Budget qui dérive, prestataire injoignable après livraison : voici les 4 règles concrètes pour sécuriser votre investissement digital.',
        'category' => 'maintenance-fiabilite',
        'content' => '<p>Pour de nombreux dirigeants de PME en Côte d\'Ivoire, le frein principal à la digitalisation n\'est pas la technologie : c\'est la peur d\'un budget incontrôlable et d\'une maintenance imprévisible après la mise en ligne.</p><h2>1. Exiger un périmètre clair avant de coder</h2><p>Un cahier des charges précis accompagné de maquettes validées évite les malentendus coûteux en cours de développement.</p><h2>2. Contractualiser la maintenance dès le devis initial</h2><p>La maintenance n\'est pas une option de dernière minute. Définir à l\'avance un forfait mensuel ou annuel couvrant les mises à jour de sécurité et corrections garantit zéro surprise.</p><h2>3. Suivre l\'avancement sur des environnements réels</h2><p>Ne vous contentez pas de comptes rendus par email : demandez un accès aux environnements de développement et de test pour valider concrètement chaque étape.</p><h2>4. Conserver la propriété du code et des données</h2><p>Assurez-vous que votre entreprise reste propriétaire du dépôt de code, du nom de domaine et de la base de données.</p>',
    ],
    [
        'slug' => 'pourquoi-environnements-dev-test-prod-securisent-vos-projets',
        'title' => 'Pourquoi les environnements Dev, Test et Production changent tout pour vos projets digitaux',
        'excerpt' => 'Découvrez comment la séparation des environnements et une application de suivi éliminent l\'effet « tunnel » entre deux réunions.',
        'category' => 'gestion-de-projet',
        'content' => '<p>Dans de nombreux projets informatiques, le client découvre le résultat trop tard, parfois quelques jours avant la date prévue de lancement. C\'est ce qui provoque retards et frustrations.</p><h2>Trois environnements, zéro mauvaise surprise</h2><ul><li><strong>Développement (Dev) :</strong> l\'atelier où les nouvelles fonctionnalités prennent vie chaque semaine.</li><li><strong>Test (Staging) :</strong> la copie conforme de votre future application où vos équipes valident chaque parcours en conditions réelles.</li><li><strong>Production (Prod) :</strong> la version stable, sécurisée et accessible à vos utilisateurs finaux.</li></ul><h2>La transparence comme standard chez NAFALLA</h2><p>Sur nos projets d\'envergure, notre application de suivi permet aux responsables digitaux de visualiser l\'état d\'avancement à tout moment, sans attendre la prochaine réunion hebdomadaire.</p>',
    ],
    [
        'slug' => 'digitaliser-ventes-suivi-client-pme-cote-divoire',
        'title' => 'Digitaliser les ventes et le suivi client d\'une PME : par où commencer sans perturber l\'équipe ?',
        'excerpt' => 'Passer d\'Excel et WhatsApp à un logiciel métier sur mesure demande méthode et pédagogie. Guide pratique en 3 étapes.',
        'category' => 'transformation-digitale',
        'content' => '<p>Lorsqu\'une PME de distribution atteint 20 à 50 collaborateurs, les fichiers Excel partagés et les échanges dispersés sur WhatsApp atteignent vite leurs limites : erreurs de saisie, relances oubliées et manque de visibilité pour la direction.</p><h2>Étape 1 : Cibler le processus le plus chronophage</h2><p>Inutile de tout transformer en un jour. Commencez par la prise de commande, la facturation ou le suivi des prospects.</p><h2>Étape 2 : Privilégier une interface simple et mobile-first</h2><p>Plus l\'outil est clair sur smartphone et ordinateur, plus vite vos équipes l\'adoptent sans résistance au changement.</p><h2>Étape 3 : Former et accompagner le démarrage</h2><p>Une courte formation pratique et un support réactif durant les premières semaines transforment l\'essai en gain de productivité durable.</p>',
    ],
    [
        'slug' => 'transformer-prototype-ia-en-produit-fiable-securise',
        'title' => 'De l\'idée générée par IA au produit fiable en production : les 5 pièges à éviter',
        'excerpt' => 'Les outils de génération de code accélèrent le prototypage, mais l\'industrialisation exige sécurité, architecture propre et tests.',
        'category' => 'applications-saas',
        'content' => '<p>De plus en plus de fondateurs et développeurs indépendants à Abidjan créent rapidement un premier prototype grâce à l\'IA. C\'est une excellente manière de valider un concept, mais passer en production demande une rigueur supplémentaire.</p><h2>Les 5 points critiques à auditer avant lancement</h2><ol><li><strong>Gestion des clés et secrets :</strong> aucune clé API ne doit rester exposée côté client.</li><li><strong>Contrôle des accès :</strong> vérifier chaque route serveur et chaque permission utilisateur.</li><li><strong>Validation des données :</strong> ne jamais faire confiance aux entrées navigateur.</li><li><strong>Structure maintenable :</strong> découper le code pour pouvoir ajouter des fonctionnalités sans tout casser.</li><li><strong>Sauvegardes et monitoring :</strong> être alerté avant vos utilisateurs en cas d\'incident.</li></ol>',
    ],
    [
        'slug' => 'concevoir-application-mobile-adaptee-marche-ivoirien',
        'title' => 'Concevoir une application mobile réellement adaptée au marché ivoirien',
        'excerpt' => 'Poids des pages, connexions mobiles variables, paiement mobile et UX claire : les standards techniques pour réussir en Côte d\'Ivoire.',
        'category' => 'applications-saas',
        'content' => '<p>Une application brillante sur un Wi-Fi fibre peut devenir inutilisable sur le terrain si elle n\'a pas été conçue pour les usages réels en Afrique de l\'Ouest.</p><h2>Performance et sobriété réseau</h2><p>Optimiser la taille des images, limiter les requêtes inutiles et mettre en cache les données essentielles garantit une expérience fluide même en 3G/4G instable.</p><h2>Intégration des paiements locaux</h2><p>Intégrer des parcours de paiement mobile fluides et rassurants reste l\'un des premiers leviers de conversion pour les services B2C et B2B en Côte d\'Ivoire.</p>',
    ],
];

foreach ($posts as $idx => $p) {
    $cat_id = isset($cat_ids[$p['category']]) ? [$cat_ids[$p['category']]] : [];
    $post_date = date('Y-m-d H:i:s', strtotime('-' . ($idx * 4 + 1) . ' days'));

    wp_insert_post([
        'post_title' => $p['title'],
        'post_name' => $p['slug'],
        'post_excerpt' => $p['excerpt'],
        'post_content' => $p['content'],
        'post_status' => 'publish',
        'post_type' => 'post',
        'post_category' => $cat_id,
        'post_date' => $post_date,
    ]);
}

echo "=== Contenu NAFALLA Technologie initialisé : 4 services ESN, 5 articles, 4 catégories ===\n";
