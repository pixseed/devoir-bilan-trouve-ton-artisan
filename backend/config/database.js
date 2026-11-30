/**
 * ==================================================================================================
 * DATABASE CONFIGURATION - SEQUELIZE
 * ==================================================================================================
 * Rôle :
 * - Configurer et établir la connexion à la base de données MySQL.
 * - Centraliser les paramètres de connexion issus des variables d'environnements.
 * - Exporter une instance unique réutilisable dans toutes l'application.
 *
 * Fonctionnement :
 * - Charge les variables d'environnement depuis le fichier .env.
 * - Initialise Sequelize avec la configuration de connexion.
 * - Désactive les logs SQL pour éviter le bruit en console en environnement de développement.
 *
 * Variabes d'environnement utilisées :
 * - DB_NAME : Le nom de la base de données.
 * - DB_USER : Le nom d'utilisateur pour se connecter à la base de données.
 * - DB_PASSWORD : Le mot de passe pour se connecter à la base de données.
 * - DB_HOST : L'hôte de la base de données.
 * - DB_DIALECT : Le dialecte de la base de données (dans ce cas, mysql).
 * - DB_PORT: Le port de la base de données.
 *
 * Utilisé par :
 * - backend/server.js pour établir la connexion à la base de données au démarrage du serveur.
 * - models/ pour définir les modèles de données et interagir avec la base de données.
 * ==================================================================================================
 */

import dotenv from "dotenv";
import { Sequelize } from "sequelize";

import path from "path";
import { fileURLToPath } from "url";

// ===========================================================================================
// ENVIRONMENT CONFIGURATION
// Chargement des variables d'environnement.
// ===========================================================================================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

// ===========================================================================================
// SEQUELIZE INSTANCE
// Création de l'instance unique Sequelize partagée dans toute l'application
// ===========================================================================================
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false, // Désactive les logs SQL dans la console
    dialectOptions: {
      ssl:
        process.env.DB_SSL === "true"
          ? { rejectUnauthorized: true }
          : undefined,
    },
  },
);

// ===========================================================================================
export default sequelize;
