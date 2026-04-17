/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from "recharts";
import { 
  ChevronLeft, ChevronRight, LayoutDashboard, Database, ShieldAlert, Users, 
  TrendingUp, Scale, Settings, Briefcase, Zap, CheckCircle2, AlertCircle, 
  Globe, Landmark, Cpu, BarChart3, PieChart as PieChartIcon
} from "lucide-react";

// --- Types ---
type SlideId = "intro" | "market" | "problem" | "gap" | "7p" | "fiscal" | "conclusion";

interface Slide {
  id: SlideId;
  title: string;
  subtitle?: string;
}

// --- Constants ---
const SLIDES: Slide[] = [
  { id: "intro", title: "FINTAX PME", subtitle: "Directeur Financier Virtuel pour les PME Algériennes" },
  { id: "market", title: "L'Écosystème des PME en Algérie", subtitle: "Un marché en pleine expansion mais technologiquement retardé" },
  { id: "problem", title: "Le Problème Fondamental", subtitle: "Asymétrie d'information et rationnement du crédit" },
  { id: "gap", title: "Analyse de la Concurrence", subtitle: "Identification de l'Espace Vacant (Gap Analysis)" },
  { id: "7p", title: "Mix Marketing B2B", subtitle: "La Matrice des 7P & Fleur des Services" },
  { id: "fiscal", title: "Cadre Légal & Fiscal", subtitle: "Leviers de viabilité et labellisation 'Start-up'" },
  { id: "conclusion", title: "Conclusion & Scalabilité", subtitle: "Un modèle hybride prêt pour l'échelle" },
];

const SECTOR_DATA = [
  { name: "Services", value: 51.6 },
  { name: "BTPH", value: 25.4 },
  { name: "Artisanat", value: 18.0 },
  { name: "Industrie", value: 5.0 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

// --- Components ---

function SlideContainer({ children }: { children: ReactNode; key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full flex flex-col p-8 lg:p-12 overflow-y-auto"
    >
      {children}
    </motion.div>
  );
}

function Card({ children, title, icon: Icon, className = "" }: { children: ReactNode, title?: string, icon?: any, className?: string }) {
  return (
    <div className={`bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow ${className}`}>
      {title && (
        <div className="flex items-center gap-3 mb-4">
          {Icon && <Icon className="w-5 h-5 text-indigo-600" />}
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
}

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlideIndex]);

  const currentSlide = SLIDES[currentSlideIndex];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 flex flex-col overflow-hidden">
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-200 z-50">
        <motion.div 
          className="h-full bg-indigo-600"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlideIndex + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 relative flex items-center justify-center pt-8">
        <AnimatePresence mode="wait">
          <SlideContainer key={currentSlide.id}>
            
            {/* Slide content rendering */}
            {currentSlide.id === "intro" && (
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6 max-w-4xl mx-auto">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl mb-4"
                >
                  <Briefcase className="w-12 h-12 text-white" />
                </motion.div>
                <motion.h1 
                  className="text-6xl lg:text-8xl font-black tracking-tight text-slate-900"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  FINTAX <span className="text-indigo-600">PME</span>
                </motion.h1>
                <motion.p 
                  className="text-xl lg:text-3xl text-slate-500 font-medium max-w-2xl"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Une solution de "Directeur Financier Virtuel" pour démocratiser l'expertise de niveau Corporate.
                </motion.p>
                <motion.div 
                  className="flex gap-4 pt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <button onClick={nextSlide} className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2">
                    Commencer la présentation <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              </div>
            )}

            {currentSlide.id === "market" && (
              <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <header>
                    <h2 className="text-4xl font-bold mb-4">L'Écosystème <span className="text-indigo-600">PME</span></h2>
                    <p className="text-slate-600 text-lg">Fin 2024 : Un tissu économique porté par 1,65 million d'entreprises actives.</p>
                  </header>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Card title="Croissance" icon={TrendingUp}>
                      <p className="text-3xl font-bold text-indigo-600">+40%</p>
                      <p className="text-sm text-slate-500">Depuis 2019</p>
                    </Card>
                    <Card title="TPE/PME" icon={Users}>
                      <p className="text-3xl font-bold text-indigo-600">93%</p>
                      <p className="text-sm text-slate-500">Du tissu total</p>
                    </Card>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2"><LayoutDashboard className="w-5 h-5 text-indigo-500" /> Le Paradoxe de la Gestion</h4>
                    <p className="text-slate-600 leading-relaxed">
                      Malgré ce dynamisme, <strong>70% des PME</strong> gèrent encore leur comptabilité via des outils rudimentaires (Excel non automatisé, registres papier).
                    </p>
                    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
                      <p className="text-amber-800 text-sm italic">"Ce mode de gestion empêche le calcul précis de la rentabilité au jour le jour."</p>
                    </div>
                  </div>
                </div>

                <div className="h-[400px]">
                  <h4 className="text-center font-bold mb-6 text-slate-500 uppercase tracking-widest text-xs">Répartition par Secteur</h4>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={SECTOR_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {SECTOR_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap justify-center gap-6 mt-4">
                    {SECTOR_DATA.map((s, i) => (
                      <div key={s.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                        <span className="text-xs font-semibold text-slate-600">{s.name} ({s.value}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentSlide.id === "problem" && (
              <div className="max-w-5xl mx-auto w-full flex flex-col justify-center h-full space-y-12">
                <header className="text-center">
                  <h2 className="text-4xl font-bold mb-4">Le Problème : <span className="text-indigo-600">Rationnement du Crédit</span></h2>
                  <p className="text-slate-600 max-w-2xl mx-auto">L'asymétrie d'information freine la croissance en créant une méfiance entre banques et PME.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div whileHover={{ y: -5 }}>
                    <Card className="h-full border-t-4 border-t-rose-500">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-rose-50 rounded-xl">
                          <ShieldAlert className="w-6 h-6 text-rose-600" />
                        </div>
                        <h3 className="text-xl font-bold">Sélection Adverse</h3>
                      </div>
                      <p className="text-slate-500 text-xs font-bold uppercase mb-2">Ex-Ante (Avant le prêt)</p>
                      <p className="text-slate-600 leading-relaxed">
                        Manque d'états financiers fiables. Les banques ne peuvent pas distinguer un projet viable d'un projet risqué.
                      </p>
                    </Card>
                  </motion.div>

                  <motion.div whileHover={{ y: -5 }}>
                    <Card className="h-full border-t-4 border-t-amber-500">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-amber-50 rounded-xl">
                          <AlertCircle className="w-6 h-6 text-amber-600" />
                        </div>
                        <h3 className="text-xl font-bold">Aléa Moral</h3>
                      </div>
                      <p className="text-slate-500 text-xs font-bold uppercase mb-2">Ex-Post (Après le prêt)</p>
                      <p className="text-slate-600 leading-relaxed">
                        Difficulté à contrôler l'utilisation réelle des fonds. Manque d'outils de reporting automatisés pour rassurer le banquier.
                      </p>
                    </Card>
                  </motion.div>
                </div>

                <div className="bg-indigo-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">L'apport de FINTAX PME</h3>
                    <p className="opacity-90 leading-relaxed">
                      En automatisant le calcul de la rentabilité et en produisant des reportings transparents, l'application fournit la <span className="font-bold underline">"preuve"</span> de solvabilité.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="p-4 bg-indigo-800 rounded-full mb-2"><CheckCircle2 className="w-8 h-8 text-indigo-400" /></div>
                      <span className="text-xs font-bold">CONFIANCE</span>
                    </div>
                    <div className="h-12 w-px bg-indigo-800 self-center" />
                    <div className="flex flex-col items-center">
                      <div className="p-4 bg-indigo-800 rounded-full mb-2"><TrendingUp className="w-8 h-8 text-indigo-400" /></div>
                      <span className="text-xs font-bold">CRÉDIT</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlide.id === "gap" && (
              <div className="max-w-6xl mx-auto w-full space-y-12">
                <header>
                  <h2 className="text-4xl font-bold">Gap <span className="text-indigo-600">Analysis</span></h2>
                  <p className="text-slate-600 mt-2">Pourquoi les acteurs actuels ne suffisent pas aux PME.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card title="Cabinets Tier 1" icon={Landmark}>
                    <p className="text-sm text-slate-600 mb-4">Big 4, Grant Thornton. Très pointu (Audit, Stratégie).</p>
                    <div className="p-2 bg-rose-50 text-rose-700 text-xs font-bold rounded">Limite : Coût prohibitif</div>
                  </Card>
                  <Card title="Comptables Locaux" icon={Briefcase}>
                    <p className="text-sm text-slate-600 mb-4">Conformité fiscale, déclarations G50 mensuelles.</p>
                    <div className="p-2 bg-rose-50 text-rose-700 text-xs font-bold rounded">Limite : Tourné vers le passé</div>
                  </Card>
                  <Card title="ERP Internationaux" icon={Globe}>
                    <p className="text-sm text-slate-600 mb-4">Odoo, SAP. Très complets et puissants.</p>
                    <div className="p-2 bg-rose-50 text-rose-700 text-xs font-bold rounded">Limite : Pas adapté fiscalité DZ</div>
                  </Card>
                  <Card title="Fintechs Locales" icon={Cpu}>
                    <p className="text-sm text-slate-600 mb-4">Logiciels SaaS pour centraliser la donnée.</p>
                    <div className="p-2 bg-rose-50 text-rose-700 text-xs font-bold rounded">Limite : Pas d'interprétation</div>
                  </Card>
                </div>

                <div className="bg-white border-2 border-indigo-200 rounded-3xl p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Zap className="w-48 h-48 text-indigo-600" />
                  </div>
                  <div className="relative z-10 max-w-2xl">
                    <div className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black mb-4 tracking-widest uppercase">L'Opportunité Stratégique</div>
                    <h3 className="text-3xl font-bold mb-6">Le Modèle <span className="text-indigo-600">Hybride</span></h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-slate-700">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 font-bold text-indigo-700"><Zap className="w-4 h-4 text-indigo-500" /> Software (SaaS)</div>
                        <p className="text-sm">Puissance de calcul, suivi temps réel, coût marginal faible. Centralise les données (ventes, achats, flux bancaires).</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 font-bold text-indigo-700"><Users className="w-4 h-4 text-indigo-500" /> Humain (Virtuel)</div>
                        <p className="text-sm">Consultation experte à la demande, intelligence stratégique, réassurance face aux banques. Interprète les chiffres pour l'entrepreneur.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlide.id === "7p" && (
              <div className="max-w-6xl mx-auto w-full flex flex-col h-full overflow-hidden">
                <header className="mb-8 flex justify-between items-end">
                  <div>
                    <h2 className="text-4xl font-bold tracking-tight">Mix Marketing <span className="text-indigo-600">7P</span></h2>
                    <p className="text-slate-500">La "Fleur des Services" de FINTAX PME</p>
                  </div>
                  <div className="hidden lg:flex gap-2">
                    <div className="px-3 py-1 bg-slate-200 text-slate-600 rounded-full text-xs font-bold">Produit</div>
                    <div className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold">Prix</div>
                    <div className="px-3 py-1 bg-slate-200 text-slate-600 rounded-full text-xs font-bold">Place</div>
                  </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-8">
                  <Card title="Product" icon={LayoutDashboard}>
                    <ul className="text-sm space-y-3 text-slate-600">
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1" /> Core : SaaS de gestion financière.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1" /> Enhancing : DAF Virtuel humain expert.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-1" /> Security : Hébergement souverain local.</li>
                    </ul>
                  </Card>
                  <Card title="Price" icon={Scale}>
                    <ul className="text-sm space-y-3 text-slate-600">
                      <li className="flex items-start justify-between"><span>Abonnement SaaS</span> <span className="font-bold">Récurrent</span></li>
                      <li className="flex items-start justify-between"><span>Conseil Humain</span> <span className="font-bold">Forfait/TJM</span></li>
                      <li className="flex items-start justify-between"><span>Success Fee</span> <span className="font-bold">1.5% - 7.5%</span></li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-slate-100">
                       <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Benchmark Salaire DAF</p>
                       <div className="flex justify-between text-xs">
                          <span className="text-slate-500">Junior</span>
                          <span className="font-bold">~70k DA</span>
                       </div>
                       <div className="flex justify-between text-xs mt-1">
                          <span className="text-slate-500">Expert</span>
                          <span className="font-bold">{">"}213k DA</span>
                       </div>
                    </div>
                  </Card>
                  <Card title="Place" icon={Globe}>
                    <p className="text-sm text-slate-600 mb-4">Distribution <strong>Phygitale</strong>.</p>
                    <ul className="text-xs space-y-2 text-slate-500">
                      <li>• Canal Digital 24/7 (Cloud).</li>
                      <li>• Ancrage Physique via Coworking (Regus/Spaces).</li>
                    </ul>
                  </Card>
                  <Card title="Promotion" icon={TrendingUp}>
                    <p className="text-sm text-slate-600">Inbound via LinkedIn & Webinaires.</p>
                    <div className="mt-4 space-y-2">
                       <div className="p-2 bg-indigo-50 rounded border border-indigo-100">
                          <p className="text-[10px] font-bold text-indigo-700 uppercase">LinkedIn ROI</p>
                          <p className="text-xs text-slate-600">Posts CEO = 4x plus d'engagement</p>
                       </div>
                       <div className="p-2 bg-indigo-50 rounded border border-indigo-100">
                          <p className="text-[10px] font-bold text-indigo-700 uppercase">Webinaires</p>
                          <p className="text-xs text-slate-600">Conversion moyenne de 19%</p>
                       </div>
                    </div>
                    <p className="text-xs text-indigo-600 mt-2 font-bold">Partenariats : CREA, CAPC.</p>
                  </Card>
                  <Card title="People" icon={Users}>
                    <div className="flex flex-wrap gap-2">
                       <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] rounded border border-indigo-100 font-bold uppercase">Data Engineers</span>
                       <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] rounded border border-indigo-100 font-bold uppercase">Consultants Seniors</span>
                    </div>
                  </Card>
                  <Card title="Others" icon={Settings}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Process & Evidence</p>
                    <p className="text-xs text-slate-600">Servuction automatisée (Collecte ➔ Calcul ➔ Alerte).</p>
                    <p className="text-xs text-slate-600 mt-1">Interfaces UI/UX soignées & Business Plans PDF.</p>
                  </Card>
                </div>
              </div>
            )}

            {currentSlide.id === "fiscal" && (
              <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <header>
                    <h2 className="text-4xl font-bold tracking-tight">Ingénierie <span className="text-indigo-600">Fiscale</span></h2>
                    <p className="text-slate-600 mt-2">Le levier majeur de rentabilité pour une Startup.</p>
                  </header>

                  <div className="space-y-6">
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                      <h4 className="font-bold text-indigo-600 mb-3 flex items-center gap-2"><Zap className="w-5 h-5" /> Le Label "Start-up"</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        En tant qu'application innovante, FINTAX PME est éligible au label pour obtenir :
                      </p>
                      <ul className="mt-4 grid grid-cols-2 gap-3">
                        {["IBS", "TAP", "IRG", "IFU"].map(tax => (
                          <li key={tax} className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Exonération {tax}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 p-3 bg-indigo-50 rounded-lg text-xs font-medium text-indigo-800">
                        Durée : 4 ans (renouvelable 1 an) + Exonération TVA sur serveurs.
                      </div>
                    </div>

                    <Card title="Optimisation IFU" icon={Scale}>
                      <p className="text-sm text-slate-600">
                        Si CA abonnements &lt; 8M DZD : Régime IFU (Impôt Forfaitaire Unique). 
                        <strong> Taxe unique de 5% </strong> au lieu du régime réel.
                      </p>
                    </Card>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-3xl -mr-20 -mt-20"></div>
                  <div>
                    <h4 className="text-white text-xl font-bold mb-6">Modélisation des Coûts</h4>
                    <div className="space-y-6">
                      <div className="flex justify-between items-center group">
                        <span className="text-slate-400 group-hover:text-white transition-colors">CAPEX (Initial)</span>
                        <span className="text-white font-mono font-bold">120k - 400k DA</span>
                      </div>
                      <div className="w-full h-px bg-slate-800"></div>
                      <div className="flex justify-between items-center group">
                        <span className="text-slate-400 group-hover:text-white transition-colors">OPEX (Acquisition)</span>
                        <span className="text-white font-mono font-bold">20k - 35k DA / mois</span>
                      </div>
                      <div className="w-full h-px bg-slate-800"></div>
                    </div>
                  </div>
                  
                  <div className="mt-12">
                   <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                      <p className="text-emerald-400 text-sm font-bold flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Scalabilité Extrême</p>
                      <p className="text-slate-400 text-xs mt-2">
                        Une fois l'app développée, l'intégration d'une nouvelle PME a un coût marginal quasi nul.
                      </p>
                   </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlide.id === "conclusion" && (
              <div className="max-w-4xl mx-auto w-full flex flex-col justify-center items-center text-center space-y-12 h-full">
                <header>
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-200"
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </motion.div>
                  <h2 className="text-5xl font-black text-slate-900">Vision Finale</h2>
                  <p className="text-xl text-slate-500 mt-4 max-w-xl mx-auto">
                    Transformer une gestion archaïque en un avantage compétitif stratégique.
                  </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                   <div className="p-8 bg-white border border-slate-200 rounded-3xl space-y-4">
                      <BarChart3 className="w-8 h-8 text-indigo-600 mx-auto" />
                      <h4 className="font-bold">Financement</h4>
                      <p className="text-sm text-slate-500">Débloquer les barrières bancaires par la donnée.</p>
                   </div>
                   <div className="p-8 bg-white border border-slate-200 rounded-3xl space-y-4">
                      <LayoutDashboard className="w-8 h-8 text-indigo-600 mx-auto" />
                      <h4 className="font-bold">Pilotage</h4>
                      <p className="text-sm text-slate-500">Calcul précis de rentabilité en temps réel.</p>
                   </div>
                   <div className="p-8 bg-white border border-slate-200 rounded-3xl space-y-4">
                      <Zap className="w-8 h-8 text-indigo-600 mx-auto" />
                      <h4 className="font-bold">Scalabilité</h4>
                      <p className="text-sm text-slate-500">Marge bénéficiaire élevée et ROI exponentiel.</p>
                   </div>
                </div>

                <div className="pt-8">
                  <button onClick={() => setCurrentSlideIndex(0)} className="text-indigo-600 font-bold hover:underline flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" /> Revoir la présentation
                  </button>
                </div>
              </div>
            )}
            
          </SlideContainer>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <footer className="h-20 border-t border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Slide {currentSlideIndex + 1} / {SLIDES.length}
          </span>
          <div className="h-4 w-px bg-slate-200" />
          <span className="text-sm font-semibold text-slate-600 truncate max-w-[200px] lg:max-w-none">
            {currentSlide.title}
          </span>
        </div>

        <div className="flex gap-2">
           <button 
             disabled={currentSlideIndex === 0}
             onClick={prevSlide}
             className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
           >
             <ChevronLeft className="w-5 h-5" />
           </button>
           <button 
             disabled={currentSlideIndex === SLIDES.length - 1}
             onClick={nextSlide}
             className="px-6 h-10 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed transition flex items-center gap-2 shadow-sm"
           >
             Suivant <ChevronRight className="w-4 h-4" />
           </button>
        </div>
      </footer>
    </div>
  );
}
