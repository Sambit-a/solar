import React, { useState, useEffect, useRef } from 'react';
import { Sun, Zap, TrendingUp, Award, Battery, Activity } from 'lucide-react';
import * as THREE from 'three';
import Navbar from '../assets/Navbar';

const SolarHomepage = () => {
  const [metrics, setMetrics] = useState({
    currentPower: 5.2,
    dailyEnergy: 28.4,
    totalEnergy: 156.8,
    co2Saved: 12450,
    healthScore: 87,
    efficiency: 18.5
  });
  const [loading, setLoading] = useState(false);
  const mountRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(width, height);
    renderer.setClearColor(0x87CEEB, 1);
    container.appendChild(renderer.domElement);

    const skyGeometry = new THREE.SphereGeometry(500, 32, 32);
    const skyMaterial = new THREE.MeshBasicMaterial({
      color: 0x87CEEB,
      side: THREE.BackSide
    });
    const sky = new THREE.Mesh(skyGeometry, skyMaterial);
    scene.add(sky);

    const cloudGroup = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const cloudGeometry = new THREE.SphereGeometry(3, 8, 8);
      const cloudMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6
      });
      const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
      cloud.position.set(
        Math.random() * 60 - 30,
        Math.random() * 10 + 15,
        Math.random() * 40 - 60
      );
      cloud.scale.set(
        Math.random() * 2 + 1,
        Math.random() * 0.8 + 0.5,
        Math.random() * 2 + 1
      );
      cloudGroup.add(cloud);
    }
    scene.add(cloudGroup);

    const sunGeometry = new THREE.SphereGeometry(8, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({
      color: 0xFDB813,
      
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sun.position.set(25, 25, -40);
    scene.add(sun);

    const glowGeometry = new THREE.SphereGeometry(10, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xFDB813,
      transparent: true,
      opacity: 0.3
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.position.set(25, 25, -40);
    scene.add(glow);

    const rayCount = 12;
    for (let i = 0; i < rayCount; i++) {
      const angle = (i / rayCount) * Math.PI * 2;
      const rayGeometry = new THREE.ConeGeometry(0.3, 15, 4);
      const rayMaterial = new THREE.MeshBasicMaterial({
        color: 0xFDB813,
        transparent: true,
        opacity: 0.4
      });
      const ray = new THREE.Mesh(rayGeometry, rayMaterial);
      ray.position.set(
        25 + Math.cos(angle) * 12,
        25 + Math.sin(angle) * 12,
        -40
      );
      ray.rotation.z = angle + Math.PI / 2;
      scene.add(ray);
    }

    const groundGeometry = new THREE.PlaneGeometry(100, 100);
    const groundMaterial = new THREE.MeshPhongMaterial({
      color: 0x2d5016,
      side: THREE.DoubleSide
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -5;
    scene.add(ground);

    const solarPanelGroup = new THREE.Group();

    const standGeometry = new THREE.CylinderGeometry(0.3, 0.3, 8, 8);
    const standMaterial = new THREE.MeshPhongMaterial({ color: 0x4a5568 });
    
    const stand1 = new THREE.Mesh(standGeometry, standMaterial);
    stand1.position.set(-6, 0, 2);
    solarPanelGroup.add(stand1);
    
    const stand2 = new THREE.Mesh(standGeometry, standMaterial);
    stand2.position.set(6, 0, 2);
    solarPanelGroup.add(stand2);
    
    const stand3 = new THREE.Mesh(standGeometry, standMaterial);
    stand3.position.set(-6, 0, -2);
    solarPanelGroup.add(stand3);
    
    const stand4 = new THREE.Mesh(standGeometry, standMaterial);
    stand4.position.set(6, 0, -2);
    solarPanelGroup.add(stand4);

    const supportGeometry = new THREE.BoxGeometry(13, 0.5, 0.5);
    const support1 = new THREE.Mesh(supportGeometry, standMaterial);
    support1.position.set(0, 4, 2);
    solarPanelGroup.add(support1);
    
    const support2 = new THREE.Mesh(supportGeometry, standMaterial);
    support2.position.set(0, 4, -2);
    solarPanelGroup.add(support2);

    const panelGeometry = new THREE.BoxGeometry(14, 0.3, 10);
    const panelMaterial = new THREE.MeshPhongMaterial({
      color: 0x1e3a8a,
    
      shininess: 100,
      specular: 0x4dabf7
    });
    const mainPanel = new THREE.Mesh(panelGeometry, panelMaterial);
    mainPanel.position.y = 5;
    mainPanel.rotation.x = -Math.PI * 0.15;
    solarPanelGroup.add(mainPanel);

    const cellSize = 1.3;
    const cellGeometry = new THREE.PlaneGeometry(cellSize, cellSize);
    const cellMaterial = new THREE.MeshPhongMaterial({
      color: 0x2563eb,
      shininess: 150,
      specular: 0x60a5fa
    });

    for (let x = -4; x <= 4; x++) {
      for (let z = -3; z <= 3; z++) {
        const cell = new THREE.Mesh(cellGeometry, cellMaterial);
        cell.position.set(x * 1.5, 5.16, z * 1.4);
        cell.rotation.x = -Math.PI / 2 - Math.PI * 0.15;
        solarPanelGroup.add(cell);

        const gridGeometry = new THREE.EdgesGeometry(cellGeometry);
        const gridMaterial = new THREE.LineBasicMaterial({ color: 0x1e40af });
        const grid = new THREE.LineSegments(gridGeometry, gridMaterial);
        grid.position.copy(cell.position);
        grid.rotation.copy(cell.rotation);
        solarPanelGroup.add(grid);
      }
    }

    solarPanelGroup.position.set(0, -1, 5);
    scene.add(solarPanelGroup);

    const sunLight = new THREE.DirectionalLight(0xFDB813, 1.5);
    sunLight.position.set(25, 25, -40);
    scene.add(sunLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const hemisphereLight = new THREE.HemisphereLight(0x87CEEB, 0x2d5016, 0.5);
    scene.add(hemisphereLight);

    camera.position.set(0, 8, 25);
    camera.lookAt(0, 3, 0);

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;
      
      cloudGroup.children.forEach((cloud, index) => {
        cloud.position.x += 0.02;
        if (cloud.position.x > 40) {
          cloud.position.x = -40;
        }
      });
      
      glow.scale.set(
        1 + Math.sin(time * 2) * 0.1,
        1 + Math.sin(time * 2) * 0.1,
        1 + Math.sin(time * 2) * 0.1
      );
      
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const simulateMetrics = () => {
      setMetrics(prev => ({
        currentPower: (4.8 + Math.random() * 1.2).toFixed(1),
        dailyEnergy: (27 + Math.random() * 3).toFixed(1),
        totalEnergy: (155 + Math.random() * 5).toFixed(1),
        co2Saved: Math.floor(12400 + Math.random() * 200),
        healthScore: Math.floor(85 + Math.random() * 8),
        efficiency: (17.5 + Math.random() * 2).toFixed(1)
      }));
    };

    simulateMetrics();
    const interval = setInterval(simulateMetrics, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const smoothScroll = (e) => {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => link.addEventListener('click', smoothScroll));

    return () => {
      links.forEach(link => link.removeEventListener('click', smoothScroll));
    };
  }, []);

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getHealthStatus = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const [additionalStats] = useState([
    { label: 'Trees Equivalent', value: '892', unit: 'trees', icon: '🌳' },
    { label: 'Homes Powered', value: '3.2', unit: 'homes', icon: '🏠' },
    { label: 'Monthly Savings', value: '$245', unit: '', icon: '💰' },
    { label: 'System Age', value: '2.5', unit: 'years', icon: '📅' }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-x-hidden">
     
     

      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div ref={mountRef} className="w-full h-full" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-20 grid md:grid-cols-2 gap-52 items-center">
          <div className="text-left bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-700">
            <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
              Solar Energy Monitoring
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Real-time monitoring and analytics for your solar power system. Track performance, optimize efficiency, and maximize your renewable energy investment.
            </p>
            <div className="flex gap-4">
              <button className="bg-gradient-to-r from-yellow-500 to-orange-500 px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition transform">
                Get Started
              </button>
              <button className="border-2 border-yellow-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-500/10 transition">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="hidden md:block">
          </div>
        </div>
      </section>

      <section id="metrics" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Live Metrics</h2>
          {loading ? (
            <div className="text-center text-gray-400">Loading metrics...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm p-6 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <Zap className="w-10 h-10 text-yellow-400" />
                    <div className="text-right">
                      <span className="text-3xl font-bold">{metrics.currentPower}</span>
                      <span className="text-lg text-gray-400 ml-1">kW</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">Current Power</h3>
                  <div className="mt-2 text-xs text-green-400">⬆ +2.3% from avg</div>
                </div>

                <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm p-6 rounded-xl border border-orange-500/30 hover:border-orange-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <Sun className="w-10 h-10 text-orange-400" />
                    <div className="text-right">
                      <span className="text-3xl font-bold">{metrics.dailyEnergy}</span>
                      <span className="text-lg text-gray-400 ml-1">kWh</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">Daily Energy</h3>
                  <div className="mt-2 text-xs text-green-400">⬆ +8.5% from yesterday</div>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm p-6 rounded-xl border border-green-500/30 hover:border-green-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <Battery className="w-10 h-10 text-green-400" />
                    <div className="text-right">
                      <span className="text-3xl font-bold">{metrics.totalEnergy}</span>
                      <span className="text-lg text-gray-400 ml-1">MWh</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">Total Energy</h3>
                  <div className="mt-2 text-xs text-blue-400">Lifetime generation</div>
                </div>

                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm p-6 rounded-xl border border-blue-500/30 hover:border-blue-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <Activity className="w-10 h-10 text-blue-400" />
                    <div className="text-right">
                      <span className="text-3xl font-bold">{metrics.efficiency}</span>
                      <span className="text-lg text-gray-400 ml-1">%</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">Efficiency</h3>
                  <div className="mt-2 text-xs text-green-400">Optimal performance</div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-6 rounded-xl border border-purple-500/30 hover:border-purple-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <TrendingUp className="w-10 h-10 text-purple-400" />
                    <div className="text-right">
                      <span className="text-3xl font-bold">{metrics.co2Saved}</span>
                      <span className="text-lg text-gray-400 ml-1">kg</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">CO₂ Saved</h3>
                  <div className="mt-2 text-xs text-green-400">Environmental impact</div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/10 to-amber-500/10 backdrop-blur-sm p-6 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <Award className="w-10 h-10 text-yellow-400" />
                    <div className="text-right">
                      <span className={`text-3xl font-bold ${getHealthColor(metrics.healthScore)}`}>
                        {metrics.healthScore}
                      </span>
                      <span className="text-lg text-gray-400 ml-1">/100</span>
                    </div>
                  </div>
                  <h3 className="text-lg text-gray-300">Health Score</h3>
                  <div className="mt-2 text-xs text-green-400">{getHealthStatus(metrics.healthScore)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {additionalStats.map((stat, index) => (
                  <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-lg border border-slate-700 hover:border-slate-600 transition">
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold mb-1">
                      {stat.value} <span className="text-sm text-gray-400">{stat.unit}</span>
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section id="health" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Solar Health Score</h2>
          <div className="bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-sm p-8 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-semibold mb-2">System Status</h3>
                <p className="text-gray-400">Overall performance and health assessment</p>
              </div>
              <div className="text-right">
                <div className={`text-6xl font-bold ${getHealthColor(metrics.healthScore)}`}>
                  {metrics.healthScore}
                </div>
                <div className="text-xl text-gray-300 mt-2">
                  {getHealthStatus(metrics.healthScore)}
                </div>
              </div>
            </div>
            
            <div className="w-full bg-slate-700 rounded-full h-4 mb-6 overflow-hidden">
              <div 
                className={`h-4 rounded-full transition-all duration-1000 ${
                  metrics.healthScore >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                  metrics.healthScore >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 
                  'bg-gradient-to-r from-red-500 to-pink-500'
                }`}
                style={{ width: `${metrics.healthScore}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-lg border border-blue-500/30">
                <h4 className="text-sm text-gray-400 mb-1">Performance</h4>
                <p className="text-2xl font-semibold">{metrics.efficiency}%</p>
                <div className="mt-2 text-xs text-green-400">Excellent</div>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-4 rounded-lg border border-green-500/30">
                <h4 className="text-sm text-gray-400 mb-1">Uptime</h4>
                <p className="text-2xl font-semibold">99.8%</p>
                <div className="mt-2 text-xs text-green-400">Outstanding</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-4 rounded-lg border border-purple-500/30">
                <h4 className="text-sm text-gray-400 mb-1">Maintenance</h4>
                <p className="text-2xl font-semibold">Good</p>
                <div className="mt-2 text-xs text-blue-400">Next in 45 days</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 p-4 rounded-lg border border-orange-500/30">
                <h4 className="text-sm text-gray-400 mb-1">Degradation</h4>
                <p className="text-2xl font-semibold">0.4%</p>
                <div className="mt-2 text-xs text-green-400">Normal range</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analytics" className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Advanced Analytics</h2>
          <p className="text-xl text-gray-300 mb-12">
            Dive deeper into your solar system performance with detailed analytics and insights
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Performance Reports</h3>
              <p className="text-gray-400">Detailed analysis of power generation trends</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <div className="text-4xl mb-4">🔔</div>
              <h3 className="text-xl font-semibold mb-2">Smart Alerts</h3>
              <p className="text-gray-400">Real-time notifications for system issues</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI Predictions</h3>
              <p className="text-gray-400">Machine learning forecasts for energy output</p>
            </div>
          </div>
          <button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105">
            View Analytics Dashboard
          </button>
        </div>
      </section>

      <footer className="bg-slate-900 py-8 px-6 border-t border-slate-700">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 SolarMonitor. Powering the future with renewable energy.</p>
        </div>
      </footer>
    </div>
  );
};

export default SolarHomepage;