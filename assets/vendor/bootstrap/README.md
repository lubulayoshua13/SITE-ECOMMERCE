# Bootstrap Vendor Directory

Ce dossier contient les fichiers Bootstrap pour le projet ShopElite.

## Utilisation

Le projet utilise Bootstrap 5.3.0 via CDN pour des raisons de simplicité et de performance.

Si vous préférez utiliser les fichiers locaux:
1. Téléchargez Bootstrap depuis https://getbootstrap.com/
2. Extrayez les fichiers dans ce dossier
3. Mettez à jour les liens dans les fichiers HTML

## Structure attendue

```
bootstrap/
├── css/
│   ├── bootstrap.min.css
│   └── bootstrap.min.css.map
├── js/
│   ├── bootstrap.min.js
│   └── bootstrap.min.js.map
└── README.md
```

## CDN Actuel

Les fichiers HTML utilisent actuellement les CDN suivants:
- CSS: https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css
- JS: https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js
