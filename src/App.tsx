import { useState, useEffect } from 'react';
import { Calculator, LogIn, LogOut } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { TreeNode } from './types';
import { BASE_URL } from './utils/constants';
import { AuthModal } from './components/modals/AuthModal';
import { OperationModal } from './components/modals/OperationModal';
import { TreeNodeComponent } from './components/tree/TreeNodeComponent';

export default function App() {
  const [tree, setTree] = useState<TreeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showOperationModal, setShowOperationModal] = useState(false);
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [startingNumber, setStartingNumber] = useState('');
  const { user, logout, token } = useAuth();

  const fetchTree = async () => {
    try {
      const res = await fetch('http://localhost:4000/tree');
      const data = await res.json();
      setTree(data);
    } catch (err) {
      console.error('Failed to fetch tree:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTree();
  }, []);

  const handleCreateStartingNumber = async () => {
    const value = parseFloat(startingNumber);
    if (isNaN(value)) return;

    try {
      const res = await fetch(`${BASE_URL}/nodes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resultValue: value }),
      });

      if (!res.ok) throw new Error('Failed to create starting number');

      setStartingNumber('');
      await fetchTree();
    } catch (err) {
      console.error('Failed to create starting number:', err);
    }
  };

  const handleAddOperation = (node: TreeNode) => {
    setSelectedNode(node);
    setShowOperationModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <Calculator className="w-8 h-8 text-blue-600" />
                Calculation Tree
              </h1>
              <p className="text-gray-600 mt-1">Create and explore calculation chains</p>
            </div>

            <div>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">
                    Welcome, <strong>{user.username}</strong>
                  </span>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Login / Register
                </button>
              )}
            </div>
          </div>

          {user && (
            <div className="mt-6">
              <div className="flex gap-2">
                <input
                  type="number"
                  step="any"
                  value={startingNumber}
                  onChange={(e) => setStartingNumber(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCreateStartingNumber();
                    }
                  }}
                  placeholder="Enter a starting number..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleCreateStartingNumber}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
                >
                  Start New Chain
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Calculation Chains</h2>

          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : tree.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No calculations yet. {user ? 'Start a new chain!' : 'Login to start a chain!'}
            </div>
          ) : (
            <div className="space-y-4">
              {tree.map((node) => (
                <TreeNodeComponent key={node.id} node={node} onAddOperation={handleAddOperation} />
              ))}
            </div>
          )}
        </div>
      </div>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      {showOperationModal && selectedNode && (
        <OperationModal
          node={selectedNode}
          onClose={() => {
            setShowOperationModal(false);
            setSelectedNode(null);
          }}
          onSuccess={fetchTree}
        />
      )}
    </div>
  );
}
