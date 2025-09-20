import streamlit as st
import torch
import cv2
from PIL import Image
import numpy as np

@st.cache_resource
def load_model():
    model = torch.hub.load('yolov5', 'custom', path='yolov5s.pt', source='local')
    return model


model = load_model()

def detect_objects(image):
    results = model(image)
    return results

st.title("Weapon Detection using YOLOv5")
st.write("Upload an image and the YOLOv5 model will detect objects holdong the weapon in the image.")

uploaded_file = st.file_uploader("Choose an image...", type=["jpg", "jpeg", "png"])

if uploaded_file is not None:
    file_bytes = np.asarray(bytearray(uploaded_file.read()), dtype=np.uint8)
    image = cv2.imdecode(file_bytes, 1)
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    st.image(image, caption='Uploaded Image', use_column_width=True)
    st.write("")
    st.write("Detecting weapons...")
    
    results = detect_objects(image)

    result_img = np.squeeze(results.render())
    st.image(result_img, caption='Detected Weapons', use_column_width=True)


    st.write("Detection Results:")
    for result in results.xyxy[0]:
        st.write(f"Class: {model.names[int(result[5])]}, Confidence: {result[4]:.2f}")
