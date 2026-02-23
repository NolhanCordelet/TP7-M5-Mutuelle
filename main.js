// Attente du chargement complet du DOM pour éviter les erreurs d'élément introuvable
document.addEventListener('DOMContentLoaded', () => {
    const mutuelleForm = document.getElementById('mutuelleForm');
    const formContainer = document.getElementById('form-container');
    const resultatContainer = document.getElementById('resultat-container');
    const resultText = document.getElementById('result-text');

    mutuelleForm.addEventListener('submit', async (e) => {
        // Empêcher le rechargement de la page au clic sur "Envoyer" [cite: 40]
        e.preventDefault();

        // 1. Récupération des données d'identité [cite: 38]
        const nom = document.getElementById('nom').value;
        const prenom = document.getElementById('prenom').value;
        const age = parseInt(document.getElementById('age').value);

        // 2. Récupération des réponses du questionnaire (Antécédents et Sport) [cite: 39]
        // On crée un tableau qui contient "Oui" ou "Non" pour chaque question
        const reponses = [];
        const questions = ['q1', 'q2']; // noms des boutons radio dans le HTML
        
        questions.forEach(qName => {
            const selected = document.querySelector(`input[name="${qName}"]:checked`);
            if (selected) {
                reponses.push(selected.value);
            }
        });

        // Préparation de l'objet JSON à envoyer au serveur
        const dataAEnvoyer = {
            nom: nom,
            prenom: prenom,
            age: age,
            reponses: reponses
        };

        try {
            // 3. Envoi au serveur avec URL RELATIVE 
            // Le navigateur complètera automatiquement avec http://localhost:8133
            const response = await fetch('/calculer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataAEnvoyer)
            });

            // 4. Traitement de la réponse
            if (response.ok) {
                const result = await response.json();

                // Affichage des résultats dans la zone dédiée [cite: 41]
                resultText.innerHTML = `
                    Merci, <strong>${result.prenom} ${result.nom}</strong>.<br><br>
                    Votre âge : <strong>${result.age} ans</strong><br><br>
                    <strong>Montant estimé des mensualités : ${result.mensualite} €</strong>
                `;

                // Bascule de l'affichage (cache le formulaire, montre le résultat) [cite: 26]
                formContainer.style.display = 'none';
                resultatContainer.style.display = 'block';
            } else {
                alert("Erreur serveur lors du calcul.");
                console.error("Erreur HTTP:", response.status);
            }
        } catch (error) {
            // En cas de crash du serveur ou erreur réseau [cite: 93-96]
            console.error("Erreur de connexion au backend :", error);
            alert("Impossible de joindre le serveur de calcul. Vérifiez que main.py est bien lancé.");
        }
    });
});