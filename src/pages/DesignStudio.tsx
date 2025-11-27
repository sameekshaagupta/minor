import React, { useState, useEffect } from 'react';
import { Save, Download, Share2, Shirt, Plus, Palette } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDesign, Design } from '../context/DesignContext';
import ColorPicker from '../components/ColorPicker';
import FabricPicker from '../components/FabricPicker';
import PatternPicker from '../components/PatternPicker';

const clothingTypes = [
  { id: 'shirt', name: 'Shirt', icon: '👔' },
  { id: 'dress', name: 'Dress', icon: '👗' },
  { id: 'pants', name: 'Pants', icon: '👖' },
  { id: 'jacket', name: 'Jacket', icon: '🧥' },
  { id: 'skirt', name: 'Skirt', icon: '👘' },
] as const;

const DesignStudio: React.FC = () => {
  const { state: authState } = useAuth();
  const { state: designState, createDesign, updateDesign, setCurrentDesign } = useDesign();
  
  const [currentDesign, setLocalCurrentDesign] = useState({
    name: 'Untitled Design',
    clothingType: 'shirt' as const,
    color: '#6A0DAD',
    fabric: 'Cotton',
    pattern: 'Solid',
    isPublic: false,
  });

  const [activeTab, setActiveTab] = useState<'type' | 'color' | 'fabric' | 'pattern'>('type');

  useEffect(() => {
    if (designState.currentDesign) {
      setLocalCurrentDesign({
        name: designState.currentDesign.name,
        clothingType: designState.currentDesign.clothingType,
        color: designState.currentDesign.color,
        fabric: designState.currentDesign.fabric,
        pattern: designState.currentDesign.pattern,
        isPublic: designState.currentDesign.isPublic,
      });
    }
  }, [designState.currentDesign]);

  const handleSave = () => {
    if (!authState.user) {
      alert('Please log in to save designs');
      return;
    }

    const designData = {
      ...currentDesign,
      userId: authState.user.id,
    };

    if (designState.currentDesign) {
      updateDesign({
        ...designState.currentDesign,
        ...designData,
      });
    } else {
      createDesign(designData);
    }

    alert('Design saved successfully!');
  };

  const handleNewDesign = () => {
    setCurrentDesign(null);
    setLocalCurrentDesign({
      name: 'Untitled Design',
      clothingType: 'shirt',
      color: '#6A0DAD',
      fabric: 'Cotton',
      pattern: 'Solid',
      isPublic: false,
    });
  };

  const getClothingPreview = () => {
    const baseStyle = {
      color: currentDesign.color,
      filter: currentDesign.fabric === 'Silk' ? 'brightness(1.1)' : 
              currentDesign.fabric === 'Denim' ? 'contrast(1.1)' : 'none',
    };

    return (
      <div className="flex items-center justify-center h-full">
        <div
          className="w-48 h-64 rounded-lg shadow-2xl border-4 border-white"
          style={{
            backgroundColor: currentDesign.color,
            backgroundImage: currentDesign.pattern !== 'Solid' ? 
              `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")` : 
              'none',
            ...baseStyle,
          }}
        >
          <div className="flex items-center justify-center h-full text-6xl">
            {clothingTypes.find(t => t.id === currentDesign.clothingType)?.icon}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Palette className="w-8 h-8 text-primary-600" />
              <div>
                <input
                  type="text"
                  value={currentDesign.name}
                  onChange={(e) => setLocalCurrentDesign(prev => ({ ...prev, name: e.target.value }))}
                  className="text-2xl font-bold text-gray-900 bg-transparent border-none outline-none focus:bg-gray-50 rounded px-2 py-1"
                />
                <p className="text-gray-500">Design Studio</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleNewDesign}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New</span>
              </button>
              
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Design Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border p-8 h-96">
              <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Design Preview</h3>
                <p className="text-gray-500">Real-time visualization of your design</p>
              </div>
              {getClothingPreview()}
            </div>

            {/* Design Details */}
            <div className="mt-6 bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Design Details</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Type</div>
                  <div className="font-medium capitalize">{currentDesign.clothingType}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Color</div>
                  <div className="flex items-center justify-center space-x-2">
                    <div 
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: currentDesign.color }}
                    />
                    <span className="font-medium">{currentDesign.color}</span>
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Fabric</div>
                  <div className="font-medium">{currentDesign.fabric}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Pattern</div>
                  <div className="font-medium">{currentDesign.pattern}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Design Controls */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="flex border-b border-gray-200">
                {[
                  { id: 'type', name: 'Type', icon: <Shirt className="w-4 h-4" /> },
                  { id: 'color', name: 'Color', icon: <div className="w-4 h-4 rounded-full bg-primary-500" /> },
                  { id: 'fabric', name: 'Fabric', icon: <div className="w-4 h-4 bg-gray-400 rounded" /> },
                  { id: 'pattern', name: 'Pattern', icon: <div className="w-4 h-4 bg-gradient-to-r from-primary-400 to-primary-600 rounded" /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === 'type' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Clothing Type</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {clothingTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setLocalCurrentDesign(prev => ({ ...prev, clothingType: type.id }))}
                          className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                            currentDesign.clothingType === type.id
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-primary-300'
                          }`}
                        >
                          <span className="text-2xl">{type.icon}</span>
                          <span className="font-medium">{type.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'color' && (
                  <ColorPicker
                    selectedColor={currentDesign.color}
                    onColorChange={(color) => setLocalCurrentDesign(prev => ({ ...prev, color }))}
                  />
                )}

                {activeTab === 'fabric' && (
                  <FabricPicker
                    selectedFabric={currentDesign.fabric}
                    onFabricChange={(fabric) => setLocalCurrentDesign(prev => ({ ...prev, fabric }))}
                  />
                )}

                {activeTab === 'pattern' && (
                  <PatternPicker
                    selectedPattern={currentDesign.pattern}
                    onPatternChange={(pattern) => setLocalCurrentDesign(prev => ({ ...prev, pattern }))}
                  />
                )}
              </div>
            </div>

            {/* Publishing Options */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Publishing</h3>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={currentDesign.isPublic}
                  onChange={(e) => setLocalCurrentDesign(prev => ({ ...prev, isPublic: e.target.checked }))}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">
                  Make this design public in the community gallery
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignStudio;