import React from 'react';
import { Handle, Position } from 'reactflow';

const TextNode = ({ data, selected }) => {
  return (
    <div className={`px-5 py-4 shadow-xl rounded-2xl bg-white/95 backdrop-blur-sm border-2 min-w-[220px] relative transition-all duration-200 hover:shadow-2xl ${
      selected 
        ? 'border-blue-400 shadow-blue-100 ring-4 ring-blue-100' 
        : 'border-gray-200/50 hover:border-gray-300'
    }`}>
      {/* Target Handle - Can have multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        style={{ 
          background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
          width: '14px',
          height: '14px',
          border: '3px solid white',
          borderRadius: '50%',
          boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
        }}
      />
      
      {/* Node Header */}
      <div className="flex items-center mb-3">
        <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-3 animate-pulse"></div>
        <div className="flex items-center space-x-2">
          <span className="text-lg">💬</span>
          <span className="text-sm font-semibold text-gray-800">Send Message</span>
        </div>
      </div>
      
      {/* Node Content */}
      <div className="text-sm text-gray-700 bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-xl border border-gray-100 leading-relaxed">
        {data.text || 'Enter your message here...'}
      </div>
      
      {/* Source Handle - Can only have one outgoing connection */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        style={{ 
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
          width: '14px',
          height: '14px',
          border: '3px solid white',
          borderRadius: '50%',
          boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
        }}
      />
    </div>
  );
};

export default TextNode;