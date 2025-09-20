from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array
import numpy as np
from PIL import Image

model = load_model('accident_detection_model_resnet50.h5')

def predict_image(image):
    img = image.resize((224, 224))
    img_array = img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) / 255.0
    prediction = model.predict(img_array)
    return 1 if prediction[0][0] > 0.5 else 0

image_path = 'accident.jpg'
image = Image.open(image_path)
output = predict_image(image)
print(output)
