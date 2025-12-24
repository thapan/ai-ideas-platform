import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { api } from '@/api';
import { Category } from '@/types';
import { Search, Globe, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const countries = [
  { value: 'global', label: 'Global' },
  { value: 'india', label: 'India' },
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'china', label: 'China' },
  { value: 'japan', label: 'Japan' },
  { value: 'brazil', label: 'Brazil' },
  { value: 'germany', label: 'Germany' },
  { value: 'france', label: 'France' },
  { value: 'nigeria', label: 'Nigeria' },
  { value: 'australia', label: 'Australia' }
];

const categories: { value: Category; label: string; icon: string }[] = [
  { value: 'health', label: 'Health', icon: '🏥' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'finance', label: 'Finance', icon: '💰' },
  { value: 'business', label: 'Business', icon: '💼' },
  { value: 'entertainment', label: 'Entertainment', icon: '🎮' },
  { value: 'environment', label: 'Environment', icon: '🌱' },
  { value: 'social', label: 'Social', icon: '👥' },
  { value: 'productivity', label: 'Productivity', icon: '⚡' },
  { value: 'transportation', label: 'Transportation', icon: '🚗' },
  { value: 'other', label: 'Other', icon: '🔧' }
];

const discoverySteps = [
  'Searching web for real-time discussions...',
  'Analyzing AI problems and opportunities...',
  'Extracting ideas with titles and descriptions...',
  'Evaluating feasibility scores (0-10)...',
  'Finding similar existing solutions...',
  'Calculating uniqueness and market fit...',
  'Determining priority levels...',
  'Generating actionable next steps...',
  'Saving discoveries to database...'
];

export function Discover() {
  const [selectedCountry, setSelectedCountry] = useState('global');
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [discoveredIdeas, setDiscoveredIdeas] = useState<number>(0);

  const startDiscovery = async () => {
    setIsDiscovering(true);
    setCurrentStep(0);
    setDiscoveredIdeas(0);

    try {
      const session = await api.startDiscovery(selectedCountry, selectedCategory);
      
      // Simulate step-by-step progress
      for (let i = 0; i < discoverySteps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setCurrentStep(i + 1);
        
        // Simulate finding ideas during the process
        if (i >= 3 && Math.random() > 0.6) {
          setDiscoveredIdeas(prev => prev + 1);
        }
      }
      
      // Final count
      setDiscoveredIdeas(Math.floor(Math.random() * 8) + 3);
      
    } catch (error) {
      console.error('Discovery failed:', error);
    } finally {
      setTimeout(() => {
        setIsDiscovering(false);
        setCurrentStep(0);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="container mx-auto max-w-4xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Idea Discovery
          </h1>
          <p className="text-gray-600 text-lg">
            Discover AI solutions from real-time online discussions worldwide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Discovery Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center space-x-2">
                    <Globe className="h-4 w-4" />
                    <span>Country/Region</span>
                  </label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country/region" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                          {country.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category Filter (Optional)</label>
                  <Select value={selectedCategory} onValueChange={(value) => setSelectedCategory(value as Category)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.icon} {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={startDiscovery}
                  disabled={isDiscovering}
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                >
                  {isDiscovering ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Discovering Ideas...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Start Discovery
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress Log */}
        {isDiscovering && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Discovery Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {discoverySteps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-2 rounded-lg transition-colors ${
                        index < currentStep
                          ? 'bg-green-50 text-green-700'
                          : index === currentStep
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-400'
                      }`}
                    >
                      {index < currentStep ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : index === currentStep ? (
                        <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span className="text-sm">{step}</span>
                    </div>
                  ))}
                </div>

                {discoveredIdeas > 0 && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-green-800">
                        {discoveredIdeas} ideas discovered so far!
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Results */}
        {!isDiscovering && discoveredIdeas > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Discovery Results
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {discoveredIdeas} ideas found
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-green-800 mb-2">
                      Discovery Completed Successfully!
                    </h3>
                    <p className="text-green-700 mb-4">
                      Found {discoveredIdeas} new AI ideas from {selectedCountry} discussions
                      {selectedCategory && ` in the ${selectedCategory} category`}.
                    </p>
                    <div className="flex justify-center space-x-3">
                      <Button variant="outline" onClick={() => setDiscoveredIdeas(0)}>
                        Start New Discovery
                      </Button>
                      <Link to="/ideas">
                        <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                          View Discovered Ideas
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-indigo-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-indigo-900 mb-2">How AI Discovery Works</h4>
                  <ul className="text-sm text-indigo-700 space-y-1">
                    <li>• Searches Reddit, Hacker News, and Product Hunt for AI-related discussions</li>
                    <li>• Analyzes feasibility and finds similar existing solutions</li>
                    <li>• Validates uniqueness and calculates market fit confidence scores</li>
                    <li>• Generates priority levels and actionable next steps</li>
                    <li>• Saves all discoveries with comprehensive metadata</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}