import React, { useState } from 'react';
import { Upload, Brain, Activity, Shield, AlertTriangle, FileImage, MessageSquare, TrendingUp, Eye, Heart, Camera, Mic } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdvancedAI = () => {
  const [activeTab, setActiveTab] = useState('image-analysis');
  const [selectedImageType, setSelectedImageType] = useState('skin');
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageAnalysis, setImageAnalysis] = useState(null);
  const [symptomText, setSymptomText] = useState('');
  const [symptomAnalysis, setSymptomAnalysis] = useState(null);
  const [patientData, setPatientData] = useState({
    age: '',
    gender: '',
    medical_history: '',
    family_history: '',
    smoking: 'never',
    exercise: 'moderate'
  });
  const [riskAssessment, setRiskAssessment] = useState(null);
  const [healthInsights, setHealthInsights] = useState(null);
  const [loading, setLoading] = useState(false);

  const imageTypes = [
    { value: 'skin', label: 'Skin Lesion Analysis', icon: Eye },
    { value: 'chest_xray', label: 'Chest X-Ray Analysis', icon: Heart },
    { value: 'retina', label: 'Retinal Scan Analysis', icon: Camera },
    { value: 'mri_brain', label: 'Brain MRI Analysis', icon: Brain }
  ];

  const handleImageUpload = async () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select an image file to analyze",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('image_type', selectedImageType);

      const response = await axios.post(`${API}/analyze/image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setImageAnalysis(response.data);
      toast({
        title: "Analysis Complete",
        description: "Medical image analysis completed successfully"
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSymptomAnalysis = async () => {
    if (!symptomText.trim()) {
      toast({
        title: "No symptoms provided",
        description: "Please describe your symptoms",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/analyze/symptoms`, null, {
        params: {
          symptoms_text: symptomText
        }
      });

      setSymptomAnalysis(response.data);
      toast({
        title: "Symptom Analysis Complete",
        description: "Your symptoms have been analyzed"
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze symptoms. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRiskAssessment = async () => {
    setLoading(true);
    try {
      const formattedData = {
        age: parseInt(patientData.age),
        gender: patientData.gender,
        medical_history: patientData.medical_history.split(',').map(s => s.trim()).filter(s => s),
        family_history: patientData.family_history.split(',').map(s => s.trim()).filter(s => s),
        lifestyle: {
          smoking: patientData.smoking,
          exercise: patientData.exercise
        }
      };

      const response = await axios.post(`${API}/assess/risk`, formattedData);
      setRiskAssessment(response.data);
      toast({
        title: "Risk Assessment Complete",
        description: "Your personalized risk assessment is ready"
      });
    } catch (error) {
      toast({
        title: "Assessment Failed",
        description: "Failed to generate risk assessment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGetInsights = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/ai/insights`);
      setHealthInsights(response.data);
      toast({
        title: "Insights Generated",
        description: "AI-powered health insights are ready"
      });
    } catch (error) {
      toast({
        title: "Failed to get insights",
        description: "Unable to generate health insights",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'emergency': return 'destructive';
      case 'urgent': return 'secondary';
      case 'routine': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-100 rounded-full mb-4">
            <Brain className="h-5 w-5 text-primary-600" />
            <span className="font-sans text-sm text-primary-700 font-medium tracking-wider uppercase">Advanced AI Features</span>
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-primary-900 mb-4">
            Cutting-Edge Medical AI
          </h1>
          <p className="font-sans text-lg text-slate-600 max-w-3xl mx-auto">
            Experience the future of healthcare with our advanced AI-powered diagnostic tools. 
            From medical image analysis to personalized risk assessment, our platform leverages 
            the latest in machine learning and artificial intelligence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: FileImage, title: 'Medical Imaging', desc: 'AI-powered image analysis', color: 'text-blue-600' },
            { icon: MessageSquare, title: 'Symptom Analysis', desc: 'NLP-based symptom extraction', color: 'text-green-600' },
            { icon: Shield, title: 'Risk Assessment', desc: 'Comprehensive health risk scoring', color: 'text-purple-600' },
            { icon: TrendingUp, title: 'Health Insights', desc: 'Predictive health analytics', color: 'text-orange-600' }
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-soft border border-slate-100 hover:shadow-hover transition-all duration-300">
                <Icon className={`h-8 w-8 ${feature.color} mb-3`} />
                <h3 className="font-heading font-semibold text-lg text-slate-900 mb-2">{feature.title}</h3>
                <p className="font-sans text-sm text-slate-600">{feature.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="image-analysis">Image Analysis</TabsTrigger>
            <TabsTrigger value="symptom-analysis">Symptom Analysis</TabsTrigger>
            <TabsTrigger value="risk-assessment">Risk Assessment</TabsTrigger>
            <TabsTrigger value="health-insights">Health Insights</TabsTrigger>
          </TabsList>

          {/* Medical Image Analysis */}
          <TabsContent value="image-analysis">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileImage className="h-6 w-6 text-blue-600" />
                  <span>Medical Image Analysis</span>
                </CardTitle>
                <CardDescription>
                  Upload medical images for AI-powered analysis using advanced computer vision models
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <Label>Image Type</Label>
                    <Select value={selectedImageType} onValueChange={setSelectedImageType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {imageTypes.map((type) => {
                          const Icon = type.icon;
                          return (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center space-x-2">
                                <Icon className="h-4 w-4" />
                                <span>{type.label}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-4">
                    <Label>Upload Image</Label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-slate-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                        <p className="font-sans text-sm text-slate-600">
                          {selectedFile ? selectedFile.name : 'Click to upload medical image'}
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
                
                <Button onClick={handleImageUpload} disabled={loading} className="w-full">
                  {loading ? 'Analyzing...' : 'Analyze Image with AI'}
                </Button>

                {imageAnalysis && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold text-lg">Analysis Results</h3>
                      <Badge variant={getSeverityColor(imageAnalysis.severity_level)}>
                        {imageAnalysis.severity_level} risk
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Confidence Score</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>AI Confidence</span>
                              <span>{Math.round(imageAnalysis.confidence_score * 100)}%</span>
                            </div>
                            <Progress value={imageAnalysis.confidence_score * 100} />
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Key Findings</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {Object.entries(imageAnalysis.analysis_result).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-sm">
                                <span className="capitalize">{key.replace('_', ' ')}</span>
                                <span>{typeof value === 'number' ? value.toFixed(2) : String(value)}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">AI Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {imageAnalysis.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="font-sans text-sm text-slate-700">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Symptom Analysis */}
          <TabsContent value="symptom-analysis">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                  <span>Advanced Symptom Analysis</span>
                </CardTitle>
                <CardDescription>
                  Describe your symptoms in natural language for AI-powered analysis and condition matching
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label htmlFor="symptoms">Describe Your Symptoms</Label>
                  <Textarea
                    id="symptoms"
                    placeholder="Please describe your symptoms in detail. Include when they started, severity, and any triggering factors..."
                    value={symptomText}
                    onChange={(e) => setSymptomText(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button onClick={handleSymptomAnalysis} disabled={loading} className="w-full">
                  {loading ? 'Analyzing Symptoms...' : 'Analyze Symptoms with AI'}
                </Button>

                {symptomAnalysis && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold text-lg">Analysis Results</h3>
                      <Badge variant={getUrgencyColor(symptomAnalysis.urgency_level)}>
                        {symptomAnalysis.urgency_level} priority
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Extracted Symptoms</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {symptomAnalysis.extracted_symptoms.map((symptom, index) => (
                              <Badge key={index} variant="outline">{symptom}</Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Possible Conditions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {symptomAnalysis.possible_conditions.map((condition, index) => (
                              <div key={index} className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="font-medium text-sm">{condition.condition}</span>
                                  <Badge variant="outline">{Math.round(condition.probability * 100)}%</Badge>
                                </div>
                                <Progress value={condition.probability * 100} className="h-2" />
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {symptomAnalysis.risk_factors.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-orange-500" />
                            <span>Risk Factors</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {symptomAnalysis.risk_factors.map((factor, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                                <span className="font-sans text-sm text-slate-700">{factor}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    )}

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">AI Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {symptomAnalysis.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="font-sans text-sm text-slate-700">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Risk Assessment */}
          <TabsContent value="risk-assessment">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-6 w-6 text-purple-600" />
                  <span>Comprehensive Risk Assessment</span>
                </CardTitle>
                <CardDescription>
                  Get a personalized health risk assessment based on your profile and medical history
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="age">Age</Label>
                      <Input
                        id="age"
                        type="number"
                        value={patientData.age}
                        onChange={(e) => setPatientData({...patientData, age: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={patientData.gender} onValueChange={(value) => setPatientData({...patientData, gender: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="medical-history">Medical History (comma-separated)</Label>
                      <Input
                        id="medical-history"
                        placeholder="diabetes, hypertension"
                        value={patientData.medical_history}
                        onChange={(e) => setPatientData({...patientData, medical_history: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="family-history">Family History (comma-separated)</Label>
                      <Input
                        id="family-history"
                        placeholder="heart_disease, cancer"
                        value={patientData.family_history}
                        onChange={(e) => setPatientData({...patientData, family_history: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="smoking">Smoking Status</Label>
                      <Select value={patientData.smoking} onValueChange={(value) => setPatientData({...patientData, smoking: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="never">Never</SelectItem>
                          <SelectItem value="former">Former</SelectItem>
                          <SelectItem value="current">Current</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="exercise">Exercise Level</Label>
                      <Select value={patientData.exercise} onValueChange={(value) => setPatientData({...patientData, exercise: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sedentary">Sedentary</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Button onClick={handleRiskAssessment} disabled={loading} className="w-full">
                  {loading ? 'Generating Assessment...' : 'Generate Risk Assessment'}
                </Button>

                {riskAssessment && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold text-lg">Risk Assessment Results</h3>
                      <Badge variant={getSeverityColor(riskAssessment.overall_risk_level)}>
                        {riskAssessment.overall_risk_level} risk
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Risk Scores</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {Object.entries(riskAssessment.risk_scores).map(([condition, score]) => (
                              <div key={condition} className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="capitalize font-medium text-sm">{condition.replace('_', ' ')}</span>
                                  <span className="text-sm">{Math.round(score * 100)}%</span>
                                </div>
                                <Progress value={score * 100} />
                                <Badge variant="outline" className="text-xs">
                                  {riskAssessment.trend_analysis[condition]}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Next Steps</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div>
                              <Label className="text-sm font-medium">Next Screening</Label>
                              <p className="text-lg font-semibold text-primary-600">{riskAssessment.next_screening_date}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Overall Risk Level</Label>
                              <Badge variant={getSeverityColor(riskAssessment.overall_risk_level)} className="ml-2">
                                {riskAssessment.overall_risk_level}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Personalized Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {riskAssessment.personalized_recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="font-sans text-sm text-slate-700">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health Insights */}
          <TabsContent value="health-insights">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                  <span>AI-Powered Health Insights</span>
                </CardTitle>
                <CardDescription>
                  Discover patterns and trends in your health data with advanced predictive analytics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button onClick={handleGetInsights} disabled={loading} className="w-full">
                  {loading ? 'Generating Insights...' : 'Generate Health Insights'}
                </Button>

                {healthInsights && (
                  <div className="mt-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Predictive Models</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {Object.entries(healthInsights.predictive_models.disease_progression).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize">{key.replace('_', ' ')}</span>
                                <Badge variant="outline">{value}</Badge>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Lifestyle Impact</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {Object.entries(healthInsights.predictive_models.lifestyle_impact).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize">{key.replace('_', ' ')}</span>
                                <span>{typeof value === 'number' ? `${Math.round(value * 100)}%` : value}</span>
                              </div>
                              {typeof value === 'number' && (
                                <Progress value={value * 100} />
                              )}
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Population Comparison</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {Object.entries(healthInsights.comparative_analysis).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize">{key.replace('_', ' ')}</span>
                                <span>{typeof value === 'number' ? `${Math.round(value * 100)}%` : value}</span>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Personalized AI Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {healthInsights.personalized_recommendations.map((rec, index) => (
                            <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                              <Brain className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                              <span className="font-sans text-sm text-slate-700">{rec}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdvancedAI;
