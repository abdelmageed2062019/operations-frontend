import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
     onClose: () => void;
}

export const AuthModal = ({ onClose }: AuthModalProps) => {
     const [isLogin, setIsLogin] = useState(true);
     const [username, setUsername] = useState('');
     const [password, setPassword] = useState('');
     const [error, setError] = useState('');
     const { login, register } = useAuth();

     const handleSubmit = async () => {
          setError('');
          if (!username || !password) {
               setError('Please fill in all fields');
               return;
          }

          try {
               if (isLogin) {
                    await login(username, password);
               } else {
                    await register(username, password);
               }
               onClose();
          } catch (err) {
               setError(err instanceof Error ? err.message : 'Authentication failed');
          }
     };

     return (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
               <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">
                         {isLogin ? 'Login' : 'Register'}
                    </h2>

                    {error && (
                         <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                              {error}
                         </div>
                    )}

                    <div className="space-y-4">
                         <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                              <input
                                   type="text"
                                   value={username}
                                   onChange={(e) => setUsername(e.target.value)}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>

                         <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                              <input
                                   type="password"
                                   value={password}
                                   onChange={(e) => setPassword(e.target.value)}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                         </div>

                         <button
                              onClick={handleSubmit}
                              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                         >
                              {isLogin ? 'Login' : 'Register'}
                         </button>
                    </div>

                    <div className="mt-4 text-center">
                         <button
                              onClick={() => setIsLogin(!isLogin)}
                              className="text-blue-600 hover:text-blue-700 text-sm"
                         >
                              {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
                         </button>
                    </div>

                    <button
                         onClick={onClose}
                         className="mt-4 w-full text-gray-600 hover:text-gray-800 text-sm"
                    >
                         Close
                    </button>
               </div>
          </div>
     );
};
