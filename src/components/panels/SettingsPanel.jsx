import React, { useState, useEffect } from 'react';

const SettingsPanel = ({ selectedNode, updateNodeData, onClose }) => {
  const [text, setText] = useState('');

  // Update local state when selected node changes
  useEffect(() => {
    if (selectedNode) {
      setText(selectedNode.data.text || '');
    }
  }, [selectedNode]);

  // Handle text change and update node data
  const handleTextChange = (event) => {
    const newText = event.target.value;
    setText(newText);
    updateNodeData(selectedNode.id, { text: newText });
  };

  if (!selectedNode) {
    return null;
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-8 pb-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Message Settings</h2>
            <p className="text-sm text-gray-500">Edit your message content</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {/* Node Info */}
        <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white text-sm">💬</span>
            </div>
            <div>
              <span className="font-medium text-gray-900">Message Node</span>
              <div className="text-xs text-gray-500 mt-0.5">Node ID: {selectedNode.id.split('-')[1]}</div>
            </div>
          </div>
        </div>

        {/* Text Editor */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-900 mb-3">
            Message Content
          </label>
          <div className="relative">
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="Enter your message here..."
              className="w-full h-32 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-400"
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-400">
              {text.length} chars
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-8 pt-6 border-t border-gray-100 bg-gray-50/50">
        <div className="text-center">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-green-600 text-sm">✓</span>
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Auto-saved</h3>
          <p className="text-xs text-gray-500">
            Changes are automatically saved as you type
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;