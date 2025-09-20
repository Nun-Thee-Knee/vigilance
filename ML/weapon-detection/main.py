import torch
import cv2
from PIL import Image
import numpy as np

def load_model():
    model = torch.hub.load('yolov5', 'custom', path='yolov5s.pt', source='local')
    return model

def detect_objects(model, image):
    results = model(image)
    return results

model = load_model()

def detect_weapons_in_image(image):
    image = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
    
    results = detect_objects(model, image)
    
    for result in results.xyxy[0]:
        if model.names[int(result[5])] == 'weapon':
            return 1
    return 0
