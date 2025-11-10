import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { TreeNode } from '../../types';
import { BASE_URL } from '../../utils/constants';

interface OperationModalProps {
     node: TreeNode;
     onClose: () => void;
     onSuccess: () => void;
}

export const OperationModal = ({ node, onClose, onSuccess }: OperationModalProps) => {
     const [operation, setOperation] = useState<'ADD' | 'SUB' | 'MUL' | 'DIV'>('ADD');
     const [rightValue, setRightValue] = useState('');
     const [error, setError] = useState('');
     const { token } = useAuth();

     const calculateResult = () => {
          const right = parseFloat(rightValue);
          if (isNaN(right)) return node.resultValue;

          switch (operation) {
               case 'ADD':
                    return node.resultValue + right;
               case 'SUB':
                    return node.resultValue - right;
               case 'MUL':
                    return node.resultValue * right;
               case 'DIV':
                    return right !== 0 ? node.resultValue / right : node.resultValue;
               default:
                    return node.resultValue;
          }
     };

     const handleSubmit = async () => {
          setError('');

          if (!rightValue || isNaN(parseFloat(rightValue))) {
               setError('Please enter a valid number');
               return;
          }

          const right = parseFloat(rightValue);

          if (operation === 'DIV' && right === 0) {
               setError('Cannot divide by zero');
               return;
          }

          try {
               const res = await fetch(`${BASE_URL}/nodes`, {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                         Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                         parentId: node.id,
                         operation,
                         rightValue: right,
                         resultValue: calculateResult(),
                    }),
               });

               if (!res.ok) throw new Error('Failed to create operation');

               onSuccess();
               onClose();
          } catch (err) {
               setError(err instanceof Error ? err.message : 'Failed to create operation');
          }
     };

     const getOperationSymbol = (op: string) => {
          switch (op) {
               case 'ADD':
                    return '+';
               case 'SUB':
                    return '-';
               case 'MUL':
                    return '×';
               case 'DIV':
                    return '÷';
               default:
                    return '';
          }
     };

     return (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
               <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Operation</h2>

                    <div className="mb-6 p-4 bg-gray-100 rounded-lg">
                         <div className="text-sm text-gray-600 mb-1">Starting value:</div>
                         <div className="text-3xl font-bold text-gray-800">{node.resultValue}</div>
                    </div>

                    {error && (
                         <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                              {error}
                         </div>
                    )}

                    <div className="space-y-4">
                         <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Operation</label>
                              <div className="grid grid-cols-4 gap-2">
                                   {(['ADD', 'SUB', 'MUL', 'DIV'] as const).map((op) => (
                                        <button
                                             key={op}
                                             type="button"
                                             onClick={() => setOperation(op)}
                                             className={`p-3 rounded-md font-bold text-lg transition-colors ${operation === op
                                                  ? 'bg-blue-600 text-white'
                                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                  }`}
                                        >
                                             {getOperationSymbol(op)}
                                        </button>
                                   ))}
                              </div>
                         </div>

                         <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Number</label>
                              <input
                                   type="number"
                                   step="any"
                                   value={rightValue}
                                   onChange={(e) => setRightValue(e.target.value)}
                                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                   placeholder="Enter a number"
                              />
                         </div>

                         {rightValue && !isNaN(parseFloat(rightValue)) && (
                              <div className="p-4 bg-blue-50 rounded-lg">
                                   <div className="text-sm text-gray-600 mb-1">Result will be:</div>
                                   <div className="text-2xl font-bold text-blue-600">
                                        {node.resultValue} {getOperationSymbol(operation)} {rightValue} = {calculateResult()}
                                   </div>
                              </div>
                         )}

                         <div className="flex gap-2">
                              <button
                                   onClick={handleSubmit}
                                   className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                              >
                                   Add Operation
                              </button>
                              <button
                                   type="button"
                                   onClick={onClose}
                                   className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
                              >
                                   Cancel
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );
};
