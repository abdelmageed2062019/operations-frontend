import { useState } from 'react';
import { Calculator, ChevronRight } from 'lucide-react';
import { TreeNode } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface TreeNodeComponentProps {
     node: TreeNode;
     onAddOperation: (node: TreeNode) => void;
}

export const TreeNodeComponent = ({ node, onAddOperation }: TreeNodeComponentProps) => {
     const { user } = useAuth();
     const [isExpanded, setIsExpanded] = useState(true);

     const getOperationSymbol = (op: string | null) => {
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

     const getOperationColor = (op: string | null) => {
          switch (op) {
               case 'ADD':
                    return 'text-green-600';
               case 'SUB':
                    return 'text-red-600';
               case 'MUL':
                    return 'text-purple-600';
               case 'DIV':
                    return 'text-orange-600';
               default:
                    return 'text-blue-600';
          }
     };

     return (
          <div className="ml-6">
               <div className="flex items-center gap-2 mb-2">
                    {node.children && node.children.length > 0 && (
                         <button
                              onClick={() => setIsExpanded(!isExpanded)}
                              className="text-gray-500 hover:text-gray-700"
                         >
                              <ChevronRight
                                   className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                              />
                         </button>
                    )}

                    <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow border border-gray-200">
                         <div className="flex items-center gap-2">
                              {node.operation ? (
                                   <>
                                        <span className={`font-bold text-lg ${getOperationColor(node.operation)}`}>
                                             {getOperationSymbol(node.operation)} {node.rightValue}
                                        </span>
                                        <span className="text-gray-400">=</span>
                                   </>
                              ) : (
                                   <Calculator className="w-5 h-5 text-blue-600" />
                              )}
                              <span className="font-bold text-xl text-gray-800">{node.resultValue}</span>
                         </div>



                         {user && (
                              <button
                                   onClick={() => onAddOperation(node)}
                                   className="ml-2 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                              >
                                   Add Operation
                              </button>
                         )}
                    </div>
               </div>

               {isExpanded && node.children && node.children.length > 0 && (
                    <div className="border-l-2 border-gray-300 pl-2">
                         {node.children.map((child) => (
                              <TreeNodeComponent key={child.id} node={child} onAddOperation={onAddOperation} />
                         ))}
                    </div>
               )}
          </div>
     );
};
