# Machine Learning Models

This repository contains three different machine learning models for detecting weapons, accidents, and wanted persons using image data. Each model uses TensorFlow and Keras for training and Streamlit for building a simple web application to use the trained models.

## Models

1. [Weapon Detection Model](#weapon-detection-model)
2. [Accident Detection Model](#accident-detection-model)
3. [Wanted Person Detection Model](#wanted-person-detection-model)

---

## Weapon Detection Model

### Description

This model is designed to detect weapons in images. It uses a Convolutional Neural Network (CNN) to classify images as containing a weapon or not.

### Files

- `train.py`: Script to train the weapon detection model.
- `app.py`: Streamlit application to upload an image and predict if it contains a weapon.
- `weapon_detection_model.h5`: Pre-trained model file.

### Algorithm

- **Convolutional Neural Network (CNN)**: A CNN is used for image classification. The model consists of several convolutional layers followed by max-pooling layers, a flatten layer, and dense layers for classification.

### Usage

#### Training

To train the model, run the following command:

```bash
python train.py
```

## Accident Detection Model

### Description

This model detects accidents in images. It uses the pre-trained ResNet50 model and fine-tunes it for the accident detection task.

### Files

train.py: Script to train the accident detection model using transfer learning with ResNet50.
app.py: Streamlit application to upload an image and predict if it contains an accident.
accident_detection_model_resnet50.h5: Pre-trained model file.

### Algorithm

- **ResNet50**:Transfer Learning with ResNet50: ResNet50 is a pre-trained deep learning model known for its performance in image recognition tasks. Transfer learning involves using a pre-trained model on a new, similar task. The base layers of ResNet50 are frozen, and new dense layers are added and trained on the accident detection dataset
### Usage

#### Training

To train the model, run the following command:

```bash
python train.py
```
"# vigilance" 
"# vigilance" 
"# vigilance" 
