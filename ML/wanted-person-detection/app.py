import streamlit as st
import tensorflow as tf
from PIL import Image
import numpy as np

# Load the pre-trained model
model_path = 'wanted_person_detection.h5'
model = None

try:
    model = tf.keras.models.load_model(model_path)
    st.success("Model loaded successfully!")
except OSError:
    st.error("Failed to load model. Please check if the model file exists at the specified path.")
except Exception as e:
    st.error(f"Error loading the model: {str(e)}")

def predict_wanted_person(image):
    # Preprocess the image
    img = np.array(image.resize((160, 160))) / 255.0
    img = np.expand_dims(img, axis=0)
    # Predict
    prediction = model.predict(img)
    return prediction[0][0]

st.title('Wanted Person Detection')

# File upload widget
uploaded_file = st.file_uploader("Upload an image", type=["jpg", "jpeg", "png"])

if uploaded_file is not None:
    # Display the uploaded image
    image = Image.open(uploaded_file)
    st.image(image, caption='Uploaded Image.', use_column_width=True)

    if model:
        with st.spinner('Making prediction...'):
            prediction = predict_wanted_person(image)

        if prediction > 0.5:
            st.write("Prediction: This person is likely a wanted person.")
        else:
            st.write("Prediction: This person is not a wanted person.")
    else:
        st.warning("Model not loaded. Please ensure the model file is present and try again.")
else:
    st.info("Please upload an image to get a prediction.")
