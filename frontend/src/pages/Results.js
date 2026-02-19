import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, AlertTriangle, ArrowRight, Activity, Heart, Brain, Play, ExternalLink, Shield, Pill, UtensilsCrossed, Video } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import VideoPlayer from '../components/VideoPlayer';

const Results = () => {
  const { diseaseType } = useParams();
  const location = useLocation();
  const [result, setResult] = useState(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    if (location.state?.result) {
      setResult(location.state.result);
    }
  }, [location]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-sans text-slate-600">No prediction results found. Please complete a prediction first.</p>
      </div>
    );
  }

  const getIcon = () => {
    switch (diseaseType) {
      case 'diabetes':
        return <Activity className="h-12 w-12" />;
      case 'heart':
        return <Heart className="h-12 w-12" />;
      case 'parkinson':
        return <Brain className="h-12 w-12" />;
      default:
        return <Activity className="h-12 w-12" />;
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-slate-600';
    }
  };

  const getRiskBgColor = (risk) => {
    switch (risk) {
      case 'high':
        return 'bg-red-50 border-red-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'low':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  const getRiskIcon = (risk) => {
    switch (risk) {
      case 'high':
        return <AlertCircle className="h-8 w-8" />;
      case 'medium':
        return <AlertTriangle className="h-8 w-8" />;
      case 'low':
        return <CheckCircle2 className="h-8 w-8" />;
      default:
        return <AlertTriangle className="h-8 w-8" />;
    }
  };

  // Handle both regular and advanced prediction results
  const confidencePercent = Math.round((result.confidence || 0) * 100);
  const probabilityRange = result.probability_range || `${confidencePercent - 15}% - ${confidencePercent + 15}%`;
  const medications = result.medications || [];
  const safetyMeasures = result.safety_measures || [];
  const dietRecommendations = result.diet_recommendations || [];
  const precautions = result.precautions || {};
  const videos = result.videos || [];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-4 rounded-full bg-primary-100 text-primary-600 mb-4">
            {getIcon()}
          </div>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary-900 mb-4 capitalize" data-testid="results-title">
            {diseaseType} Screening Results
          </h1>
          <p className="font-sans text-base text-slate-600">Your AI-powered health risk assessment with detailed recommendations</p>
        </div>

        {/* Main Result Card */}
        <Card className={`bg-white rounded-3xl border-2 shadow-hover mb-8 ${getRiskBgColor(result.risk_level)}`}>
          <CardHeader className="text-center pb-6">
            <div className={`inline-flex mx-auto p-4 rounded-full ${getRiskColor(result.risk_level)}`}>
              {getRiskIcon(result.risk_level)}
            </div>
            <CardTitle className="font-heading text-3xl text-primary-900 mt-4">
              {result.prediction === 'positive' ? 'Elevated Risk Detected' : 'Low Risk Detected'}
            </CardTitle>
            <CardDescription className="font-sans text-lg mt-2">
              Risk Level: <span className={`font-semibold capitalize ${getRiskColor(result.risk_level)}`}>{result.risk_level}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Probability Range */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-4 flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Risk Probability Range
              </h3>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-700 mb-2">{probabilityRange}</div>
                  <p className="text-sm text-slate-500">Estimated risk range based on your parameters</p>
                </div>
              </div>
            </div>

            {/* Confidence Meter */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-sans text-sm font-medium text-slate-700">Prediction Confidence</span>
                <span className="font-sans text-sm font-bold text-primary-700" data-testid="confidence-value">{confidencePercent}%</span>
              </div>
              <Progress value={confidencePercent} className="h-3" />
            </div>

            {/* Parameter Summary */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="font-heading font-semibold text-lg text-primary-800 mb-4">Input Parameters</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(result.parameters || {}).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <p className="font-sans text-xs text-slate-500 uppercase tracking-wider mb-1">
                      {key.replace('_', ' ')}
                    </p>
                    <p className="font-heading font-semibold text-lg text-primary-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medications Section */}
        {medications.length > 0 && (
          <Card className="bg-white rounded-3xl border border-slate-100 shadow-soft mb-8">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                  <Pill className="h-6 w-6" />
                </div>
                <CardTitle className="font-heading text-2xl text-primary-800">Recommended Medications</CardTitle>
              </div>
              <CardDescription className="font-sans">
                Common medications for {diseaseType} management. Always follow your doctor's prescription.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {medications.map((medication, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-100 hover:border-blue-200 transition-colors"
                    data-testid={`medication-${index}`}
                  >
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="font-sans text-sm text-slate-700">{medication}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Safety Precautions Section */}
        {precautions && Object.keys(precautions).length > 0 && (
          <Card className="bg-white rounded-3xl border border-slate-100 shadow-soft mb-8">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                  <Shield className="h-6 w-6" />
                </div>
                <CardTitle className="font-heading text-2xl text-primary-800">Safety Precautions</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Immediate Precautions */}
              {precautions.immediate_precautions && (
                <div>
                  <h4 className="font-heading font-semibold text-lg text-primary-700 mb-3">🚨 Immediate Precautions</h4>
                  <div className="space-y-2">
                    {precautions.immediate_precautions.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-xl border border-red-100">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-sm text-slate-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lifestyle Precautions */}
              {precautions.lifestyle_precautions && (
                <div>
                  <h4 className="font-heading font-semibold text-lg text-primary-700 mb-3">💪 Lifestyle Precautions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {precautions.lifestyle_precautions.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-xl border border-green-100">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-sm text-slate-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Warning Signs */}
              {precautions.warning_signs && (
                <div>
                  <h4 className="font-heading font-semibold text-lg text-primary-700 mb-3">⚠️ Warning Signs to Watch For</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {precautions.warning_signs.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-xl border border-yellow-100">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-sm text-slate-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* When to Seek Emergency */}
              {precautions.when_to_seek_emergency && (
                <div>
                  <h4 className="font-heading font-semibold text-lg text-red-700 mb-3">🆘 When to Seek Emergency Care</h4>
                  <div className="space-y-2">
                    {precautions.when_to_seek_emergency.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-red-100 rounded-xl border border-red-200">
                        <AlertCircle className="h-5 w-5 text-red-700 mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-sm text-red-800 font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* YouTube Videos Section */}
        {videos.length > 0 && (
          <Card className="bg-white rounded-3xl border border-slate-100 shadow-soft mb-8">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-xl bg-red-100 text-red-600">
                  <Video className="h-6 w-6" />
                </div>
                <CardTitle className="font-heading text-2xl text-primary-800">Recommended Videos</CardTitle>
              </div>
              <CardDescription className="font-sans">
                Watch expert videos about {diseaseType} management and treatment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((video, index) => (
                  <Card
                    key={index}
                    className="bg-slate-50 rounded-2xl border border-slate-200 hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer group"
                    onClick={() => {
                      setSelectedVideo({
                        video_id: video.video_id,
                        title: video.title,
                        channel_title: video.channel_title,
                        description: video.description,
                        thumbnail_url: video.thumbnail_url
                      });
                      setIsVideoOpen(true);
                    }}
                  >
                    <div className="relative">
                      <img
                        src={video.thumbnail_url}
                        alt={video.title}
                        className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                        <div className="bg-white/90 opacity-0 group-hover:opacity-100 rounded-full p-3 transform scale-75 group-hover:scale-100 transition-all duration-300">
                          <Play className="h-6 w-6 text-red-600 ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-heading font-semibold text-md text-primary-900 mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <p className="font-sans text-xs text-slate-600 mb-2">{video.channel_title}</p>
                      <div className="flex items-center text-red-600 text-sm font-medium">
                        <Play className="h-4 w-4 mr-1" />
                        <span>Watch Video</span>
                        <ExternalLink className="h-3 w-3 ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommendations CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-primary-600 text-white rounded-2xl border-0 shadow-soft hover:shadow-hover transition-all duration-300">
            <CardContent className="p-8">
              <h3 className="font-heading font-semibold text-2xl mb-3">Get Personalized Recommendations</h3>
              <p className="font-sans text-primary-50 mb-6">
                View detailed medication, diet, and safety guidelines tailored to your condition.
              </p>
              <Link to={`/recommendations/${diseaseType}`}>
                <Button
                  data-testid="btn-view-recommendations"
                  className="bg-white text-primary-600 hover:bg-secondary-50 rounded-full px-6 py-3 font-medium"
                >
                  <span>View Recommendations</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-secondary-100 rounded-2xl border-0 shadow-soft hover:shadow-hover transition-all duration-300">
            <CardContent className="p-8">
              <h3 className="font-heading font-semibold text-2xl text-primary-900 mb-3">Explore Health Resources</h3>
              <p className="font-sans text-slate-700 mb-6">
                Watch expert videos and read articles about managing your health condition.
              </p>
              <Link to="/resources">
                <Button
                  data-testid="btn-view-resources"
                  className="bg-primary-600 text-white hover:bg-primary-700 rounded-full px-6 py-3 font-medium"
                >
                  <span>Browse Resources</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-slate-50 rounded-2xl p-6 border border-slate-200">
          <p className="font-sans text-sm text-slate-600 leading-relaxed">
            <strong>Important:</strong> This screening result is generated by AI and should not be considered a medical diagnosis. 
            Please consult with a qualified healthcare professional for proper evaluation, diagnosis, and treatment. 
            Early detection and professional medical care are crucial for managing health conditions effectively.
          </p>
        </div>
      </div>

      {/* Video Player Modal */}
      <VideoPlayer
        isOpen={isVideoOpen}
        onClose={() => {
          setIsVideoOpen(false);
          setSelectedVideo(null);
        }}
        videoSrc={selectedVideo ? `https://www.youtube.com/watch?v=${selectedVideo.video_id}` : ''}
        videoTitle={selectedVideo ? selectedVideo.title : ''}
        videoType="youtube"
        poster={selectedVideo ? selectedVideo.thumbnail_url : null}
      />
    </div>
  );
};

export default Results;

