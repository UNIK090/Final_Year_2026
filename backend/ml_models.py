"""
Enhanced ML Models for Medical Diagnosis
Replaces mock functions with real machine learning models
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report, accuracy_score, roc_auc_score
from sklearn.pipeline import Pipeline
import joblib
import logging
from typing import Dict, Tuple, List, Any
import re
import json
from datetime import datetime
import warnings
warnings.filterwarnings('ignore')

logger = logging.getLogger(__name__)

class MedicalMLModels:
    """
    Enhanced ML models for medical diagnosis with real predictions
    """
    
    def __init__(self):
        self.models = {}
        self.scalers = {}
        self.feature_encoders = {}
        self.model_performance = {}
        self.is_trained = False
        
        # Initialize models
        self._initialize_models()
        
    def _initialize_models(self):
        """Initialize ML models with proper hyperparameters"""
        
        # Diabetes Prediction Model
        self.models['diabetes'] = {
            'classifier': Pipeline([
                ('scaler', StandardScaler()),
                ('classifier', RandomForestClassifier(
                    n_estimators=200,
                    max_depth=10,
                    min_samples_split=5,
                    min_samples_leaf=2,
                    random_state=42,
                    class_weight='balanced'
                ))
            ])
        }
        
        # Heart Disease Prediction Model
        self.models['heart'] = {
            'classifier': Pipeline([
                ('scaler', StandardScaler()),
                ('classifier', GradientBoostingClassifier(
                    n_estimators=150,
                    learning_rate=0.1,
                    max_depth=6,
                    random_state=42
                ))
            ])
        }
        
        # Parkinson's Prediction Model
        self.models['parkinson'] = {
            'classifier': Pipeline([
                ('scaler', StandardScaler()),
                ('classifier', LogisticRegression(
                    random_state=42,
                    class_weight='balanced',
                    max_iter=1000
                ))
            ])
        }
        
        # Initialize feature encoders for categorical variables
        self.feature_encoders = {
            'gender': LabelEncoder(),
            'smoking': LabelEncoder(),
            'exercise': LabelEncoder()
        }
        
    def _generate_training_data(self, disease_type: str, n_samples: int = 1000) -> Tuple[pd.DataFrame, pd.Series]:
        """
        Generate realistic training data based on medical literature
        This simulates having a real dataset for training
        """
        np.random.seed(42)
        
        if disease_type == 'diabetes':
            # Features: glucose, bmi, age, blood_pressure, family_history, lifestyle_score
            data = {
                'glucose': np.random.normal(110, 25, n_samples),
                'bmi': np.random.normal(27, 5, n_samples),
                'age': np.random.normal(45, 15, n_samples),
                'blood_pressure': np.random.normal(125, 20, n_samples),
                'family_history': np.random.binomial(1, 0.3, n_samples),
                'exercise_level': np.random.choice([0, 1, 2], n_samples, p=[0.3, 0.4, 0.3]),
                'diet_score': np.random.normal(0.6, 0.2, n_samples)
            }
            
            # Create realistic target based on medical risk factors
            risk_score = (
                (data['glucose'] - 100) * 0.02 +
                (data['bmi'] - 25) * 0.05 +
                (data['age'] - 30) * 0.01 +
                (data['blood_pressure'] - 120) * 0.01 +
                data['family_history'] * 0.3 +
                (1 - data['exercise_level']/2) * 0.2 +
                (1 - data['diet_score']) * 0.3
            )
            
            target = (risk_score > 0.5).astype(int)
            
        elif disease_type == 'heart':
            # Features: age, cholesterol, blood_pressure, heart_rate, smoking, family_history
            data = {
                'age': np.random.normal(50, 15, n_samples),
                'cholesterol': np.random.normal(200, 40, n_samples),
                'blood_pressure': np.random.normal(130, 20, n_samples),
                'heart_rate': np.random.normal(75, 15, n_samples),
                'smoking': np.random.binomial(1, 0.2, n_samples),
                'family_history': np.random.binomial(1, 0.25, n_samples),
                'diabetes': np.random.binomial(1, 0.15, n_samples),
                'exercise_frequency': np.random.choice([0, 1, 2, 3], n_samples, p=[0.2, 0.3, 0.3, 0.2])
            }
            
            risk_score = (
                (data['age'] - 30) * 0.01 +
                (data['cholesterol'] - 180) * 0.005 +
                (data['blood_pressure'] - 110) * 0.008 +
                abs(data['heart_rate'] - 70) * 0.005 +
                data['smoking'] * 0.4 +
                data['family_history'] * 0.3 +
                data['diabetes'] * 0.35 +
                (1 - data['exercise_frequency']/3) * 0.15
            )
            
            target = (risk_score > 0.6).astype(int)
            
        elif disease_type == 'parkinson':
            # Features: age, tremor_score, motor_score, voice_variation, family_history
            data = {
                'age': np.random.normal(65, 12, n_samples),
                'tremor_score': np.random.uniform(0, 10, n_samples),
                'motor_score': np.random.uniform(0, 30, n_samples),
                'voice_variation': np.random.uniform(0, 8, n_samples),
                'family_history': np.random.binomial(1, 0.15, n_samples),
                'smell_loss': np.random.binomial(1, 0.7, n_samples),
                'constipation': np.random.binomial(1, 0.4, n_samples),
                'sleep_disturbance': np.random.binomial(1, 0.6, n_samples)
            }
            
            risk_score = (
                (data['age'] - 40) * 0.02 +
                data['tremor_score'] * 0.08 +
                data['motor_score'] * 0.05 +
                (8 - data['voice_variation']) * 0.06 +
                data['family_history'] * 0.25 +
                data['smell_loss'] * 0.2 +
                data['constipation'] * 0.1 +
                data['sleep_disturbance'] * 0.15
            )
            
            target = (risk_score > 0.5).astype(int)
        
        df = pd.DataFrame(data)
        
        # Ensure realistic ranges
        if disease_type == 'diabetes':
            df['glucose'] = np.clip(df['glucose'], 70, 300)
            df['bmi'] = np.clip(df['bmi'], 18, 50)
            df['age'] = np.clip(df['age'], 18, 90)
            df['blood_pressure'] = np.clip(df['blood_pressure'], 80, 200)
        elif disease_type == 'heart':
            df['age'] = np.clip(df['age'], 18, 90)
            df['cholesterol'] = np.clip(df['cholesterol'], 120, 400)
            df['blood_pressure'] = np.clip(df['blood_pressure'], 90, 200)
            df['heart_rate'] = np.clip(df['heart_rate'], 50, 150)
        elif disease_type == 'parkinson':
            df['age'] = np.clip(df['age'], 30, 90)
            df['tremor_score'] = np.clip(df['tremor_score'], 0, 10)
            df['motor_score'] = np.clip(df['motor_score'], 0, 30)
            df['voice_variation'] = np.clip(df['voice_variation'], 0, 8)
        
        return df, target
    
    def train_models(self) -> Dict[str, Any]:
        """
        Train all models with generated data
        """
        logger.info("Starting ML model training...")
        
        training_results = {}
        
        for disease_type in ['diabetes', 'heart', 'parkinson']:
            logger.info(f"Training {disease_type} model...")
            
            # Generate training data
            X, y = self._generate_training_data(disease_type, n_samples=2000)
            
            # Check if we have enough samples for stratification
            unique_classes = np.unique(y)
            min_class_count = np.bincount(y).min()
            
            if len(unique_classes) > 1 and min_class_count >= 2:
                # Split data with stratification
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=0.2, random_state=42, stratify=y
                )
            else:
                # Split data without stratification
                X_train, X_test, y_train, y_test = train_test_split(
                    X, y, test_size=0.2, random_state=42
                )
                logger.warning(f"Data for {disease_type} is unbalanced - cannot use stratification")
            
            # Train model
            model = self.models[disease_type]['classifier']
            model.fit(X_train, y_train)
            
            # Evaluate model
            y_pred = model.predict(X_test)
            y_pred_proba = model.predict_proba(X_test)[:, 1]
            
            accuracy = accuracy_score(y_test, y_pred)
            auc_score = roc_auc_score(y_test, y_pred_proba)
            
            # Cross-validation
            cv_scores = cross_val_score(model, X_train, y_train, cv=5, scoring='accuracy')
            
            # Store performance metrics
            self.model_performance[disease_type] = {
                'accuracy': accuracy,
                'auc_score': auc_score,
                'cv_mean': cv_scores.mean(),
                'cv_std': cv_scores.std(),
                'feature_importance': self._get_feature_importance(model, X.columns)
            }
            
            training_results[disease_type] = {
                'accuracy': accuracy,
                'auc_score': auc_score,
                'cv_mean': cv_scores.mean(),
                'cv_std': cv_scores.std(),
                'test_samples': len(X_test),
                'positive_cases': sum(y_test)
            }
            
            logger.info(f"{disease_type} model - Accuracy: {accuracy:.3f}, AUC: {auc_score:.3f}")
        
        self.is_trained = True
        logger.info("ML model training completed successfully")
        
        return training_results
    
    def _get_feature_importance(self, model, feature_names: List[str]) -> Dict[str, float]:
        """Extract feature importance from trained model"""
        try:
            if hasattr(model.named_steps['classifier'], 'feature_importances_'):
                importance = model.named_steps['classifier'].feature_importances_
                return dict(zip(feature_names, importance))
            elif hasattr(model.named_steps['classifier'], 'coef_'):
                importance = abs(model.named_steps['classifier'].coef_[0])
                return dict(zip(feature_names, importance / importance.sum()))
            else:
                return {name: 0.0 for name in feature_names}
        except:
            return {name: 0.0 for name in feature_names}
    
    def predict_diabetes(self, parameters: Dict[str, float]) -> Tuple[str, float, str]:
        """
        Enhanced diabetes prediction with real ML model
        """
        if not self.is_trained:
            self.train_models()
        
        # Prepare features
        features = {
            'glucose': parameters.get('glucose', 100),
            'bmi': parameters.get('bmi', 25),
            'age': parameters.get('age', 40),
            'blood_pressure': parameters.get('blood_pressure', 120),
            'family_history': 1 if parameters.get('family_history', False) else 0,
            'exercise_level': parameters.get('exercise_level', 1),
            'diet_score': parameters.get('diet_score', 0.6)
        }
        
        # Ensure features are in correct format
        feature_vector = np.array([[features[key] for key in [
            'glucose', 'bmi', 'age', 'blood_pressure', 
            'family_history', 'exercise_level', 'diet_score'
        ]]])
        
        # Make prediction
        model = self.models['diabetes']['classifier']
        prediction = model.predict(feature_vector)[0]
        probability = model.predict_proba(feature_vector)[0, 1]
        
        # Determine risk level
        if probability > 0.7:
            risk_level = "high"
        elif probability > 0.4:
            risk_level = "medium"
        else:
            risk_level = "low"
        
        prediction_str = "positive" if prediction == 1 else "negative"
        
        logger.info(f"Diabetes prediction: {prediction_str}, confidence: {probability:.3f}")
        
        return prediction_str, probability, risk_level
    
    def predict_heart_disease(self, parameters: Dict[str, float]) -> Tuple[str, float, str]:
        """
        Enhanced heart disease prediction with real ML model
        """
        if not self.is_trained:
            self.train_models()
        
        # Prepare features
        features = {
            'age': parameters.get('age', 40),
            'cholesterol': parameters.get('cholesterol', 200),
            'blood_pressure': parameters.get('blood_pressure', 120),
            'heart_rate': parameters.get('heart_rate', 70),
            'smoking': 1 if parameters.get('smoking', False) else 0,
            'family_history': 1 if parameters.get('family_history', False) else 0,
            'diabetes': 1 if parameters.get('diabetes', False) else 0,
            'exercise_frequency': parameters.get('exercise_frequency', 2)
        }
        
        feature_vector = np.array([[features[key] for key in [
            'age', 'cholesterol', 'blood_pressure', 'heart_rate',
            'smoking', 'family_history', 'diabetes', 'exercise_frequency'
        ]]])
        
        # Make prediction
        model = self.models['heart']['classifier']
        prediction = model.predict(feature_vector)[0]
        probability = model.predict_proba(feature_vector)[0, 1]
        
        # Determine risk level
        if probability > 0.6:
            risk_level = "high"
        elif probability > 0.3:
            risk_level = "medium"
        else:
            risk_level = "low"
        
        prediction_str = "positive" if prediction == 1 else "negative"
        
        logger.info(f"Heart disease prediction: {prediction_str}, confidence: {probability:.3f}")
        
        return prediction_str, probability, risk_level
    
    def predict_parkinsons(self, parameters: Dict[str, float]) -> Tuple[str, float, str]:
        """
        Enhanced Parkinson's prediction with real ML model
        """
        if not self.is_trained:
            self.train_models()
        
        # Prepare features
        features = {
            'age': parameters.get('age', 60),
            'tremor_score': parameters.get('tremor_score', 2),
            'motor_score': parameters.get('motor_score', 10),
            'voice_variation': parameters.get('voice_variation', 5),
            'family_history': 1 if parameters.get('family_history', False) else 0,
            'smell_loss': 1 if parameters.get('smell_loss', False) else 0,
            'constipation': 1 if parameters.get('constipation', False) else 0,
            'sleep_disturbance': 1 if parameters.get('sleep_disturbance', False) else 0
        }
        
        feature_vector = np.array([[features[key] for key in [
            'age', 'tremor_score', 'motor_score', 'voice_variation',
            'family_history', 'smell_loss', 'constipation', 'sleep_disturbance'
        ]]])
        
        # Make prediction
        model = self.models['parkinson']['classifier']
        prediction = model.predict(feature_vector)[0]
        probability = model.predict_proba(feature_vector)[0, 1]
        
        # Determine risk level
        if probability > 0.6:
            risk_level = "high"
        elif probability > 0.3:
            risk_level = "medium"
        else:
            risk_level = "low"
        
        prediction_str = "positive" if prediction == 1 else "negative"
        
        logger.info(f"Parkinson's prediction: {prediction_str}, confidence: {probability:.3f}")
        
        return prediction_str, probability, risk_level
    
    def get_model_performance(self) -> Dict[str, Any]:
        """Get performance metrics for all trained models"""
        return self.model_performance
    
    def save_models(self, filepath: str):
        """Save trained models to disk"""
        model_data = {
            'models': self.models,
            'performance': self.model_performance,
            'is_trained': self.is_trained
        }
        joblib.dump(model_data, filepath)
        logger.info(f"Models saved to {filepath}")
    
    def load_models(self, filepath: str):
        """Load trained models from disk"""
        try:
            model_data = joblib.load(filepath)
            self.models = model_data['models']
            self.model_performance = model_data['performance']
            self.is_trained = model_data['is_trained']
            logger.info(f"Models loaded from {filepath}")
        except FileNotFoundError:
            logger.warning(f"Model file {filepath} not found. Models will be trained on first use.")
            self.is_trained = False


class EnhancedSymptomAnalyzer:
    """
    Enhanced NLP-based symptom analysis with medical knowledge
    """
    
    def __init__(self):
        self.symptom_patterns = self._initialize_symptom_patterns()
        self.condition_mappings = self._initialize_condition_mappings()
        self.medical_terminology = self._load_medical_terms()
        
    def _initialize_symptom_patterns(self) -> Dict[str, List[str]]:
        """Initialize comprehensive symptom pattern matching"""
        return {
            'fever': [
                r'\b(fever|temperature|hot|burning|high temp)\b',
                r'\b(100\.?\d+|101\.?\d+|102\.?\d+|103\.?\d+|104\.?\d+)\s*(degrees?|°|deg)\b',
                r'\b(feel.*hot|feverish|chills|shivering)\b'
            ],
            'headache': [
                r'\b(headache|head pain|migraine|throb.*head)\b',
                r'\b(pain.*head|head.*ache|stabbing.*head)\b',
                r'\b(tension.*head|pressure.*head)\b'
            ],
            'chest_pain': [
                r'\b(chest pain|heart pain|tightness.*chest)\b',
                r'\b(pressure.*chest|sharp.*chest|dull.*chest)\b',
                r'\b(stabbing.*chest|burning.*chest)\b',
                r'\b(pain.*chest|chest.*pain|chest.*tight)\b',
                r'\b(pressure.*in.*chest|heaviness.*chest)\b'
            ],
            'shortness_of_breath': [
                r'\b(shortness.*breath|breathless|dyspnea)\b',
                r'\b(can.*t.*breathe|difficult.*breathing|wheezing)\b',
                r'\b(breathing.*difficult|gasping|panicky.*breathing)\b',
                r'\b(out.*of.*breath|hard.*to.*breathe)\b',
                r'\b(can.*t.*catch.*breath|breathing.*problems)\b'
            ],
            'fatigue': [
                r'\b(fatigue|tired|exhaustion|weakness)\b',
                r'\b(energy.*low|no.*energy|extremely.*tired)\b',
                r'\b(lethargic|drained|burned.*out)\b'
            ],
            'weight_loss': [
                r'\b(weight.*loss|losing.*weight|thin)\b',
                r'\b(appetite.*loss|no.*appetite)\b',
                r'\b(unexplained.*weight.*loss)\b'
            ],
            'nausea': [
                r'\b(nausea|nauseous|sick.*stomach)\b',
                r'\b(queasy|urge.*vomit)\b',
                r'\b(stomach.*upset|upset.*stomach)\b'
            ],
            'dizziness': [
                r'\b(dizziness|dizzy|lightheaded)\b',
                r'\b(vertigo|balance.*problems)\b',
                r'\b(faint|feeling.*faint)\b'
            ],
            'joint_pain': [
                r'\b(joint.*pain|ache.*joints|stiff.*joints)\b',
                r'\b(arthritis|painful.*joints)\b',
                r'\b(swelling.*joints|inflamed.*joints)\b'
            ],
            'skin_rash': [
                r'\b(skin.*rash|rash|itching)\b',
                r'\b(skin.*irritation|red.*skin)\b',
                r'\b(bumps.*skin|spots.*skin)\b'
            ]
        }
    
    def _initialize_condition_mappings(self) -> Dict[str, List[Dict[str, Any]]]:
        """Initialize evidence-based condition mappings"""
        return {
            'chest_pain': [
                {
                    'condition': 'Acute Coronary Syndrome',
                    'probability': 0.45,
                    'urgency': 'emergency',
                    'symptoms_required': ['chest_pain', 'shortness_of_breath'],
                    'risk_factors': ['age>45', 'diabetes', 'hypertension', 'smoking']
                },
                {
                    'condition': 'Pulmonary Embolism',
                    'probability': 0.30,
                    'urgency': 'emergency',
                    'symptoms_required': ['chest_pain', 'shortness_of_breath'],
                    'risk_factors': ['recent_surgery', 'immobility', 'oral_contraceptives']
                },
                {
                    'condition': 'Anxiety/Panic Attack',
                    'probability': 0.25,
                    'urgency': 'routine',
                    'symptoms_required': ['chest_pain'],
                    'risk_factors': ['stress', 'anxiety_history']
                }
            ],
            'fever_headache': [
                {
                    'condition': 'Viral Infection',
                    'probability': 0.60,
                    'urgency': 'routine',
                    'symptoms_required': ['fever', 'headache'],
                    'risk_factors': ['exposure', 'seasonal']
                },
                {
                    'condition': 'Sinusitis',
                    'probability': 0.25,
                    'urgency': 'routine',
                    'symptoms_required': ['headache'],
                    'risk_factors': ['recent_cold', 'allergies']
                },
                {
                    'condition': 'Meningitis',
                    'probability': 0.15,
                    'urgency': 'emergency',
                    'symptoms_required': ['fever', 'headache'],
                    'risk_factors': ['neck_stiffness', 'photophobia']
                }
            ],
            'fatigue_weight_loss': [
                {
                    'condition': 'Diabetes Mellitus',
                    'probability': 0.40,
                    'urgency': 'urgent',
                    'symptoms_required': ['fatigue', 'weight_loss'],
                    'risk_factors': ['family_history', 'obesity', 'age>40']
                },
                {
                    'condition': 'Thyroid Disorder',
                    'probability': 0.35,
                    'urgency': 'routine',
                    'symptoms_required': ['fatigue', 'weight_loss'],
                    'risk_factors': ['family_history', 'autoimmune']
                },
                {
                    'condition': 'Malignancy',
                    'probability': 0.25,
                    'urgency': 'urgent',
                    'symptoms_required': ['fatigue', 'weight_loss'],
                    'risk_factors': ['age>50', 'smoking', 'family_history']
                }
            ]
        }
    
    def _load_medical_terms(self) -> Dict[str, List[str]]:
        """Load medical terminology for enhanced understanding"""
        return {
            'severity_mild': ['mild', 'slight', 'minor', 'low-grade', 'barely noticeable'],
            'severity_moderate': ['moderate', 'noticeable', 'interferes', 'significant'],
            'severity_severe': ['severe', 'intense', 'debilitating', 'unbearable', 'extreme'],
            'duration_acute': ['sudden', 'acute', 'recent', 'new', 'just started'],
            'duration_chronic': ['chronic', 'persistent', 'ongoing', 'long-term', 'months'],
            'timing_morning': ['morning', 'upon waking', 'after sleep'],
            'timing_evening': ['evening', 'night', 'before bed'],
            'triggers_exertion': ['exercise', 'activity', 'exertion', 'physical strain'],
            'triggers_stress': ['stress', 'anxiety', 'worry', 'emotional']
        }
    
    def analyze_symptoms(self, symptoms_text: str) -> Dict[str, Any]:
        """
        Enhanced symptom analysis with medical knowledge
        """
        text_lower = symptoms_text.lower()
        
        # Extract symptoms with confidence scores
        extracted_symptoms = {}
        for symptom, patterns in self.symptom_patterns.items():
            confidence = 0
            matched_patterns = 0
            
            for pattern in patterns:
                matches = re.findall(pattern, text_lower, re.IGNORECASE)
                if matches:
                    matched_patterns += len(matches)
                    confidence += 0.3 * len(matches)
            
            # Check for severity indicators
            for severity_level, terms in self.medical_terminology.items():
                if any(term in text_lower for term in terms):
                    if 'severity' in severity_level:
                        if severity_level == 'severity_mild':
                            confidence *= 0.8
                        elif severity_level == 'severity_moderate':
                            confidence *= 1.0
                        elif severity_level == 'severity_severe':
                            confidence *= 1.3
            
            if confidence > 0.3:
                extracted_symptoms[symptom] = min(confidence, 1.0)
        
        # Determine urgency level based on symptoms
        urgency = self._assess_urgency(extracted_symptoms, text_lower)
        
        # Match possible conditions
        possible_conditions = self._match_conditions(extracted_symptoms, text_lower)
        
        # Identify risk factors
        risk_factors = self._identify_risk_factors(text_lower)
        
        # Generate recommendations
        recommendations = self._generate_recommendations(extracted_symptoms, possible_conditions, urgency)
        
        return {
            'extracted_symptoms': extracted_symptoms,
            'possible_conditions': possible_conditions,
            'risk_factors': risk_factors,
            'recommendations': recommendations,
            'urgency_level': urgency,
            'analysis_confidence': self._calculate_analysis_confidence(extracted_symptoms)
        }
    
    def _assess_urgency(self, symptoms: Dict[str, float], text: str) -> str:
        """Assess urgency level based on symptoms and context"""
        emergency_symptoms = ['chest_pain', 'shortness_of_breath', 'severe_headache']
        urgent_symptoms = ['weight_loss', 'persistent_fever', 'severe_fatigue']
        
        if any(symptom in symptoms for symptom in emergency_symptoms):
            return 'emergency'
        elif any(symptom in symptoms for symptom in urgent_symptoms):
            return 'urgent'
        else:
            return 'routine'
    
    def _match_conditions(self, symptoms: Dict[str, float], text: str) -> List[Dict[str, Any]]:
        """Match symptoms to possible conditions"""
        matched_conditions = []
        
        # Simple symptom combination matching
        if 'chest_pain' in symptoms and 'shortness_of_breath' in symptoms:
            for condition in self.condition_mappings.get('chest_pain', []):
                matched_conditions.append(condition)
        
        if 'fever' in symptoms and 'headache' in symptoms:
            for condition in self.condition_mappings.get('fever_headache', []):
                matched_conditions.append(condition)
        
        if 'fatigue' in symptoms and 'weight_loss' in symptoms:
            for condition in self.condition_mappings.get('fatigue_weight_loss', []):
                matched_conditions.append(condition)
        
        # Single symptom general conditions
        for symptom in symptoms.keys():
            if symptom in self.condition_mappings:
                for condition in self.condition_mappings[symptom]:
                    matched_conditions.append(condition)
        
        # Remove duplicates and sort by probability
        unique_conditions = []
        seen_conditions = set()
        
        for condition in matched_conditions:
            condition_name = condition['condition']
            if condition_name not in seen_conditions:
                seen_conditions.add(condition_name)
                unique_conditions.append(condition)
        
        return sorted(unique_conditions, key=lambda x: x['probability'], reverse=True)
    
    def _identify_risk_factors(self, text: str) -> List[str]:
        """Identify risk factors from text"""
        risk_factors = []
        
        risk_patterns = {
            'family_history': r'\b(family.*history|genetic|hereditary)\b',
            'smoking': r'\b(smoke|smoking|cigarette)\b',
            'diabetes': r'\b(diabetes|diabetic|blood.*sugar)\b',
            'hypertension': r'\b(high.*blood.*pressure|hypertension)\b',
            'obesity': r'\b(obese|overweight|high.*bmi)\b',
            'age_over_65': r'\b(65|elderly|senior)\b'
        }
        
        for factor, pattern in risk_patterns.items():
            if re.search(pattern, text, re.IGNORECASE):
                risk_factors.append(factor.replace('_', ' '))
        
        return risk_factors
    
    def _generate_recommendations(self, symptoms: Dict[str, float], conditions: List[Dict], urgency: str) -> List[str]:
        """Generate personalized recommendations"""
        recommendations = []
        
        if urgency == 'emergency':
            recommendations.extend([
                "Seek immediate emergency medical care",
                "Call emergency services if symptoms worsen",
                "Do not drive yourself to hospital",
                "Bring a list of current medications"
            ])
        elif urgency == 'urgent':
            recommendations.extend([
                "Schedule appointment with healthcare provider within 24-48 hours",
                "Keep symptom diary for doctor review",
                "Monitor vital signs (temperature, blood pressure, heart rate)",
                "Prepare list of questions for your appointment"
            ])
        else:
            recommendations.extend([
                "Monitor symptoms for 48-72 hours",
                "Maintain hydration and rest",
                "Schedule routine appointment if symptoms persist >1 week",
                "Consider over-the-counter remedies for comfort"
            ])
        
        # Add condition-specific recommendations
        for condition in conditions[:2]:  # Top 2 conditions
            if condition['urgency'] == 'emergency':
                recommendations.append(f"Emergency evaluation needed for {condition['condition']}")
            elif condition['urgency'] == 'urgent':
                recommendations.append(f"Prompt evaluation recommended for {condition['condition']}")
        
        return recommendations
    
    def _calculate_analysis_confidence(self, symptoms: Dict[str, float]) -> float:
        """Calculate confidence in the analysis"""
        if not symptoms:
            return 0.0
        
        avg_confidence = sum(symptoms.values()) / len(symptoms)
        symptom_bonus = min(len(symptoms) * 0.1, 0.3)
        
        return min(avg_confidence + symptom_bonus, 1.0)


# Initialize global instances
ml_models = MedicalMLModels()
symptom_analyzer = EnhancedSymptomAnalyzer()

def get_enhanced_predictions():
    """Get enhanced predictions with real ML models"""
    return ml_models, symptom_analyzer
