"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Sparkles, ArrowRight, RefreshCcw, Dna, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { CyberButton } from "@/components/ui/CyberButton";
import { travelDNAQuestions, travelDNAResults } from "@/lib/mockData";

export default function TravelDNAPage() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<keyof typeof travelDNAResults | null>(null);

  const handleAnswer = (type: string) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);

    if (currentQuestion < travelDNAQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate result (simple mode finding)
      const counts: Record<string, number> = {};
      newAnswers.forEach(a => counts[a] = (counts[a] || 0) + 1);
      const dominantType = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
      setResult(dominantType as keyof typeof travelDNAResults);
    }
  };

  const reset = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const radarData = result ? [
    { subject: 'Luxury', A: travelDNAResults[result].traits[0], fullMark: 100 },
    { subject: 'Adventure', A: travelDNAResults[result].traits[1], fullMark: 100 },
    { subject: 'Culture', A: travelDNAResults[result].traits[2], fullMark: 100 },
    { subject: 'Nomad', A: travelDNAResults[result].traits[3], fullMark: 100 },
    { subject: 'Budget', A: travelDNAResults[result].traits[4], fullMark: 100 },
    { subject: 'Family', A: travelDNAResults[result].traits[5], fullMark: 100 },
  ] : [];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Badge variant="purple" pulse className="mb-4">
            <Dna className="w-3 h-3" />
            Personality Engine
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[var(--font-display)] tracking-tight mb-3">
            Discover Your <span className="text-gradient-purple">Travel DNA</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            AI analyzes your preferences to build your unique travel profile and recommend destinations.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          
          <AnimatePresence mode="wait">
            {/* Intro Screen */}
            {!started && !result && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-12"
              >
                <div className="w-32 h-32 mx-auto mb-8 relative">
                   <div className="absolute inset-0 bg-gradient-to-tr from-cyan via-purple to-aurora rounded-full animate-spin blur-xl opacity-50" />
                   <div className="relative w-full h-full glass-card rounded-full flex items-center justify-center">
                     <Dna className="w-12 h-12 text-white" />
                   </div>
                </div>
                <CyberButton variant="primary" size="lg" onClick={() => setStarted(true)}>
                  Start Assessment <ArrowRight className="w-4 h-4" />
                </CyberButton>
              </motion.div>
            )}

            {/* Quiz Questions */}
            {started && !result && (
              <motion.div
                key={`q-${currentQuestion}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <GlassCard className="p-8 md:p-12">
                  <div className="flex justify-between items-center mb-8">
                     <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">Question {currentQuestion + 1} of {travelDNAQuestions.length}</span>
                     <div className="flex gap-1">
                       {travelDNAQuestions.map((_, i) => (
                         <div key={i} className={`w-8 h-1 rounded-full ${i <= currentQuestion ? 'bg-purple' : 'bg-white/10'}`} />
                       ))}
                     </div>
                  </div>
                  
                  <div className="text-center mb-10">
                    <span className="text-5xl mb-6 block">{travelDNAQuestions[currentQuestion].icon}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">{travelDNAQuestions[currentQuestion].question}</h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {travelDNAQuestions[currentQuestion].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(opt.type)}
                        className="p-6 text-left glass-card border-white/10 hover:border-purple/50 hover:bg-purple/10 transition-all duration-300 group"
                      >
                        <span className="text-white font-medium group-hover:text-purple transition-colors">{opt.text}</span>
                      </button>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Results Screen */}
            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <GlassCard className="p-8 md:p-12 text-center overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple/10 to-cyan/10 pointer-events-none" />
                  
                  <span className="text-6xl mb-6 block">{travelDNAResults[result].emoji}</span>
                  <Badge variant="purple" className="mb-4">Your Travel DNA Match</Badge>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{travelDNAResults[result].title}</h2>
                  <p className="text-gray-400 max-w-lg mx-auto mb-10 text-lg">
                    {travelDNAResults[result].description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
                    {/* Radar Chart */}
                    <div className="h-64 bg-black/20 rounded-2xl p-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                          <PolarGrid stroke="rgba(255,255,255,0.1)" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                          <Radar name="DNA" dataKey="A" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.5} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                    
                    {/* Top Destinations */}
                    <div className="text-left">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Top AI Recommendations</h3>
                      <div className="space-y-3">
                        {travelDNAResults[result].destinations.map((dest, i) => (
                          <div key={dest} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/10">
                            <div className="w-8 h-8 rounded-full bg-cyan/20 text-cyan flex items-center justify-center font-bold text-xs">
                              #{i + 1}
                            </div>
                            <span className="text-white font-medium">{dest}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4 relative z-10">
                    <CyberButton variant="ghost" onClick={reset}>
                      <RefreshCcw className="w-4 h-4" /> Retake
                    </CyberButton>
                    <CyberButton variant="primary">
                      <Share2 className="w-4 h-4" /> Share Profile
                    </CyberButton>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
    </div>
  );
}
