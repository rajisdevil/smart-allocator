import React, { useState } from 'react';
import { Shield, Activity, Users, Package, MapPin, Zap, BrainCircuit, CheckCircle2 } from 'lucide-react';
import './index.css';

// Initial global inventory
const INITIAL_INVENTORY = {
  medical: 150,
  rescue: 80,
  food: 500
};

// Initial zones requiring resources
const INITIAL_ZONES = [
  {
    id: 1,
    name: "Sector A (Downtown)",
    severity: "High",
    severityLevel: 3,
    population: 12000,
    allocated: { medical: 0, rescue: 0, food: 0 },
    required: { medical: 80, rescue: 40, food: 250 },
    fulfilled: false
  },
  {
    id: 2,
    name: "Sector B (Suburbs)",
    severity: "Medium",
    severityLevel: 2,
    population: 5000,
    allocated: { medical: 0, rescue: 0, food: 0 },
    required: { medical: 40, rescue: 20, food: 150 },
    fulfilled: false
  },
  {
    id: 3,
    name: "Sector C (Industrial)",
    severity: "Low",
    severityLevel: 1,
    population: 1500,
    allocated: { medical: 0, rescue: 0, food: 0 },
    required: { medical: 10, rescue: 10, food: 50 },
    fulfilled: false
  }
];

function App() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [zones, setZones] = useState(INITIAL_ZONES);
  const [isAllocating, setIsAllocating] = useState(false);
  const [allocationComplete, setAllocationComplete] = useState(false);

  // AI Allocation Simulation
  const handleAutoAllocate = () => {
    setIsAllocating(true);
    
    // Simulate AI thinking and networking delay
    setTimeout(() => {
      let currentMedical = INITIAL_INVENTORY.medical;
      let currentRescue = INITIAL_INVENTORY.rescue;
      let currentFood = INITIAL_INVENTORY.food;

      // Sort zones by severity
      const sortedZones = [...INITIAL_ZONES].sort((a, b) => b.severityLevel - a.severityLevel);

      const newZones = sortedZones.map(zone => {
        // AI Logic: Allocate up to what's required, or what's left
        const allocMed = Math.min(zone.required.medical, currentMedical);
        currentMedical -= allocMed;

        const allocRes = Math.min(zone.required.rescue, currentRescue);
        currentRescue -= allocRes;

        const allocFood = Math.min(zone.required.food, currentFood);
        currentFood -= allocFood;

        const isFulfilled = (allocMed >= zone.required.medical) && 
                            (allocRes >= zone.required.rescue) && 
                            (allocFood >= zone.required.food);

        return {
          ...zone,
          allocated: {
            medical: allocMed,
            rescue: allocRes,
            food: allocFood
          },
          fulfilled: isFulfilled
        };
      });

      // Update state
      // Sort back by ID for consistent UI display
      setZones(newZones.sort((a, b) => a.id - b.id));
      setInventory({
        medical: currentMedical,
        rescue: currentRescue,
        food: currentFood
      });

      setIsAllocating(false);
      setAllocationComplete(true);
    }, 2000);
  };

  const getSeverityClass = (severity: string) => {
    switch(severity) {
      case 'High': return 'severity-high';
      case 'Medium': return 'severity-medium';
      case 'Low': return 'severity-low';
      default: return '';
    }
  };

  const calculatePercentage = (allocated: number, required: number) => {
    if (required === 0) return 0;
    return Math.min(Math.round((allocated / required) * 100), 100);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <Shield size={28} color="var(--accent-blue)" />
          ResQ | Smart Allocation
        </div>
        <div>
          <span style={{color: 'var(--text-muted)'}}>Active Protocol: </span>
          <span style={{fontWeight: 600, color: 'var(--accent-green)'}}>Disaster Response Alpha</span>
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Left Sidebar: Global Resources */}
        <aside className="glass-card">
          <h2 className="section-title">
            <Package size={18} /> Global Depot
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Available resources for immediate deployment.
          </p>

          <div className="resource-item">
            <div className="flex" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="resource-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)' }}>
                <Activity size={20} />
              </div>
              <div className="resource-info">
                <h4>Medical Units</h4>
                <p>Kits & Personnel</p>
              </div>
            </div>
            <div className="resource-count">{inventory.medical}</div>
          </div>

          <div className="resource-item">
            <div className="flex" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="resource-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-yellow)' }}>
                <Users size={20} />
              </div>
              <div className="resource-info">
                <h4>Rescue Teams</h4>
                <p>Extraction Units</p>
              </div>
            </div>
            <div className="resource-count">{inventory.rescue}</div>
          </div>

          <div className="resource-item">
            <div className="flex" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="resource-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-green)' }}>
                <Package size={20} />
              </div>
              <div className="resource-info">
                <h4>Food & Water</h4>
                <p>Pallets</p>
              </div>
            </div>
            <div className="resource-count">{inventory.food}</div>
          </div>

          <button 
            className={`btn btn-primary ${isAllocating ? 'allocating' : ''}`}
            onClick={handleAutoAllocate}
            disabled={isAllocating || allocationComplete}
          >
            {isAllocating ? (
              <> <Zap size={18} className="spin-icon" /> Optimizing Routes... </>
            ) : allocationComplete ? (
              <> <CheckCircle2 size={18} /> Allocation Complete </>
            ) : (
              <> <BrainCircuit size={18} /> AI Auto-Allocate </>
            )}
          </button>
          
          {allocationComplete && (
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--accent-green)', marginTop: '1rem', fontWeight: 500 }}>
              Resources optimally distributed based on zone severity.
            </p>
          )}
        </aside>

        {/* Right Area: Zones */}
        <main>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            <MapPin size={18} /> Active Disaster Zones
          </h2>
          
          <div className="zones-grid">
            {zones.map((zone) => (
              <div key={zone.id} className="glass-card zone-card">
                <div className="zone-header">
                  <h3>{zone.name}</h3>
                  <span className={`severity-badge ${getSeverityClass(zone.severity)}`}>
                    {zone.severity} Priority
                  </span>
                </div>
                
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Est. Population Impacted: {zone.population.toLocaleString()}
                </div>

                <div className="zone-stats">
                  {/* Medical Bar */}
                  <div>
                    <div className="stat-row">
                      <span className="stat-label"><Activity size={14}/> Medical</span>
                      <span className="stat-value">{zone.allocated.medical} / {zone.required.medical}</span>
                    </div>
                    <div className="allocation-bar-container">
                      <div 
                        className="allocation-bar" 
                        style={{ 
                          width: `${calculatePercentage(zone.allocated.medical, zone.required.medical)}%`,
                          background: 'var(--accent-blue)'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Rescue Bar */}
                  <div>
                    <div className="stat-row">
                      <span className="stat-label"><Users size={14}/> Rescue Teams</span>
                      <span className="stat-value">{zone.allocated.rescue} / {zone.required.rescue}</span>
                    </div>
                    <div className="allocation-bar-container">
                      <div 
                        className="allocation-bar" 
                        style={{ 
                          width: `${calculatePercentage(zone.allocated.rescue, zone.required.rescue)}%`,
                          background: 'var(--accent-yellow)'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Food Bar */}
                  <div>
                    <div className="stat-row">
                      <span className="stat-label"><Package size={14}/> Supplies</span>
                      <span className="stat-value">{zone.allocated.food} / {zone.required.food}</span>
                    </div>
                    <div className="allocation-bar-container">
                      <div 
                        className="allocation-bar" 
                        style={{ 
                          width: `${calculatePercentage(zone.allocated.food, zone.required.food)}%`,
                          background: 'var(--accent-green)'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {zone.fulfilled && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-green)', fontSize: '0.85rem', fontWeight: 600, marginTop: '1rem' }}>
                    <CheckCircle2 size={16} /> Fully Supported
                  </div>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
