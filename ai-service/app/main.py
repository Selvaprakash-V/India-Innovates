from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
import uvicorn
import random
import io
from typing import Dict

app = FastAPI(title='Waste AI Service')

class PredictRequest(BaseModel):
    imageUrl: str = None

# Simple stub inference - replace with PyTorch/OpenCV pipeline
@app.post('/predict')
async def predict(req: PredictRequest):
    labels = [
        { 'label': 'banana_peel', 'category': 'biodegradable' },
        { 'label': 'plastic_bottle', 'category': 'recyclable' },
        { 'label': 'battery', 'category': 'hazardous' }
    ]
    pick = random.choice(labels)
    confidence = round(random.uniform(0.75, 0.99), 2)
    return { 'label': pick['label'], 'category': pick['category'], 'confidence': confidence }

if __name__ == '__main__':
    uvicorn.run('app.main:app', host='0.0.0.0', port=8001, reload=True)
