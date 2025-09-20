import tensorflow as tf
from PIL import Image
import numpy as np

model_path = 'wanted_person_detection.h5'
model = None

try:
    model = tf.keras.models.load_model(model_path)
except OSError:
    raise OSError("Failed to load model. Please check if the model file exists at the specified path.")
except Exception as e:
    raise Exception(f"Error loading the model: {str(e)}")

def predict_wanted_person(image):
    img = np.array(image.resize((160, 160))) / 255.0
    img = np.expand_dims(img, axis=0)
    prediction = model.predict(img)
    return 1 if prediction[0][0] > 0.5 else 0

image_path = 'person_image.webp'
image = Image.open(image_path)
output = predict_wanted_person(image)
print(output)
