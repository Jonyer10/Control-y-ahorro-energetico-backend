from fastapi import FastAPI

app = FastAPI(title="Control & Ahorro Energético")

@app.get("/")
def root():
    return {"message": "API funcionando correctamente 🚀"}
