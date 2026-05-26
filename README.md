# 📚 Bibliothèque Numérique - SAVOIR+

## Description
Bibliothèque numérique complète inspirée de Kolibri/SAVOIR+ avec interface "Bibliothèque Libre".
Fonctionnement 100% hors-ligne sur serveur local.

## Fonctionnalités

### ✅ Gestion des Utilisateurs
- **Super-Admin** : Tableau de bord complet, gestion des ressources et membres
- **Professeur** : Espace pédagogique réservé, suivi des élèves
- **Élève** : Consultation, recherche, évaluations, progression

### ✅ Navigation par "Fenêtres"
- Interface modale intuitive par matière
- Onglets : Cours & Livres / Vidéos & Audios / Épreuves & Évaluations

### ✅ Arborescence du Catalogue
- **Scolaire** : Remédiation (Français, Maths, Anglais), Bureautique, Formation des jeunes
- **Culturelle** : Science, Droit, Romans, Magazines, Arts, Santé, Croissance personnelle

### ✅ Système d'Évaluation (Volet)
- Notation par étoiles (1-5)
- Commentaires et avis
- Statistiques de lecture
- Quiz interactifs avec résultats détaillés

### ✅ Images d'Arrière-Plan
- Ambiance bibliothèque classique & moderne
- Fonds différents par section (accueil, scolaire, culturelle, professeur, lecture)

### ✅ Spécifications Techniques
- Hébergement local (LAN/Wi-Fi sans internet)
- Formats : PDF, ePub, Vidéo, Audio
- Pagination des ressources
- Lecteur de documents intégré
- Mode sombre/clair

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Super-Admin | admin@bibliotheque.local | admin123 |
| Professeur | prof@bibliotheque.local | prof123 |
| Élève | jean@bibliotheque.local | eleve123 |
| Élève | sophie@bibliotheque.local | eleve123 |

## Installation

1. Téléchargez l'archive
2. Décompressez dans un dossier
3. Ouvrez `index.html` dans un navigateur moderne
4. Connectez-vous avec un compte de démo

## Structure des fichiers

```
bibliotheque_numerique/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles complets (thème bibliothèque)
├── js/
│   └── app.js          # Logique JavaScript complète
└── README.md           # Ce fichier
```

## Technologies
- HTML5 / CSS3 / JavaScript vanilla
- Font Awesome 6.5.1 (CDN)
- Google Fonts (Playfair Display + Inter)
- Images d'arrière-plan via Unsplash (CDN)

## Notes
- Pour un déploiement complet, remplacer les données de démo par une base de données (SQLite/PostgreSQL)
- Le lecteur PDF nécessite PDF.js pour une lecture complète
- Les vidéos utilisent le lecteur HTML5 natif
