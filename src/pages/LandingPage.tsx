import { useNavigate } from 'react-router-dom';
import { MessageSquare, Sparkles, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useEffect } from 'react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, ...data } = useAuth();
  // console.log("isAuthenticated: ", isAuthenticated, "data: ", data);
  useEffect(() => {
    if (isAuthenticated && !data.isLoading) {
      console.log("user is authenticated: ", data.user!.id)
      document.cookie = `user=${data.user!.id}; path=/; max-age=3600`; // 1 hour expiration
    }
  }, [isAuthenticated, data.isLoading])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <MessageSquare className="w-12 h-12 text-blue-500" />
            <h1 className="text-5xl font-bold text-white">ChatApp</h1>
          </div>

          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Experience the future of conversational AI with our advanced chat platform.
            Secure, fast, and intelligent conversations at your fingertips.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {isAuthenticated ? (
              <button
                onClick={() => navigate('/chat')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105"
              >
                Open Chat
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105"
                >
                  Get Started
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl transition-all transform hover:scale-105"
                >
                  Sign In
                </button>
              </>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <Sparkles className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Intelligent AI</h3>
              <p className="text-gray-300">
                Powered by advanced language models for natural, context-aware conversations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Secure & Private</h3>
              <p className="text-gray-300">
                Your conversations are protected with enterprise-grade security and encryption.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <Zap className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Lightning Fast</h3>
              <p className="text-gray-300">
                Real-time messaging with instant responses and seamless user experience.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};