
import React, { useState, useRef, FormEvent, ChangeEvent, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI, Modality, Type } from "@google/genai";

const App = () => {
    const formRef = useRef<HTMLDivElement>(null);
    const howItWorksRef = useRef<HTMLDivElement>(null);
    const examplesRef = useRef<HTMLDivElement>(null);
    const businessesRef = useRef<HTMLDivElement>(null);

    const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-[#111111] text-gray-200">
            <Header
                onScrollToForm={() => scrollTo(formRef)}
                onScrollToHowItWorks={() => scrollTo(howItWorksRef)}
                onScrollToExamples={() => scrollTo(examplesRef)}
                onScrollToBusinesses={() => scrollTo(businessesRef)}
            />
            <main>
                <Hero onScrollToForm={() => scrollTo(formRef)} />
                <ColorDemo onScrollToForm={() => scrollTo(formRef)} />
                <div ref={howItWorksRef}><HowItWorks /></div>
                <SocialProof />
                <div ref={examplesRef}><Gallery /></div>
                <div ref={businessesRef}><ForBusinesses /></div>
                <div ref={formRef}><MockupForm /></div>
            </main>
            <Footer />
            <FloatingCTA onScrollToForm={() => scrollTo(formRef)} />
        </div>
    );
};

// =================================================================================
// COMPONENTS
// =================================================================================

const Header = ({ onScrollToForm, onScrollToHowItWorks, onScrollToExamples, onScrollToBusinesses }: { [key: string]: () => void }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = (
        <>
            <a onClick={() => { onScrollToHowItWorks(); setIsMenuOpen(false); }} className="cursor-pointer hover:text-[#FFB800] transition-colors">How It Works</a>
            <a onClick={() => { onScrollToExamples(); setIsMenuOpen(false); }} className="cursor-pointer hover:text-[#FFB800] transition-colors">See Examples</a>
            <a onClick={() => { onScrollToBusinesses(); setIsMenuOpen(false); }} className="cursor-pointer hover:text-[#FFB800] transition-colors">For Businesses</a>
        </>
    );

    return (
        <>
            <header className="sticky top-0 z-50 bg-[#111111]/80 backdrop-blur-lg border-b border-gray-700/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-shrink-0">
                             <div className="cursor-pointer">
                                <span className="font-extrabold text-2xl text-white">KoreLights</span>
                                <p className="text-xs text-gray-400 tracking-wider">Permanent Glowline Lighting • Idaho</p>
                            </div>
                        </div>
                        <nav className="hidden md:flex items-center space-x-8">
                            {navLinks}
                        </nav>
                        <div className="hidden md:block">
                            <button onClick={onScrollToForm} className="bg-[#FFB800] text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
                                Get My Free Mockup
                            </button>
                        </div>
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
                                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            {isMenuOpen && (
                <div className="md:hidden fixed inset-0 bg-[#111111] z-40 p-4 flex flex-col items-center justify-center space-y-8">
                    <nav className="flex flex-col items-center space-y-8 text-2xl">
                        {navLinks}
                    </nav>
                     <button onClick={() => { onScrollToForm(); setIsMenuOpen(false); }} className="bg-[#FFB800] text-black font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all">
                        Get My Free Mockup
                    </button>
                </div>
            )}
        </>
    );
};

const Hero = ({ onScrollToForm }: { onScrollToForm: () => void }) => {
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    return (
        <>
            <section className="relative text-center py-20 sm:py-32 bg-gradient-to-b from-[#1a1a1a] to-[#111111]">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
                        See Your Home in <span className="text-[#FFB800]">KoreLights</span><br /> Before You Spend a Dime.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300">
                        Upload a photo, we’ll design your custom Glowline layout, estimate footage, and send you pricing tailored to your home in Pocatello & SE Idaho.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button onClick={onScrollToForm} className="w-full sm:w-auto bg-[#FFB800] text-black font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
                            Start My Free Mockup
                        </button>
                        <button onClick={() => setIsVideoModalOpen(true)} className="w-full sm:w-auto border-2 border-gray-500 text-gray-200 font-bold py-3 px-8 rounded-lg hover:bg-gray-800 hover:border-gray-400 transition-all">
                            Watch How It Works (30s)
                        </button>
                    </div>
                </div>
            </section>
            {isVideoModalOpen && <VideoModal onClose={() => setIsVideoModalOpen(false)} />}
        </>
    );
};

const VideoModal = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-gray-800 rounded-lg max-w-3xl w-full aspect-video relative flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-white">Video Player Placeholder</p>
            <button onClick={onClose} className="absolute -top-4 -right-4 bg-white text-black rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl">&times;</button>
        </div>
    </div>
);

const ColorDemo = ({ onScrollToForm }: { onScrollToForm: () => void }) => {
    const presets = [
        { name: "Soft Warm White", colors: ['#FFDDB2'], caption: "Everyday cozy glow." },
        { name: "Classic Christmas", colors: ['#FF0000', '#00FF00'], caption: "Holiday-ready without ladders." },
        { name: "Game Day Orange & Black", colors: ['#FF4500', '#333333'], caption: "Light up Bengal country." },
        { name: "Fourth of July", colors: ['#FF0000', '#FFFFFF', '#0000FF'], caption: "Patriotic glow for the block." }
    ];
    const [activePreset, setActivePreset] = useState(presets[0]);

    const createGradient = (colors: string[]) => {
        if (colors.length === 1) {
            return `linear-gradient(to right, ${colors[0]}, ${colors[0]})`;
        }
        const segment = 100 / (colors.length * 5); // Controls size of each color segment
        let gradientParts = colors.map((color, i) => `${color} ${i * segment}% ${ (i + 1) * segment}%`);
        return `repeating-linear-gradient(to right, ${gradientParts.join(', ')})`;
    };

    return (
        <section id="color-demo" className="py-20 sm:py-24 bg-[#1a1a1a]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">Play With Your Glowline Colors</h2>
                <p className="mt-4 text-gray-400">This is just a preview — your actual mockup will use a photo of your home.</p>
                
                <div className="mt-12 max-w-4xl mx-auto p-4 sm:p-8 bg-gray-800/50 rounded-xl border border-gray-700">
                    <div className="aspect-[16/9] bg-cover bg-center rounded-lg relative overflow-hidden" style={{ backgroundImage: "url('https://i.imgur.com/uG2G8c2.jpeg')" }}>
                         <div className="absolute top-[25%] left-0 right-0 h-4 sm:h-5 md:h-6 transition-all duration-500" style={{ background: createGradient(activePreset.colors), filter: `blur(4px)`, opacity: 0.8 }}></div>
                         <div className="absolute top-[25%] left-0 right-0 h-4 sm:h-5 md:h-6 transition-all duration-500" style={{ background: createGradient(activePreset.colors)}}></div>
                    </div>

                    <div className="mt-6">
                        <p className="font-semibold text-white text-lg">{activePreset.name}</p>
                        <p className="text-gray-400">{activePreset.caption}</p>
                        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6">
                            {presets.map(p => (
                                <button
                                    key={p.name}
                                    onClick={() => setActivePreset(p)}
                                    className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all border-2 ${activePreset.name === p.name ? 'bg-[#FFB800] text-black border-[#FFB800]' : 'bg-gray-700/50 text-gray-300 border-gray-600 hover:border-gray-400'}`}
                                >
                                    {p.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                 <button onClick={onScrollToForm} className="mt-12 bg-[#FFB800] text-black font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
                    Design My Home's Glow
                </button>
            </div>
        </section>
    );
};


const HowItWorks = () => (
    <section id="how-it-works" className="py-20 sm:py-24 bg-[#111111]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">From Photo to Glowing Home in 3 Steps</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-800 border-2 border-[#FFB800] text-3xl font-bold text-[#FFB800] mb-6">1</div>
                    <h3 className="text-xl font-bold text-white mb-2">Upload a Photo</h3>
                    <p className="text-gray-400">Snap a picture of the front of your home and upload it to our AI-powered tool.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-800 border-2 border-[#FFB800] text-3xl font-bold text-[#FFB800] mb-6">2</div>
                    <h3 className="text-xl font-bold text-white mb-2">Generate Mockup & Quote</h3>
                    <p className="text-gray-400">Our AI instantly designs a custom Glowline mockup and calculates a detailed price estimate.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-800 border-2 border-[#FFB800] text-3xl font-bold text-[#FFB800] mb-6">3</div>
                    <h3 className="text-xl font-bold text-white mb-2">Book Your Install</h3>
                    <p className="text-gray-400">Love the price? Submit your details to lock in your quote and schedule your installation.</p>
                </div>
            </div>
        </div>
    </section>
);

const SocialProof = () => (
    <section className="py-20 sm:py-24 bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xl sm:text-2xl font-medium text-white">"We absolutely love our KoreLights! The mockup they sent was exactly how it looks on our house. The app is super easy to use, and we get compliments from neighbors all the time. Best home improvement we've ever made."</p>
          <div className="mt-8">
            <p className="text-lg font-bold text-gray-200">- The Johnson Family</p>
            <p className="text-gray-400">Pocatello, ID</p>
          </div>
        </div>
      </div>
    </section>
);

const ImagePair: React.FC<{ beforeSrc: string; afterSrc: string; title: string }> = ({ beforeSrc, afterSrc, title }) => {
    const [sliderPosition, setSliderPosition] = useState(50);

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSliderPosition(Number(e.target.value));
    };

    return (
        <div className="bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700/50 group">
            <div className="relative aspect-video w-full select-none overflow-hidden">
                {/* Base "Before" Image */}
                <img
                    src={beforeSrc}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                />
                {/* Clipped "After" Image on top */}
                <img
                    src={afterSrc}
                    alt="After"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                        clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                    }}
                    draggable={false}
                />
                {/* The invisible slider input */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={handleSliderChange}
                    className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0 z-20"
                    aria-label="Before and after image slider"
                />
                {/* The visual slider handle and line */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white/75 pointer-events-none z-10"
                    style={{
                        left: `${sliderPosition}%`,
                        transform: 'translateX(-50%)',
                    }}
                >
                    <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-9 h-9 rounded-full bg-white/90 shadow-lg flex items-center justify-center backdrop-blur-sm border-2 border-white/50">
                        <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5 5-5m2 10l5-5-5-5"></path>
                        </svg>
                    </div>
                </div>
                 {/* Labels */}
                 <div className="absolute top-2 left-2 z-10 bg-black/60 backdrop-blur-sm rounded-md py-1 px-2 text-xs text-white pointer-events-none">BEFORE</div>
                 <div className="absolute top-2 right-2 z-10 bg-black/60 backdrop-blur-sm rounded-md py-1 px-2 text-xs text-white pointer-events-none">AFTER</div>
            </div>
            <div className="p-4">
                <h3 className="text-white font-bold">{title}</h3>
                <p className="text-sm text-gray-400">Slide the handle to compare</p>
            </div>
        </div>
    );
};

const Gallery = () => {
    const imagePairs = [
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/fL3tFXo.jpeg', title: 'Architectural Warm White' },
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/e3sWn7G.jpeg', title: 'Patriotic 4th of July' },
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/B7YnB7A.jpeg', title: 'Classic Christmas Colors' },
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/vH1rYqQ.jpeg', title: 'Seahawks Blue & Green' },
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/w4J7Bso.jpeg', title: 'Vibrant St. Patrick\'s Day' },
        { before: 'https://i.imgur.com/uG2G8c2.jpeg', after: 'https://i.imgur.com/2Y5YfN8.jpeg', title: 'Spooky Halloween Theme' },
    ];

    return (
        <section id="examples" className="py-20 sm:py-24 bg-[#111111]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">From Dark to Dazzling</h2>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">See the difference KoreLights makes. Toggle between before and after to see real Idaho homes transform.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {imagePairs.map((pair, index) => (
                        <ImagePair key={index} beforeSrc={pair.before} afterSrc={pair.after} title={pair.title} />
                    ))}
                </div>
            </div>
        </section>
    );
};


const ForBusinesses = () => (
    <section className="bg-[#1a1a1a] py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                     <img src="https://i.imgur.com/N5lZ5kR.jpeg" alt="Commercial building with permanent lighting" className="rounded-lg shadow-2xl" />
                </div>
                <div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">Attract Customers Year-Round</h2>
                    <p className="mt-4 text-lg text-gray-300">Permanent lighting isn't just for homes. Make your Southeast Idaho business stand out with dynamic, eye-catching Glowline lighting that you can change for any season, sale, or event with a tap on your phone.</p>
                    <ul className="mt-6 space-y-3 text-gray-400">
                        <li className="flex items-center"><CheckIcon />Increase Visibility & Foot Traffic</li>
                        <li className="flex items-center"><CheckIcon />Enhance Security & Safety</li>
                        <li className="flex items-center"><CheckIcon />Eliminate Annual Installation Costs</li>
                        <li className="flex items-center"><CheckIcon />5-Year Warranty on Parts & Labor</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
);

const GeneratingIndicator = ({ messages }: { messages: string[] }) => {
    const [message, setMessage] = useState(messages[0]);

    useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2500);

        return () => clearInterval(intervalId);
    }, [messages]);

    return (
        <div className="text-center py-12 flex flex-col items-center justify-center min-h-[300px]">
            <SpinnerIcon />
            <p className="mt-4 text-lg text-gray-300 transition-opacity duration-500">{message}</p>
            <p className="mt-2 text-sm text-gray-500">This can take up to 60 seconds. Please wait...</p>
        </div>
    );
};


// Type definitions for the estimation and quoting logic
type EstimationData = {
    totalFootage: number;
    complexity: 'Low' | 'Medium' | 'High';
    stories: number;
    peaks: number;
};

type QuoteData = {
    purchasePrice: number;
    lease3YrMonthly: number;
    lease5YrMonthly: number;
    inventory: {
        ledStrands: number;
        trackFootage: number;
        jumpCables: number;
    };
    estimation: EstimationData;
};


const QuoteDisplay = ({ quote }: { quote: QuoteData }) => {
    return (
        <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700 space-y-6 text-left">
            <div>
                <h3 className="text-lg font-bold text-[#FFB800]">Project Overview</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2 text-sm">
                    <div className="bg-gray-700/50 p-3 rounded-lg">
                        <p className="text-gray-400">Footage</p>
                        <p className="font-bold text-white text-lg">{quote.estimation.totalFootage} ft</p>
                    </div>
                    <div className="bg-gray-700/50 p-3 rounded-lg">
                        <p className="text-gray-400">Complexity</p>
                        <p className="font-bold text-white text-lg">{quote.estimation.complexity}</p>
                    </div>
                    <div className="bg-gray-700/50 p-3 rounded-lg">
                        <p className="text-gray-400">Stories</p>
                        <p className="font-bold text-white text-lg">{quote.estimation.stories}</p>
                    </div>
                    <div className="bg-gray-700/50 p-3 rounded-lg">
                        <p className="text-gray-400">Peaks</p>
                        <p className="font-bold text-white text-lg">{quote.estimation.peaks}</p>
                    </div>
                </div>
            </div>

            <div>
                 <h3 className="text-lg font-bold text-[#FFB800]">Your Investment Options</h3>
                 <div className="mt-2 space-y-3">
                     <div className="bg-gray-700/50 p-4 rounded-lg border-2 border-green-500">
                        <p className="font-bold text-white text-xl">Outright Purchase: ${quote.purchasePrice.toLocaleString()}</p>
                        <p className="text-sm text-gray-300">One-time payment. Best long-term value.</p>
                     </div>
                      <div className="bg-gray-700/50 p-4 rounded-lg">
                        <p className="font-bold text-white text-xl">${quote.lease3YrMonthly.toLocaleString()}/mo for 36 months</p>
                        <p className="text-sm text-gray-300">3-Year Lease Option.</p>
                     </div>
                      <div className="bg-gray-700/50 p-4 rounded-lg">
                        <p className="font-bold text-white text-xl">${quote.lease5YrMonthly.toLocaleString()}/mo for 60 months</p>
                        <p className="text-sm text-gray-300">5-Year Lease Option.</p>
                     </div>
                 </div>
            </div>
             <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg text-center text-sm">
                <p><span className="font-bold">Special Offer:</span> Submit your info now to lock in this price and receive a FREE smart controller upgrade ($150 value)!</p>
            </div>
        </div>
    );
};


const MockupForm = () => {
    const [step, setStep] = useState<'initial' | 'preview' | 'generating_mockup' | 'mockup_ready' | 'estimating_cost' | 'estimate_ready' | 'submitted' | 'error'>('initial');
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [mockupImage, setMockupImage] = useState<string | null>(null);
    const [fileName, setFileName] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [quoteData, setQuoteData] = useState<QuoteData | null>(null);
    const [apiKey, setApiKey] = useState<string | null>(null);
    const [isKeyChecked, setIsKeyChecked] = useState(false);
    
     useEffect(() => {
        const rootElement = document.getElementById('root');
        const key = rootElement?.dataset.apiKey;
        if (key && key.trim() !== '' && !key.includes('{{')) {
            setApiKey(key);
        }
        setIsKeyChecked(true);
    }, []);

    const mockupMessages = [
        "Analyzing your home's architecture...",
        "Digitally tracing your roofline...",
        "Placing individual LEDs for the perfect glow...",
        "Finalizing your custom design...",
    ];
    const estimatingMessages = [
        "Scanning rooflines for measurements...",
        "Assessing installation complexity...",
        "Calculating total linear footage...",
        "Building your custom materials list...",
        "Finalizing your investment options..."
    ];

    const reset = () => {
        setStep('initial');
        setOriginalImage(null);
        setMockupImage(null);
        setFileName('');
        setErrorMessage('');
        setSubmitError('');
        setIsSubmitting(false);
        setQuoteData(null);
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setOriginalImage(reader.result as string);
                setStep('preview');
            };
            reader.readAsDataURL(file);
        } else {
            setFileName('');
        }
    };

    const handleGenerateMockup = async () => {
        if (!originalImage || !apiKey) return;
        setStep('generating_mockup');
        setErrorMessage('');

        try {
            const ai = new GoogleGenAI({ apiKey });
            const base64Data = originalImage.split(',')[1];
            const mimeType = originalImage.split(';')[0].split(':')[1];

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: {
                    parts: [
                        { inlineData: { data: base64Data, mimeType } },
                        { text: "Add professionally installed, warm white permanent LED lights along the rooflines, gutters, and ridges of the house in the image. The lights should look like small, bright, evenly spaced dots of light, creating a clean, architectural 'glowline' effect. The final image should look like a realistic nighttime photograph." },
                    ],
                },
                config: { responseModalities: [Modality.IMAGE] },
            });

            const firstPart = response.candidates?.[0]?.content?.parts?.[0];
            if (firstPart && firstPart.inlineData) {
                const mockupBase64 = firstPart.inlineData.data;
                setMockupImage(`data:image/png;base64,${mockupBase64}`);
                setStep('mockup_ready');
            } else {
                throw new Error("The AI didn't return an image. It might be a safety policy violation or an issue with the source image.");
            }
        } catch (error) {
            console.error("Error generating mockup:", error);
            setErrorMessage("Sorry, we couldn't create a mockup. Please try a different, clearer photo of your home.");
            setStep('error');
        }
    };
    
    const calculateInventoryAndCost = (estimation: EstimationData): QuoteData => {
        const { totalFootage, complexity } = estimation;
        
        // Constants for calculation
        const MARKUP = 1.15;
        const PER_FOOT_MATERIAL_COST = 4.50;
        const PER_FOOT_LABOR_BASE = 8.00;
        const COMPLEXITY_MULTIPLIERS = { Low: 1.0, Medium: 1.25, High: 1.6 };
        const LEASE_ANNUAL_RATE: number = 0.08;
        const STRAND_LENGTH_FT = 16.4;

        // Calculations
        const materialsCost = totalFootage * PER_FOOT_MATERIAL_COST;
        const complexityMultiplier = COMPLEXITY_MULTIPLIERS[complexity] || 1.0;
        const laborCost = totalFootage * PER_FOOT_LABOR_BASE * complexityMultiplier;
        const purchasePrice = Math.ceil(((materialsCost * MARKUP) + laborCost) / 5) * 5; // Round to nearest 5

        // Leasing calculation (PMT formula)
        const calculateMonthlyPayment = (price: number, termMonths: number) => {
            if (LEASE_ANNUAL_RATE === 0) return price / termMonths;
            const monthlyRate = LEASE_ANNUAL_RATE / 12;
            const pmt = price * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
            return Math.ceil(pmt);
        };

        return {
            purchasePrice,
            lease3YrMonthly: calculateMonthlyPayment(purchasePrice, 36),
            lease5YrMonthly: calculateMonthlyPayment(purchasePrice, 60),
            inventory: {
                ledStrands: Math.ceil(totalFootage / STRAND_LENGTH_FT),
                trackFootage: totalFootage,
                jumpCables: estimation.peaks > 1 ? estimation.peaks - 1 : 0,
            },
            estimation,
        };
    };

    const handleGetEstimate = async () => {
        if (!originalImage || !apiKey) return;
        setStep('estimating_cost');
        setErrorMessage('');

        try {
            const ai = new GoogleGenAI({ apiKey });
            const base64Data = originalImage.split(',')[1];
            const mimeType = originalImage.split(';')[0].split(':')[1];
            
            const estimationSchema = {
                type: Type.OBJECT,
                properties: {
                    totalFootage: { type: Type.INTEGER, description: "Estimated total linear feet of lighting required for all primary rooflines." },
                    complexity: { type: Type.STRING, description: "Installation complexity rating: 'Low', 'Medium', or 'High'." },
                    stories: { type: Type.NUMBER, description: "Number of stories of the main building structure (e.g., 1, 1.5, 2)." },
                    peaks: { type: Type.INTEGER, description: "Count of distinct roof peaks or dormers." },
                },
                required: ['totalFootage', 'complexity', 'stories', 'peaks']
            };

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-pro',
                contents: {
                    parts: [
                        { inlineData: { data: base64Data, mimeType } },
                        { text: "You are an expert permanent lighting installer. Analyze this image of a house and provide estimations in JSON format. 'totalFootage' is the linear feet for primary rooflines. 'complexity' is based on roof height, pitch, and obstacles. 'stories' is the floor count. 'peaks' is the number of distinct gables." }
                    ]
                },
                config: {
                    responseMimeType: "application/json",
                    responseSchema: estimationSchema,
                },
            });
            
            const jsonString = response.text.trim();
            const estimatedData = JSON.parse(jsonString) as EstimationData;
            
            if (!estimatedData.totalFootage || estimatedData.totalFootage < 20) {
                 throw new Error("AI estimation failed or returned insufficient footage. Please try a better photo.");
            }

            const finalQuote = calculateInventoryAndCost(estimatedData);
            setQuoteData(finalQuote);
            setStep('estimate_ready');
        } catch (error) {
            console.error("Error generating estimate:", error);
            setErrorMessage("We couldn't automatically estimate footage from this photo. Please try a clearer, straight-on picture of your home.");
            setStep('error');
        }
    };


    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError('');
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        if (Math.random() > 0.1) { // 90% success rate
             setStep('submitted');
        } else {
            setSubmitError('Something went wrong. Please try again.');
        }
       
        setIsSubmitting(false);
    };

    const renderContent = () => {
        if (!isKeyChecked) {
            return (
                 <div className="text-center py-12 flex flex-col items-center justify-center min-h-[300px]">
                    <SpinnerIcon />
                </div>
            );
        }

        if (!apiKey) {
            return (
                 <div className="mt-8 bg-orange-900/50 border border-orange-700 text-orange-300 px-6 py-6 rounded-lg text-left">
                    <h3 className="text-2xl font-bold">Configuration Required</h3>
                    <p className="mt-2">To activate the AI Mockup Tool, please go to your Shopify Admin, navigate to <span className="font-semibold">Online Store &gt; Themes</span>, click <span className="font-semibold">"Customize"</span> on your current theme, and find the "AI Mockup Tool" section in the settings panel (usually on the left). Enter your Google Gemini API Key there.</p>
                </div>
            );
        }

        switch (step) {
            case 'initial':
                return (
                    <>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">Get Your Instant AI-Powered Mockup</h2>
                        <p className="mt-4 text-gray-400">See KoreLights on your home in seconds. Upload a photo to begin.</p>
                        <div className="mt-8">
                            <label htmlFor="file-upload" className="w-full sm:w-auto bg-[#FFB800] text-black font-bold py-3 px-12 rounded-lg text-lg hover:bg-yellow-400 transition-all transform hover:scale-105 cursor-pointer inline-block">
                                <span>{fileName || 'Upload Photo of Your Home'}</span>
                            </label>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                            <p className="text-xs text-gray-500 mt-2">A straight-on daytime photo works best!</p>
                        </div>
                    </>
                );
            case 'preview':
                return (
                    <>
                         <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to See the Magic?</h2>
                         <p className="mt-4 text-gray-400">Here's the photo you uploaded. Click below to generate your free mockup.</p>
                         <div className="mt-8">
                            <img src={originalImage!} alt="Your home preview" className="rounded-lg max-w-md mx-auto shadow-lg" />
                         </div>
                         <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button onClick={handleGenerateMockup} className="bg-[#FFB800] text-black font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all transform hover:scale-105">
                                Generate My Free Mockup
                            </button>
                             <button onClick={reset} className="border-2 border-gray-500 text-gray-200 font-bold py-3 px-8 rounded-lg hover:bg-gray-800 hover:border-gray-400 transition-all">
                                Use a Different Photo
                            </button>
                         </div>
                    </>
                );
            case 'generating_mockup':
                return <GeneratingIndicator messages={mockupMessages} />;
            case 'mockup_ready':
                return (
                    <>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">Your KoreLights Mockup is Ready!</h2>
                        <p className="mt-4 text-gray-400">Next, let's get you an instant price estimate for this design.</p>
                        <div className="mt-8 max-w-2xl mx-auto">
                            <ImagePair beforeSrc={originalImage!} afterSrc={mockupImage!} title="Your Custom Mockup" />
                        </div>
                         <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button onClick={handleGetEstimate} className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-500 transition-all transform hover:scale-105">
                                Get My Cost Estimate
                            </button>
                             <button onClick={reset} className="border-2 border-gray-500 text-gray-200 font-bold py-3 px-8 rounded-lg hover:bg-gray-800 hover:border-gray-400 transition-all">
                                Start Over
                            </button>
                         </div>
                    </>
                );
            case 'estimating_cost':
                return <GeneratingIndicator messages={estimatingMessages} />;
            case 'estimate_ready':
                return (
                     <>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">Your Custom Quote is Ready!</h2>
                        <p className="mt-4 text-gray-400">Here's your AI-generated estimate. Fill out the form below to lock in your price and schedule your installation.</p>
                        <div className="mt-8 max-w-3xl mx-auto">
                            <QuoteDisplay quote={quoteData!} />
                        </div>
                        <form onSubmit={handleSubmit} className="mt-10 space-y-6 text-left max-w-2xl mx-auto">
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                    <input type="text" name="name" id="name" required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-[#FFB800] focus:border-[#FFB800]" placeholder="Jane Doe" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                    <input type="email" name="email" id="email" required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-[#FFB800] focus:border-[#FFB800]" placeholder="you@example.com" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-2">Street Address (for installation)</label>
                                <input type="text" name="address" id="address" required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-[#FFB800] focus:border-[#FFB800]" placeholder="123 Main St, Pocatello, ID" />
                            </div>
                            <div className="text-center">
                                <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-12 rounded-lg text-lg hover:bg-green-500 transition-all transform hover:scale-105 disabled:bg-green-800 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Sending...' : 'Lock In My Quote & Schedule Install'}
                                </button>
                                {submitError && <p className="text-red-400 mt-4">{submitError}</p>}
                            </div>
                        </form>
                    </>
                );
            case 'submitted':
                 return (
                    <div className="mt-8 bg-green-900/50 border border-green-700 text-green-300 px-4 py-6 rounded-lg">
                        <h3 className="text-2xl font-bold">Success! Your Quote is Locked In.</h3>
                        <p className="mt-2">We've received your details. Check your email for your official price breakdown and a link to book your installation. We'll be in touch soon!</p>
                    </div>
                );
            case 'error':
                 return (
                    <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-6 rounded-lg">
                        <h3 className="text-2xl font-bold">Oops! Something Went Wrong.</h3>
                        <p className="mt-2">{errorMessage}</p>
                        <button onClick={reset} className="mt-4 bg-[#FFB800] text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-400 transition-all">
                            Try With a Different Photo
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };
    
    return (
        <section className="py-20 sm:py-24 bg-[#111111]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto bg-gray-800/50 rounded-xl border border-gray-700 p-8 sm:p-12 text-center">
                    {renderContent()}
                </div>
            </div>
        </section>
    );
};


const Footer = () => (
    <footer className="bg-[#1a1a1a] border-t border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} KoreLights. All Rights Reserved. Product info at <a href="https://www.korelights.com" target="_blank" rel="noopener noreferrer" className="text-[#FFB800] hover:underline">www.korelights.com</a></p>
            <p className="text-sm mt-2">Your Local Permanent Glowline Lighting Experts for Pocatello & Southeast Idaho.</p>
        </div>
    </footer>
);

const FloatingCTA = ({ onScrollToForm }: { onScrollToForm: () => void }) => {
    return (
        <div className="sticky bottom-4 w-full flex justify-center z-30 md:hidden px-4">
            <button onClick={onScrollToForm} className="w-full bg-[#FFB800] text-black font-bold py-3 px-8 rounded-lg shadow-2xl animate-bounce">
                Get My Free Mockup
            </button>
        </div>
    )
};

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const SpinnerIcon = () => (
     <svg className="animate-spin h-10 w-10 text-[#FFB800]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const root = createRoot(document.getElementById('root')!);
root.render(<App />);