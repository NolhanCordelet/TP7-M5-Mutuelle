from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import uvicorn

app = FastAPI()

# Le "pont" CORS [cite: 74-76]
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modèle des données reçues depuis le formulaire
class UserData(BaseModel):
    nom: str
    prenom: str
    age: int
    reponses: list[str] # Liste qui contiendra les "Oui" ou "Non"

@app.post("/calculer")
def calculer_mutuelle(data: UserData):
    # Logique de calcul stricte demandée dans le TP [cite: 28-34]
    cout_base = 50 
    cout_questions = data.reponses.count("Oui") * 10 
    surcharge_age = 0 
    
    if isinstance(data.age, int) and data.age > 65: 
        surcharge_age = 0.02 * (data.age - 65) * cout_base 
        
    cout_total = round(cout_base + cout_questions + surcharge_age, 2) 
    
    return {
        "mensualite": cout_total, 
        "nom": data.nom, 
        "prenom": data.prenom, 
        "age": data.age
    }

# Servir le HTML (DOIT être à la fin) [cite: 78-81]
app.mount("/", StaticFiles(directory=".", html=True), name="static")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8133)