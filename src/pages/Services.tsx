import { motion } from 'motion/react';
import { ArrowRight, Disc, Wrench, ShieldCheck, Cog, FileWarning, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const pricingCategories = [
  {
    title: "Põhiteenused",
    icon: Disc,
    items: [
      { name: "Veoauto ratta vahetus", price: "14 € / tk" },
      { name: "Rehv veljelt maha + peale", price: "14 € / tk" },
    ]
  },
  {
    title: "Tasakaal ja Hooldus",
    icon: Cog,
    items: [
      { name: "Tasakaalustamine", price: "17 € / tk" },
      { name: "Rehvi pumpamine", price: "2.50 € / tk" },
    ]
  },
  {
    title: "Rehvi Remont",
    icon: Wrench,
    items: [
      { name: "Rehvi remont", price: "40 – 80 € / tk" },
      { name: "Remondimaterjalid", price: "10 – 30 €" },
    ]
  },
  {
    title: "Lisateenused",
    icon: ShieldCheck,
    items: [
      { name: "Ventiili pikendus (topeltratas)", price: "8.50 €" },
      { name: "Velje puhastus", price: "3.50 € / tk" },
    ]
  },
  {
    title: "Lisatasud",
    icon: FileWarning,
    items: [
      { name: "Väljakutse", price: "50 € / tund" },
      { name: "Rasked / erilahendused", price: "kokkuleppel" },
    ]
  },
  {
    title: "Paketid",
    icon: Package,
    items: [
      { name: "6 ratta vahetus", price: "220 – 260 €" },
      { name: "Täisteenus (vahetus + montaaž)", price: "250 – 320 €" },
    ]
  }
];

export function Services() {
  return (
    <div className="flex-1 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="mb-12 w-full bg-zinc-900 border border-zinc-800 rounded-lg p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&q=80&w=2600" className="w-full h-full object-cover opacity-60 mix-blend-luminosity" alt="Tires" />
             <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/70 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="inline-block bg-[#F97316] text-black font-extrabold text-[10px] px-3 py-1.5 mb-6 rounded uppercase tracking-widest">
               Hinnakiri
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tighter leading-none">
               Meie teenused ja <span className="text-[#F97316]">hinnakiri</span>
            </h1>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium">
               Tutvuge meie teenuste ja hindadega. Pakume professionaalset veoautode ja rasketehnika rehviremonti, hooldust ning erilahendusi.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricingCategories.map((category, idx) => (
             <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group bg-[#141414] rounded-lg p-6 industrial-border flex flex-col hover:border-[#F97316]/50 transition-colors relative overflow-hidden"
             >
                <div className="flex items-center gap-4 border-b border-zinc-800 pb-4 mb-4">
                  <div className="bg-zinc-800 p-2 rounded text-[#F97316]">
                    <category.icon size={20} />
                  </div>
                   <h3 className="text-sm font-bold text-white uppercase tracking-wider">{category.title}</h3>
                </div>
                <div className="flex-1 flex flex-col gap-3">
                   {category.items.map(item => (
                     <div key={item.name} className="flex justify-between items-center text-xs font-medium">
                       <span className="text-zinc-400">{item.name}</span>
                       <span className="text-white bg-zinc-900 border border-zinc-800 px-2 py-1 rounded">{item.price}</span>
                     </div>
                   ))}
                </div>
             </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center bg-zinc-900 industrial-border rounded-lg p-8">
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F97316] hover:text-orange-400 transition-colors w-fit border border-[#F97316]/30 px-6 py-3 rounded hover:border-[#F97316]"
            >
              Küsi personaalset hinnapakkumist <ArrowRight size={14} />
            </Link>
        </div>
      </div>
    </div>
  );
}
