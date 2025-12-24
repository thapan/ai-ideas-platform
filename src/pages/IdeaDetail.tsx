import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api } from '@/api';
import { 
  ThumbsUp, 
  ThumbsDown, 
  ExternalLink, 
  Calendar, 
  User, 
  Target, 
  Lightbulb, 
  FileText, 
  Zap,
  Loader2,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

const statusColors = {
  discovered: 'bg-blue-100 text-blue-800',
  analyzing: 'bg-yellow-100 text-yellow-800',
  prototype_ready: 'bg-green-100 text-green-800',
  production_ready: 'bg-purple-100 text-purple-800',
  archived: 'bg-gray-100 text-gray-800'
};

const priorityColors = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-orange-100 text-orange-800',
  low: 'bg-green-100 text-green-800'
};

export function IdeaDetail() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const [isGeneratingOutline, setIsGeneratingOutline] = useState(false);
  const [isGeneratingPrototype, setIsGeneratingPrototype] = useState(false);
  const [projectOutline, setProjectOutline] = useState<string | null>(null);
  const [generatedPrototype, setGeneratedPrototype] = useState<any>(null);

  const { data: idea, isLoading } = useQuery({
    queryKey: ['idea', id],
    queryFn: () => api.getIdea(id!),
    enabled: !!id
  });

  const voteMutation = useMutation({
    mutationFn: ({ type }: { type: 'up' | 'down' }) => api.voteIdea(id!, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['idea', id] });
    }
  });

  const generateOutline = async () => {
    if (!id) return;
    setIsGeneratingOutline(true);
    try {
      const outline = await api.generateProjectOutline(id);
      setProjectOutline(outline);
    } catch (error) {
      console.error('Failed to generate outline:', error);
    } finally {
      setIsGeneratingOutline(false);
    }
  };

  const generatePrototype = async () => {
    if (!id) return;
    setIsGeneratingPrototype(true);
    try {
      const prototype = await api.generatePrototype(id);
      setGeneratedPrototype(prototype);
    } catch (error) {
      console.error('Failed to generate prototype:', error);
    } finally {
      setIsGeneratingPrototype(false);
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 70) return 'text-green-600 bg-green-50';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
        <div className="container mx-auto max-w-4xl">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-64 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
        <div className="container mx-auto max-w-4xl text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Idea Not Found</h1>
          <Link to="/ideas">
            <Button>Back to Ideas</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="container mx-auto max-w-4xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/ideas" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Ideas
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-3">{idea.title}</CardTitle>
                  <div className="flex items-center space-x-2 mb-4">
                    <Badge className={`${statusColors[idea.status]}`}>
                      {idea.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={`${priorityColors[idea.priority_level]}`}>
                      {idea.priority_level} priority
                    </Badge>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(idea.confidence_score)}`}>
                      {idea.confidence_score}% confidence
                    </div>
                  </div>
                </div>
                {idea.source_url && (
                  <a
                    href={idea.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-700 leading-relaxed">{idea.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Target className="h-6 w-6 mx-auto mb-2 text-indigo-600" />
                  <div className="text-2xl font-bold text-gray-900">{idea.feasibility_score}/10</div>
                  <div className="text-sm text-gray-600">Feasibility Score</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => voteMutation.mutate({ type: 'up' })}
                      disabled={voteMutation.isPending}
                    >
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      {idea.upvotes}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => voteMutation.mutate({ type: 'down' })}
                      disabled={voteMutation.isPending}
                    >
                      <ThumbsDown className="h-4 w-4 mr-1" />
                      {idea.downvotes}
                    </Button>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">Community Votes</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-indigo-600" />
                  <div className="text-sm font-medium text-gray-900">
                    {new Date(idea.created_at).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-600">Discovered</div>
                </div>
              </div>

              {idea.tags.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {idea.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {idea.author && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  <span>Discovered by {idea.author}</span>
                  {idea.source_platform && (
                    <span>on {idea.source_platform}</span>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Similar Solutions */}
        {idea.similar_solutions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5" />
                  <span>Similar Existing Solutions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {idea.similar_solutions.map((solution, index) => (
                    <div key={index} className="border-l-4 border-indigo-500 pl-4 py-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{solution.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{solution.description}</p>
                        </div>
                        <a
                          href={solution.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:text-indigo-800"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Next Steps */}
        {idea.next_steps && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>AI-Suggested Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 whitespace-pre-line">{idea.next_steps}</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* AI Generation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Tabs defaultValue="outline" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="outline">Project Outline</TabsTrigger>
              <TabsTrigger value="prototype">Prototype Generator</TabsTrigger>
            </TabsList>
            
            <TabsContent value="outline" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Project Outline Generator</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!projectOutline && !isGeneratingOutline && (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-4">
                        Generate a detailed project plan with architecture, phases, and success metrics
                      </p>
                      <Button onClick={generateOutline} className="bg-gradient-to-r from-indigo-500 to-purple-600">
                        Generate Project Outline
                      </Button>
                    </div>
                  )}

                  {isGeneratingOutline && (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
                      <p className="text-gray-600">Generating comprehensive project outline...</p>
                    </div>
                  )}

                  {projectOutline && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-green-600 mb-4">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Project outline generated successfully!</span>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-6 overflow-auto max-h-96">
                        <pre className="whitespace-pre-wrap text-sm text-gray-800">{projectOutline}</pre>
                      </div>
                      <Button variant="outline" onClick={() => setProjectOutline(null)}>
                        Generate New Outline
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prototype" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5" />
                    <span>Prototype Generator</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!generatedPrototype && !isGeneratingPrototype && (
                    <div className="text-center py-8">
                      <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-4">
                        Generate a rapid prototype specification with features, tech stack, and wireframes
                      </p>
                      <Button onClick={generatePrototype} className="bg-gradient-to-r from-indigo-500 to-purple-600">
                        Generate Prototype
                      </Button>
                    </div>
                  )}

                  {isGeneratingPrototype && (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
                      <p className="text-gray-600">Generating prototype specification...</p>
                    </div>
                  )}

                  {generatedPrototype && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-green-600 mb-4">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Prototype generated successfully!</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Features</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {generatedPrototype.features.map((feature: string, index: number) => (
                              <li key={index} className="flex items-center space-x-2">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Tech Stack</h4>
                          <div className="flex flex-wrap gap-1">
                            {generatedPrototype.tech_stack.map((tech: string, index: number) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Wireframe Description</h4>
                        <p className="text-sm text-gray-600">{generatedPrototype.wireframe_description}</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Feasibility Analysis</h4>
                        <p className="text-sm text-gray-600">{generatedPrototype.feasibility_analysis}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge className={`${priorityColors[generatedPrototype.estimated_effort as keyof typeof priorityColors]}`}>
                          {generatedPrototype.estimated_effort} effort
                        </Badge>
                        <Button variant="outline" onClick={() => setGeneratedPrototype(null)}>
                          Generate New Prototype
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}