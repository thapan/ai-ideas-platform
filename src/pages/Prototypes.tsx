import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { api } from '@/api';
import { Zap, Star, ExternalLink, Calendar, Code, Layers } from 'lucide-react';

const effortColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-orange-100 text-orange-800',
  high: 'bg-red-100 text-red-800'
};

export function Prototypes() {
  const { data: prototypes = [], isLoading } = useQuery({
    queryKey: ['prototypes'],
    queryFn: api.getPrototypes
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
        <div className="container mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="container mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Prototypes
          </h1>
          <p className="text-gray-600 text-lg">
            Explore AI-generated prototype specifications ready for development
          </p>
        </motion.div>

        {prototypes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Zap className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No prototypes yet</h3>
            <p className="text-gray-600 mb-4">
              Generate prototypes from discovered ideas to see them here.
            </p>
            <Link to="/ideas">
              <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                Browse Ideas
              </Button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {prototypes.map((prototype, index) => (
              <motion.div
                key={prototype.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl line-clamp-2">{prototype.title}</CardTitle>
                      <Link
                        to={`/ideas/${prototype.idea_id}`}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`text-xs ${effortColors[prototype.estimated_effort]}`}>
                        {prototype.estimated_effort} effort
                      </Badge>
                      {prototype.rating > 0 && (
                        <div className="flex items-center space-x-1 text-xs text-gray-600">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{prototype.rating.toFixed(1)}</span>
                          <span>({prototype.rating_count})</span>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {prototype.description}
                    </p>

                    <div>
                      <h4 className="font-medium text-sm mb-2 flex items-center space-x-1">
                        <Layers className="h-4 w-4" />
                        <span>Key Features</span>
                      </h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {prototype.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-indigo-500 rounded-full"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                        {prototype.features.length > 3 && (
                          <li className="text-gray-400">
                            +{prototype.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium text-sm mb-2 flex items-center space-x-1">
                        <Code className="h-4 w-4" />
                        <span>Tech Stack</span>
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {prototype.tech_stack.slice(0, 4).map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {prototype.tech_stack.length > 4 && (
                          <Badge variant="outline" className="text-xs text-gray-400">
                            +{prototype.tech_stack.length - 4}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium text-sm mb-2">Wireframe Description</h4>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {prototype.wireframe_description}
                      </p>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium text-sm mb-2">Feasibility Analysis</h4>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {prototype.feasibility_analysis}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(prototype.created_at).toLocaleDateString()}</span>
                      </div>
                      <Link to={`/ideas/${prototype.idea_id}`}>
                        <Button variant="outline" size="sm">
                          View Original Idea
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Card className="inline-block">
            <CardContent className="pt-6">
              <Zap className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold mb-2">Ready to create more prototypes?</h3>
              <p className="text-gray-600 mb-4">
                Discover new AI ideas and generate detailed prototype specifications
              </p>
              <div className="flex justify-center space-x-3">
                <Link to="/discover">
                  <Button variant="outline">
                    Discover Ideas
                  </Button>
                </Link>
                <Link to="/ideas">
                  <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                    Browse Ideas
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}