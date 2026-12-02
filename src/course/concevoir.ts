import type { Slide } from './types'

/* ════════════════════════════════════════════════════════════════════
   Chapitre 3 §9 — Identifier classe / abstraite / interface
   Après la syntaxe (§7–§8) : analyser un besoin réel.
   ════════════════════════════════════════════════════════════════════ */
const C = 'ch3'
const S = '9. Concevoir'

export const H3_CONCEVOIR: Slide[] = [
  {
    kind: 'content', chapter: C, section: S,
    title: 'Comment **choisir** : classe, abstraite, interface ?',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Le problème', blocks: [
            { k: 'ask', text: 'Vous avez reçu un **cahier des charges**. Comment savoir ce qui doit devenir une **classe**, une **classe abstraite** ou une **interface** ?' },
          ],
        },
        {
          label: 'Concepts', blocks: [
            { k: 'p', text: 'Classez **mentalement** (vote ensuite). **Pas encore** de réponse.' },
            {
              k: 'cards', cols: 3, items: [
                { title: 'Client' },
                { title: 'Produit' },
                { title: 'Employé' },
                { title: 'Véhicule' },
                { title: 'Paiement' },
                { title: 'Rechargeable' },
                { title: 'Imprimable' },
                { title: 'Exportable' },
                { title: 'Facture' },
              ],
            },
          ],
        },
        {
          label: 'Enjeu', blocks: [
            { k: 'box', tone: 'retenir', text: 'Connaître la **syntaxe** Java ne suffit pas. Il faut **transformer un besoin réel** en un **modèle** orienté objet.' },
            { k: 'box', tone: 'info', text: 'La suite : **indices**, puis **trois études de cas**, puis un **atelier**.' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Poser le problème de conception avant toute recette.',
      question: 'Parmi ces neuf mots, lesquels sont des objets du métier ? Lesquels sont des capacités ?',
      reponse: 'Ne pas corriger ici. Client, Produit, Facture, Employé, Véhicule : entités. Rechargeable, Imprimable, Exportable : contrats. Paiement : ambigu (classe, famille ou interface MoyenPaiement).',
      conseil: '1 min de vote. Insister : pas de bonne syntaxe sans modèle.',
      duree: 4,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Détecter une **classe**',
    blocks: [
      {
        k: 'cards', cols: 1, items: [{
          title: 'Classe concrète',
          tone: 'entity',
          text: 'Une **entité** (ou un composant) avec un **état** et des **comportements**. On veut **créer des objets**.',
        }],
      },
      {
        k: 'list', items: [
          'Une **identité** possible (`id`, nom…).',
          'Des **données à mémoriser** (propres à chaque objet).',
          'Des **opérations** à effectuer.',
          'On écrit `new …()`.',
        ],
      },
      { k: 'box', tone: 'info', text: 'Exemples : `Client`, `Produit`, `Commande`, `Facture`.' },
    ],
    notes: {
      objectif: 'Ancrer : classe = entité instanciable avec état.',
      question: 'Pourquoi Client plutôt qu’une interface ?',
      reponse: 'Chaque client a un état (nom, email) et on crée des instances.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Détecter une **classe abstraite**',
    blocks: [
      {
        k: 'cards', cols: 1, items: [{
          title: 'Classe abstraite',
          tone: 'abstract',
          text: 'Un **concept général** d’une **famille** : on ne veut **pas** de `new` sur ce concept.',
        }],
      },
      {
        k: 'list', items: [
          'Plusieurs classes **spécialisées**.',
          'Des attributs ou un **code commun**.',
          'Une généralisation **« est-un »** cohérente.',
          'Une implémentation **partagée**, parfois **incomplète**.',
        ],
      },
      { k: 'box', tone: 'attention', text: 'Des attributs **communs** ne suffisent **pas**. Il faut un vrai **« est-un »**, pas une coincidence de champs.' },
      { k: 'box', tone: 'info', text: 'Exemples : `Animal`, `Employe`, `Vehicule` — **si** on n’instancie pas le concept général.' },
    ],
    notes: {
      objectif: 'Famille + état/code commun + non instanciable.',
      question: 'Rectangle et Cercle ont x, y : faut-il une classe abstraite ?',
      reponse: 'Seulement s’ils sont vraiment des Figures (est-un) et qu’on factorise. Sinon composition ou rien.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Détecter une **interface**',
    blocks: [
      {
        k: 'cards', cols: 1, items: [{
          title: 'Interface',
          tone: 'capa',
          text: 'Un **type** et un **contrat** : « sait faire … », indépendant de **comment**.',
        }],
      },
      {
        k: 'list', items: [
          'Une **capacité** commune à des classes **sans** lien d’héritage.',
          '**Plusieurs** implémentations interchangeables.',
          'Un comportement à **standardiser**.',
          'Un **découplage** : le client du contrat ignore les classes concrètes.',
        ],
      },
      { k: 'box', tone: 'info', text: 'Exemples : `Rechargeable`, `Comparable`, `MoyenPaiement`, `Exportable`.' },
      { k: 'box', tone: 'retenir', text: 'Classe = **représenter**. Abstraite = **factoriser** une famille. Interface = **contrat**.' },
    ],
    notes: {
      objectif: 'Interface = capacité / contrat, pas une entité avec état.',
      question: 'Pourquoi Rechargeable n’est pas une classe ?',
      reponse: 'Téléphone et voiture électrique n’ont pas de mère commune utile ; ils partagent une capacité.',
      duree: 3,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Lire un cahier des charges',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Texte', blocks: [
            { k: 'p', text: 'Lisez. **Ne coloriez pas encore.**' },
            {
              k: 'phrase', parts: [
                { t: 'Un client passe une commande contenant plusieurs produits. La commande peut être payée par carte bancaire ou par virement. Une facture peut être imprimée ou exportée.' },
              ],
            },
          ],
        },
        {
          label: 'Couleurs', blocks: [
            {
              k: 'phrase', legend: true, parts: [
                { t: 'Un ' }, { t: 'client', tone: 'entity' },
                { t: ' ' }, { t: 'passe', tone: 'action' },
                { t: ' une ' }, { t: 'commande', tone: 'entity' },
                { t: ' contenant plusieurs ' }, { t: 'produits', tone: 'entity' },
                { t: '. La commande peut être ' }, { t: 'payée', tone: 'action' },
                { t: ' par ' }, { t: 'carte bancaire', tone: 'capa' },
                { t: ' ou par ' }, { t: 'virement', tone: 'capa' },
                { t: '. Une ' }, { t: 'facture', tone: 'entity' },
                { t: ' peut être ' }, { t: 'imprimée', tone: 'capa' },
                { t: ' ou ' }, { t: 'exportée', tone: 'capa' },
                { t: '.' },
              ],
            },
            {
              k: 'list', items: [
                'Les **noms** peuvent suggérer des **classes**.',
                'Les **verbes** peuvent suggérer des **méthodes**.',
                'Les **capacités** peuvent suggérer des **interfaces**.',
                'Les **familles** de concepts peuvent suggérer une **généralisation**.',
              ],
            },
          ],
        },
        {
          label: 'Limite', blocks: [
            { k: 'box', tone: 'attention', text: 'Ces indices **aident**, ce ne sont **pas** des règles absolues. Un nom comme `MoyenPaiement` peut désigner une **interface**.' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Heuristique linguistique, puis sa limite.',
      question: '« Paiement » : classe ou interface ?',
      reponse: 'Ambigu. Souvent interface MoyenPaiement + classes PaiementCarte… Le mot ne décide pas.',
      conseil: 'Faire souligner au stylo avant l’étape Couleurs.',
      duree: 4,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: '**IS-A**, **HAS-A**, **CAN-DO**',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'IS-A', blocks: [
            { k: 'p', text: 'Un **étudiant est une** personne. Mot-clé : `extends`. UML : trait **plein**, triangle **vide** vers la mère.' },
            {
              k: 'uml', width: 900, height: 240,
              classes: [
                { id: 'p', name: 'Personne', x: 280, y: 0, w: 340 },
                { id: 'e', name: 'Etudiant', x: 280, y: 150, w: 340 },
              ],
              links: [{ from: 'e', to: 'p' }],
            },
          ],
        },
        {
          label: 'HAS-A', blocks: [
            { k: 'p', text: 'Une **voiture possède un** moteur. **Pas** toujours une composition.' },
            {
              k: 'table', small: true,
              head: ['Relation', 'Idée'],
              rows: [
                ['**Association**', 'l’un **utilise** l’autre'],
                ['**Agrégation**', '« a-un », cycle de vie **indépendant**'],
                ['**Composition**', '« a-un », partie **liée** au tout'],
              ],
            },
            { k: 'box', tone: 'attention', text: 'HAS-A ≠ composition automatique. En Java : un **attribut**, pas `extends`.' },
          ],
        },
        {
          label: 'CAN-DO', blocks: [
            { k: 'p', text: 'Une **voiture électrique** et un **téléphone** **peuvent être rechargés**. Mot-clé : `implements`. UML : trait **pointillé**, triangle vide vers l’interface.' },
            {
              k: 'uml', width: 1000, height: 250,
              classes: [
                { id: 'r', name: 'Rechargeable', kind: 'interface', x: 350, y: 0, w: 300, ops: ['recharger()'] },
                { id: 'v', name: 'VoitureElec', x: 40, y: 170, w: 300 },
                { id: 't', name: 'Telephone', x: 660, y: 170, w: 300 },
              ],
              links: [
                { from: 'v', to: 'r', kind: 'implements' },
                { from: 't', to: 'r', kind: 'implements' },
              ],
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Trois relations : est-un, a-un, sait-faire. HAS-A déjà vu ch. 2 : ne pas refaire toute la composition.',
      question: 'Voiture / Moteur ? VoitureElec / Rechargeable ?',
      reponse: 'HAS-A (attribut). CAN-DO (implements).',
      transition: 'Étude de cas boutique.',
      duree: 5,
    },
  },

  /* ── Boutique ───────────────────────────────────────────────────── */
  {
    kind: 'content', chapter: C, section: S, title: 'Boutique : le **cahier des charges**',
    blocks: [
      {
        k: 'list', items: [
          'Un **client** passe des **commandes** contenant plusieurs **produits**.',
          'Paiement : **carte**, **PayPal** ou **virement**.',
          'Les **factures** peuvent être **imprimées** et **exportées** en PDF.',
        ],
      },
      {
        k: 'qa', items: [
          { q: 'Quelles **entités** ?', a: '`Client`, `Produit`, `Commande`, `LigneCommande`, `Facture`.' },
          { q: 'Quelles **opérations** ?', a: '`passerCommande()`, `payer()`, `imprimer()`, `exporterPdf()`…' },
          { q: 'Quoi **standardiser** ?', a: 'Le **paiement** (plusieurs moyens) ; peut-être `Imprimable` / `Exportable`.' },
          { q: 'Quelles **relations** ?', a: 'Commande **a** des lignes ; Facture **a** une commande ; Client **passe** des commandes.' },
        ],
      },
    ],
    notes: {
      objectif: 'Faire analyser avant le diagramme.',
      conseil: 'QA une par une. Ne pas ouvrir toutes les réponses d’un coup.',
      duree: 4,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Boutique : les **classes**',
    blocks: [{
      k: 'uml', width: 1180, height: 460,
      caption: 'Association **Commande → Produit** via `LigneCommande` (quantité). Pas d’héritage ici.',
      classes: [
        { id: 'c', name: 'Client', x: 0, y: 0, w: 280, attrs: ['nom : String', 'email : String'], ops: ['passerCommande()'] },
        { id: 'o', name: 'Commande', x: 360, y: 0, w: 300, attrs: ['date : LocalDate', 'lignes : List<…>'], ops: ['montant()'] },
        { id: 'p', name: 'Produit', x: 760, y: 0, w: 280, attrs: ['libelle : String', 'prix : double'] },
        { id: 'l', name: 'LigneCommande', x: 360, y: 280, w: 300, attrs: ['quantite : int', 'produit : Produit'] },
        { id: 'f', name: 'Facture', x: 760, y: 280, w: 280, attrs: ['numero : String'], ops: ['imprimer()', 'exporterPdf()'] },
      ],
      links: [
        { from: 'c', to: 'o', kind: 'assoc', label: '- commandes', mult: '*' },
        { from: 'o', to: 'l', kind: 'assoc', label: '- lignes', mult: '1..*' },
        { from: 'f', to: 'o', kind: 'assoc', label: '- commande', mult: '1' },
      ],
    }],
    notes: {
      objectif: 'Modèle métier sans encore le paiement.',
      question: 'Pourquoi LigneCommande et pas seulement une liste de Produit ?',
      reponse: 'La quantité (et plus tard un prix figé) appartient à la ligne, pas au catalogue.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Mauvaise idée : `if` / `else` sur le paiement',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Aujourd\'hui', blocks: [
            {
              k: 'code', small: true, file: 'ServicePaiement.java', highlight: [3, 4, 5, 6], code: `
class ServicePaiement {
    void payer(String type, double m) {
        if (type.equals("carte")) { /* … */ }
        else if (type.equals("paypal")) { /* … */ }
        else if (type.equals("virement")) { /* … */ }
    }
}`,
            },
          ],
        },
        {
          label: 'Demain', blocks: [
            { k: 'p', text: 'On ajoute **mobile**, **chèque**, **crypto**… Chaque moyen = **encore un** `else if` **dans la même classe**.' },
            {
              k: 'code', small: true, status: 'ko', bad: [6], code: `
        else if (type.equals("mobile")) { /* … */ }
        else if (type.equals("cheque")) { /* … */ }
        // chaque nouveau moyen : on rouvre ServicePaiement`,
            },
            { k: 'ask', text: 'Comment **ajouter** un moyen **sans modifier** le code qui **exécute** le paiement ?' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Motiver le contrat : fermé à la modification, ouvert à l’extension.',
      question: 'Quel est le risque des if/else ?',
      reponse: 'Toucher une classe critique à chaque moyen ; oublis ; tests à refaire.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Contrat `MoyenPaiement`',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Interface', blocks: [
            {
              k: 'code', small: true, file: 'MoyenPaiement.java', code: `
public interface MoyenPaiement {
    void payer(double montant);
}`,
            },
          ],
        },
        {
          label: 'Réalisations', blocks: [
            {
              k: 'uml', width: 1100, height: 280,
              caption: 'Flèches **pointillées** vers l’interface (réalisation).',
              classes: [
                { id: 'i', name: 'MoyenPaiement', kind: 'interface', x: 400, y: 0, w: 300, ops: ['payer(montant)'] },
                { id: 'c', name: 'PaiementCarte', x: 0, y: 190, w: 280 },
                { id: 'p', name: 'PaiementPayPal', x: 400, y: 190, w: 300 },
                { id: 'v', name: 'PaiementVirement', x: 800, y: 190, w: 280 },
              ],
              links: [
                { from: 'c', to: 'i', kind: 'implements' },
                { from: 'p', to: 'i', kind: 'implements' },
                { from: 'v', to: 'i', kind: 'implements' },
              ],
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Remplacer la chaîne magique par un type.',
      question: 'Où est le if/else ?',
      reponse: 'Plus dans ServicePaiement. Chaque classe sait payer.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Payer **sans connaître** la classe réelle',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Méthode', blocks: [
            {
              k: 'code', small: true, file: 'Caisse.java', code: `
void encaisser(MoyenPaiement m, double montant) {
    m.payer(montant);   // contrat seulement
}`,
            },
            { k: 'box', tone: 'retenir', text: 'Type **déclaré** : `MoyenPaiement`. Type **réel** : `PaiementCarte`, `PaiementPayPal`…' },
          ],
        },
        {
          label: 'Carte', blocks: [
            {
              k: 'code', small: true, output: 'Carte : 49.9 DT', code: `
MoyenPaiement m = new PaiementCarte();
encaisser(m, 49.9);`,
            },
            {
              k: 'memory', compact: true,
              stack: [{ name: 'm : MoyenPaiement', ref: 'C' }],
              heap: [{ id: 'C', type: 'PaiementCarte', fields: [] }],
              caption: 'L\'interface **n\'est pas** un 2ᵉ objet. Une référence de type interface désigne un objet **concret**.',
            },
          ],
        },
        {
          label: 'PayPal', blocks: [
            {
              k: 'code', small: true, output: 'PayPal : 49.9 DT', code: `
MoyenPaiement m = new PaiementPayPal();
encaisser(m, 49.9);`,
            },
            {
              k: 'memory', compact: true,
              stack: [{ name: 'm : MoyenPaiement', ref: 'P' }],
              heap: [{ id: 'P', type: 'PaiementPayPal', fields: [] }],
            },
          ],
        },
        {
          label: 'Virement', blocks: [
            {
              k: 'code', small: true, output: 'Virement : 49.9 DT', code: `
MoyenPaiement m = new PaiementVirement();
encaisser(m, 49.9);`,
            },
            {
              k: 'memory', compact: true,
              stack: [{ name: 'm : MoyenPaiement', ref: 'V' }],
              heap: [{ id: 'V', type: 'PaiementVirement', fields: [] }],
              caption: 'Schéma **pédagogique** (pile / tas), pas le détail des optimisations JVM.',
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Polymorphisme déjà vu : ici le type commun est une interface.',
      question: 'encaisser change-t-elle selon le moyen ?',
      reponse: 'Non. Seule l’implémentation de payer() change.',
      duree: 4,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Ajouter `PaiementMobile`',
    blocks: [
      {
        k: 'uml', width: 1100, height: 280,
        caption: 'On **ajoute** une classe. `encaisser(MoyenPaiement, …)` **ne change pas**.',
        classes: [
          { id: 'i', name: 'MoyenPaiement', kind: 'interface', x: 400, y: 0, w: 300, ops: ['payer(montant)'] },
          { id: 'c', name: 'PaiementCarte', x: 0, y: 190, w: 220 },
          { id: 'p', name: 'PaiementPayPal', x: 250, y: 190, w: 240 },
          { id: 'v', name: 'PaiementVirement', x: 520, y: 190, w: 250 },
          { id: 'm', name: 'PaiementMobile', x: 800, y: 190, w: 250 },
        ],
        links: [
          { from: 'c', to: 'i', kind: 'implements' },
          { from: 'p', to: 'i', kind: 'implements' },
          { from: 'v', to: 'i', kind: 'implements' },
          { from: 'm', to: 'i', kind: 'implements' },
        ],
      },
      { k: 'box', tone: 'retenir', text: '**Découplage** : la caisse dépend du **contrat**. **Ouvert** à l’extension, **fermé** à la modification du code d’encaissement (Open/Closed).' },
      { k: 'box', tone: 'info', text: 'La **sélection** du moyen (menu, config) peut changer. L’appel `m.payer(…)` **non**. Simulations pédagogiques : **pas** de banque réelle.' },
    ],
    notes: {
      objectif: 'OCP en une phrase, sans jargon lourd.',
      question: 'Que modifier pour le mobile ?',
      reponse: 'Nouvelle classe + éventuellement le choix du moyen. Pas encaisser().',
      duree: 3,
    },
  },

  /* ── Université ─────────────────────────────────────────────────── */
  {
    kind: 'content', chapter: C, section: S, title: 'Université : le **besoin**',
    blocks: [
      {
        k: 'list', items: [
          'L’université gère des **étudiants**, des **enseignants** et des **agents administratifs**.',
          'Tous ont **nom**, **prénom**, **date de naissance**.',
          'Enseignants et administratifs sont **rémunérés**.',
          'Les étudiants sont **évalués**.',
        ],
      },
      { k: 'ask', text: 'Où mettre `nom` ? Où mettre `calculerSalaire()` ?' },
    ],
    notes: {
      objectif: 'Préparer Personne abstraite + interfaces Remunerable / Evaluable.',
      question: 'Un étudiant est-il rémunéré ? Un administratif est-il évalué (au sens notes) ?',
      reponse: 'Pas dans ce cahier des charges. D’où deux contrats distincts.',
      duree: 3,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Université : le **modèle**',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Héritage', blocks: [
            {
              k: 'uml', width: 1100, height: 430,
              caption: '`Personne` en *italique* : **abstraite**. État **commun** en haut.',
              classes: [
                { id: 'p', name: 'Personne', kind: 'abstract', x: 360, y: 0, w: 380, attrs: ['nom, prenom : String', 'naissance : LocalDate'] },
                { id: 'e', name: 'Etudiant', x: 0, y: 250, w: 280, attrs: ['matricule : String'] },
                { id: 'n', name: 'Enseignant', x: 400, y: 250, w: 300, attrs: ['specialite : String'] },
                { id: 'a', name: 'Administratif', x: 800, y: 250, w: 280, attrs: ['service : String'] },
              ],
              links: [{ from: 'e', to: 'p' }, { from: 'n', to: 'p' }, { from: 'a', to: 'p' }],
            },
          ],
        },
        {
          label: 'Contrats', blocks: [
            {
              k: 'uml', width: 1100, height: 430,
              caption: 'Réalisation **séparée** de l’héritage : `Remunerable`, `Evaluable`.',
              classes: [
                { id: 'r', name: 'Remunerable', kind: 'interface', x: 80, y: 0, w: 300, ops: ['calculerSalaire()'] },
                { id: 'v', name: 'Evaluable', kind: 'interface', x: 720, y: 0, w: 280, ops: ['evaluer()'] },
                { id: 'e', name: 'Etudiant', x: 720, y: 250, w: 280 },
                { id: 'n', name: 'Enseignant', x: 0, y: 250, w: 260 },
                { id: 'a', name: 'Administratif', x: 300, y: 250, w: 280 },
              ],
              links: [
                { from: 'n', to: 'r', kind: 'implements' },
                { from: 'a', to: 'r', kind: 'implements' },
                { from: 'e', to: 'v', kind: 'implements' },
              ],
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'État dans Personne ; capacités dans des interfaces.',
      duree: 4,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Deux **questions** de conception',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Interface Personne ?', blocks: [
            { k: 'ask', text: 'Pourquoi ne pas simplement créer une **interface** `Personne` ?' },
            { k: 'reveal', tag: 'Correction', prompt: 'Votez, puis révélez.', answer: [
              { k: 'box', tone: 'retenir', text: 'On veut **partager un état** (`nom`, `prenom`, `naissance`) et éventuellement du **code** (affichage). Une interface Java **n’a pas** d’attributs d’instance.' },
            ] },
          ],
        },
        {
          label: 'Salaire dans Personne ?', blocks: [
            { k: 'ask', text: 'Pourquoi ne **pas** mettre `calculerSalaire()` dans `Personne` ?' },
            { k: 'reveal', tag: 'Correction', prompt: 'Tous les `Personne` sont-ils payés ?', answer: [
              { k: 'box', tone: 'attention', text: 'Non : un `Etudiant` **n’est pas** rémunéré ici. Mettre `calculerSalaire()` dans la mère **force** un comportement **hors sujet**.' },
            ] },
          ],
        },
        {
          label: 'Autre modèle', blocks: [
            { k: 'p', text: 'Variante : `Employe` **abstraite** (`extends Personne`) pour Enseignant et Administratif ; `calculerSalaire()` là.' },
            {
              k: 'uml', width: 1000, height: 320,
              classes: [
                { id: 'p', name: 'Personne', kind: 'abstract', x: 350, y: 0, w: 300 },
                { id: 'm', name: 'Employe', kind: 'abstract', x: 80, y: 160, w: 260 },
                { id: 'e', name: 'Etudiant', x: 640, y: 160, w: 260 },
              ],
              links: [{ from: 'm', to: 'p' }, { from: 'e', to: 'p' }],
            },
            { k: 'box', tone: 'info', text: '**Plusieurs** modèles corrects selon les besoins (stagiaires payés, doctorants…). On **justifie**.' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Montrer qu’il n’y a pas une unique solution.',
      conseil: 'Laisser voter longtemps sur les deux asks.',
      duree: 5,
    },
  },

  /* ── Livraison ──────────────────────────────────────────────────── */
  {
    kind: 'content', chapter: C, section: S, title: 'Livraison : **plusieurs** capacités',
    blocks: [
      { k: 'p', text: 'Flotte : voitures **thermiques**, voitures **électriques**, motos, vélos, **drones**. Tous ne savent **pas** la même chose.' },
      {
        k: 'caps',
        caps: ['Rechargeable', 'Localisable', 'Volant'],
        vehicles: [
          { name: 'VoitureElec', caps: [0, 1] },
          { name: 'VoitureTh', caps: [1] },
          { name: 'Moto', caps: [1] },
          { name: 'Velo', caps: [] },
          { name: 'Drone', caps: [0, 1, 2] },
        ],
        caption: 'Hypothèse du scénario. Une classe peut **implémenter plusieurs** interfaces.',
      },
    ],
    notes: {
      objectif: 'Multi-implements ; UML généré après les cases.',
      question: 'Le vélo a-t-il besoin de Localisable ?',
      reponse: 'Dans CE scénario, non. Un autre cahier des charges pourrait ajouter un GPS.',
      conseil: 'Faire cocher avant Vérifier. VoitureTh = thermique + GPS.',
      duree: 5,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Héritage **combinatoire** ?',
    blocks: [
      { k: 'p', text: 'Si chaque **combinaison** de capacités devient une **sous-classe** : `VehiculeRechargeableLocalisableVolant`… explosion.' },
      {
        k: 'cols',
        left: [
          { k: 'box', tone: 'attention', title: 'Rien que extends', text: 'Java : **une** mère. Impossible d’hériter à la fois de `Rechargeable` et `Volant` **s’ils sont des classes**.' },
        ],
        right: [
          { k: 'box', tone: 'retenir', title: 'Interfaces', text: '`Drone implements Rechargeable, Localisable, Volant`. **Pas** de hiérarchie artificielle.' },
        ],
      },
      {
        k: 'code', small: true, file: 'Drone.java', code: `
class Drone implements Rechargeable, Localisable, Volant {
    public void recharger() { /* … */ }
    public void localiser() { /* … */ }
    public void voler() { /* … */ }
}`,
      },
    ],
    notes: {
      objectif: 'Interfaces pour éviter le diamant / la combinatoire.',
      duree: 3,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Arbre de **décision** (aide)',
    blocks: [{
      k: 'decide', start: 'e1',
      nodes: {
        e1: {
          q: 'Le concept a-t-il une **implémentation propre** (état ou code à écrire **ici**) ?',
          yes: 'e2', no: 'c1',
        },
        e2: {
          q: 'A-t-on besoin de **créer** directement des instances (`new`) ?',
          yes: 'e3', no: 'e4',
        },
        e3: {
          q: 'Famille de spécialisations qui **partagent un état** ou du **code** ?',
          yes: 'r-combo', no: 'r-cls',
        },
        e4: {
          q: 'Famille cohérente avec état ou implémentation **partagée** ?',
          yes: 'r-abs', no: 'r-iface',
        },
        c1: {
          q: 'Veut-on un **contrat** indépendant des classes concrètes ?',
          yes: 'c2', no: 'r-comp',
        },
        c2: {
          q: 'Plusieurs objets doivent-ils être **interchangeables** ?',
          yes: 'c3', no: 'r-iface',
        },
        c3: {
          q: 'Le **même** objet doit-il respecter **plusieurs** contrats ?',
          yes: 'r-multi', no: 'r-iface',
        },
        'r-cls': { rec: 'Classe concrète', text: 'Entité instanciable, sans famille à factoriser **maintenant**.' },
        'r-abs': { rec: 'Classe abstraite', text: 'Concept général **non** instancié, avec état ou code commun. Les filles précisent.' },
        'r-combo': { rec: 'Abstraite + classes concrètes', text: 'Mère abstraite (famille) + filles instanciables. Vérifier le **est-un**.' },
        'r-iface': { rec: 'Interface', text: 'Contrat / capacité. Pas d’état d’instance dans l’interface.' },
        'r-multi': { rec: 'Plusieurs interfaces', text: '`implements I1, I2, …` — un objet, plusieurs contrats.' },
        'r-comp': { rec: 'Composition (HAS-A)', text: 'Ce n’est **pas** un type à part : un objet **utilise** un autre (`private Moteur moteur`).' },
      },
    }],
    notes: {
      objectif: 'Parcourir des branches. Insister : aide, pas vérité.',
      conseil: 'Faire un exemple (Facture) puis un autre (Exportable) avec deux étudiants.',
      duree: 5,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Erreurs fréquentes **1 à 4**',
    blocks: [{
      k: 'steps', items: [
        {
          label: '1', blocks: [
            { k: 'p', text: '**Erreur** : une interface **par classe**, sans besoin.' },
            { k: 'code', small: true, status: 'ko', code: 'interface IClient { }\nclass Client implements IClient { }' },
            { k: 'box', tone: 'retenir', text: 'Une interface **se justifie** (plusieurs implémentations, découplage réel).' },
          ],
        },
        {
          label: '2', blocks: [
            { k: 'p', text: '**Erreur** : hériter **juste** pour copier trois lignes.' },
            { k: 'box', tone: 'retenir', text: 'Sans **est-un**, préférez la **délégation** (déjà vu).' },
          ],
        },
        {
          label: '3', blocks: [
            { k: 'p', text: '**Erreur** : `calculerSalaire()` dans `Personne` alors que l’étudiant n’est pas payé.' },
            { k: 'box', tone: 'retenir', text: 'La mère ne contient que ce qui est **vrai pour toutes** les filles.' },
          ],
        },
        {
          label: '4', blocks: [
            { k: 'p', text: '**Erreur** : « toutes les méthodes d’une interface sont **forcément** abstraites ».' },
            { k: 'box', tone: 'info', text: 'Depuis **Java 8** : `default` et `static` (avec corps). Depuis **Java 9** : aussi `private` (facteurs internes). Les méthodes **sans** corps restent le cas **usuel** du cours.' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Casser des mythes 1–4.',
      duree: 4,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Erreurs fréquentes **5 à 8**',
    blocks: [{
      k: 'steps', items: [
        {
          label: '5', blocks: [
            { k: 'p', text: '**Erreur** : confondre héritage **multiple de classes** et **plusieurs** `implements`.' },
            { k: 'box', tone: 'retenir', text: 'Java : **une** classe mère. **Plusieurs** interfaces. Ce n’est **pas** le même mécanisme.' },
          ],
        },
        {
          label: '6', blocks: [
            { k: 'p', text: '**Erreur** : « une classe abstraite **doit** avoir une méthode abstraite ».' },
            { k: 'box', tone: 'retenir', text: 'Une classe peut être `abstract` **sans** méthode abstraite : on **interdit** `new`, on **partage** du code.' },
          ],
        },
        {
          label: '7', blocks: [
            { k: 'p', text: '**Erreur** : deux classes ont `afficher()` → **forcément** une interface commune.' },
            { k: 'box', tone: 'retenir', text: 'Même **nom** ≠ même **contrat**. L’interface sert si on veut les **traiter** via un **même type**.' },
          ],
        },
        {
          label: '8', blocks: [
            { k: 'p', text: '**Erreur** : une interface **doit** finir par `able`.' },
            { k: 'box', tone: 'retenir', text: '`Comparable`, `List`, `MoyenPaiement`, `Runnable` : le nom décrit le **contrat**, pas un suffixe magique.' },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Mythes 5–8, dont default déjà vu au §8.',
      duree: 4,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Atelier : **bibliothèque** et **hôpital**',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Bibliothèque', blocks: [
            { k: 'p', text: 'Des **adhérents** empruntent des **livres** et des **revues**. On calcule un **retard**. On veut **pouvoir** emprunter d’autres supports plus tard.' },
            {
              k: 'classify',
              prompt: 'Cliquez un concept, puis un bac. `Empruntable` : contrat. `Document` : famille possible.',
              bins: ['Classe concrète', 'Classe abstraite', 'Interface'],
              items: [
                { text: 'Adherent', bin: 0, why: 'Entité avec état ; on crée des adhérents.' },
                { text: 'Livre', bin: 0, alt: 1, why: 'Concret. Peut aussi être fille d’un `Document` abstrait.' },
                { text: 'Revue', bin: 0, alt: 1, why: 'Comme Livre : support concret, ou fille de `Document`.' },
                { text: 'Emprunt', bin: 0, why: 'Association Adherent–support, avec dates.' },
                { text: 'Document', bin: 1, why: 'Famille (livre, revue…) ; on n’instancie pas « un document » générique.' },
                { text: 'Empruntable', bin: 2, why: 'Capacité : un DVD pourrait l’implémenter **sans** être un Document.' },
              ],
            },
          ],
        },
        {
          label: 'Hôpital', blocks: [
            { k: 'p', text: '**Patients**, **médecins**, **infirmiers**. Tous ont une **identité**. Médecins et infirmiers sont **payés**. On planifie des **soins**.' },
            {
              k: 'classify',
              prompt: 'Plusieurs modèles tenables : `Personnel` abstrait **ou** interface `Remunerable`.',
              bins: ['Classe concrète', 'Classe abstraite', 'Interface'],
              items: [
                { text: 'Patient', bin: 0, why: 'Personne soignée, état clinique ; instanciable.' },
                { text: 'Medecin', bin: 0, why: 'Rôle concret.' },
                { text: 'Infirmier', bin: 0, why: 'Rôle concret.' },
                { text: 'Personne', bin: 1, why: 'État commun (nom, id). Pas de `new Personne()` métier.' },
                { text: 'Personnel', bin: 1, alt: 2, why: 'Famille des salariés **ou** contrat `Remunerable` selon le modèle.' },
                { text: 'Soignable', bin: 2, why: 'Capacité (un patient, parfois un animal en clinique vétérinaire).' },
              ],
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Accepter les alternatives cohérentes (alt).',
      conseil: 'Après Vérifier, montrer qu’un alt n’est pas « faux ».',
      duree: 6,
    },
  },
  {
    kind: 'content', chapter: C, section: S, title: 'Atelier : **boutique** et **transport**',
    blocks: [{
      k: 'steps', items: [
        {
          label: 'Vente en ligne', blocks: [
            { k: 'p', text: '**Vendeurs** publient des **annonces**. Paiement **plusieurs** moyens. Avis **notés**. Export CSV des commandes.' },
            {
              k: 'classify',
              prompt: 'Ne pas recréer toute la boutique : ici le **nouveau**, c’est l’annonce et l’avis.',
              bins: ['Classe concrète', 'Classe abstraite', 'Interface'],
              items: [
                { text: 'Vendeur', bin: 0, why: 'Acteur avec état.' },
                { text: 'Annonce', bin: 0, why: 'Entité (titre, prix, vendeur).' },
                { text: 'Avis', bin: 0, why: 'Note + texte, lié à une annonce.' },
                { text: 'MoyenPaiement', bin: 2, why: 'Contrat déjà vu.' },
                { text: 'Exportable', bin: 2, why: 'Capacité CSV/PDF, pas une famille d’objets.' },
              ],
            },
          ],
        },
        {
          label: 'Transport', blocks: [
            { k: 'p', text: '**Trajets**, **colis**. Flotte hétérogène. Suivi GPS **optionnel**. Recharge **selon** le véhicule.' },
            {
              k: 'classify',
              prompt: 'Le trajet n’est pas un véhicule. `Localisable` n’est pas une classe mère.',
              bins: ['Classe concrète', 'Classe abstraite', 'Interface'],
              items: [
                { text: 'Trajet', bin: 0, why: 'Course : départ, arrivée, colis.' },
                { text: 'Colis', bin: 0, why: 'Marchandise suivie.' },
                { text: 'Vehicule', bin: 1, why: 'Famille ; on n’instancie pas « un véhicule » nu.' },
                { text: 'Localisable', bin: 2, why: 'Capacité GPS.' },
                { text: 'Rechargeable', bin: 2, why: 'Capacité électrique.' },
              ],
            },
          ],
        },
      ],
    }],
    notes: {
      objectif: 'Transférer le raisonnement boutique → d’autres domaines.',
      duree: 5,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Quiz : **concevoir** (12 questions)',
    blocks: [{
      k: 'quizset',
      items: [
        {
          question: '`Rechargeable` pour une voiture **et** un téléphone : plutôt…',
          options: ['Classe abstraite `Appareil`', 'Interface', 'Classe concrète unique', 'Attribut `boolean rechargeable` seulement'],
          correct: 1,
          explication: 'Pas de **est-un** utile commun. **Capacité** partagée → interface. Un booléen ne donne **pas** de polymorphisme `recharger()`.',
        },
        {
          question: '« Toute classe abstraite **doit** déclarer une méthode abstraite. »',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explication: 'On peut marquer une classe `abstract` **sans** méthode abstraite : interdire `new`, garder du code commun.',
        },
        {
          question: 'Pourquoi `Personne` n’est **pas** une interface dans le modèle université ?',
          options: [
            'Parce que les interfaces sont dépréciées',
            'Parce qu’on partage un **état** (nom, naissance)',
            'Parce que Java interdit `implements` et `extends` ensemble',
            'Parce que `Personne` finit mal',
          ],
          correct: 1,
          explication: 'Une interface n’a **pas** d’attributs d’instance. Nom / prénom / naissance = **état** → classe (souvent **abstraite**).',
        },
        {
          question: 'En UML, un trait **pointillé** + triangle vide vers `Inflammable` signifie…',
          options: ['`extends`', '`implements` (réalisation)', 'composition', 'dépendance de paquetage'],
          correct: 1,
          explication: 'Réalisation d’interface. L’héritage de classe est un trait **plein**.',
        },
        {
          question: 'Ajouter un moyen de paiement en **modifiant** une cascade `if/else` viole surtout…',
          options: ['L’encapsulation des attributs `private`', 'Le principe **ouvert/fermé**', '`protected`', 'Le garbage collector'],
          correct: 1,
          explication: 'On **rouvre** une classe existante à chaque moyen. Mieux : **étendre** par une nouvelle classe du contrat.',
        },
        {
          question: '`Voiture` et `Moteur` : quelle relation ?',
          options: ['IS-A (`extends`)', 'HAS-A (attribut)', 'CAN-DO (`implements`)', 'Deux interfaces'],
          correct: 1,
          explication: 'Une voiture **n’est pas** un moteur : elle **possède** un moteur.',
        },
        {
          question: 'Que compile et affiche ce fragment si `PaiementCarte.payer` écrit `Carte` ?',
          code: 'MoyenPaiement m = new PaiementCarte();\nm.payer(10);',
          options: ['Erreur : interface non instanciable', '`Carte`', 'Erreur : `payer` absente de `MoyenPaiement`', 'Rien (GC immédiat)'],
          correct: 1,
          explication: '`new` porte sur **PaiementCarte**. `m` a le type **déclaré** interface, donc `payer` est **autorisé**. Liaison à l’exécution → `Carte`.',
        },
        {
          question: '`Client.afficher()` et `Produit.afficher()` : faut-il une interface `Affichable` ?',
          options: ['Toujours oui', 'Seulement si on les manipule via **un même type**', 'Jamais', 'Oui, car le nom est identique'],
          correct: 1,
          explication: 'Un **même nom** ne crée pas un contrat. L’interface sert si le code client veut un `Affichable` **polymorphe**.',
        },
        {
          question: '`class Drone implements Rechargeable, Volant` :',
          options: ['Interdit (héritage multiple)', 'Autorisé', 'Autorisé seulement si les interfaces sont `default`', 'Il faut `extends` les deux'],
          correct: 1,
          explication: 'Plusieurs **interfaces** : oui. Plusieurs **classes** : non.',
        },
        {
          question: '`Stack extends Vector` (tous les `insertElementAt` publics) : le problème est…',
          options: ['Un manque de `final`', 'Un **est-un** **faux** (la pile n’est plus LIFO)', 'L’absence d’interface', 'Un downcast'],
          correct: 1,
          explication: 'Déjà vu : il fallait **HAS-A** (délégation), pas héritage.',
        },
        {
          question: '`encaisser(MoyenPaiement m)` reste identique après `PaiementMobile`. On a surtout gagné…',
          options: ['Moins d’objets sur le tas', 'Le **découplage** vis-à-vis des classes concrètes', 'La disparition du GC', '`protected` automatique'],
          correct: 1,
          explication: 'La caisse dépend du **contrat**. Nouveau moyen = nouvelle classe, pas une retouche du cœur.',
        },
        {
          question: 'Une interface **doit** s’appeler `…able`.',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explication: '`List`, `MoyenPaiement`, `Comparable` : le nom décrit le contrat. `able` est une **habitude**, pas une règle Java.',
        },
      ],
    }],
    notes: {
      objectif: 'Raisonnement, pas récitation de mots-clés. Score en fin de série.',
      conseil: 'Vote amphi avant Vérifier. S = correction enseignante.',
      duree: 12,
    },
  },

  {
    kind: 'content', chapter: C, section: S, title: 'Concevoir — **à retenir**',
    blocks: [
      {
        k: 'cards', cols: 3, items: [
          { title: 'Classe', tone: 'entity', text: '**Représenter** et **implémenter** un concept instanciable.' },
          { title: 'Abstraite', tone: 'abstract', text: '**Factoriser** une base **non** `new`.' },
          { title: 'Interface', tone: 'capa', text: '**Contrat** indépendant des classes concrètes.' },
          { title: 'Héritage', text: '**Généraliser** / **spécialiser** (est-un).' },
          { title: 'Composition', text: '**Construire** un objet à partir d’autres (a-un).' },
          { title: 'Polymorphisme', text: '**Manipuler** des implémentations via un **type commun**.' },
        ],
      },
      { k: 'box', tone: 'retenir', text: 'La POO ne commence **pas** par `class … {`. Elle commence par la **compréhension du problème**.' },
    ],
    notes: {
      objectif: 'Clore la séquence avant les bonnes pratiques déjà écrites (héritage vs délégation).',
      transition: 'Ensuite : héritage vs délégation, puis récap du chapitre.',
      duree: 3,
    },
  },
]
