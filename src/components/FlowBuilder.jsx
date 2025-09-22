import React, { useState, useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import TextNode from './nodes/TextNode';
import NodesPanel from './panels/NodesPanel';
import SettingsPanel from './panels/SettingsPanel';

// Define custom node types
const nodeTypes = {
  textNode: TextNode,
};

// Initial nodes and edges
const initialNodes = [];
const initialEdges = [];

const FlowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);

  // Handle new connections between nodes
  const onConnect = useCallback(
    (params) => {
      console.log('Connection attempt:', params);
      
      // Check if source handle already has a connection
      const existingEdge = edges.find(
        (edge) => edge.source === params.source && edge.sourceHandle === params.sourceHandle
      );
      
      if (existingEdge) {
        alert('Source handle can only have one outgoing connection!');
        return;
      }

      const newEdge = {
        ...params,
        id: `edge-${params.source}-${params.target}`,
        markerEnd: {
          type: MarkerType.ArrowClosed,
        },
        style: { stroke: '#6b7280', strokeWidth: 2 },
      };
      
      console.log('Adding edge:', newEdge);
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [edges, setEdges]
  );

  // Handle node selection
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  // Handle clicking on empty space (deselect node)
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // Add new node to the flow
  const addNode = useCallback((nodeType) => {
    const newNode = {
      id: `${nodeType}-${Date.now()}`,
      type: nodeType,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: nodeType === 'textNode' ? 'Text Message' : 'New Node',
        text: nodeType === 'textNode' ? 'Enter your message here...' : ''
      },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  // Update node data
  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      )
    );
  }, [setNodes]);

  // Save flow with validation
  const saveFlow = useCallback(() => {
    if (nodes.length <= 1) {
      alert('Flow saved successfully!');
      return;
    }

    // Check for nodes with empty target handles (no incoming connections)
    const nodesWithoutIncoming = nodes.filter((node) => {
      const hasIncomingEdge = edges.some((edge) => edge.target === node.id);
      return !hasIncomingEdge;
    });

    if (nodesWithoutIncoming.length > 1) {
      alert('Error: More than one node has empty target handles. Please connect all nodes properly.');
      return;
    }

    alert('Flow saved successfully!');
  }, [nodes, edges]);

  // Handle drop events for drag and drop functionality
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { 
          label: type === 'textNode' ? 'Text Message' : 'New Node',
          text: type === 'textNode' ? 'Enter your message here...' : ''
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    
    // Add visual feedback to the drop zone
    const flowElement = event.currentTarget;
    flowElement.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))';
  }, []);

  const onDragLeave = useCallback((event) => {
    // Remove visual feedback when leaving drop zone
    const flowElement = event.currentTarget;
    flowElement.style.background = '';
  }, []);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Enhanced Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-sm">
        <div className="flex items-center justify-between px-8 py-5">
          {/* Left Section - Branding */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg font-bold">⚡</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                FlowCraft
              </h1>
              <p className="text-sm text-gray-600 font-medium">Chatbot Flow Builder</p>
            </div>
          </div>

          {/* Center Section - Flow Stats */}
          <div className="hidden md:flex items-center space-x-6 bg-gray-50/80 backdrop-blur-sm px-4 py-2 rounded-2xl border border-gray-200/50">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">{nodes.length} Nodes</span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">{edges.length} Connections</span>
            </div>
          </div>
          
          {/* Right Section - Actions */}
          <div className="flex items-center">
            {/* Save Button */}
            <button
              onClick={saveFlow}
              className="bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 font-semibold flex items-center space-x-2 transform hover:scale-105"
            >
              <span>💾</span>
              <span>Save Flow</span>
            </button>
          </div>
        </div>

        {/* Progress Bar (optional) */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-20"></div>
      </div>

      {/* Main Flow Area */}
      <div className="flex-1 relative pt-20">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          nodeTypes={nodeTypes}
          connectionMode="loose"
          snapToGrid={true}
          snapGrid={[15, 15]}
          fitView
          className="bg-transparent transition-all duration-200"
        >
          <Controls className="!bg-white/90 !backdrop-blur-sm !border-gray-200/50 !shadow-lg" />
          <MiniMap 
            className="!bg-white/90 !backdrop-blur-sm !border-gray-200/50 !shadow-lg !rounded-lg" 
            maskColor="rgb(240, 242, 247, 0.6)"
          />
          <Background variant="dots" gap={20} size={1} color="#e2e8f0" />
        </ReactFlow>
      </div>

      {/* Right Panel - Nodes Panel or Settings Panel */}
      <div className="w-80 bg-white/90 backdrop-blur-sm border-l border-gray-200/50 shadow-xl pt-20">
        {selectedNode ? (
          <SettingsPanel
            selectedNode={selectedNode}
            updateNodeData={updateNodeData}
            onClose={() => setSelectedNode(null)}
          />
        ) : (
          <NodesPanel addNode={addNode} />
        )}
      </div>
    </div>
  );
};

export default FlowBuilder;