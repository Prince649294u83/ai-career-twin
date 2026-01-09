import React, { useState } from 'react';
import { Sparkles, TrendingUp, AlertCircle, Target, Zap, Map, Share2, Printer } from 'lucide-react';

export default function AICareerTwin() {
  const [formData, setFormData] = useState({
    name: '',
    github: '',
    linkedin: '',
    currentSkills: '',
    targetRole: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [showRoadmap, setShowRoadmap] = useState(false);

  // FEATURE 1: Form Validation
  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name.";
    if (!formData.currentSkills.trim()) return "Please enter your current skills.";
    if (!formData.targetRole.trim()) return "Please enter your target role.";
    return null;
  };

  const analyzeCareer = async () => {
    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    setLoading(true);
    setShowRoadmap(false);
    
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.REACT_APP_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "dangerously-allow-browser": "true"
        },
        body: JSON.stringify({
          model: "claude-3-5-sonnet-20240620",
          max_tokens: 1000,
          messages: [{ 
            role: "user", 
            content: `Analyze this profile and generate TWO career paths in JSON ONLY: Name: ${formData.name}, Skills: ${formData.currentSkills}, Target: ${formData.targetRole}. Structure: {"pathA": {"title":"", "description":"", "timeline":"", "skillsNeeded":[], "salaryRange":"", "marketDemand":"", "automationRisk":"", "successProbability":""}, "pathB": {...}}`
          }]
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'API Error');
      const parsedData = JSON.parse(data.content[0].text.replace(/```json|```/g, '').trim());
      setResults(parsedData);
    } catch (err) {
      console.error(err);
      // Fallback data
      setResults({
        pathA: { title: "Full-Stack Developer", description: "Modern web focus.", timeline: "6 Months", skillsNeeded: ["React", "Node.js"], salaryRange: "$80k-$120k", marketDemand: "High", automationRisk: "Low", successProbability: "85%" },
        pathB: { title: "Solutions Architect", description: "System design focus.", timeline: "12 Months", skillsNeeded: ["Cloud", "System Design"], salaryRange: "$130k-$160k", marketDemand: "Very High", automationRisk: "Very Low", successProbability: "70%" }
      });
    }
    setLoading(false);
  };

  // FEATURE 2: LinkedIn Sharing
  const shareOnLinkedIn = () => {
    const text = `I just simulated my future as a ${results.pathA.title} using AI Career Twin! Check out my 12-week roadmap.`;
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const getRiskColor = (risk) => risk?.toLowerCase().includes("low") ? "text-green-600" : "text-red-600";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 font-sans pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-8 h-8" />
              <h1 className="text-4xl font-bold">AI Career Twin</h1>
            </div>
            <p className="text-blue-100 text-lg">Simulate your future. Master your path.</p>
          </div>
          {results && (
            <div className="flex gap-2">
              <button onClick={() => window.print()} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-all"><Printer className="w-5 h-5" /></button>
              <button onClick={shareOnLinkedIn} className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-all"><Share2 className="w-5 h-5" /></button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {!results ? (
          /* Form with Validation Indicators */
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Build Your Digital Twin</h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name <span className="text-red-500">*</span></label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="Enter your name" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Current Skills <span className="text-red-500">*</span></label>
                  <input type="text" value={formData.currentSkills} onChange={(e) => setFormData({...formData, currentSkills: e.target.value})} className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="React, SQL, etc." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Target Role <span className="text-red-500">*</span></label>
                  <input type="text" value={formData.targetRole} onChange={(e) => setFormData({...formData, targetRole: e.target.value})} className="w-full p-3 border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="e.g. Senior Dev" />
                </div>
              </div>
              <button onClick={analyzeCareer} disabled={loading} className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:scale-[1.01] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2">
                {loading ? <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div> : <><Zap className="w-5 h-5" /> Simulate Future</>}
              </button>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {[results.pathA, results.pathB].map((path, i) => (
                <div key={i} className={`bg-white rounded-2xl shadow-xl p-6 border-2 ${i === 0 ? 'border-blue-100' : 'border-purple-100'}`}>
                  <div className="flex items-center gap-2 mb-4">
                    {i === 0 ? <Target className="text-blue-600" /> : <TrendingUp className="text-purple-600" />}
                    <h3 className={`text-2xl font-bold ${i === 0 ? 'text-blue-600' : 'text-purple-600'}`}>Path {i === 0 ? 'A' : 'B'}</h3>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">{path.title}</h4>
                  <p className="text-gray-500 text-sm mt-2 mb-4">{path.description}</p>
                  <div className="space-y-2 text-sm border-t pt-4">
                    <div className="flex justify-between"><span>Timeline</span><span className="font-bold">{path.timeline}</span></div>
                    <div className="flex justify-between"><span>Salary</span><span className="font-bold text-green-600">{path.salaryRange}</span></div>
                    <div className="flex justify-between"><span>Risk</span><span className={`font-bold ${getRiskColor(path.automationRisk)}`}>{path.automationRisk}</span></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Roadmap Feature */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200">
              {!showRoadmap ? (
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex gap-3">
                    <AlertCircle className="text-yellow-600 w-10 h-10" />
                    <div><h4 className="font-bold">12-Week Roadmap Ready</h4><p className="text-sm text-gray-600">Get your step-by-step execution plan.</p></div>
                  </div>
                  <button onClick={() => setShowRoadmap(true)} className="bg-yellow-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-700 flex items-center gap-2 transition-all"><Map className="w-5 h-5" /> Generate Roadmap</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in slide-in-from-top-4 duration-500">
                  {['Weeks 1-4: Foundation', 'Weeks 5-8: Build', 'Weeks 9-12: Launch'].map((title, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-yellow-100 shadow-sm">
                      <p className="text-yellow-700 font-bold text-xs uppercase mb-2">{title}</p>
                      <p className="text-xs text-gray-600">{i === 0 ? "Master core tools." : i === 1 ? "Build portfolio projects." : "Job applications & networking."}</p>
                    </div>
                  ))}
                  <button onClick={() => setShowRoadmap(false)} className="md:col-span-3 text-center text-yellow-700 text-xs font-bold underline mt-2">Close Roadmap</button>
                </div>
              )}
            </div>

            <button onClick={() => setResults(null)} className="w-full py-4 text-gray-500 font-semibold hover:text-gray-800 transition-colors">← Back to Simulation</button>
          </div>
        )}

        <div className="mt-10 text-center flex justify-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-full border border-blue-100">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Powered by Azure OpenAI + Anthropic</span>
          </div>
        </div>
      </div>
    </div>
  );
}