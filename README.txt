========================================
       SHOP ELITE - SITE E-COMMERCE
========================================

Guide d'installation et d'utilisation

========================================
DESCRIPTION
========================================

ShopElite est un site web e-commerce moderne et responsive développé avec HTML5, CSS3, Bootstrap 5 et JavaScript vanilla. 
Le projet inclut toutes les fonctionnalités essentielles d'une boutique en ligne: catalogue de produits, panier, 
gestion des commandes, authentification utilisateur et interface d'administration.

========================================
STRUCTURE DU PROJET
========================================

ecommerce/
│
├── index.html                 # Page d'accueil
├── products.html              # Liste des produits
├── product-detail.html         # Détails d'un produit
├── cart.html                  # Panier d'achat
├── checkout.html              # Validation de commande
├── login.html                 # Connexion utilisateur
├── register.html              # Inscription utilisateur
├── admin.html                 # Tableau de bord administrateur
│
├── assets/
│   ├── css/
│   │   ├── style.css          # Styles principaux
│   │   └── responsive.css     # Styles responsive
│   │
│   ├── js/
│   │   ├── data.js            # Données produits et utilitaires
│   │   ├── main.js            # Fonctionnalités principales
│   │   ├── cart.js            # Gestion du panier
│   │   ├── auth.js            # Authentification
│   │   └── admin.js           # Interface admin
│   │
│   ├── images/
│   │   ├── products/          # Images des produits
│   │   ├── banners/           # Bannières du site
│   │   └── icons/             # Icônes et logos
│   │
│   └── vendor/
│       ├── bootstrap/          # Fichiers Bootstrap (optionnel)
│       └── fontawesome/        # Fichiers Font Awesome (optionnel)
│
└── README.txt                 # Ce fichier

========================================
PRÉREQUIS
========================================

- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel mais recommandé)
- Connexion internet (pour les CDN Bootstrap/Font Awesome)

========================================
INSTALLATION
========================================

MÉTHODE 1: OUVERTURE DIRECTE (Simple)
1. Téléchargez ou clonez le projet
2. Ouvrez le dossier "site ecommerce"
3. Double-cliquez sur "index.html"

MÉTHODE 2: SERVEUR LOCAL (Recommandé)
1. Installez un serveur local (Live Server pour VS Code, XAMPP, WAMP, etc.)
2. Démarrez le serveur web
3. Accédez au projet via http://localhost/chemin/vers/le/projet

MÉTHODE 3: DÉPLOIEMENT WEB
1. Uploadez tous les fichiers sur votre hébergement web
2. Assurez-vous que les permissions sont correctes
3. Accédez au site via votre domaine

========================================
CONFIGURATION
========================================

UTILISATION DES CDN (Défaut)
Le projet utilise Bootstrap et Font Awesome via CDN:
- Bootstrap 5.3.0
- Font Awesome 6.4.0

UTILISATION DES FICHIERS LOCAUX
Si vous préférez utiliser les fichiers locaux:
1. Téléchargez Bootstrap depuis https://getbootstrap.com/
2. Téléchargez Font Awesome depuis https://fontawesome.com/
3. Placez les fichiers dans les dossiers assets/vendor/
4. Modifiez les liens dans les fichiers HTML

========================================
FONCTIONNALITÉS
========================================

FONCTIONNALITÉS UTILISATEUR
- Navigation intuitive et responsive
- Catalogue de produits avec filtres et recherche
- Détails produits avec avis et spécifications
- Panier d'achat dynamique
- Processus de commande complet
- Authentification (inscription/connexion)
- Historique des commandes
- Design responsive pour mobile/desktop

FONCTIONNALITÉS ADMINISTRATEUR
- Tableau de bord avec statistiques
- Gestion des produits (CRUD)
- Gestion des commandes
- Visualisation des clients
- Interface moderne et intuitive

========================================
DONNÉES DE DÉMONSTRATION
========================================

Le projet inclut des données de démonstration:
- 12 produits variés (vêtements, électronique, maison, livres)
- 3 commandes exemples
- 2 utilisateurs de test
- Codes promo de démonstration

COMPTES DE TEST
- Utilisateur: jean.dupont@email.com / password123
- Admin: admin@shopelite.com / admin123

========================================
PERSONNALISATION
========================================

MODIFIER LE DESIGN
- Modifiez les fichiers dans assets/css/
- Les variables CSS sont définies au début de style.css
- Le design est entièrement personnalisable

AJOUTER DES PRODUITS
- Modifiez le fichier assets/js/data.js
- Ajoutez de nouveaux produits dans le tableau "products"
- Les images utilisent Picsum Photos pour les placeholders

MODIFIER LES CATÉGORIES
- Éditez le tableau "categories" dans data.js
- Mettez à jour les icônes correspondantes

========================================
NAVIGATION DU SITE
========================================

PAGES PRINCIPALES
- index.html: Accueil avec produits vedettes
- products.html: Catalogue complet avec filtres
- product-detail.html: Fiche produit détaillée
- cart.html: Panier et récapitulatif
- checkout.html: Processus de commande
- login.html: Connexion utilisateur
- register.html: Formulaire d'inscription
- admin.html: Interface d'administration

========================================
TECHNOLOGIES UTILISÉES
========================================

FRONTEND
- HTML5 (Sémantique et accessible)
- CSS3 (Flexbox, Grid, Animations)
- Bootstrap 5.3.0 (Framework CSS)
- Font Awesome 6.4.0 (Icônes)
- JavaScript ES6+ (Logique interactive)

CARACTÉRISTIQUES TECHNIQUES
- Design 100% responsive
- Support des navigateurs modernes
- Code modulaire et commenté
- Performance optimisée
- Accessibilité WCAG

========================================
DÉPANNAGE
========================================

PROBLÈMES COMMUNS

Images ne s'affichent pas
- Vérifiez la connexion internet (utilisation de Picsum Photos)
- Remplacez les URLs par des images locales

Styles ne s'appliquent pas
- Vérifiez les chemins des fichiers CSS
- Assurez-vous que les fichiers sont bien inclus

JavaScript ne fonctionne pas
- Vérifiez la console du navigateur (F12)
- Assurez-vous que tous les fichiers JS sont chargés

Panier ne se sauvegarde pas
- Le panier utilise localStorage
- Vérifiez que le navigateur autorise le stockage local

========================================
AMÉLIORATIONS FUTURES
========================================

FONCTIONNALITÉS À AJOUTER
- Système de paiement réel (Stripe, PayPal)
- Gestion des stocks en temps réel
- Système d'avis avec notation
- Recherche avancée avec filtres
- Programme de fidélité
- Newsletter et notifications
- Multilingue
- Optimisation SEO

========================================
SUPPORT
========================================

Pour toute question ou problème:
- Consultez la documentation du code
- Vérifiez la console du navigateur
- Testez sur différents navigateurs

========================================
LICENCE
========================================

Ce projet est fourni à titre éducatif et démonstratif.
Vous êtes libre de l'utiliser, modifier et distribuer
selon vos besoins.

========================================
VERSION
========================================

Version: 1.0.0
Dernière mise à jour: Janvier 2024

========================================
MERCI!
========================================

Merci d'utiliser ShopElite! Ce projet démontre
les meilleures pratiques en développement web moderne
et peut servir de base pour des projets e-commerce
plus complexes.
