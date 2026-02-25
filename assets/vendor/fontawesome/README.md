# Font Awesome Vendor Directory

Ce dossier contient les fichiers Font Awesome pour le projet ShopElite.

## Utilisation

Le projet utilise Font Awesome 6.4.0 via CDN pour des raisons de simplicité et de performance.

Si vous préférez utiliser les fichiers locaux:
1. Téléchargez Font Awesome depuis https://fontawesome.com/
2. Extrayez les fichiers dans ce dossier
3. Mettez à jour les liens dans les fichiers HTML

## Structure attendue

```
fontawesome/
├── css/
│   └── all.min.css
├── webfonts/
│   ├── fa-solid-900.woff2
│   ├── fa-regular-400.woff2
│   └── fa-brands-400.woff2
└── README.md
```

## CDN Actuel

Les fichiers HTML utilisent actuellement le CDN suivant:
- CSS: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css

## Icônes utilisées dans le projet

### Navigation
- `fas fa-store` - Logo ShopElite
- `fas fa-shopping-cart` - Panier
- `fas fa-user` - Compte utilisateur

### Catégories
- `fas fa-tshirt` - Vêtements
- `fas fa-laptop` - Électronique
- `fas fa-home` - Maison
- `fas fa-book` - Livres

### Actions
- `fas fa-plus` - Ajouter
- `fas fa-minus` - Retirer
- `fas fa-edit` - Modifier
- `fas fa-trash` - Supprimer
- `fas fa-eye` - Voir
- `fas fa-search` - Rechercher

### Social
- `fab fa-facebook` - Facebook
- `fab fa-twitter` - Twitter
- `fab fa-instagram` - Instagram
- `fab fa-google` - Google
- `fab fa-paypal` - PayPal

### Autres
- `fas fa-check` - Validation
- `fas fa-times` - Annulation
- `fas fa-star` - Évaluation
- `fas fa-heart` - Favoris
- `fas fa-bell` - Notifications
