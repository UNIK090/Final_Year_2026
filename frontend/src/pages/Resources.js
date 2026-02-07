import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Youtube, BookOpen, Loader2, ExternalLink, Play } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import VideoPlayer from '../components/VideoPlayer';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Resources = () => {
  const [videos, setVideos] = useState([]);
  const [articles, setArticles] = useState([]);
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  const [loading, setLoading] = useState({ videos: false, articles: false, recommendations: false });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState('diabetes');
  const [symptomsText, setSymptomsText] = useState('');
  const [symptomAnalysis, setSymptomAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState('videos');
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchVideos = async (query, disease) => {
    setLoading((prev) => ({ ...prev, videos: true }));
    try {
      const response = await axios.get(`${API}/videos/search`, {
        params: {
          query: query || 'health wellness',
          disease: disease,
          max_results: 6,
        },
      });
      setVideos(response.data);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading((prev) => ({ ...prev, videos: false }));
    }
  };

  const fetchArticles = async (disease = null) => {
    setLoading((prev) => ({ ...prev, articles: true }));
    try {
      const response = await axios.get(`${API}/articles`, {
        params: disease ? { disease } : {},
      });
      setArticles(response.data);
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    } finally {
      setLoading((prev) => ({ ...prev, articles: false }));
    }
  };

  const handleVideoSearch = () => {
    if (searchQuery.trim()) {
      fetchVideos(searchQuery, selectedDisease);
    }
  };

  const fetchRecommendedVideos = async (symptoms) => {
    console.log('Starting symptom analysis for:', symptoms);
    console.log('API URL:', `${API}/videos/recommend`);
    
    setLoading((prev) => ({ ...prev, recommendations: true }));
    try {
      const requestData = new URLSearchParams();
      requestData.append('symptoms_text', symptoms);
      requestData.append('max_results', '6');
      
      console.log('Making API request to:', `${API}/videos/recommend`);
      console.log('Request data:', requestData.toString());
      
      const response = await axios.post(`${API}/videos/recommend`, requestData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });
      
      console.log('API Response received:', response.data);
      
      setRecommendedVideos(response.data.videos || []);
      setSymptomAnalysis(response.data.symptom_analysis || null);
      
      console.log('Videos set:', response.data.videos?.length || 0);
      console.log('Symptom analysis:', response.data.symptom_analysis);
      
    } catch (error) {
      console.error('Failed to fetch recommended videos:', error);
      console.error('Error details:', error.response?.data || error.message);
      setRecommendedVideos([]);
      setSymptomAnalysis(null);
    } finally {
      setLoading((prev) => ({ ...prev, recommendations: false }));
    }
  };

  const handleSymptomAnalysis = () => {
    if (symptomsText.trim()) {
      fetchRecommendedVideos(symptomsText);
      setActiveTab('recommendations');
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary-900 mb-4" data-testid="resources-title">
            Health Resources
          </h1>
          <p className="font-sans text-base text-slate-600">Expert videos and educational articles about health and wellness</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="videos" data-testid="tab-videos" className="space-x-2">
              <Youtube className="h-4 w-4" />
              <span>Videos</span>
            </TabsTrigger>
            <TabsTrigger value="recommendations" data-testid="tab-recommendations" className="space-x-2">
              <span>🩺</span>
              <span>By Symptoms</span>
            </TabsTrigger>
            <TabsTrigger value="articles" data-testid="tab-articles" className="space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Articles</span>
            </TabsTrigger>
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos">
            {/* Search Bar */}
            <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <Input
                    type="text"
                    placeholder="Search for health videos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleVideoSearch()}
                    data-testid="input-video-search"
                    className="flex-1 bg-white border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 rounded-xl"
                  />
                  <select
                    value={selectedDisease}
                    onChange={(e) => setSelectedDisease(e.target.value)}
                    data-testid="select-disease"
                    className="px-4 py-2 border border-slate-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  >
                    <option value="diabetes">Diabetes</option>
                    <option value="heart">Heart Disease</option>
                    <option value="parkinson">Parkinson's</option>
                    <option value="general">General Health</option>
                  </select>
                  <Button
                    onClick={handleVideoSearch}
                    disabled={loading.videos}
                    data-testid="btn-search-videos"
                    className="bg-primary-600 text-white hover:bg-primary-700 rounded-xl px-6"
                  >
                    {loading.videos ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Videos Grid */}
            {loading.videos ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
              </div>
            ) : videos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video, index) => (
                  <Card
                    key={index}
                    className="bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-hover transition-all duration-300 overflow-hidden cursor-pointer group"
                    data-testid={`video-card-${index}`}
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
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <div className="bg-white/90 opacity-0 group-hover:opacity-100 rounded-full p-3 transform scale-75 group-hover:scale-100 transition-all duration-300">
                          <Play className="h-6 w-6 text-primary-600 ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-heading font-semibold text-lg text-primary-900 mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <p className="font-sans text-sm text-slate-600 mb-2">{video.channel_title}</p>
                      <p className="font-sans text-xs text-slate-500 line-clamp-2">{video.description}</p>
                      <div className="inline-flex items-center space-x-2 mt-4 text-primary-600 font-medium text-sm">
                        <Play className="h-4 w-4" />
                        <span>Watch Video</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft">
                <CardContent className="p-12 text-center">
                  <Youtube className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <p className="font-sans text-slate-600">Search for videos to get started</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Symptom-Based Recommendations Tab */}
          <TabsContent value="recommendations">
            {/* Symptom Input */}
            <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft mb-8">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-primary-900 flex items-center space-x-2">
                  <span>🩺</span>
                  <span>Get Personalized Video Recommendations</span>
                </CardTitle>
                <CardDescription className="font-sans text-base">
                  Describe your symptoms and get AI-powered video recommendations tailored to your health concerns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Describe your symptoms
                    </label>
                    <textarea
                      value={symptomsText}
                      onChange={(e) => setSymptomsText(e.target.value)}
                      placeholder="e.g., I have chest pain and shortness of breath, feeling very tired..."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none"
                      rows={4}
                    />
                  </div>
                  <Button
                    onClick={handleSymptomAnalysis}
                    disabled={loading.recommendations || !symptomsText.trim()}
                    className="bg-primary-600 text-white hover:bg-primary-700 rounded-xl px-6"
                  >
                    {loading.recommendations ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Analyzing Symptoms...
                      </>
                    ) : (
                      <>
                        <span>🔍</span>
                        <span>Analyze & Get Recommendations</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Symptom Analysis Results */}
            {symptomAnalysis && (
              <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft mb-8">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-primary-900">
                    AI Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Detected Symptoms */}
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">Detected Symptoms:</h4>
                      <div className="flex flex-wrap gap-2">
                        {symptomAnalysis.extracted_symptoms?.map((symptom, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                          >
                            {symptom.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Possible Conditions */}
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">Possible Conditions:</h4>
                      <div className="flex flex-wrap gap-2">
                        {symptomAnalysis.possible_conditions?.map((condition, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                          >
                            {condition}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Urgency Level */}
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">Urgency Level:</h4>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          symptomAnalysis.urgency_level === 'emergency'
                            ? 'bg-red-100 text-red-800'
                            : symptomAnalysis.urgency_level === 'urgent'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {symptomAnalysis.urgency_level === 'emergency' && '🚨 Emergency'}
                        {symptomAnalysis.urgency_level === 'urgent' && '⚠️ Urgent'}
                        {symptomAnalysis.urgency_level === 'routine' && '💡 Routine'}
                      </span>
                    </div>

                    {/* Confidence */}
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">Analysis Confidence:</h4>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${(symptomAnalysis.analysis_confidence || 0) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-slate-600">
                          {Math.round((symptomAnalysis.analysis_confidence || 0) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recommended Videos */}
            {loading.recommendations ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
              </div>
            ) : recommendedVideos.length > 0 ? (
              <div className="space-y-6">
                <h3 className="font-heading text-2xl text-primary-900 mb-4">
                  Recommended Videos for Your Symptoms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendedVideos.map((video, index) => (
                    <Card
                      key={index}
                      className="bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-hover transition-all duration-300 overflow-hidden cursor-pointer group"
                      data-testid={`recommended-video-card-${index}`}
                      onClick={() => {
                        setSelectedVideo({
                          video_id: video.video_id,
                          title: video.title,
                          channel_title: video.channel_title,
                          description: video.description,
                          thumbnail_url: video.thumbnail_url,
                          condition_relevance: video.condition_relevance,
                          recommendation_reason: video.recommendation_reason
                        });
                        setIsVideoOpen(true);
                      }}
                    >
                      <div className="relative">
                        <img
                          src={video.thumbnail_url}
                          alt={video.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                          <div className="bg-white/90 opacity-0 group-hover:opacity-100 rounded-full p-3 transform scale-75 group-hover:scale-100 transition-all duration-300">
                            <Play className="h-6 w-6 text-primary-600 ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="mb-3">
                          <span className="inline-block px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                            {video.condition_relevance}
                          </span>
                        </div>
                        <h3 className="font-heading font-semibold text-lg text-primary-900 mb-2 line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="font-sans text-sm text-slate-600 mb-2">{video.channel_title}</p>
                        <p className="font-sans text-xs text-slate-500 line-clamp-2 mb-3">
                          {video.description}
                        </p>
                        <div className="bg-blue-50 rounded-lg p-3 mb-3">
                          <p className="font-sans text-xs text-blue-800">
                            <strong>Why this video:</strong> {video.recommendation_reason}
                          </p>
                        </div>
                        <div className="inline-flex items-center space-x-2 text-primary-600 font-medium text-sm">
                          <Play className="h-4 w-4" />
                          <span>Watch Video</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : symptomsText.trim() && !loading.recommendations ? (
              <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft">
                <CardContent className="p-12 text-center">
                  <p className="font-sans text-slate-600">
                    No videos found for your symptoms. Try describing them differently or consult a healthcare professional.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white rounded-2xl border border-slate-100 shadow-soft">
                <CardContent className="p-12 text-center">
                  <span className="text-6xl mb-4 block">🩺</span>
                  <p className="font-sans text-slate-600">
                    Enter your symptoms above to get personalized video recommendations
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Articles Tab */}
          <TabsContent value="articles">
            {loading.articles ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
              </div>
            ) : (
              <div className="space-y-6">
                {articles.map((article, index) => (
                  <Card
                    key={article.id}
                    className="bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-hover transition-all duration-300"
                    data-testid={`article-card-${index}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="font-heading text-2xl text-primary-900 mb-2">
                            {article.title}
                          </CardTitle>
                          <CardDescription className="font-sans">
                            <span className="inline-block px-3 py-1 bg-secondary-100 text-primary-700 rounded-full text-xs font-medium uppercase tracking-wider">
                              {article.category}
                            </span>
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="font-sans text-base text-slate-600 leading-relaxed">{article.content}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Image Section */}
        <div className="mt-12 rounded-3xl overflow-hidden shadow-hover">
          <img
            src="https://images.unsplash.com/photo-1761839257647-df30867afd54?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjBjb3VwbGUlMjBoYXBweSUyMGFjdGl2ZSUyMG91dGRvb3JzfGVufDB8fHx8MTc2NjI1MjA4N3ww&ixlib=rb-4.1.0&q=85"
            alt="Happy senior couple outdoors"
            className="w-full h-64 object-cover"
          />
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

export default Resources;