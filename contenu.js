// TES CONTENUS : modifie seulement ce fichier. Les fichiers vont dans le dossier "medias".
const CONTENU = {
  accroche: "Une bonne idée mérite d'être vue.",
  // Un paragraphe par ligne entre guillemets
  apropos: [
    "Moi, c'est Emmanuel, alias EmmaKrist, créatif basé à Lomé, au Togo. Je filme, je monte et je conçois des visuels pour les marques, les associations et les événements.",
    "Du tournage à l'affiche, vous avez une seule personne pour toute votre campagne, et des créations qui vont ensemble.",
    "Le plus intéressant n'est pas ce qui a déjà été fait, mais tout ce qui reste à réaliser.",
  ],

  // logo : nom du fichier dans "medias". liens : le bouton reste caché tant que l'adresse est vide.
  experiences: [
    {
      structure: "ASMD",
      nomComplet: "Alliance Santé Mentale et Dignité",
      periode: "Depuis octobre 2026",
      statut: "Bénévole",
      presentation: "ONG béninoise qui défend la santé mentale et la dignité, et sensibilise le public à ces sujets.",
      role: "Chargé de communication",
      missions: ["Communication de l'ONG", "Affiches et visuels", "Montage vidéo"],
      logo: "logo-asmd.png",
      video: "video-asmd.mp4",
      liens: [{ nom: "Voir le TikTok", url: "https://www.tiktok.com/@asmdbenin" }]
    },
    {
      structure: "AGID.MEDIA",
      nomComplet: "",
      periode: "Depuis décembre 2026",
      statut: "Bénévole",
      presentation: "",
      role: "Vidéaste",
      missions: [],
      logo: "logo-agid.png",
      video: "video-agid.mp4",
      liens: [{ nom: "Voir le TikTok", url: "https://www.tiktok.com/@agid.media" }]
    },
  ],

  // categorie : "Affiches", "Logos et chartes", "Vidéos" ou "Campagnes"
  // La vidéo du milieu de la liste est au centre à l'ouverture. La première affiche est mise en avant.
  realisations: [
    { categorie: "Affiches", titre: "Moi, c'est Emmanuel", fichier: "affiche-emmanuel.jpg", format: [1000, 1000] },
    { categorie: "Vidéos", titre: "Vegeta, présentation du produit", fichier: "video-vegeta-1.mp4", format: [720, 1280] },
    { categorie: "Affiches", titre: "Boisson Botanika, « Rafraîchis-toi »", fichier: "affiche-botanika-1.jpg", format: [1300, 936] },
    { categorie: "Vidéos", titre: "Vegeta, en magasin", fichier: "video-vegeta-2.mp4", format: [720, 1280] },
    { categorie: "Affiches", titre: "Journée mondiale de la santé mentale", fichier: "affiche-sante-mentale.jpg", format: [1080, 1350] },
    { categorie: "Affiches", titre: "Humain ou artificiel", fichier: "affiche-humain-artificiel.jpg", format: [1000, 1000] },
    { categorie: "Vidéos", titre: "CFP Elite, vidéo de présentation", fichier: "video-cfp-elite.mp4", format: [720, 1280] },
    { categorie: "Affiches", titre: "Boisson Botanika, « L'énergie des plantes »", fichier: "affiche-botanika-2.jpg", format: [1300, 1300] },
    { categorie: "Affiches", titre: "Joyeux réveillon, ASMD", fichier: "affiche-asmd-reveillon.jpg", format: [1300, 1300] },
    { categorie: "Vidéos", titre: "Culte d'appréciation, annonce", fichier: "video-culte.mp4", format: [720, 900] },
    { categorie: "Affiches", titre: "Bon début de weekend", fichier: "affiche-weekend.jpg", format: [1080, 1080] },
    { categorie: "Affiches", titre: "Tu as le droit à l'erreur", fichier: "affiche-droit-erreur.jpg", format: [1080, 1080] },
    { categorie: "Vidéos", titre: "Vegeta, « Savoure, découvre, imagine »", fichier: "video-vegeta-3.mp4", format: [720, 1280] },
    { categorie: "Affiches", titre: "Vœux 2027, ASMD", fichier: "affiche-asmd-voeux-2027.jpg", format: [1080, 1080] },
    { categorie: "Affiches", titre: "La liste de Noël, ASMD", fichier: "affiche-asmd-noel.jpg", format: [1199, 1312] },
    { categorie: "Affiches", titre: "Graphic design is not free", fichier: "affiche-graphic-design.jpg", format: [1080, 1180] },
    { categorie: "Affiches", titre: "Publicité pour la réparation de téléphones", fichier: "affiche-reparation.jpg", format: [1122, 1402] },
    { categorie: "Affiches", titre: "Octobre rose, data story", fichier: "affiche-octobre-rose.jpg", format: [1286, 1500] },
    // { categorie: "Affiches", titre: "Affiche de concert", fichier: "affiche1.jpg" },
    // { categorie: "Vidéos", titre: "Couverture d'un mariage", fichier: "mariage.mp4" },
  ],

  organisations: [
    // { nom: "Nom", role: "Mon rôle", logo: "logo-client.png" },
  ],

  personnes: [
    // { nom: "Prénom Nom", role: "Cliente", mot: "Son avis.", photo: "photo.jpg" },
  ]
};
