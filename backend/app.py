# app.py
from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import json

# Initialisation de l'application Flask
app = Flask(__name__)
# Activation de CORS pour autoriser les requêtes de votre frontend React
CORS(app)

# Chemin vers votre fichier de données
DATA_FILE = 'telemetry.csv'

# Création de la route API '/api/telemetry'
@app.route('/api/telemetry', methods=['GET'])
def get_telemetry_data():
    """
    Cette fonction lit le fichier CSV et renvoie ses données au format JSON.
    """
    try:
        # Lire le fichier CSV avec pandas
        df = pd.read_csv(DATA_FILE)

        # Remplacer les valeurs potentiellement 'NaN' (non numériques) par None
        # car JSON ne les gère pas.
        df = df.where(pd.notnull(df), None)

        # Convertir le dataframe en une liste de dictionnaires
        # C'est un format parfait pour le JSON.
        data = df.to_dict(orient='records')

        # Renvoyer les données avec une réponse JSON
        return jsonify(data)

    except FileNotFoundError:
        # Gérer l'erreur si le fichier n'est pas trouvé
        return jsonify({"error": "Fichier telemetry.csv non trouvé"}), 404

@app.route('/api/pression_mars', methods=['GET'])
def get_pression_mars_data():
    """
    Cette fonction lit le fichier CSV, calcule la pression moyenne par mois,
    et renvoie les données agrégées au format JSON.
    """
    try:
        df = pd.read_csv("mars-weather.csv")

        # Convertir la colonne de date en objets datetime pour le traitement
        df['terrestrial_date'] = pd.to_datetime(df['terrestrial_date'])

        # Garder uniquement les colonnes nécessaires et supprimer les lignes sans données de pression
        df_filtered = df[['terrestrial_date', 'pressure']].copy()
        df_filtered.dropna(subset=['pressure'], inplace=True)

        # Définir la date comme index pour pouvoir regrouper par période
        df_filtered.set_index('terrestrial_date', inplace=True)

        # Regrouper les données par mois ('M') et calculer la moyenne de la pression
        monthly_avg = df_filtered['pressure'].resample('ME').mean()

        # Reconvertir le résultat en DataFrame
        monthly_avg_df = monthly_avg.reset_index()

        # Renommer les colonnes pour plus de clarté dans le code frontend
        monthly_avg_df.rename(columns={'terrestrial_date': 'month', 'pressure': 'average_pressure'}, inplace=True)

        # Formater la date en chaîne de caractères 'Année-Mois' (ex: "2018-02")
        monthly_avg_df['month'] = monthly_avg_df['month'].dt.strftime('%Y-%m')
        
        # Supprimer les mois où il n'y avait aucune donnée (la moyenne serait NaN)
        monthly_avg_df.dropna(subset=['average_pressure'], inplace=True)

        data = monthly_avg_df.to_dict(orient='records')

        return jsonify(data)

    except FileNotFoundError:
        return jsonify({"error": "Fichier mars-weather.csv non trouvé"}), 404
    except Exception as e:
        return jsonify({"error": f"Une erreur est survenue: {str(e)}"}), 500

@app.route("/temperature", methods=["GET"])
def get_iss_temperature():
    try:
        with open("TempISS.json", "r") as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Fichier TempISS.json non trouvé"}), 404
    except Exception as e:
        return jsonify({"error": f"Une erreur est survenue: {str(e)}"}), 500

@app.route("/mars", methods=["GET"])
def get_mars_temperature():
    try:
        with open("MarsTemp.json", "r") as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Fichier MarsTemp.json non trouvé"}), 404
    except Exception as e:
        return jsonify({"error": f"Une erreur est survenue: {str(e)}"}), 500

# Point d'entrée pour lancer le serveur
if __name__ == '__main__':
    # Le serveur tournera sur http://127.0.0.1:5000
    app.run(debug=True, port=5000)