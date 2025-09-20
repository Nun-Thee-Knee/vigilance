import streamlit as st
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array
import numpy as np
from PIL import Image

model = load_model('accident_detection_model_resnet50.h5')

def predict_image(image):
    img = image.resize((224, 224)) 
    img_array = img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0) / 255.0
    prediction = model.predict(img_array)
    return 'Accident' if prediction[0][0] > 0.5 else 'No Accident'


st.title("Accident Detection App")
st.write("Upload an image to check if it contains an accident or not.")

uploaded_file = st.file_uploader("Choose an image...", type=["jpg", "jpeg", "png"])

if uploaded_file is not None:
    image = Image.open(uploaded_file)
    st.image(image, caption='Uploaded Image.', use_column_width=True)
    st.write("")
    st.write("Classifying...")
    prediction = predict_image(image)
    st.write(f"Prediction: {prediction}")
