import React from 'react';

const NodesPanel = ({ addNode }) => {
  // Available node types - extensible for future node types
  const nodeTypes = [
    {
      type: 'textNode',
      label: 'Message',
      icon: '💬',
      description: 'Send a text message',
      gradient: 'from-blue-500 to-purple-600',
    },
    // Future node types can be added here
    // {
    //   type: 'imageNode',
    //   label: 'Image',
    //   icon: '🖼️',
    //   description: 'Send an image',
    //   gradient: 'from-green-500 to-teal-600',
    // },
  ];

  const handleDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
    
    // Add visual feedback during drag
    event.currentTarget.style.opacity = '0.5';
    event.currentTarget.style.transform = 'scale(0.95)';
  };

  const handleDragEnd = (event) => {
    // Reset visual feedback
    event.currentTarget.style.opacity = '1';
    event.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header Section */}
      <div className="p-8 pb-6 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Components</h2>
        <p className="text-sm text-gray-500">Drag or click to add to canvas</p>
      </div>
      
      {/* Components Section */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="space-y-6">
          {nodeTypes.map((nodeType) => (
            <div
              key={nodeType.type}
              className="group relative border border-gray-200 hover:border-blue-300 rounded-xl p-6 cursor-pointer hover:shadow-md transition-all duration-200 bg-white hover:bg-gray-50"
              draggable
              onDragStart={(event) => handleDragStart(event, nodeType.type)}
              onDragEnd={handleDragEnd}
              onClick={() => addNode(nodeType.type)}
            >
              {/* Simple add indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="w-5 h-5 bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-xs font-bold">+</span>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 bg-gradient-to-r ${nodeType.gradient} rounded-lg flex items-center justify-center shadow-sm`}>
                  <span className="text-white text-lg">{nodeType.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1">{nodeType.label}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{nodeType.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="p-8 pt-6 border-t border-gray-100 bg-gray-50/50">
        <div className="text-center">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-blue-600 text-sm">💡</span>
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Quick Start</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Add a message component, connect nodes by dragging handles, then click nodes to edit content.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NodesPanel;