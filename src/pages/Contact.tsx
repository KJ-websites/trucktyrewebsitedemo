import { motion } from 'motion/react';
import { Phone, Mail, Clock, Send } from 'lucide-react';

export function Contact() {
  return (
    <div className="flex-1 lg:p-8">
      <div className="max-w-7xl mx-auto">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="mb-12 bg-zinc-900 industrial-border rounded-lg p-8"
        >
          <div className="inline-block bg-[#F97316] text-black font-extrabold text-[10px] px-3 py-1.5 mb-6 rounded uppercase tracking-widest">
             Oleme Teile Olemas
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tighter leading-none">
             Võta <span className="text-[#F97316]">Ühendust</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium max-w-2xl">
             Helistage või saatke meile päring otse läbi kodulehe. Vastame kõikidele päringutele ühe tööpäeva jooksul.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Info and Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col gap-6"
          >
             <div className="bg-[#141414] industrial-border rounded-lg p-6 lg:p-10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-800 pb-2 mb-6">Saada päring</h3>
                <form action="https://formsubmit.co/Info@trucktyre.ee" method="POST" className="flex flex-col space-y-3">
                   {/* FormSubmit Configs */}
                   <input type="hidden" name="_subject" value="Uus päring veebilehelt!" />
                   <input type="hidden" name="_template" value="box" />
                   
                   <input type="text" name="Nimi" id="name" className="w-full transition-colors focus:border-[#F97316]" placeholder="Nimi" required />
                   <input type="email" name="Email" id="email" className="w-full transition-colors focus:border-[#F97316]" placeholder="E-post" required />
                   <input type="text" name="Sõiduk" id="vehicle" className="w-full transition-colors focus:border-[#F97316]" placeholder="Sõiduki mark/mudel" />
                   <textarea name="Sõnum" id="message" rows={4} className="w-full transition-colors focus:border-[#F97316] resize-none" placeholder="Sõnum / Mure" required></textarea>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-[#F97316] text-black font-bold uppercase text-xs tracking-widest py-3 rounded hover:bg-orange-600 transition-colors mt-2">
                    Saada kiri <Send size={14} className="ml-1" />
                  </button>
                </form>
             </div>
          </motion.div>

          {/* Contact Details and More Info */}
          <motion.div 
             initial={{ opacity: 0, x: 30 }} 
             animate={{ opacity: 1, x: 0 }} 
             transition={{ delay: 0.3, duration: 0.6 }}
             className="flex flex-col gap-6"
          >
             <div className="bg-zinc-900 industrial-border rounded-lg relative overflow-hidden flex flex-col shadow-2xl h-full p-8 lg:p-12 justify-center">
                <div className="flex flex-col space-y-8">
                  <div className="flex flex-col border-b border-zinc-800 pb-6 gap-2">
                    <span className="text-zinc-500 uppercase tracking-widest font-bold flex items-center gap-2"><Clock size={16} className="text-[#F97316]"/> Avatud:</span>
                    <span className="text-white font-semibold text-lg">24/7</span>
                    <span className="text-zinc-400 text-xs">Alati lahti</span>
                  </div>
                  <div className="flex flex-col border-b border-zinc-800 pb-6 gap-2">
                    <span className="text-zinc-500 uppercase tracking-widest font-bold flex items-center gap-2"><Phone size={16} className="text-[#F97316]"/> Telefon:</span>
                    <a href="tel:+37253531000" className="text-white font-semibold text-lg hover:text-[#F97316] transition-colors">+372 5353 1000</a>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-zinc-500 uppercase tracking-widest font-bold flex items-center gap-2"><Mail size={16} className="text-[#F97316]"/> E-post:</span>
                    <a href="mailto:Info@trucktyre.ee" className="text-white font-semibold text-lg hover:text-[#F97316] transition-colors">Info@trucktyre.ee</a>
                  </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
